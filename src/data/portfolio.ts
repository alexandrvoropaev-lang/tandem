import type { PortfolioCategory, Project } from '../lib/types';
import projectCover1 from '../assets/images/thumb-portfolio-theroof-new02.webp';
import projectCover2 from '../assets/images/thumb-portfolio-edp-new02.webp';
import projectCover3 from '../assets/images/thumb-portfolio-yin-mindfulness.webp';

/**
 * 8 категорий портфолио. Слаги — единственное место, где они заданы:
 * меняете здесь — меняются все ссылки /portfolio/<slug>/.
 */
export const portfolioCategories: PortfolioCategory[] = [
  {
    id: 'cat-concept-design',
    slug: 'concept-design',
    status: 'published',
    title: 'Concept Design',
    description: '[ЗАПОЛНИТЬ: описание категории Concept Design]',
    cover: null,
    date_created: '2026-12-23',
    date_updated: '2026-12-23',
  },
  {
    id: 'cat-brand-identity',
    slug: 'brand-identity',
    status: 'published',
    title: 'Brand Identity',
    description: '[ЗАПОЛНИТЬ: описание категории Brand Identity]',
    cover: null,
    date_created: '2026-12-23',
    date_updated: '2026-12-23',
  },
  {
    id: 'cat-brand-guidelines',
    slug: 'brand-guidelines',
    status: 'published',
    title: 'Brand Guidelines',
    description: '[ЗАПОЛНИТЬ: описание категории Brand Guidelines]',
    cover: null,
    date_created: '2026-12-23',
    date_updated: '2026-12-23',
  },
  {
    id: 'cat-custom-wordpress',
    slug: 'custom-wordpress',
    status: 'published',
    title: 'Custom WordPress',
    description: '[ЗАПОЛНИТЬ: описание категории Custom WordPress]',
    cover: null,
    date_created: '2026-12-23',
    date_updated: '2026-12-23',
  },
  {
    id: 'cat-marketing-collateral',
    slug: 'marketing-collateral',
    status: 'published',
    title: 'Marketing Collateral',
    description: '[ЗАПОЛНИТЬ: описание категории Marketing Collateral]',
    cover: null,
    date_created: '2026-12-23',
    date_updated: '2026-12-23',
  },
  {
    id: 'cat-custom-web-design',
    slug: 'custom-web-design',
    status: 'published',
    title: 'Custom Web Design',
    description: '[ЗАПОЛНИТЬ: описание категории Custom Web Design]',
    cover: null,
    date_created: '2026-12-23',
    date_updated: '2026-12-23',
  },
  {
    id: 'cat-ecommerce-website',
    slug: 'ecommerce-website',
    status: 'published',
    title: 'Ecommerce Website',
    description: '[ЗАПОЛНИТЬ: описание категории Ecommerce Website]',
    cover: null,
    date_created: '2026-12-23',
    date_updated: '2026-12-23',
  },
  {
    id: 'cat-web-maintenance',
    slug: 'web-maintenance',
    status: 'published',
    title: 'Web Maintenance',
    description: '[ЗАПОЛНИТЬ: описание категории Web Maintenance]',
    cover: null,
    date_created: '2026-12-23',
    date_updated: '2026-12-23',
  },
];

/** Проекты портфолио — переносятся на шаге наполнения контентом */
export const projects: Project[] = [
  {
    id: 'proj-1',
    slug: 'project-1',
    status: 'published',
    title:
      '[\u0417\u0410\u041f\u041e\u041b\u041d\u0418\u0422\u042c: \u043d\u0430\u0437\u0432\u0430\u043d\u0438\u0435 \u043f\u0440\u043e\u0435\u043a\u0442\u0430 1]',
    description:
      '[\u0417\u0410\u041f\u041e\u041b\u041d\u0418\u0422\u042c: \u043a\u0440\u0430\u0442\u043a\u043e\u0435 \u043e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u043f\u0440\u043e\u0435\u043a\u0442\u0430 1]',
    content_html:
      '<p>[\u0417\u0410\u041f\u041e\u041b\u041d\u0418\u0422\u042c: \u0442\u0435\u043a\u0441\u0442 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u044b \u043f\u0440\u043e\u0435\u043a\u0442\u0430 1]</p>',
    cover: { source: 'local', src: projectCover1, alt: '' },
    category_slugs: ['custom-web-design'],
    seo_title: '',
    seo_description: '',
    og_image: null,
    date_created: '2026-12-23',
    date_updated: '2026-12-23',
  },
  {
    id: 'proj-2',
    slug: 'project-2',
    status: 'published',
    title:
      '[\u0417\u0410\u041f\u041e\u041b\u041d\u0418\u0422\u042c: \u043d\u0430\u0437\u0432\u0430\u043d\u0438\u0435 \u043f\u0440\u043e\u0435\u043a\u0442\u0430 2]',
    description:
      '[\u0417\u0410\u041f\u041e\u041b\u041d\u0418\u0422\u042c: \u043a\u0440\u0430\u0442\u043a\u043e\u0435 \u043e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u043f\u0440\u043e\u0435\u043a\u0442\u0430 2]',
    content_html:
      '<p>[\u0417\u0410\u041f\u041e\u041b\u041d\u0418\u0422\u042c: \u0442\u0435\u043a\u0441\u0442 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u044b \u043f\u0440\u043e\u0435\u043a\u0442\u0430 2]</p>',
    cover: { source: 'local', src: projectCover2, alt: '' },
    category_slugs: ['brand-identity'],
    seo_title: '',
    seo_description: '',
    og_image: null,
    date_created: '2026-12-23',
    date_updated: '2026-12-23',
  },
  {
    id: 'proj-3',
    slug: 'project-3',
    status: 'published',
    title:
      '[\u0417\u0410\u041f\u041e\u041b\u041d\u0418\u0422\u042c: \u043d\u0430\u0437\u0432\u0430\u043d\u0438\u0435 \u043f\u0440\u043e\u0435\u043a\u0442\u0430 3]',
    description:
      '[\u0417\u0410\u041f\u041e\u041b\u041d\u0418\u0422\u042c: \u043a\u0440\u0430\u0442\u043a\u043e\u0435 \u043e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u043f\u0440\u043e\u0435\u043a\u0442\u0430 3]',
    content_html:
      '<p>[\u0417\u0410\u041f\u041e\u041b\u041d\u0418\u0422\u042c: \u0442\u0435\u043a\u0441\u0442 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u044b \u043f\u0440\u043e\u0435\u043a\u0442\u0430 3]</p>',
    cover: { source: 'local', src: projectCover3, alt: '' },
    category_slugs: ['concept-design'],
    seo_title: '',
    seo_description: '',
    og_image: null,
    date_created: '2026-12-23',
    date_updated: '2026-12-23',
  },
];
