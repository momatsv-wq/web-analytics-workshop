"use strict";

const ui = Object.fromEntries([...document.querySelectorAll("[id]")].map((element) => [element.id, element]));
const languageNames = { en: "Английский", es: "Испанский", de: "Немецкий" };
const levels = ["A1", "A2", "B1", "B2"];
const courseDescriptions = [
  "Начните с базовых фраз и коротких диалогов: знакомство, кафе и город.",
  "Потренируйте повседневные диалоги, поездки и разговор о планах.",
  "Развивайте связную речь, переписку и умение обсуждать знакомые темы.",
  "Работайте с более сложными текстами, аргументацией и разговорной практикой.",
];
const goals = {
  travel: { label: "Поездки", description: "Практика для аэропорта, отеля, кафе и городского транспорта." },
  work: { label: "Работа", description: "Рабочая переписка, встречи и разговор о профессиональном опыте." },
  conversation: { label: "Общение", description: "Диалоги о повседневных делах, увлечениях и планах." },
};
const draftKey = "language-workshop-application";

let language;
let step = 0;
let answers = [];
let recommendation;
let goal;

function track(name, attributes = {}) {
  const detail = { name, ...attributes };
  document.dispatchEvent(new CustomEvent("workshop:analytics", { detail }));
  window.workshopAnalytics?.(detail);
}

function show(panel) {
  ui.assessment.hidden = !panel;
  for (const id of ["quiz-panel", "result-panel"]) {
    ui[id].hidden = id !== panel;
  }
}

function showQuestion() {
  const [prompt, options] = placementQuestions[language][step];
  updateQuizLanguage();
  ui["quiz-progress"].textContent = `Вопрос ${step + 1} из ${placementQuestions[language].length}`;
  ui["quiz-meter"].value = step + 1;
  ui["question-title"].textContent = `Вопрос ${step + 1}`;
  ui["question-prompt"].textContent = prompt;
  ui["question-options"].replaceChildren(...options.map((option, index) => {
    const label = document.createElement("label");
    label.className = "option";
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = String(index);
    radio.required = true;
    const text = document.createElement("span");
    text.textContent = option;
    label.append(radio, text);
    return label;
  }));
  const isLast = step === placementQuestions[language].length - 1;
  ui["next-question"].textContent = isLast ? "Узнать результат" : "Дальше";
  ui["question-title"].focus();
  track("question_view", { language, position: step + 1 });
}

function updateQuizLanguage() {
  ui["quiz-language"].textContent = goal
    ? `${languageNames[language]} · ${goals[goal].label}`
    : languageNames[language];
}

function startTest(selected) {
  language = selected;
  answers = [];
  step = 0;
  recommendation = null;
  show("quiz-panel");
  track("placement_start", goal ? { language, goal } : { language });
  showQuestion();
}

function resetTest() {
  show();
  ui["picker-title"].focus();
}

function recommendCourse(correct) {
  let index = 0;
  for (let band = 0; band < levels.length - 1; band++) {
    const start = band * 3;
    if (correct.slice(start, start + 3).filter(Boolean).length < 2) break;
    index = band + 1;
  }
  return index;
}

function describeCourse(index) {
  recommendation = { language, level: levels[index], ...(goal ? { goal } : {}) };
  const course = `${languageNames[language]} · ${recommendation.level}`;
  ui["result-title"].textContent = `Вам подойдёт курс «${course}»`;
  ui["result-description"].textContent = goal
    ? `${courseDescriptions[index]} ${goals[goal].description}`
    : courseDescriptions[index];
  ui["lead-course"].textContent = goal ? `${course} · ${goals[goal].label}` : course;
}

function finishTest() {
  describeCourse(recommendCourse(answers));
  const score = answers.filter(Boolean).length;
  ui["result-score"].textContent = `Верных ответов: ${score} из ${answers.length}`;
  ui["lead-form"].reset();
  delete ui["lead-form"].dataset.started;
  ui["lead-name"].setCustomValidity("");
  ui["lead-form"].hidden = false;
  ui["lead-message"].textContent = "";
  ui["lead-panel"].hidden = true;
  ui["open-lead"].hidden = false;
  show("result-panel");
  ui["result-title"].focus();
  track("placement_complete", { ...recommendation, score });
}

for (const button of document.querySelectorAll("[data-language]")) {
  button.addEventListener("click", () => startTest(button.dataset.language));
}
const goalButtons = document.querySelectorAll("[data-goal]");
for (const button of goalButtons) {
  button.addEventListener("click", () => {
    goal = button.dataset.goal;
    for (const choice of goalButtons) {
      choice.setAttribute("aria-pressed", String(choice === button));
    }
    ui["chosen-goal"].textContent = `Выбрано направление «${goals[goal].label}».`;
    ui["chosen-goal"].hidden = false;
    track("goal_selected", { goal });
    if (!ui["quiz-panel"].hidden) {
      updateQuizLanguage();
      ui["question-title"].focus();
    } else if (!ui["result-panel"].hidden) {
      describeCourse(levels.indexOf(recommendation.level));
      ui["result-title"].focus();
    } else {
      ui["picker-title"].focus();
    }
  });
}

ui["placement-link"].addEventListener("click", () => track("placement_open"));
ui["levels-link"].addEventListener("click", () => { ui["course-levels"].open = true; });
ui["quit-test"].addEventListener("click", () => {
  track("placement_restart", { language, position: step + 1 });
  resetTest();
});
ui["restart-test"].addEventListener("click", resetTest);

ui["quiz-form"].addEventListener("submit", (event) => {
  event.preventDefault();
  const choice = new FormData(event.currentTarget).get("answer");
  if (choice === null) return;
  const correct = Number(choice) === placementQuestions[language][step][2];
  answers.push(correct);
  track("question_answered", { language, position: step + 1, correct });
  step++;
  if (step === placementQuestions[language].length) finishTest();
  else showQuestion();
});

ui["open-lead"].addEventListener("click", () => {
  ui["lead-panel"].hidden = false;
  ui["open-lead"].hidden = true;
  ui["lead-name"].focus();
  track("signup_open", recommendation);
});

const nameInput = ui["lead-name"];
nameInput.addEventListener("input", () => nameInput.setCustomValidity(""));

ui["lead-form"].addEventListener("focusin", () => {
  if (ui["lead-form"].dataset.started !== language + recommendation.level) {
    ui["lead-form"].dataset.started = language + recommendation.level;
    track("signup_form_started", recommendation);
  }
});

ui["lead-form"].addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (!name) {
    nameInput.setCustomValidity("Введите имя.");
    nameInput.reportValidity();
    return;
  }
  const email = ui["lead-email"].value.trim();
  try {
    sessionStorage.setItem(draftKey, JSON.stringify({ ...recommendation, name, email }));
  } catch {
    ui["lead-message"].textContent = "Не удалось сохранить заявку. Проверьте, разрешено ли браузеру хранить данные вкладки.";
    return;
  }
  ui["lead-form"].reset();
  ui["lead-form"].hidden = true;
  ui["lead-message"].textContent = "Учебная заявка сохранена в этой вкладке.";
  ui["lead-message"].focus();
  track("signup_complete", recommendation);
});
