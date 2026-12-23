import type { Service } from '../lib/types';
import coverWebDesign from '../assets/images/thumb-landing-web-design.webp';
import coverBranding from '../assets/images/thumb-landing-branding-design.webp';
import coverMarketing from '../assets/images/thumb-landing-marketing.webp';

/** Услуги. Тексты — заглушки [ЗАПОЛНИТЬ], переносятся владельцем. */
export const services: Service[] = [
  {
    id: 'svc-web-design',
    slug: 'web-design',
    status: 'published',
    title: 'Разработка сайтов',
    short_description: '[ЗАПОЛНИТЬ: краткое описание услуги «Разработка сайтов»]',
    content_html: '<p>[ЗАПОЛНИТЬ: текст страницы услуги «Разработка сайтов»]</p>',
    cover: { source: 'local', src: coverWebDesign, alt: '' },
    project_slugs: [],
    seo_title: '',
    seo_description: '',
    og_image: null,
    date_created: '2026-12-23',
    date_updated: '2026-12-23',
  },
  {
    id: 'svc-branding',
    slug: 'branding',
    status: 'published',
    title: 'Брендинг',
    short_description: '[ЗАПОЛНИТЬ: краткое описание услуги «Брендинг»]',
    content_html: '<p>[ЗАПОЛНИТЬ: текст страницы услуги «Брендинг»]</p>',
    cover: { source: 'local', src: coverBranding, alt: '' },
    project_slugs: [],
    seo_title: '',
    seo_description: '',
    og_image: null,
    date_created: '2026-12-23',
    date_updated: '2026-12-23',
  },
  {
    id: 'svc-digital-marketing',
    slug: 'digital-marketing',
    status: 'published',
    title: 'Digital-маркетинг',
    short_description: '[ЗАПОЛНИТЬ: краткое описание услуги «Digital-маркетинг»]',
    content_html: '<p>[ЗАПОЛНИТЬ: текст страницы услуги «Digital-маркетинг»]</p>',
    cover: { source: 'local', src: coverMarketing, alt: '' },
    project_slugs: [],
    seo_title: '',
    seo_description: '',
    og_image: null,
    date_created: '2026-12-23',
    date_updated: '2026-12-23',
  },
];
