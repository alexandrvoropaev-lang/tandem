import type { UiLabels } from '../lib/types';

/**
 * Служебные подписи интерфейса (aria-label, кнопки, тексты баннера cookies).
 * Контентные тексты — в своих сущностях (site.ts, services.ts и т.д.).
 */
export const ui: UiLabels = {
  skip_link: 'Перейти к содержимому',
  nav_label: 'Основная навигация',
  menu_open: 'Открыть меню',
  menu_close: 'Закрыть меню',
  menu_title: 'Меню',
  menu_contacts_title: 'Связаться с нами',
  menu_secondary_label: 'Дополнительные разделы',
  footer_nav_label: 'Навигация в подвале',
  contacts_title: 'Контакты',
  order_button: 'Заказать',
  socials_label: 'Мы в соцсетях',
  cta_title: '[ЗАПОЛНИТЬ: призыв к действию в подвале]',
  cta_button: 'Связаться с нами',
  cta_href: '/contacts/',
  cookie_title: 'Мы используем cookies',
  cookie_text:
    'Технические cookies нужны для работы сайта. Аналитика подключается только с вашего согласия.',
  cookie_accept: 'Принять',
  cookie_decline: 'Отклонить',
  cookie_more: 'Политика конфиденциальности',
  cookie_more_href: '/privacy/',
  breadcrumb_label: 'Хлебные крошки',
  breadcrumb_home: 'Главная',
};
