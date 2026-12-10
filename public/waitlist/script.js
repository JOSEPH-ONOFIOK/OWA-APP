// Apps Script web app (waitlist-landing/code.gs) that writes emails to the Google Sheet.
const WAITLIST_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbzNU8vckQN4HBAsimNWQvsOn8m0VDVW6LLNxOPBldHfQS10LAdsxfEgpVCxg5uHLA0D/exec";

const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

const form = document.getElementById("waitlist-form");
const input = document.getElementById("email");
const honeypot = document.getElementById("website");
const status = document.getElementById("form-status");
const button = form.querySelector("button[type='submit']");

function setStatus(message, kind) {
  status.textContent = message;
  status.classList.toggle("is-error", kind === "error");
  status.classList.toggle("is-success", kind === "success");
}

input.addEventListener("input", () => {
  if (input.getAttribute("aria-invalid") === "true") {
    input.removeAttribute("aria-invalid");
    setStatus("");
  }
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = input.value.trim().toLowerCase();
  if (!EMAIL_RE.test(email)) {
    input.setAttribute("aria-invalid", "true");
    setStatus("Please enter a valid email address.", "error");
    input.focus();
    return;
  }
  input.removeAttribute("aria-invalid");

  if (!WAITLIST_ENDPOINT) {
    setStatus("The waitlist isn’t connected yet. Please try again soon.", "error");
    console.error("Set WAITLIST_ENDPOINT in script.js to your Apps Script /exec URL.");
    return;
  }

  button.disabled = true;
  button.textContent = "Joining…";
  setStatus("");

  try {
    // text/plain avoids a CORS preflight, which Apps Script can't answer.
    const res = await fetch(WAITLIST_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ email, source: "waitlist-landing", website: honeypot.value }),
    });
    const data = await res.json();

    if (!data.ok) throw new Error(data.error || "Request failed");

    if (data.invalid && data.invalid.length) {
      input.setAttribute("aria-invalid", "true");
      setStatus("Please enter a valid email address.", "error");
    } else if (data.added > 0) {
      form.reset();
      setStatus("You’re on the list! We’ll email you when OWA launches.", "success");
    } else {
      setStatus("You’re already on the list. We’ll be in touch.", "success");
    }
  } catch (err) {
    console.error(err);
    setStatus("Something went wrong. Please try again.", "error");
  } finally {
    button.disabled = false;
    button.textContent = "Join Waitlist";
  }
});
