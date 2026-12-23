import type { MenuItem } from '../lib/types';

/** Навигация в шапке на десктопе (по центру). */
export const headerNav: MenuItem[] = [
  { id: 'header-web-design', title: 'Разработка сайтов', href: '/services/web-design/' },
  { id: 'header-branding', title: 'Брендинг', href: '/services/branding/' },
  {
    id: 'header-digital-marketing',
    title: 'Digital-маркетинг',
    href: '/services/digital-marketing/',
  },
  { id: 'header-cases', title: 'Кейсы', href: '/portfolio/' },
];

/** Крупные пункты шторки-меню (левая колонка). */
export const menuMain: MenuItem[] = [
  { id: 'menu-web-design', title: 'Разработка сайтов', href: '/services/web-design/' },
  { id: 'menu-branding', title: 'Брендинг', href: '/services/branding/' },
  {
    id: 'menu-digital-marketing',
    title: 'Digital-маркетинг',
    href: '/services/digital-marketing/',
  },
  { id: 'menu-articles', title: 'Статьи и кейсы', href: '/articles/' },
];

/** Дополнительные пункты шторки-меню (правая колонка, под контактами). */
export const menuSecondary: MenuItem[] = [
  { id: 'menu-portfolio', title: 'Портфолио', href: '/portfolio/' },
  { id: 'menu-career', title: 'Карьера', href: '/career/' },
  { id: 'menu-contacts', title: 'Контакты', href: '/contacts/' },
];

export const menu: MenuItem[] = [
  { id: 'home', title: 'Главная', href: '/' },
  { id: 'portfolio', title: 'Портфолио', href: '/portfolio/' },
  { id: 'services', title: 'Услуги', href: '/services/' },
  { id: 'articles', title: 'Статьи', href: '/articles/' },
  { id: 'career', title: 'Карьера', href: '/career/' },
  { id: 'contacts', title: 'Контакты', href: '/contacts/' },
];
