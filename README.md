# Языковой практикум

Статический сайт для GitHub Pages. Публикация из основной ветки и корневой папки.

На одной странице: выбор языка, 12 письменных вопросов, рекомендация курса и учебная заявка. Рекомендация требует не менее двух верных ответов в каждом нижележащем блоке из трёх вопросов. Максимальная рекомендация — B2. Это экспресс-подбор курса; устная речь и аудирование не оцениваются.

Форма сохраняет только последнюю заявку в sessionStorage текущей вкладки. Серверной отправки нет.

События для аналитики: goal_selected, placement_open, placement_start, question_view, question_answered, placement_restart, placement_complete, signup_open, signup_form_started, signup_complete. В старте, результате и заявке учитывается выбранное направление, если пользователь его указал. Для шагов теста передаются язык и номер вопроса. Имя и email в события не входят. Для подключения счётчика задайте обработчик window.workshopAnalytics(detail) до загрузки site.js.

Фотография на первом экране — Shixart1985, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Middle-aged_businesswoman_typing_on_laptop_at_home_office.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
