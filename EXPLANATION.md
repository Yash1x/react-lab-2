# Как устроена лабораторная № 2

1. [main.jsx](./src/main.jsx) запускает React и отображает `App` внутри элемента `root` из HTML.
2. [App.jsx](./src/App.jsx) собирает страницу из секций и компонентов. Ссылка `href="#lecturers"` ведёт к секции с `id="lecturers"`. Переход выполняет браузер.
3. [lecturer.js](./src/data/lecturer.js) хранит ФИО, образование, стаж, степень, дисциплины и тарифы. `App` передаёт эти данные компонентам через props.
4. [CourseCatalog.jsx](./src/components/CourseCatalog.jsx) перебирает дисциплины через `map`. Для каждой дисциплины выводит название и список тем. Открытие и закрытие списка работают через стандартные элементы HTML `details` и `summary`.
5. [LecturerProfile.jsx](./src/components/LecturerProfile.jsx) хранит адрес фотографии в `useState`. Сначала это адрес в Yandex Object Storage. Если загрузка завершится ошибкой, `onError` подставит путь к локальному файлу.
6. [styles.css](./src/styles.css) отвечает за внешний вид. На узком экране сетки перестраиваются в одну колонку через `@media`.
