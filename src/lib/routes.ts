/**
 * Дентрализованное формирование внутренних ссылок.
 * trailingSlash: 'always' — слэш в конце обязателен.
 */

export const routes = {
  home: '/',
  portfolio: '/portfolio/',
  services: '/services/',
  articles: '/articles/',
  contacts: '/contacts/',
  career: '/career/',
  privacy: '/privacy/',
  service: (slug: string): string => `/services/${slug}/`,
  project: (slug: string): string => `/portfolio/${slug}/`,
  category: (slug: string): string => `/portfolio/${slug}/`,
  article: (slug: string): string => `/articles/${slug}/`,
};
