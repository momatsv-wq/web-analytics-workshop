"use strict";

const storageKey = "web-analytics-workshop-confirmed";

function track(name, attributes = {}) {
  const detail = { name, page: document.body.dataset.page, ...attributes };
  document.dispatchEvent(new CustomEvent("workshop:analytics", { detail }));
  window.workshopAnalytics?.(detail);
}

for (const link of document.querySelectorAll("[data-event]")) {
  link.addEventListener("click", () => track(link.dataset.event, { location: link.dataset.location }));
}

for (const item of document.querySelectorAll("details[data-topic]")) {
  item.addEventListener("toggle", () => {
    if (item.open) track("faq_open", { topic: item.dataset.topic });
  });
}

if (["home", "schedule"].includes(document.body.dataset.page)) {
  const remaining = new Set([25, 50, 75, 100]);
  window.addEventListener("scroll", () => {
    const height = document.documentElement.scrollHeight - window.innerHeight;
    if (height <= 0) return;
    for (const percent of remaining) {
      if (window.scrollY + 1 >= height * percent / 100) {
        remaining.delete(percent);
        track("scroll_depth", { percent });
      }
    }
  }, { passive: true });
}

const form = document.getElementById("signup");
if (form) {
  track("signup_form_view");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const submitError = document.getElementById("submit-error");

  function validate(input, valid) {
    input.setAttribute("aria-invalid", String(!valid));
    document.getElementById(input.id + "-error").hidden = valid;
    return valid;
  }

  form.addEventListener("focusin", () => track("signup_form_started"), { once: true });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    submitError.hidden = true;
    const validName = validate(nameInput, Boolean(nameInput.value.trim()));
    const email = emailInput.value.trim().toLowerCase();
    const validEmail = validate(emailInput, emailInput.validity.valid && /^[^@\s]+@example\.com$/.test(email));
    if (!validName || !validEmail) {
      track("signup_form_error", { field: validName ? "email" : "name" });
      (validName ? emailInput : nameInput).focus();
      return;
    }
    try {
      sessionStorage.setItem(storageKey, "1");
    } catch {
      submitError.hidden = false;
      return;
    }
    track("signup_submit");
    window.location.assign(form.action);
  });
}

const confirmation = document.getElementById("confirmation");
if (confirmation) {
  let confirmed = false;
  try {
    const state = sessionStorage.getItem(storageKey);
    confirmed = state === "1" || state === "shown";
    if (state === "1") {
      sessionStorage.setItem(storageKey, "shown");
      track("signup_complete");
    }
  } catch {
    // The form remains available if the browser blocks storage.
  }
  if (confirmed) {
    confirmation.textContent = "Учебная заявка сохранена в этой вкладке.";
    const back = document.getElementById("return-link");
    back.textContent = "На главную";
    back.href = "index.html";
  } else {
    confirmation.textContent = "В этой вкладке ещё нет учебной заявки.";
  }
}
