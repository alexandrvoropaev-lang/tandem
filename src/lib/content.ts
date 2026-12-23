/**
 * Repository-слой — единственная точка доступа к данным (PROMPT.md, 6.1.1).
 * Компоненты и страницы НЕ импортируют src/data/* напрямую.
 * При подключении Directus меняется только тело функций здесь;
 * сигнатуры и возвращаемые типы не меняются.
 */

import { site } from '../data/site';
import { menu, headerNav, menuMain, menuSecondary } from '../data/menu';
import { footer } from '../data/footer';
import { ui } from '../data/ui';
import { articles } from '../data/articles';
import { services } from '../data/services';
import { portfolioCategories, projects } from '../data/portfolio';
import { intro } from '../data/intro';
import { awards } from '../data/awards';
import { homeContent } from '../data/home';
import { pagesContent } from '../data/pages';
import { careerContent, vacancies } from '../data/career';
import type {
  Article,
  Award,
  Intro,
  HomeContent,
  FooterData,
  MenuItem,
  PageQuery,
  PagesContent,
  CareerContent,
  Vacancy,
  PortfolioCategory,
  Project,
  Service,
  SiteSettings,
  UiLabels,
} from './types';

const published = <T extends { status: string }>(items: T[]): T[] =>
  items.filter((item) => item.status === 'published');

export async function getSiteSettings(): Promise<SiteSettings> {
  return site;
}

export async function getMenu(): Promise<MenuItem[]> {
  return menu;
}

export async function getHeaderNav(): Promise<MenuItem[]> {
  return headerNav;
}

export async function getMenuOverlay(): Promise<{ main: MenuItem[]; secondary: MenuItem[] }> {
  return { main: menuMain, secondary: menuSecondary };
}

export async function getFooter(): Promise<FooterData> {
  return footer;
}

export async function getUiLabels(): Promise<UiLabels> {
  return ui;
}

export async function getArticles(query: PageQuery = {}): Promise<Article[]> {
  const { limit, offset = 0 } = query;
  const list = published(articles);
  return limit ? list.slice(offset, offset + limit) : list.slice(offset);
}

export async function getArticle(slug: string): Promise<Article | null> {
  return published(articles).find((item) => item.slug === slug) ?? null;
}

export async function getServices(): Promise<Service[]> {
  return published(services);
}

export async function getService(slug: string): Promise<Service | null> {
  return published(services).find((item) => item.slug === slug) ?? null;
}

export async function getPortfolioCategories(): Promise<PortfolioCategory[]> {
  return published(portfolioCategories);
}

export async function getPortfolioCategory(slug: string): Promise<PortfolioCategory | null> {
  return published(portfolioCategories).find((item) => item.slug === slug) ?? null;
}

export async function getProjects(
  query: PageQuery & { category_slug?: string } = {},
): Promise<Project[]> {
  const { limit, offset = 0, category_slug } = query;
  let list = published(projects);
  if (category_slug) {
    list = list.filter((item) => item.category_slugs.includes(category_slug));
  }
  return limit ? list.slice(offset, offset + limit) : list.slice(offset);
}

export async function getProject(slug: string): Promise<Project | null> {
  return published(projects).find((item) => item.slug === slug) ?? null;
}

export async function getAwards(): Promise<Award[]> {
  return awards.filter((item) => item.status === 'published');
}

export async function getHomeContent(): Promise<HomeContent> {
  return homeContent;
}

export async function getPagesContent(): Promise<PagesContent> {
  return pagesContent;
}

export async function getCareerContent(): Promise<CareerContent> {
  return careerContent;
}

export async function getVacancies(): Promise<Vacancy[]> {
  return published(vacancies);
}

export async function getIntro(): Promise<Intro | null> {
  return intro.status === 'published' ? intro : null;
}
