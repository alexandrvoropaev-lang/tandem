# Tandem Digital

Сайт студии Tandem Digital. Статическая сборка на [Astro](https://astro.build) 7 + Tailwind CSS v4.

## Требования

- Node.js ≥ 22.23.4
- npm

## Установка и запуск

```sh
npm install
npm run dev        # http://localhost:4321
```

## Команды

| Команда                | Что делает                |
| ---------------------- | ------------------------- |
| `npm run dev`          | dev-сервер                |
| `npm run build`        | сборка в `dist/`          |
| `npm run preview`      | локальный просмотр сборки |
| `npm run check`        | `astro check`             |
| `npm run lint`         | ESLint                    |
| `npm run format`       | Prettier                  |
| `npm run format:check` | проверка форматирования   |

## Переменные окружения

Скопируйте `.env.example` в `.env` и заполните при необходимости:

| Переменная               | Контекст       | Назначение                                           |
| ------------------------ | -------------- | ---------------------------------------------------- |
| `PUBLIC_STAGING`         | client         | `true` на тестовом домене — добавляет `noindex`      |
| `DIRECTUS_URL`           | server, secret | адрес Directus (пока пусто — данные из `src/data/*`) |
| `DIRECTUS_TOKEN`         | server, secret | токен чтения Directus                                |
| `DIRECTUS_PREVIEW_TOKEN` | server, secret | токен предпросмотра черновиков                       |

## Структура

```
src/
  pages/         маршруты: index, services, portfolio, articles, contacts, career, privacy, 404
  layouts/       Layout.astro
  components/    sections/, ui/, widgets/
  data/          весь контент (site.ts, menu.ts, footer.ts, ui.ts, pages.ts, career.ts, …)
  lib/           content.ts (доступ к данным), types.ts, directus.ts, media.ts, seo.ts
  styles/        global.css — Tailwind + дизайн-токены
  assets/        images/, videos/ — контентные медиа
public/          favicon-набор, og-image.jpg, robots.txt, .htaccess, icons/
```

Контент правится в `src/data/*.ts`. Компоненты данные из `src/data` не импортируют —
только через `src/lib/content.ts`.

## Деплой

`npm run build` → выгрузить содержимое `dist/` на Apache-хостинг (вместе с
`public/.htaccess`, он копируется в `dist/`). Редиректы, кэш и заголовки — в
`public/.htaccess`. CI (`.github/workflows/ci.yml`) прогоняет `check`, `lint`, `build`.

## Подключение Directus

1. **Env.** Задайте `DIRECTUS_URL`, `DIRECTUS_TOKEN` (токен только на чтение),
   при необходимости `DIRECTUS_PREVIEW_TOKEN`. Переменные — серверные, без `PUBLIC_`.
2. **Коллекции в Directus** (имена совпадают с сущностями `src/data/*`):
   `site_settings`, `menu_items`, `footer`, `ui_labels`, `articles`, `services`,
   `portfolio_categories`, `projects`.
3. **Обязательные поля:** `id`, `slug`, `status` (`published`/`draft`),
   `date_created`, `date_updated`, SEO-поля (`seo_title`, `seo_description`,
   `og_image`) у сущностей с метаданными. Медиа — файлы Directus (`ImageRef`
   с `source: 'directus'`), rich-text — HTML-строка (`content_html`).
4. **Где менять код:** только `src/lib/content.ts` (тело функций) и
   `src/lib/directus.ts`. Сигнатуры функций и типы не меняются, компоненты не трогаем.
   Переключатель источника — по `DIRECTUS_URL` (`isDirectusEnabled()`).
5. **Preview:** `?preview=<DIRECTUS_PREVIEW_TOKEN>` на странице — repository-функции
   запрашивают и черновики; при активном preview страница получает `noindex`.
