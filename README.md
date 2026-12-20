# Языковой практикум

[Учебный сайт на GitHub Pages](https://momatsv-wq.github.io/web-analytics-workshop/) подбирает курс от A1 до B2 по результатам 12 вопросов. Форма сохраняет последнюю учебную заявку в текущей вкладке браузера. Для проверки используйте вымышленное имя и адрес student@example.com.

## Яндекс Метрика

Для сайта настроен счётчик № 115234294. [Скрипт](metrika.js) включает Вебвизор, карту кликов, точный учёт отказов, отслеживание переходов по ссылкам и поддержку электронной коммерции через `dataLayer`. Статистика накапливается с момента подключения. Для браузеров с отключённым JavaScript в HTML предусмотрен пиксель `noscript`.

## Настройка целей

В [Метрике](https://metrika.yandex.ru/) откройте «Цели» → «Добавить цель» → «Целевое событие». Задайте условие «совпадает» и один идентификатор из таблицы. Повторите для нужных действий.

| Действие | Идентификатор |
| --- | --- |
| Выбор направления курса | `goal_selected` |
| Нажатие «Пройти тест» в меню | `placement_open` |
| Выбор языка и начало теста | `placement_start` |
| Показ вопроса | `question_view` |
| Ответ на вопрос | `question_answered` |
| Смена языка во время теста | `placement_restart` |
| Получение результата | `placement_complete` |
| Открытие формы | `signup_open` |
| Начало заполнения | `signup_form_started` |
| Сохранение учебной заявки | `signup_complete` |

Для оценки перехода от теста к заявке достаточно трёх целей — `placement_start`, `placement_complete` и `signup_complete`.

## Параметры событий и защита полей

В параметры целей входят язык, направление, номер вопроса, правильность ответа, балл и уровень курса. Значения полей имени и почты исключены из параметров. Форма скрыта от Вебвизора, для полей включена маскировка. В настройках счётчика оставьте отключёнными автоматический сбор контактов [Advanced Matching](https://yandex.ru/support/metrica/ru/general/advanced-matching) и запоминание маскированных контактов.

Скрипт загружает счётчик только на указанном адресе GitHub Pages. Для локальной проверки откройте `index.html` с включённым JavaScript. При блокировке счётчика тест и учебная заявка продолжают работать.

[Инициализация счётчика](https://yandex.ru/support/metrica/ru/code/counter-initialize) · [Настройка целей](https://yandex.ru/support/metrica/ru/general/goal-js-event) · [Метод reachGoal](https://yandex.ru/support/metrica/ru/objects/reachgoal) · [Настройка Вебвизора](https://yandex.ru/support/metrica/ru/webvisor/settings)

Фото на первом экране — Shixart1985, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Middle-aged_businesswoman_typing_on_laptop_at_home_office.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
