/**
 * Клиент Directus — заглушка.
 * Импортируется ТОЛЬКО из src/lib/content.ts (см. PROMPT.md, 6.1.1, 6.1.8).
 * Пока DIRECTUS_URL не задан, функции не вызываются.
 */

import { DIRECTUS_URL, DIRECTUS_TOKEN } from 'astro:env/server';

export function isDirectusEnabled(): boolean {
  return Boolean(DIRECTUS_URL);
}

export async function directusFetch<T>(path: string, query?: Record<string, string>): Promise<T> {
  if (!DIRECTUS_URL) {
    throw new Error('DIRECTUS_URL не задан — Directus отключён, используются локальные данные.');
  }

  const url = new URL(`/items/${path}`, DIRECTUS_URL);
  if (query) {
    for (const [key, value] of Object.entries(query)) url.searchParams.set(key, value);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);

  try {
    const response = await fetch(url, {
      headers: DIRECTUS_TOKEN ? { Authorization: `Bearer ${DIRECTUS_TOKEN}` } : undefined,
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Directus ${path}: HTTP ${response.status}`);
    }

    const json = (await response.json()) as { data: T };
    return json.data;
  } finally {
    clearTimeout(timeout);
  }
}
