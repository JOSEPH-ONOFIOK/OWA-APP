// Apps Script web app (waitlist-landing/code.gs) that writes emails to the Google Sheet.
const WAITLIST_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbzNU8vckQN4HBAsimNWQvsOn8m0VDVW6LLNxOPBldHfQS10LAdsxfEgpVCxg5uHLA0D/exec";

const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

const SUCCESS_TEXT = {
  added:
    "You've successfully joined the OWA waitlist. We'll keep you updated with exciting news and launch announcements.",
  existing:
    "You're already on the OWA waitlist. We'll keep you updated with exciting news and launch announcements.",
};

/* ---------- motion helpers ---------- */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- entrance + scroll reveals ---------- */

// Split the headline into words so each can rise in on its own beat.
document.querySelectorAll('[data-reveal="words"]').forEach((el) => {
  const text = el.textContent.trim();
  el.setAttribute("aria-label", text);
  el.textContent = "";
  text.split(/\s+/).forEach((word, i, words) => {
    const span = document.createElement("span");
    span.className = "word";
    span.setAttribute("aria-hidden", "true");
    span.style.setProperty("--w", i);
    span.textContent = word;
    el.append(span);
    if (i < words.length - 1) el.append(" ");
  });
});

function reveal(el, delayMs) {
  el.style.setProperty("--reveal-delay", `${delayMs}ms`);
  // Don't unclip an image that hasn't loaded yet; wait for it.
  if (el.tagName === "IMG" && !el.complete) {
    el.decode().catch(() => {}).finally(() => el.classList.add("is-in"));
  } else {
    el.classList.add("is-in");
  }
}

const revealEls = document.querySelectorAll("[data-reveal]");

function startReveals() {
  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-in"));
    return;
  }
  let firstBatch = true;
  const observer = new IntersectionObserver(
    (entries) => {
      // Elements that arrive together cascade in, top to bottom.
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      const step = firstBatch ? 90 : 70; // the opening sequence breathes a little more
      visible.forEach((entry, i) => {
        reveal(entry.target, Math.min(i, 6) * step);
        observer.unobserve(entry.target);
      });
      if (visible.length) firstBatch = false;
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );
  revealEls.forEach((el) => observer.observe(el));
}

/* ---------- entrance curtain ---------- */

const root = document.documentElement;
root.classList.add("reveal-ready"); // the script is running: turn off the CSS failsafe
const intro = document.querySelector(".intro");

// Timings mirror styles.css: the front curtain starts lifting at 800ms, the
// back layer is gone by ~1.73s. Start the hero while the curtain is clearing.
const INTRO_HERO_AT = 800 + 240;
const INTRO_DONE_AT = 930 + 800 + 60;

if (intro && root.classList.contains("intro-running")) {
  // The CSS timeline started at first paint; this script may run later, so
  // read how far along it is instead of assuming we're at zero.
  const lift = intro
    .querySelector(".intro-front")
    .getAnimations()
    .find((a) => a.animationName === "intro-lift");
  const elapsed = lift && typeof lift.currentTime === "number" ? lift.currentTime : 0;
  setTimeout(startReveals, Math.max(0, INTRO_HERO_AT - elapsed));
  setTimeout(() => {
    intro.remove();
    root.classList.remove("intro-running");
  }, Math.max(0, INTRO_DONE_AT - elapsed));
} else {
  if (intro) intro.remove();
  startReveals();
}

/* ---------- modal ---------- */

const modal = document.getElementById("waitlist-modal");
const formView = modal.querySelector('[data-view="form"]');
const successView = modal.querySelector('[data-view="success"]');
const successText = modal.querySelector(".success-text");
let closeTimer = null;

function playEntering(viewEl) {
  [...viewEl.children].forEach((child, i) => child.style.setProperty("--i", i));
  viewEl.classList.remove("is-entering");
  void viewEl.offsetWidth; // restart the animations
  viewEl.classList.add("is-entering");
}

function showView(view) {
  const next = view === "form" ? formView : successView;
  const switching = modal.open && next.hidden;
  const fromHeight = switching ? modal.getBoundingClientRect().height : 0;

  formView.hidden = view !== "form";
  successView.hidden = view !== "success";
  modal.setAttribute("aria-labelledby", view === "form" ? "modal-title" : "success-title");
  playEntering(next);

  // Morph the panel between the two views' heights instead of jumping.
  if (switching && !reduceMotion.matches) {
    const toHeight = modal.getBoundingClientRect().height;
    modal.style.overflow = "hidden";
    const morph = modal.animate([{ height: `${fromHeight}px` }, { height: `${toHeight}px` }], {
      duration: 420,
      easing: "cubic-bezier(0.77, 0, 0.175, 1)",
    });
    morph.finished.catch(() => {}).finally(() => modal.style.removeProperty("overflow"));
  }
}

function openModal(view) {
  if (view === "form") {
    // Start fresh: drop any error left from a previous attempt.
    const status = modal.querySelector(".modal-status");
    status.textContent = "";
    status.className = "form-status modal-status";
    document.getElementById("modal-email").removeAttribute("aria-invalid");
  }
  // Reopening mid-exit: cancel the exit.
  clearTimeout(closeTimer);
  modal.classList.remove("is-closing");

  showView(view);
  if (!modal.open) {
    modal.showModal();
    document.documentElement.classList.add("modal-open");
  }
  if (view === "form") document.getElementById("modal-email").focus();
  else modal.querySelector("[data-close-modal]").focus();
}

function finishClose() {
  clearTimeout(closeTimer);
  modal.classList.remove("is-closing");
  if (modal.open) modal.close();
}

function closeModal() {
  if (!modal.open || modal.classList.contains("is-closing")) return;
  modal.classList.add("is-closing");
  // Close when the exit animation ends (timer is a safety net).
  closeTimer = setTimeout(finishClose, 260);
}

modal.addEventListener("animationend", (event) => {
  if (event.target === modal && modal.classList.contains("is-closing")) finishClose();
});

modal.addEventListener("close", () => {
  // Also covers the browser closing the dialog directly (it may skip "cancel").
  clearTimeout(closeTimer);
  modal.classList.remove("is-closing");
  document.documentElement.classList.remove("modal-open");
});

// Esc: run the exit animation instead of vanishing.
modal.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeModal();
});

// Click on the backdrop (outside the panel) closes the modal.
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

modal.querySelector("[data-close-modal]").addEventListener("click", closeModal);

document.querySelectorAll("[data-open-waitlist]").forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    openModal("form");
  });
});

function showSuccess(alreadyJoined) {
  successText.textContent = alreadyJoined ? SUCCESS_TEXT.existing : SUCCESS_TEXT.added;
  openModal("success");
}

/* ---------- live waitlist count ---------- */

const COUNT_POLL_MS = 15000;
const countBadges = document.querySelectorAll("[data-live-count]");
const numberFormat = new Intl.NumberFormat("en");
let shownCount = null;
let countFrame = 0;
let pollTimer = null;

function renderCount(value) {
  const n = Math.round(value);
  countBadges.forEach((badge) => {
    badge.querySelector(".live-num").textContent = numberFormat.format(n);
    badge.querySelector(".live-label").textContent =
      n === 1 ? "person has joined the waitlist" : "people have joined the waitlist";
  });
}

function setLiveCount(next) {
  if (!Number.isFinite(next) || next < 0) return;
  // Nothing to brag about yet: keep the badge hidden at zero.
  if (next === 0) return;

  const first = shownCount === null;
  const from = first ? Math.max(0, Math.round(next * 0.6)) : shownCount;
  if (!first && next === shownCount) return;
  const grew = !first && next > shownCount;
  shownCount = next;
  countBadges.forEach((badge) => (badge.hidden = false));

  cancelAnimationFrame(countFrame);
  if (reduceMotion.matches || from === next) {
    renderCount(next);
  } else {
    // Count up with a strong ease-out so it lands softly on the real number.
    const duration = first ? 1400 : 700;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      renderCount(from + (next - from) * eased);
      if (t < 1) countFrame = requestAnimationFrame(tick);
    };
    countFrame = requestAnimationFrame(tick);
  }

  if (grew) {
    countBadges.forEach((badge) => {
      const num = badge.querySelector(".live-num");
      num.classList.remove("is-bumped");
      void num.offsetWidth;
      num.classList.add("is-bumped");
    });
  }
}

async function refreshCount() {
  try {
    const res = await fetch(`${WAITLIST_ENDPOINT}?action=count`, { cache: "no-store" });
    const data = await res.json();
    if (data.ok && typeof data.count === "number") setLiveCount(data.count);
  } catch {
    // Offline or endpoint without a count: keep whatever is showing.
  }
}

function schedulePoll() {
  clearTimeout(pollTimer);
  if (document.visibilityState === "visible") {
    pollTimer = setTimeout(async () => {
      await refreshCount();
      schedulePoll();
    }, COUNT_POLL_MS);
  }
}

// Poll only while the tab is visible; catch up straight away when it comes back.
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") refreshCount();
  schedulePoll();
});

if (countBadges.length) {
  refreshCount();
  schedulePoll();
}

/* ---------- forms ---------- */

async function submitEmail(email, source, honeypotValue) {
  // text/plain avoids a CORS preflight, which Apps Script can't answer.
  const res = await fetch(WAITLIST_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ email, source, website: honeypotValue }),
  });
  const data = await res.json();
  if (!data.ok) throw new Error(data.error || "Request failed");
  return data;
}

function wireForm(form, source) {
  const input = form.querySelector('input[type="email"]');
  const honeypot = form.querySelector('input[name="website"]');
  const status = form.querySelector(".form-status");
  const button = form.querySelector('button[type="submit"]');
  const buttonLabel = button.textContent;

  function setStatus(message, kind) {
    status.textContent = message;
    status.classList.toggle("is-error", kind === "error");
    status.classList.toggle("is-success", kind === "success");
  }

  function markInvalid() {
    input.setAttribute("aria-invalid", "true");
    setStatus("Please enter a valid email address.", "error");
    input.focus();
  }

  input.addEventListener("input", () => {
    if (input.getAttribute("aria-invalid") === "true") {
      input.removeAttribute("aria-invalid");
      setStatus("");
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (button.disabled) return;

    const email = input.value.trim().toLowerCase();
    if (!EMAIL_RE.test(email)) {
      markInvalid();
      return;
    }
    input.removeAttribute("aria-invalid");

    button.disabled = true;
    button.textContent = "Joining…";
    setStatus("");

    try {
      const data = await submitEmail(email, source, honeypot ? honeypot.value : "");
      if (data.invalid && data.invalid.length) {
        markInvalid();
        return;
      }
      form.reset();
      if (typeof data.count === "number") setLiveCount(data.count);
      showSuccess(data.added === 0);
    } catch (err) {
      console.error(err);
      setStatus("Something went wrong. Please try again.", "error");
    } finally {
      button.disabled = false;
      button.textContent = buttonLabel;
    }
  });
}

wireForm(document.getElementById("waitlist-form"), "waitlist-landing");
wireForm(document.getElementById("modal-form"), "waitlist-modal");
