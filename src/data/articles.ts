import type { Article } from '../lib/types';
import articleCover1 from '../assets/images/img-cover-landing.jpg';
import articleCover2 from '../assets/images/img-cover-about-us.jpg';

/** Статьи. Тексты — заглушки [ЗАПОЛНИТЬ], переносятся владельцем. */
export const articles: Article[] = [
  {
    id: 'article-1',
    slug: 'article-1',
    status: 'published',
    date_created: '2026-12-23',
    date_updated: '2026-12-23',
    title: '[ЗАПОЛНИТЬ: заголовок статьи 1]',
    excerpt: '[ЗАПОЛНИТЬ: краткое описание статьи 1]',
    content_html: '<p>[ЗАПОЛНИТЬ: текст статьи 1]</p>',
    cover: { source: 'local', src: articleCover1, alt: '' },
    category_slugs: [],
    seo_title: '',
    seo_description: '',
    og_image: null,
  },
  {
    id: 'article-2',
    slug: 'article-2',
    status: 'published',
    date_created: '2026-12-23',
    date_updated: '2026-12-23',
    title: '[ЗАПОЛНИТЬ: заголовок статьи 2]',
    excerpt: '[ЗАПОЛНИТЬ: краткое описание статьи 2]',
    content_html: '<p>[ЗАПОЛНИТЬ: текст статьи 2]</p>',
    cover: { source: 'local', src: articleCover2, alt: '' },
    category_slugs: [],
    seo_title: '',
    seo_description: '',
    og_image: null,
  },
];
