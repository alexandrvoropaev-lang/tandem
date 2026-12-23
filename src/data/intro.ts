import type { Intro } from '../lib/types';
import coverLanding from '../assets/images/img-cover-landing.jpg';
import introPoster from '../assets/videos/intro-video-poster.jpg';
import introVideoMp4 from '../assets/videos/intro-video.mp4';
import introVideoWebm from '../assets/videos/intro-video.webm';

/** Секция Intro на главной. Тексты — заглушки [ЗАПОЛНИТЬ], переносятся владельцем. */
export const intro: Intro = {
  id: 'intro-home',
  slug: 'home',
  status: 'published',
  eyebrow: 'Intro',
  title_lead: 'ЗАПОЛНИТЬ: вводная строка над заголовком',
  title_lines: [
    'ЗАПОЛНИТЬ: первая строка заголовка <strong>выделенная фраза</strong> и продолжение',
    'ЗАПОЛНИТЬ: вторая строка заголовка',
    'ЗАПОЛНИТЬ: третья строка заголовка',
  ],
  heading_html:
    'ЗАПОЛНИТЬ: подзаголовок секции с <strong>выделенной фразой</strong> и продолжением текста.',
  body_html:
    '<p>ЗАПОЛНИТЬ: первый абзац текста секции Intro.</p>' +
    '<p>ЗАПОЛНИТЬ: второй абзац текста секции Intro. ' +
    'ЗАПОЛНИТЬ: продолжение второго абзаца — текст для проверки сворачивания. ' +
    'ЗАПОЛНИТЬ: продолжение второго абзаца — текст для проверки сворачивания. ' +
    'ЗАПОЛНИТЬ: продолжение второго абзаца — текст для проверки сворачивания. ' +
    'ЗАПОЛНИТЬ: продолжение второго абзаца — текст для проверки сворачивания.</p>',
  cta_label: 'Читать далее',
  cta_label_less: 'Свернуть',
  cta_href: '/portfolio/',
  image: { source: 'local', src: coverLanding, alt: '' },
  video_mp4: introVideoMp4,
  video_webm: introVideoWebm,
  video_poster: { source: 'local', src: introPoster, alt: '' },
  date_created: '2026-12-23',
  date_updated: '2026-12-23',
};
