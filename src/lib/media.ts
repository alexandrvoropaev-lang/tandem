import { DIRECTUS_URL } from 'astro:env/server';
import type { ImageRef } from './types';

/** URL файла Directus с параметрами ресайза (в формате avif по умолчанию) */
export function directusAssetUrl(
  id: string,
  options: { width: number; format?: string; quality?: number },
): string | null {
  if (!DIRECTUS_URL) return null;
  const base = DIRECTUS_URL.replace(/\/$/, '');
  const format = options.format ?? 'avif';
  const quality = options.quality ?? 80;
  return `${base}/assets/${id}?width=${options.width}&format=${format}&quality=${quality}`;
}

/** Абсолютный URL изображения — для og:image, JSON-LD и прочих метатегов */
export function getImageUrl(image: ImageRef, site: URL, width = 1200): string | null {
  if (image.source === 'local') {
    return new URL(image.src.src, site).href;
  }
  return directusAssetUrl(image.id, { width });
}

/** Ссылка на изображение для атрибута poster у <video> или фоновых стилей */
export function posterSrc(image: ImageRef | null): string | undefined {
  if (!image) return undefined;
  if (image.source === 'local') return image.src.src;
  return directusAssetUrl(image.id, { width: 1920 }) ?? undefined;
}
