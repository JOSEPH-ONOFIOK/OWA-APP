/**
 * OWA waitlist — email collector (Google Apps Script web app)
 *
 * Setup:
 *   1. Open your Google Sheet → Extensions → Apps Script, paste this file as Code.gs.
 *   2. Run `setup` once from the editor (grants permissions, creates the sheet + headers).
 *   3. Deploy → New deployment → Web app
 *        Execute as: Me
 *        Who has access: Anyone
 *      Copy the /exec URL.
 *   After editing the code, use Deploy → Manage deployments → Edit → New version,
 *   otherwise the /exec URL keeps serving the old code.
 *
 * Requests (POST to the /exec URL):
 *   Single:  {"email": "a@b.com"}
 *   Bulk:    {"emails": ["a@b.com", "c@d.com", ...]}
 *   Optional: "source": "landing" (stored alongside each email)
 *   Form-encoded (email=a@b.com) also works.
 *
 * From the browser, send Content-Type "text/plain" so there is no CORS preflight
 * (Apps Script can't answer OPTIONS); the body is still parsed as JSON:
 *   fetch(URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
 *                body: JSON.stringify({ email }) }).then(r => r.json())
 *
 * Response:
 *   {"ok": true, "added": 2, "duplicates": 1, "invalid": ["bad@"], "total": 3, "count": 120}
 *   ("count" is how many emails are on the waitlist after this request.)
 *
 * Live count (GET):  <exec URL>?action=count  ->  {"ok": true, "count": 120}
 */

var CONFIG = {
  SHEET_NAME: 'Emails',
  HEADERS: ['Timestamp', 'Email', 'Source'],
  MAX_PER_REQUEST: 5000, // cap on a single bulk request
  LOCK_TIMEOUT_MS: 30000, // how long a request waits for other writes to finish
  HONEYPOT_FIELD: 'website', // hidden form field; bots fill it, humans don't
  COUNT_CACHE_SECONDS: 10, // live-count reads are served from cache this long
};

var EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

/** Run once from the editor. */
function setup() {
  var sheet = getSheet_();
  Logger.log('Ready: "%s" with %s rows', sheet.getName(), sheet.getLastRow());
}

function doPost(e) {
  try {
    var body = parseBody_(e);

    // Honeypot: pretend success so bots don't retry.
    if (body[CONFIG.HONEYPOT_FIELD]) return json_({ ok: true, added: 0, duplicates: 0, invalid: [], total: 0 });

    var raw = collectEmails_(body);
    if (raw.length === 0) return json_({ ok: false, error: 'No email provided' });
    if (raw.length > CONFIG.MAX_PER_REQUEST) {
      return json_({ ok: false, error: 'Too many emails; max ' + CONFIG.MAX_PER_REQUEST + ' per request' });
    }

    var source = String(body.source || '').slice(0, 100);
    return json_(addEmails_(raw, source));
  } catch (err) {
    return json_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

/**
 * GET ?action=count -> live waitlist size for the landing page.
 * Plain GET is a health check to confirm the deployment is live.
 */
function doGet(e) {
  var action = e && e.parameter ? e.parameter.action : '';
  if (action === 'count') {
    try {
      return json_({ ok: true, count: getCount_() });
    } catch (err) {
      return json_({ ok: false, error: String(err && err.message ? err.message : err) });
    }
  }
  return json_({ ok: true, service: 'owa-waitlist' });
}

/** Emails on the waitlist (rows below the header), cached briefly so many visitors don't each read the sheet. */
function getCount_() {
  var cache = CacheService.getScriptCache();
  var cached = cache.get('count');
  if (cached !== null) return Number(cached);
  var count = Math.max(0, getSheet_().getLastRow() - 1);
  cache.put('count', String(count), CONFIG.COUNT_CACHE_SECONDS);
  return count;
}

/**
 * Validates, dedupes (within the batch and against the sheet) and appends in one write.
 * Locked so concurrent requests can't insert the same email twice or clobber rows.
 */
function addEmails_(rawEmails, source) {
  var invalid = [];
  var candidates = [];
  var seenInBatch = {};

  rawEmails.forEach(function (value) {
    var email = String(value == null ? '' : value).trim().toLowerCase();
    if (!email) return;
    if (!EMAIL_RE.test(email) || email.length > 254) {
      invalid.push(String(value).slice(0, 254));
      return;
    }
    if (seenInBatch[email]) return; // repeated inside this request
    seenInBatch[email] = true;
    candidates.push(email);
  });

  var batchDuplicates = rawEmails.length - invalid.length - candidates.length;
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(CONFIG.LOCK_TIMEOUT_MS)) throw new Error('Server busy, please retry');

  try {
    var sheet = getSheet_();
    var existing = existingEmails_(sheet);
    var now = new Date();
    var rows = [];

    candidates.forEach(function (email) {
      if (existing[email]) return;
      existing[email] = true;
      rows.push([now, email, source]);
    });

    if (rows.length) {
      var start = sheet.getLastRow() + 1;
      sheet.getRange(start, 1, rows.length, CONFIG.HEADERS.length).setValues(rows);
      SpreadsheetApp.flush();
    }

    var count = Math.max(0, sheet.getLastRow() - 1);
    CacheService.getScriptCache().put('count', String(count), CONFIG.COUNT_CACHE_SECONDS);

    return {
      ok: true,
      added: rows.length,
      duplicates: batchDuplicates + (candidates.length - rows.length),
      invalid: invalid,
      total: rawEmails.length,
      count: count,
    };
  } finally {
    lock.releaseLock();
  }
}

function existingEmails_(sheet) {
  var map = {};
  var last = sheet.getLastRow();
  if (last < 2) return map;
  sheet.getRange(2, 2, last - 1, 1).getValues().forEach(function (r) {
    var v = String(r[0]).trim().toLowerCase();
    if (v) map[v] = true;
  });
  return map;
}

function collectEmails_(body) {
  var list = [];
  if (Array.isArray(body.emails)) list = list.concat(body.emails);
  else if (typeof body.emails === 'string') list = list.concat(body.emails.split(/[\s,;]+/));
  if (body.email) list.push(body.email);
  return list.filter(function (v) { return v != null && String(v).trim() !== ''; });
}

function parseBody_(e) {
  if (!e) return {};
  var contents = e.postData && e.postData.contents;
  if (contents) {
    try {
      var parsed = JSON.parse(contents);
      if (Array.isArray(parsed)) return { emails: parsed }; // bare array also accepted
      if (parsed && typeof parsed === 'object') return parsed;
    } catch (_) {
      // not JSON — fall through to form parameters
    }
  }
  var params = e.parameters || {};
  var out = {};
  Object.keys(params).forEach(function (k) {
    out[k] = params[k].length > 1 ? params[k] : params[k][0];
  });
  if (out.email && Array.isArray(out.email)) {
    out.emails = out.email;
    delete out.email;
  }
  return out;
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(CONFIG.SHEET_NAME) || ss.insertSheet(CONFIG.SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, CONFIG.HEADERS.length).setValues([CONFIG.HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    sheet.getRange('B:B').setNumberFormat('@'); // keep emails as plain text
  }
  return sheet;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
