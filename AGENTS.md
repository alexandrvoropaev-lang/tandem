# AGENTS.md — Tandem Digital

## Проект

Статический сайт студии Tandem Digital на Astro. Контент лежит в `src/data/*.ts`,
доступ к данным — только через `src/lib/content.ts` (repository-слой).

## Текущее состояние

Статус на 2026-12-23: весь статический сайт собран на локальных данных-заглушках. Ниже — что уже есть,
чтобы не переделывать сделанное. Проверять актуальность — по самим файлам, этот список не обновляется
автоматически.

**Готово:**

- Главная: `Intro` → `Services` → `PortfolioPreview` → `Awards` (`src/pages/index.astro`).
- Страницы: `/services/`, `/services/[slug]/`, `/portfolio/`, `/portfolio/[slug]/` (категория и проект
  в одном маршруте), `/articles/`, `/articles/[slug]/`, `/contacts/`, `/career/`, `/privacy/`, `404.astro`.
- Виджеты: `Header` (тёмная тема на главной, скрытие при скролле), `MobileMenu` (`<dialog>`), `Footer`,
  `CookieBanner` (`localStorage`, событие `cookie-consent`).
- UI: `Media`, `RichText`, `SocialLinks`, `Breadcrumbs`, `PageHeader`, `ProjectCard`, `ServiceCard`,
  `CategoryFilter`, `ArticleCard`.
- SEO и мета: `Layout` (head, OG, JSON-LD `organizationJsonLd`), `breadcrumbJsonLd`, `articleJsonLd`,
  `seo.ts`, `robots.txt`, `sitemap` (`@astrojs/sitemap`, `/privacy/` исключён), favicon-набор.
- Скрипты: `reveal.ts` (появление `[data-reveal]`), `Intro.astro` (видео + раскрытие текста),
  `Header`/`MobileMenu` (шторка меню, `aria-expanded`).
- Каталоги `src/data/*` заполнены заглушками `[ЗАПОЛНИТЬ: …]` (реальные тексты вносит владелец).

**Ещё не сделано (из раздела «Планы»):**

- Подключение Directus: `content.ts` пока читает `src/data/*`; `directus.ts` и env-переменные есть,
  переключение на API не сделано.
- Аналитика по согласию на cookies и SSR-адаптер — не подключены. CI уже есть:
  `.github/workflows/ci.yml` (`npm ci` → `check` → `lint` → `build` + проверка, что в репозитории нет архивов).
- Реальные тексты/медиа вместо заглушек `[ЗАПОЛНИТЬ]`.

## Стек

- Astro 7, `output: 'static'`, `trailingSlash: 'always'`, `prefetch: true` (`astro.config.mjs`)
- TypeScript strict (`tsconfig.json` → `astro/tsconfigs/strict`)
- Tailwind CSS v4: `@theme` в `src/styles/global.css`, плагин `@tailwindcss/vite`
- `@astrojs/sitemap`, `@astrojs/partytown`
- `astro:env`: `PUBLIC_STAGING` (client), `DIRECTUS_URL`, `DIRECTUS_TOKEN`,
  `DIRECTUS_PREVIEW_TOKEN` (server, secret)
- Шрифты: `@fontsource/source-sans-pro` (400, 600, 700)
- `sanitize-html` — санитайз в `<RichText>`
- Линт: `eslint` + `eslint-plugin-astro` + `typescript-eslint`; формат: `prettier` + `prettier-plugin-astro`

## Команды

| Команда                | Что делает                                  |
| ---------------------- | ------------------------------------------- |
| `npm run dev`          | dev-сервер на `http://localhost:4321`       |
| `npm run build`        | статическая сборка в `dist/`                |
| `npm run preview`      | локальный просмотр `dist/`                  |
| `npm run check`        | `astro check` (типы + диагностика `.astro`) |
| `npm run lint`         | `eslint .`                                  |
| `npm run format`       | `prettier --write .`                        |
| `npm run format:check` | проверка форматирования                     |

После каждого шага: `npm run check` и `npm run build` должны быть без ошибок.

## Структура

```
src/
  pages/             маршруты: index.astro, services/, portfolio/, articles/, contacts/, career/, privacy/, 404.astro
  layouts/           Layout.astro — head, Header, Footer, CookieBanner
  components/
    sections/        Intro, Services, PortfolioPreview, Awards — секции главной
    ui/              Media, RichText, SocialLinks, Breadcrumbs, PageHeader,
                     ProjectCard, ServiceCard, CategoryFilter, ArticleCard
    widgets/         Header, MobileMenu, Footer, CookieBanner
  data/              ВЕСЬ контент: site.ts, menu.ts, footer.ts, ui.ts, intro.ts,
                     home.ts, awards.ts, pages.ts, career.ts, articles.ts, services.ts, portfolio.ts
  lib/               types.ts, content.ts, directus.ts, media.ts, seo.ts, routes.ts
  scripts/           клиентские скрипты (reveal.ts)
  styles/            global.css (Tailwind + токены)
  assets/            images/, videos/ — контентные медиа (astro:assets)
public/              favicon-набор, og-image.jpg, robots.txt, .htaccess, icons/
```

## Данные и Directus-ready (обязательно)

- Компоненты и страницы **никогда** не импортируют `src/data/*` и `astro:content` —
  только функции из `src/lib/content.ts`.
- Типы — только из `src/lib/types.ts`; поля — snake_case, как в будущей схеме Directus.
- Картинки — только через `<Media>` и `ImageRef`; rich-text — только через `<RichText>`;
  связи — `string[]` слагов.
- `DIRECTUS_*` — только серверные env, без префикса `PUBLIC_`.
- Прямой доступ к Directus — только из `src/lib/content.ts` (клиент — `src/lib/directus.ts`).
- Тексты и подписи интерфейса — в `src/data/*` (в т.ч. `ui.ts`), не в разметке.

## Дизайн-токены

Перенесены из старого сайта (`:root` в его `styles.min.css`) в `@theme` (`global.css`):

- фон `--color-bg: #f0edf2`, текст `--color-fg: #13131d`
- тёмные секции `--color-dark: #13131d`, `--color-dark-blue: #1a1a27`
- акцент `--color-accent: #ec5a64`, hover `--color-accent-hover: #f27a82`
- линии `--color-line`, приглушённый текст `--color-muted`
- брейкпоинты: `xs` 500, `sm` 560, `md` 969, `lg` 1299, `xl` 1600
- база: 17px, вес 300, `line-height: 1.667`

Без inline-стилей, `!important` и произвольных пикселей вместо токенов.

## Скрипты и интерактив

- Клиентский JS — в `<script>` внутри `.astro`-компонентов; один компонент — один скрипт.
- Подписка на `astro:page-load`, защита от повторной инициализации через `dataset.ready`.
- `SiteMenu` — шторка-меню с дымом (`@bijection/smoke`): роль `dialog`, `aria-modal`, `inert` у закрытой
  панели; Esc, focus-trap и блокировка скролла (`html.menu-open`) — в скрипте компонента; кнопка в `Header`
  управляет через `aria-expanded` / `aria-controls`. Подробности — в разделе «Шапка и шторка-меню» ниже.
- `CookieBanner` хранит выбор в `localStorage` (`cookie-consent`: `accepted` | `declined`)
  и шлёт событие `cookie-consent` — аналитику подключать только по нему.
- Блоки с `[data-reveal]` получают класс `.is-revealed` (см. `src/scripts/reveal.ts`).

## Соглашения по коду и вёрстке

- **Классы** — по секции, BEM-подобно: `.intro`, `.intro-content`, `.intro-title-line`, модификатор через
  `--` (`.intro-media-texture--top`, `.intro-reveal--body`). Состояния — `.is-*` (`.is-revealed`,
  `.is-expanded`, `.is-collapsible`). Новые классы секции — с её префиксом, стили — в `global.css`
  рядом с блоком этой секции.
- **Секции главной** помечаются `data-section="intro|services|portfolio|awards"` на `<section>`.
- **Стили** — только через классы в `global.css`; inline-стили и `!important` запрещены. Исключение —
  скрипты, которые выставляют `max-height`/`style.*` для анимации (пример — `initIntroToggle`).
- **Адаптив** — `@media (max-width: …)` в `global.css` в порядке убывания: 1299, 969, 560, 500 px
  (соответствуют брейкпоинтам `lg`, `md`, `sm`, `xs`). Мобильные переопределения — в конце файла.
- **Типографика** — размеры крупных заголовков и текста секций в `vw` на десктопе (как в референсе),
  на `max-width: 969px` переводятся в `rem`.
- **Анимации** — `transition` в CSS; при `prefers-reduced-motion: reduce` переходы отключаются
  (правило в конце `global.css` — добавлять туда новые анимируемые классы).
- **Клиентские скрипты** — `<script>` внутри `.astro`; вход — `document.addEventListener('astro:page-load', …)`,
  идемпотентность через `dataset.ready = 'true'`. Один компонент — один скрипт (функции `init*`,
  вызов всех на `astro:page-load`).
- **Данные** — только через функции `src/lib/content.ts` (`get*`), типы — из `src/lib/types.ts`;
  поля snake_case. Новую сущность добавлять: тип в `types.ts` → данные в `src/data/<name>.ts` →
  функция `get<Name>()` в `content.ts` → использование в компоненте.
- **Ссылки** — только через `routes.ts` (`routes.service(slug)`, `routes.project(slug)`, …),
  со слэшем на конце.
- **Медиа** — `ImageRef` (`local` с `ImageMetadata` или `directus` с `id`), вывод через `<Media>`,
  постер видео — `posterSrc()`; абсолютные URL для метатегов — `getImageUrl()`.
- **Тексты интерфейса** — в `src/data/*` (`ui.ts` — общие подписи), не в разметке.
- **Проверка после правок** — `npm run check` и `npm run build` без ошибок; формат — `npx prettier --write`
  по изменённым файлам.

## Планы

Раздел описывает, куда развивается проект. Это НЕ текущее состояние: реализовывать
перечисленное без отдельной задачи не нужно. Но и писать код, который этому
противоречит, нельзя — см. «Правила на будущее».

- **CMS** — Directus: контент переедет из `src/data/*` в Directus; подключение —
  через `src/lib/content.ts` (см. `README.md`, раздел «Подключение Directus»).
- **Хостинг** — статический Apache (`dist/`), при необходимости SSR — `@astrojs/node`
  после подтверждения поддержки Node на хостинге.
- **Интеграции и CI** — GitHub Actions: `npm ci` → `check` → `lint` → `build`;
  аналитика (Яндекс.Метрика) — только после согласия на cookies.
- **UI-фреймворки** — при необходимости, только островами (`client:visible` и т.п.).

### Правила на будущее

Любая новая фича проверяется вопросом: «не сломается ли она, когда контент придёт
из Directus, страницы станут SSR, а часть интерактива — на React/Vue/Svelte?»

- Контент — только через пропсы; компоненты не импортируют `src/data/*` напрямую.
- Доступ к данным — только через `src/lib/content.ts`; сигнатуры функций стабильны.
- Форма данных близка к будущей CMS (snake_case, `id`, `slug`, `status`, SEO-поля).
- Медиа — только через `<Media>` / `ImageRef`.
- Rich-text — только через `<RichText>` с санитайзом.
- Связи — только `string[]` слагов.
- Никаких хардкодов URL, доменов, контактов, токенов — только `site.ts` и env.
- `DIRECTUS_*` — не `PUBLIC_`, только серверные.
- Серверная логика отделена от разметки; обработчик формы заменяем без переписывания UI.
- Интерактив — изолированными компонентами под будущие острова.
- Роутинг — через страницы Astro; ссылки — через константы/хелперы.
- Адаптер и SSR — только после подтверждения поддержки Node на хостинге.
- Новые зависимости — через npm, в бандл, с проверкой совместимости с Astro.

## Главная страница (шаг 6)

- `src/pages/index.astro` собирает секции: `Intro` → `Services` → `PortfolioPreview` → `Awards`.
- `Intro` — секция с h1, вертикальными линиями/декором справа, картинкой и раскрывающимся текстом (по референсу ejeeban.com);
  данные — `intro.ts` (`getIntro()`), стили — блок `.intro*` в `src/styles/global.css`, анимация проявления — через `[data-reveal]`.
- Данные: `intro.ts` (секция Intro), `home.ts` (заголовки и подписи секций),
  `awards.ts` (награды), `services.ts` (обложки услуг), `portfolio.ts` (3 проекта-заглушки).
- Доступ — только через `getIntro()`, `getHomeContent()`, `getAwards()`, `getServices()`,
  `getProjects({ limit })` из `src/lib/content.ts`.
- Ссылки на услуги/проекты — через `routes.ts` (`routes.service(slug)`, `routes.project(slug)`).
- Видео Intro: `muted`, `playsinline`, `loop`, `preload="none"`, `poster`; при `prefers-reduced-motion`
  автоплей не запускается (скрипт в `Intro.astro`, атрибут `data-intro-video`). Постер — через `posterSrc()` из `media.ts`.
- Текст Intro (`body_html`): первый абзац виден целиком, у последнего абзаца в свёрнутом состоянии
  видны три строки (высота = 3 × line-height, её выставляет скрипт через `max-height`), третья
  растворяется слоем `.intro-text-fade` (`opacity` 1 → 0). Раскрытие/сворачивание анимировано:
  `transition: max-height 0.5s ease` на `.intro-text.is-collapsible .intro-body > p:last-child`,
  `transition: opacity 0.5s ease` у `.intro-text-fade`; при `prefers-reduced-motion` переходы
  отключены. Кнопка-переключатель `.intro-cta` (элемент `<button>`, атрибут `data-intro-toggle`,
  `aria-expanded`, `aria-controls="intro-body"`) раскрывает и сворачивает текст: подпись меняется
  `cta_label` ↔ `cta_label_less` («Читать далее» ↔ «Свернуть»), состояние — класс `.is-expanded`
  на `.intro-text`. После раскрытия `max-height` снимается по `transitionend`. Если последний абзац
  не выше трёх строк, скрипт не сворачивает текст и скрывает кнопку. Скрипт (`initIntroToggle`) —
  в `Intro.astro`.

## Внутренние страницы (шаг 7)

- `/services/` — список услуг (ServiceCard), `/services/[slug]/` — услуга: хлебные крошки, заголовок,
  обложка, `<RichText>` в `.rich-text`, связанные проекты из `service.project_slugs`, ссылка «Все услуги».
- `/portfolio/` — список проектов + фильтр по категориям (CategoryFilter — ссылки на страницы категорий).
- `/portfolio/[slug]/` — один маршрут для двух сущностей: если slug совпал с категорией — страница
  категории со списком её проектов; иначе — страница проекта (обложка, `<RichText>`, категории проекта).
  Слаги категорий и проектов не должны пересекаться (категория выигрывает).
- Тексты разделов и подписи — `src/data/pages.ts` (`getPagesContent()`), хлебные крошки — `ui.ts`.
- `routes.category(slug)` = `routes.project(slug)` = `/portfolio/<slug>/`.
- `.rich-text` в `global.css` — типографика для HTML из `<RichText>`.

## Статьи и контакты (шаг 8)

- `/articles/` — список статей карточками (ArticleCard: обложка, дата, заголовок, краткое описание);
  если статей нет — выводится `pages.articles_empty`.
- `/articles/[slug]/` — статья: хлебные крошки, дата, заголовок, описание, обложка, `<RichText>` в `.rich-text`,
  ссылка «Все статьи». `getStaticPaths` — из `getArticles()`.
- `/contacts/` — заголовок раздела, каналы связи из `site.contacts` (большие карточки-ссылки),
  соцсети через `<SocialLinks>` (если `site.socials` не пуст), примечание `pages.contacts_note`.
- Даты статей форматируются в `ru-RU` через `Intl.DateTimeFormat` прямо в компонентах.
- В `articles.ts` — 2 статьи-заглушки с обложками из `src/assets/images`.

## Карьера и финал (шаг 9)

- `/career/` — заголовок раздела, вакансии из `getVacancies()` в `<details>/<summary>` (нативный аккордеон,
  без JS), описание вакансии — `<RichText>`; пустое состояние `career.vacancies_empty`; блок «нет подходящей
  вакансии» с кнопкой `mailto:` на email из `site.contacts`.
- Тексты и вакансии — `src/data/career.ts` (`getCareerContent()`, `getVacancies()`), типы `CareerContent`, `Vacancy`.
- `/privacy/` — политика конфиденциальности (`noindex`, исключена из sitemap фильтром в `astro.config.mjs`);
  текст — `pages.privacy` и `pages.privacy_body_html`. Ссылка на неё — в `CookieBanner` (`ui.cookie_more_href`).
- JSON-LD: `organizationJsonLd` — на всех страницах (Layout), `breadcrumbJsonLd` — на всех внутренних,
  `articleJsonLd` — на странице статьи. `Layout` принимает проп `jsonLd?: Record<string, unknown>[]`,
  экранирует `<` в `\u003c`; хелперы — `src/lib/seo.ts`.
- Favicon-набор: `favicon.svg`, `favicon.ico`, `favicon-192.png` (подключён в `Layout`), `apple-touch-icon.png`.
