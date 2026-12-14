"use strict";

const storageKey = "web-analytics-workshop-confirmed";

function track(name, attributes = {}) {
  const detail = { name, page: document.body.dataset.page, ...attributes };
  document.dispatchEvent(new CustomEvent("workshop:analytics", { detail }));
  window.workshopAnalytics?.(detail);
}

for (const link of document.querySelectorAll("[data-event]")) {
  link.addEventListener("click", () => track(link.dataset.event, { location: link.dataset.location, course: link.dataset.course }));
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

const exercise = document.getElementById("exercise-form");
if (exercise) {
  const keys = {
    q1: ["drinks", "С she в Present Simple к drink добавляется -s."],
    q2: ["Can I have the bill, please?", "The bill — счёт в ресторане."],
    q3: ["went", "С yesterday нужен Past Simple. Прошедшая форма go — went."],
    q4: ["any", "В этом отрицательном предложении используется any."],
  };
  const feedback = document.getElementById("exercise-feedback");
  exercise.addEventListener("focusin", () => track("exercise_started"), { once: true });
  exercise.addEventListener("submit", (event) => {
    event.preventDefault();
    let score = 0;
    for (const [question, [expected, explanation]] of Object.entries(keys)) {
      const correct = exercise.elements.namedItem(question).value === expected;
      const note = document.getElementById("note-" + question);
      note.textContent = (correct ? "Верно. " : "Правильный ответ: " + expected + ". ") + explanation;
      note.hidden = false;
      if (correct) score++;
    }
    feedback.textContent = `Результат: ${score} из ${Object.keys(keys).length}.`;
    track("exercise_checked", { score });
  });
  exercise.addEventListener("reset", () => {
    feedback.textContent = "";
    for (const question of Object.keys(keys)) document.getElementById("note-" + question).hidden = true;
    track("exercise_reset");
  });
}

const phraseLanguage = document.getElementById("phrase-language");
if (phraseLanguage) {
  const cards = {
    en: [["Nice to meet you.", "Приятно познакомиться."], ["Could you help me?", "Вы могли бы мне помочь?"], ["How much is it?", "Сколько это стоит?"]],
    es: [["Mucho gusto.", "Приятно познакомиться."], ["¿Dónde está la estación?", "Где находится вокзал?"], ["La cuenta, por favor.", "Счёт, пожалуйста."]],
    de: [["Freut mich.", "Приятно познакомиться."], ["Wo ist der Bahnhof?", "Где находится вокзал?"], ["Wie viel kostet das?", "Сколько это стоит?"]],
  };
  const phrase = document.getElementById("phrase-text");
  const translation = document.getElementById("phrase-translation");
  const position = document.getElementById("phrase-position");
  const reveal = document.getElementById("phrase-reveal");
  let index = 0;
  function showCard() {
    const language = phraseLanguage.value;
    const [text, answer] = cards[language][index];
    phrase.lang = language;
    phrase.textContent = text;
    translation.textContent = answer;
    translation.hidden = true;
    reveal.disabled = false;
    reveal.setAttribute("aria-expanded", "false");
    position.textContent = `Карточка ${index + 1} из ${cards[language].length}`;
  }
  phraseLanguage.addEventListener("change", () => {
    index = 0;
    showCard();
    track("phrases_language", { language: phraseLanguage.value });
  });
  reveal.addEventListener("click", () => {
    translation.hidden = false;
    reveal.setAttribute("aria-expanded", "true");
    track("phrase_revealed", { language: phraseLanguage.value, card: index + 1 });
  });
  document.getElementById("phrase-next").addEventListener("click", () => {
    index = (index + 1) % cards[phraseLanguage.value].length;
    showCard();
    track("phrase_next", { language: phraseLanguage.value, card: index + 1 });
  });
  showCard();
}

const form = document.getElementById("signup");
if (form) {
  track("signup_form_view");
  const courseInput = document.getElementById("course");
  const requestedCourse = new URLSearchParams(window.location.search).get("course");
  if (["en", "es", "de"].includes(requestedCourse)) courseInput.value = requestedCourse;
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
    const validCourse = validate(courseInput, ["en", "es", "de"].includes(courseInput.value));
    const validName = validate(nameInput, Boolean(nameInput.value.trim()));
    const email = emailInput.value.trim().toLowerCase();
    const validEmail = validate(emailInput, emailInput.validity.valid && /^[^@\s]+@example\.com$/.test(email));
    if (!validCourse || !validName || !validEmail) {
      const firstInvalid = !validCourse ? courseInput : (!validName ? nameInput : emailInput);
      track("signup_form_error", { field: firstInvalid.id });
      firstInvalid.focus();
      return;
    }
    try {
      sessionStorage.setItem(storageKey, "1");
    } catch {
      submitError.hidden = false;
      return;
    }
    track("signup_submit", { course: courseInput.value });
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
