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
- Виджеты: `Header` (тёмная тема на главной, сворачивается при скролле, раскрывается при скролле вверх,
  кнопка «Заказать»), `SiteMenu` (шторка-меню, простое fade), `Footer`,
  `CookieBanner` (`localStorage`, событие `cookie-consent`).
- UI: `Media`, `RichText`, `SocialLinks`, `Breadcrumbs`, `PageHeader`, `ProjectCard`, `ServiceCard`,
  `CategoryFilter`, `ArticleCard`.
- SEO и мета: `Layout` (head, OG, JSON-LD `organizationJsonLd`), `breadcrumbJsonLd`, `articleJsonLd`,
  `seo.ts`, `robots.txt`, `sitemap` (`@astrojs/sitemap`, `/privacy/` исключён), favicon-набор.
- Скрипты: `reveal.ts` (появление `[data-reveal]`), `Intro.astro` (видео + раскрытие текста),
  `Header`/`SiteMenu` (липкая шапка `data-scrolled`/`data-visible`, шторка меню, `aria-expanded`).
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
    widgets/         Header, SiteMenu, Footer, CookieBanner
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
- `SiteMenu` — шторка-меню (fade): роль `dialog`, `aria-modal`, `inert` у закрытой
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

## Шапка и шторка-меню (сессия 2026-12-23)

Что сделано в этой сессии — чтобы в следующем чате не переделывать и не упустить.
Файлы: `src/components/widgets/SiteMenu.astro`, `src/components/widgets/Header.astro`,
`src/styles/global.css`, `src/data/ui.ts`, `src/lib/types.ts`,
`package.json` / `package-lock.json` (дым-библиотеки удалены: ни `@bijection/smoke`, ни `smoke-layer`).

### Кнопка «Заказать» и липкая шапка (`Header.astro`, `global.css`)

- Кнопка «Заказать»: на десктопе — текстовая `.site-header-order` (`hidden md:inline-flex`),
  на мобильных — иконка рядом с бургером (`md:hidden`). Подпись — `ui.order_button` = `'Заказать'`
  (`src/data/ui.ts`), поле добавлено в `UiLabels` (`src/lib/types.ts`). Обе кнопки с `[data-order-open]`
  диспатчат `new CustomEvent('order:open')` на `document` — форму заказа подключать к этому событию.
  Цвета кнопки: на главной (`[data-theme='dark']`) светлая с тёмным текстом, на остальных — тёмная.
- Бургер `[data-menu-toggle]`: `cursor-pointer`, анимация в крестик через `group-aria-expanded`.
- `initHeaderScroll` (`<script>` в Header.astro): `SCROLL_THRESHOLD = 50`, `SCROLL_EPSILON = 4`,
  `requestAnimationFrame`, `AbortController` + сброс на `astro:before-swap`.
  - `data-scrolled="true"` — шапка `position: fixed`, полоса `pointer-events: none`
    (не перехватывает клики по контенту под ней, например по «Читать далее» в Intro),
    кликабельны только видимые элементы (`[data-menu-toggle]`).
  - `data-visible="true"` — липкая строка при скролле вверх: `[data-header-hide]` возвращаются
    (opacity 1, visibility visible), скролл вниз — сворачивается обратно; при `y <= SCROLL_THRESHOLD`
    `visible = false`. Направление — по дельте относительно `lastY` с порогом `SCROLL_EPSILON`.
  - Подложка раскрытой строки (`html:not(.menu-open) .site-header[data-scrolled='true'][data-visible='true']`):
    на главной (`data-theme='dark'`, `overlay` → `<Header overlay={isHome} />`) — `--color-dark-blue`,
    на остальных — `--color-bg`; `pointer-events: auto`. Правила защищены `html:not(.menu-open)`:
    при открытой шторке шапкой правят `html.menu-open`-правила.
  - **Высота раскрытой полосы — компактная**: `clamp(3.25rem, 4.5vw, 4.25rem)` вместо `h-header`
    (`--spacing-header: clamp(4.5rem, 9vw, 9rem)`), логотип в ней `height: 2.5rem; width: auto`.
    Оба правила — в блоке в конце `global.css` **вне `@layer`**: в Tailwind v4 утилита `h-header`
    лежит в слое utilities и перекрывает `@layer components` независимо от специфичности.
    Проверено: на 1440px раскрытая полоса 65px (отступы 9px сверху/снизу), на 390px — 55px.
    Шапка на первом экране (до скролла) остаётся высокой (`h-header`).

### Шторка-меню (`SiteMenu.astro`)

- Шторка — компонент `SiteMenu` (рендерится из `Header`: `<SiteMenu … />`), не `<dialog>`.
  Разметка: `#site-menu.site-menu[data-site-menu][data-state="closed"]`, `role="dialog"`,
  `aria-modal`, у закрытой панели `inert`. Внутри: `.site-menu__inner` (пункты `.site-menu__item`,
  `.site-menu__aside`, `.site-menu__bar`). Тёмный фон (`--color-dark-blue`) — на самой панели
  `.site-menu`; отдельной подложки `.site-menu__backdrop`, слоя дыма и текстуры `fog.png` больше нет.
- **Анимация — только fade, без задержек.** Дым (сначала `@bijection/smoke`, потом `smoke-layer`)
  пробовали и убрали — дым не понравился, CSS-фейд надёжнее и проще. Никаких staggered-задержек
  у пунктов, `transform`/translate и фаз `data-phase` нет: весь контент шторки виден сразу
  (opacity 1, задержки `0s`), а плавно меняется только `opacity` у `.site-menu` (0 → 1, 0.25s ease).
- CSS (блок «Шторка-меню» в `global.css`):
  - `.site-menu { opacity: 0; visibility: hidden; transition: opacity 0.25s ease, visibility 0s linear 0.25s }`;
  - `.site-menu[data-state='opening'|'open'|'closing'] { visibility: visible; transition: opacity 0.25s ease, visibility 0s linear 0s }`;
  - `.site-menu[data-state='opening'|'open'] { opacity: 1 }` (`closing` — opacity остаётся 0 → fade out);
  - `@media (prefers-reduced-motion: reduce)` — `transition: none` для всех состояний.
- Скрипт: состояния `closed` → `opening` (в следующем кадре `open`) → `closing` → `closed`;
  `CLOSE_MS = 250` (совпадает с fade и задержкой `visibility`), `OPEN_STATE_FALLBACK_MS = 200`;
  `prefers-reduced-motion` — `open()` сразу ставит `open` и фокусирует первый пункт, `close()` сразу
  `closed`. Esc, focus-trap (Tab/Shift+Tab), клик по ссылке (`close(false)`), блокировка скролла
  `html.menu-open { overflow: hidden; scrollbar-gutter: stable }`, `inert` на `main, footer, [data-cookie-banner]`,
  сброс на `pageshow` (bfcache) и `astro:before-swap`.
- Шапка при открытой шторке: `html.menu-open .site-header … { color: var(--color-bg) }` — крестик
  светлый на тёмном фоне (без привязки к фазам). Шапка лежит выше шторки (z-60 против z-50).

### Проверка (как повторять в следующем чате)

- `npm run check`, `npm run lint`, `npm run build` — без ошибок.
- Playwright (`chromium`): после клика по бургеру у `.site-menu` state `open`, computed `opacity`
  растёт 0 → 1 за ~0.25s, `visibility: visible`, фон `rgb(26, 26, 39)`; у `.site-menu__item`,
  `.site-menu__aside`, `.site-menu__bar` сразу `opacity: 1`, `transition-delay: 0s`, `transform: none`;
  после закрытия `opacity: 0`, через ~0.25s `visibility: hidden`; Esc и повторное открытие работают;
  при `reducedMotion: 'reduce'` transitionDuration ≈ 0 и состояние сразу `open`/`closed`.
- В сборке (`dist/_astro/*.js`, `*.css`) упоминаний `smoke` нет, canvas в шторке нет.
