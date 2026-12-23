import type { FooterData } from '../lib/types';

export const footer: FooterData = {
  columns: [
    {
      id: 'nav',
      title: 'Разделы',
      items: [
        { id: 'portfolio', title: 'Портфолио', href: '/portfolio/' },
        { id: 'services', title: 'Услуги', href: '/services/' },
        { id: 'articles', title: 'Статьи', href: '/articles/' },
      ],
    },
  ],
  legal: '© Tandem Digital',
};
