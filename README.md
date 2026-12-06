# Лабораторная работа № 2 — учебная платформа на React

Вариант 1 — Петров Дмитрий Сергеевич. Одностраничный сайт: главная секция, «О нас», партнёры, профиль лектора, программа из трёх дисциплин по десять тем и тарифы.

## Стек

| Инструмент | Версия |
| --- | --- |
| Node.js | 24 (проверено на 24.20) |
| React, React DOM | 19.3 |
| Vite, @vitejs/plugin-react | 8.3, 6.1 |
| ESLint, плагины react-hooks и react-refresh | 10 |

Роутера и UI-библиотек нет, стили написаны на обычном CSS.

## Установка и запуск

```bash
git clone https://github.com/Yash1x/react-lab-2.git
cd react-lab-2
npm ci
npm run dev
```

Сайт откроется по адресу из терминала, обычно http://localhost:5173.

| Команда | Что делает |
| --- | --- |
| `npm run lint` | проверка кода ESLint |
| `npm run build` | сборка в папку `dist` |
| `npm run preview` | просмотр готовой сборки |

## Структура

```
index.html                  корневой элемент <div id="root">
src/
  main.jsx                  точка входа, рендер App в #root
  App.jsx                   шапка с меню, секции, тарифы, подвал
  components/
    LecturerProfile.jsx     профиль лектора: фото, образование, стаж, степень
    CourseCatalog.jsx       программа лекций на details/summary
  data/
    lecturer.js             все данные лектора
  assets/                   фото аудитории, портрет, логотипы партнёров
  styles.css                все стили, адаптив через @media
```

## Где лежат данные

Все данные находятся в `src/data/lecturer.js` в объекте `lecturer`:

- `name`, `education`, `experience`, `degree` — ФИО, образование, стаж, учёная степень;
- `courses` — дисциплины: `title`, `description`, `topics` (10 тем);
- `tariffs` — тарифы: `title`, `price`.

`App.jsx` импортирует объект и передаёт его компонентам через props. Портрет сначала загружается из Yandex Object Storage. При ошибке `onError` подставляет локальный файл `src/assets/petrov.jpg`.

## Навигация и роутинг

React Router не используется, сайт одностраничный. Меню описано массивом `navigation` в `App.jsx`. Пункты меню — якоря `#home`, `#partners`, `#about`, `#lecturers`. Кнопки «Найти лектора» и «Посмотреть программу» ведут на `#lecturers` и `#program`. Каждый якорь совпадает с `id` секции, прокрутку выполняет браузер.

Чтобы добавить пункт меню, задайте секции `id` и добавьте запись в `navigation`.

## Как предложить изменения

1. Сделайте форк репозитория и склонируйте свой форк.
2. Создайте ветку: `git checkout -b feature/название`.
3. Перед отправкой проверьте, что `npm run lint` и `npm run build` проходят без ошибок.
4. Откройте Pull Request в ветку `main` этого репозитория.

Разбор компонентов — в [EXPLANATION.md](./EXPLANATION.md).

## Материалы

- [Описание задания](https://docs.yandex.ru/view/d/pNUmEZu-LyeWQxh-5bYxwyPegnqahzm72s0qoIz-cKg6bENReHpXNkxSUQ)
- [Учебный макет Figma](https://www.figma.com/design/k7DJhQ8uRtKyCdHZvQgzgV/?node-id=0-1)
- Фото аудитории и логотипы взяты из экспортов макета в [проекте лабораторной № 3](https://github.com/cybersandalya/lab3_edu). [Портрет в Yandex Object Storage](https://storage.yandexcloud.net/rpilab2/lecturers/petrov.jpg)
