# Лабораторная работа № 2

Учебная платформа на React. Вариант 1 — Петров Дмитрий Сергеевич. На одной странице собраны главная секция, информация о платформе, партнёры, профиль лектора, три программы по десять тем и тарифы.

## Запуск

Нужны Node.js 24 и доступ к приватному репозиторию.

```bash
git clone https://github.com/Yash1x/react-lab-2.git
cd react-lab-2
npm ci
npm run dev
```

Для проверки кода запустите `npm run lint`, для сборки — `npm run build`.

## Что показать на защите

1. Нажмите «Найти лектора» и откройте программу занятий.
2. Раскройте любую из трёх дисциплин. Темы берутся из массива в `src/data/lecturer.js`.
3. Покажите три тарифа и фото лектора. Портрет загружается из Yandex Object Storage. При ошибке используется локальная копия.

В браузере работают React и React DOM. Vite собирает проект, ESLint проверяет исходный код. Краткий разбор компонентов находится в [EXPLANATION.md](./EXPLANATION.md).

## Материалы

- [Описание задания](https://docs.yandex.ru/view/d/pNUmEZu-LyeWQxh-5bYxwyPegnqahzm72s0qoIz-cKg6bENReHpXNkxSUQ)
- [Учебный макет Figma](https://www.figma.com/design/k7DJhQ8uRtKyCdHZvQgzgV/?node-id=0-1)
- Фото аудитории и логотипы взяты из экспортов того же макета в хранилище [проекта лабораторной № 3](https://github.com/cybersandalya/lab3_edu). Портрет соответствует первой фотографии в описании задания. [Портрет в Yandex Object Storage](https://storage.yandexcloud.net/rpilab2/lecturers/petrov.jpg)
