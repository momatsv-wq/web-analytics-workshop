# Языковой практикум

Статический сайт для GitHub Pages. Публикация из ветки main, каталог / (root).

Маршрут записи: index.html → signup.html → thanks.html. При корректном заполнении форма сохраняет только отметку о завершении в текущей вкладке. Серверное хранилище сайту не требуется.

Сайт предлагает три курса, мини-тест по английскому и разговорные карточки.

Основная воронка: просмотр страницы → signup_click → signup_form_view → signup_form_started → signup_complete. Место клика передаётся как location, выбранный язык — как course.

События exercise_started, exercise_checked, exercise_reset, phrases_language, phrase_revealed и phrase_next фиксируют работу с тестом и карточками.

События signup_form_error, signup_submit, faq_open, schedule_click и scroll_depth помогают разобрать поведение. Конверсия signup_complete срабатывает после показа подтверждения и учитывается один раз на отправку. В событиях передаются название страницы и параметры интерфейса. Значения полей формы в события не входят.

Чтобы подключить счётчик, задайте обработчик window.workshopAnalytics(detail) до загрузки site.js. До подключения события доступны локально через workshop:analytics, сайт не пересылает их в сервисы аналитики.

Фотография ноутбука и кофе — Lauren Mancke, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Laptop_and_coffee_on_a_desk.jpg), CC0.
