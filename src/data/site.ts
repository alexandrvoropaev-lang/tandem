import type { SiteSettings } from '../lib/types';
import logoDark from '../assets/images/logo-dark.webp';
import logoLight from '../assets/images/logo-light.webp';

export const site: SiteSettings = {
  id: '1',
  slug: 'site',
  status: 'published',
  date_created: '2026-01-01T00:00:00.000Z',
  date_updated: '2026-01-01T00:00:00.000Z',

  title: 'Tandem Digital',
  description: '[ЗАПОЛНИТЬ: краткое описание сайта для поисковиков]',
  url: 'https://tandem-digital.ru',

  contacts: [
    {
      id: 'email',
      title: 'Email',
      value: 'tandem-web@yandex.ru',
      href: 'mailto:tandem-web@yandex.ru',
    },
    {
      id: 'telegram',
      title: 'Telegram',
      value: '@tandem-web',
      href: 'https://t.me/tandem-web',
    },
  ],

  socials: [], // ЗАПОЛНИТЬ: соцсети — id, title, href, icon (файл в public/icons/)

  logo_light: { source: 'local', src: logoLight, alt: '' },
  logo_dark: { source: 'local', src: logoDark, alt: '' },

  seo: {
    seo_title: 'Tandem Digital — [ЗАПОЛНИТЬ: чем занимается компания]',
    seo_description: '[ЗАПОЛНИТЬ: описание сайта до 160 символов]',
    og_image: null,
  },
};
