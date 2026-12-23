/**
 * Канонические типы данных сайта.
 * Имена полей — snake_case, как в будущей схеме Directus (PROMPT.md, 6.1.2).
 * Компоненты импортируют типы ТОЛЬКО отсюда.
 */

export type Status = 'draft' | 'published';

export type ImageRef =
  | { source: 'local'; src: ImageMetadata; alt: string }
  | { source: 'directus'; id: string; alt: string };

export interface Seo {
  seo_title: string;
  seo_description: string;
  og_image: ImageRef | null;
}

export interface BaseEntity {
  id: string;
  slug: string;
  status: Status;
  date_created: string;
  date_updated: string;
}

export interface SocialLink {
  id: string;
  title: string;
  href: string;
  icon: string;
}

export interface ContactChannel {
  id: string;
  title: string;
  value: string;
  href: string;
}

export interface SiteSettings extends BaseEntity {
  title: string;
  description: string;
  url: string;
  contacts: ContactChannel[];
  socials: SocialLink[];
  seo: Seo;
  logo_light: ImageRef | null; // логотип для тёмного фона (шапка на главной)
  logo_dark: ImageRef | null; // логотип для светлого фона
}

export interface MenuItem {
  id: string;
  title: string;
  href: string;
  children?: MenuItem[];
}

export interface FooterColumn {
  id: string;
  title: string;
  items: MenuItem[];
}

export interface FooterData {
  columns: FooterColumn[];
  legal: string;
}

export interface Article extends BaseEntity {
  title: string;
  excerpt: string;
  content_html: string; // HTML, рендер только через <RichText>
  cover: ImageRef | null;
  category_slugs: string[];
  seo_title: string;
  seo_description: string;
  og_image: ImageRef | null;
}

export interface Service extends BaseEntity {
  title: string;
  short_description: string;
  content_html: string;
  cover: ImageRef | null;
  project_slugs: string[];
  seo_title: string;
  seo_description: string;
  og_image: ImageRef | null;
}

export interface PortfolioCategory extends BaseEntity {
  title: string;
  description: string;
  cover: ImageRef | null;
}

export interface Project extends BaseEntity {
  title: string;
  description: string;
  content_html: string;
  cover: ImageRef | null;
  category_slugs: string[];
  seo_title: string;
  seo_description: string;
  og_image: ImageRef | null;
}

export interface PageQuery {
  limit?: number;
  offset?: number;
}

export interface UiLabels {
  skip_link: string;
  nav_label: string;
  menu_open: string;
  menu_close: string;
  menu_title: string;
  menu_contacts_title: string;
  menu_secondary_label: string;
  footer_nav_label: string;
  contacts_title: string;
  order_button: string;
  socials_label: string;
  cta_title: string;
  cta_button: string;
  cta_href: string;
  cookie_title: string;
  cookie_text: string;
  cookie_accept: string;
  cookie_decline: string;
  cookie_more: string;
  cookie_more_href: string;
  breadcrumb_label: string;
  breadcrumb_home: string;
}

/** Секция Intro на главной: заголовок h1, декоративные полосы справа, раскрывающийся текст. */
export interface Intro extends BaseEntity {
  eyebrow: string; // вертикальная подпись справа («Intro»)
  title_lead: string; // верхняя строка h1 мелким кеглем
  title_lines: string[]; // строки h1, HTML (выделение — <strong>)
  heading_html: string; // подзаголовок секции, HTML (выделение — <strong>)
  body_html: string; // текст секции, HTML (абзацы <p>)
  cta_label: string; // подпись кнопки в свёрнутом состоянии («Читать далее»)
  cta_label_less: string; // подпись кнопки в развёрнутом состоянии («Свернуть»)
  cta_href: string;
  image: ImageRef | null;
  video_mp4: string;
  video_webm: string;
  video_poster: ImageRef | null;
}

export interface Award extends BaseEntity {
  title: string;
  project: string;
  href: string;
  logo: ImageRef | null;
}

export interface HomeContent {
  services_eyebrow: string;
  services_title: string;
  services_link: string;
  portfolio_eyebrow: string;
  portfolio_title: string;
  portfolio_link: string;
  awards_eyebrow: string;
  awards_title: string;
  awards_link: string;
  awards_link_href: string;
}

export interface PageIntro {
  crumb: string;
  eyebrow: string;
  title: string;
  description: string;
}

export interface PagesContent {
  services: PageIntro;
  portfolio: PageIntro;
  service_projects_title: string;
  service_projects_empty: string;
  project_categories_label: string;
  back_to_services: string;
  back_to_portfolio: string;
  portfolio_filter_label: string;
  portfolio_all_label: string;
  portfolio_empty: string;
  articles: PageIntro;
  article_back: string;
  articles_empty: string;
  contacts: PageIntro;
  contacts_channels_title: string;
  contacts_socials_title: string;
  contacts_note: string;
  privacy: PageIntro;
  privacy_body_html: string;
}

export interface Vacancy extends BaseEntity {
  title: string;
  description: string;
  content_html: string;
}

export interface CareerContent {
  crumb: string;
  eyebrow: string;
  title: string;
  description: string;
  vacancies_title: string;
  vacancies_empty: string;
  resume_title: string;
  resume_text: string;
  resume_button: string;
}
