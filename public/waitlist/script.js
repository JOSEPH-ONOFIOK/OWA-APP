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

/* ---------- modal ---------- */

const modal = document.getElementById("waitlist-modal");
const formView = modal.querySelector('[data-view="form"]');
const successView = modal.querySelector('[data-view="success"]');
const successText = modal.querySelector(".success-text");
function showView(view) {
  formView.hidden = view !== "form";
  successView.hidden = view !== "success";
  modal.setAttribute("aria-labelledby", view === "form" ? "modal-title" : "success-title");
}

function openModal(view) {
  if (view === "form") {
    // Start fresh: drop any error left from a previous attempt.
    const status = modal.querySelector(".modal-status");
    status.textContent = "";
    status.className = "form-status modal-status";
    document.getElementById("modal-email").removeAttribute("aria-invalid");
  }
  showView(view);
  if (!modal.open) {
    modal.showModal();
    document.documentElement.classList.add("modal-open");
  }
  if (view === "form") document.getElementById("modal-email").focus();
  else modal.querySelector("[data-close-modal]").focus();
}

function closeModal() {
  modal.close();
}

modal.addEventListener("close", () => {
  document.documentElement.classList.remove("modal-open");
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
