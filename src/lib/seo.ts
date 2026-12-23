import type { Article, SiteSettings } from './types';

/** JSON-LD Organization для вставки в <head>. */
export function organizationJsonLd(site: SiteSettings): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.title,
    url: site.url,
    email: site.contacts.find((c) => c.id === 'email')?.value,
  };
}

export interface CrumbItem {
  label: string;
  href?: string;
}

/** JSON-LD BreadcrumbList; последний пункт без href получает URL текущей страницы. */
export function breadcrumbJsonLd(
  items: CrumbItem[],
  siteUrl: string,
  currentPath: string,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: absoluteUrl(siteUrl, item.href ?? currentPath),
    })),
  };
}

/** JSON-LD Article для страницы статьи. */
export function articleJsonLd(
  article: Article,
  site: SiteSettings,
  path: string,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date_created,
    dateModified: article.date_updated,
    url: absoluteUrl(site.url, path),
    mainEntityOfPage: absoluteUrl(site.url, path),
    publisher: { '@type': 'Organization', name: site.title, url: site.url },
  };
}

export function absoluteUrl(siteUrl: string, path: string): string {
  return new URL(path, siteUrl).toString();
}
