"use strict";

(() => {
  const COUNTER_ID = 115234294;
  if (location.origin !== "https://momatsv-wq.github.io" ||
      !location.pathname.startsWith("/web-analytics-workshop/")) return;

  // Код счётчика Яндекс Метрики. Повторное подключение не создаёт лишний просмотр.
  const tagUrl = "https://mc.yandex.ru/metrika/tag.js?id=115234294";
  if (Array.from(document.scripts).some(script => script.src === tagUrl)) return;

  const events = new Set([
    "goal_selected", "placement_open", "placement_start", "placement_restart",
    "question_view", "question_answered", "placement_complete",
    "signup_open", "signup_form_started", "signup_complete"
  ]);
  let enabled = true;
  function send(...args) {
    if (!enabled) return;
    try {
      window.ym(COUNTER_ID, ...args);
    } catch {
      enabled = false;
    }
  }

  // Очередь сохраняет события до загрузки библиотеки.
  window.ym = window.ym || function () {
    (window.ym.a = window.ym.a || []).push(arguments);
  };
  window.ym.l = Date.now();
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = tagUrl;
  tag.onerror = () => { enabled = false; };
  document.head.appendChild(tag);
  send("init", {
    ssr: true,
    webvisor: true,
    clickmap: true,
    ecommerce: "dataLayer",
    referrer: document.referrer,
    url: location.href,
    accurateTrackBounce: true,
    trackLinks: true
  });

  window.workshopAnalytics = (detail) => {
    if (!events.has(detail?.name)) return;
    // В параметры попадают только учебные категории и результаты теста.
    const params = {};
    if (["en", "es", "de"].includes(detail.language)) params.language = detail.language;
    if (["travel", "work", "conversation"].includes(detail.goal)) params.goal = detail.goal;
    if (["A1", "A2", "B1", "B2"].includes(detail.level)) params.level = detail.level;
    if (Number.isInteger(detail.position) && detail.position >= 1 && detail.position <= 12) {
      params.position = detail.position;
    }
    if (Number.isInteger(detail.score) && detail.score >= 0 && detail.score <= 12) {
      params.score = detail.score;
    }
    if (typeof detail.correct === "boolean") params.correct = Number(detail.correct);
    send("reachGoal", detail.name, params);
  };
})();
