# Практикум по веб-аналитике

Статический сайт для GitHub Pages. Публикация из ветки main, каталог / (root).

Маршрут записи: index.html → signup.html → thanks.html. При корректном заполнении форма сохраняет только отметку о завершении в текущей вкладке. Серверное хранилище сайту не требуется.

Основная воронка: просмотр страницы → signup_click → signup_form_view → signup_form_started → signup_complete. Для источника клика есть location: navigation, home_hero, home_bottom или schedule_bottom.

События signup_form_error, signup_submit, faq_open, schedule_click и scroll_depth помогают разобрать поведение. Конверсия signup_complete срабатывает после показа подтверждения и учитывается один раз на отправку. В событиях передаются название страницы и параметры интерфейса. Значения полей формы в события не входят.

Чтобы подключить счётчик, задайте обработчик window.workshopAnalytics(detail) до загрузки site.js. До подключения события доступны локально через workshop:analytics, сайт не пересылает их в сервисы аналитики.
