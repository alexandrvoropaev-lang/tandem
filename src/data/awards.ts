import type { Award } from '../lib/types';
import awardLogo1 from '../assets/images/award-awwwards.png';
import awardLogo2 from '../assets/images/award-design-nominees.png';
import awardLogo3 from '../assets/images/award-mwa.png';
import awardLogo4 from '../assets/images/award-horizon.png';
import awardLogo5 from '../assets/images/award-css-winner.png';

/** Награды и признание. Тексты — заглушки [ЗАПОЛНИТЬ]. */
export const awards: Award[] = [
  {
    id: 'award-1',
    slug: 'award-1',
    status: 'published',
    title:
      '\u0417\u0410\u041f\u041e\u041b\u041d\u0418\u0422\u042c: \u043d\u0430\u0433\u0440\u0430\u0434\u0430 1',
    project:
      '\u0417\u0410\u041f\u041e\u041b\u041d\u0418\u0422\u042c: \u043f\u0440\u043e\u0435\u043a\u0442 \u0434\u043b\u044f \u043d\u0430\u0433\u0440\u0430\u0434\u044b 1',
    href: 'https://example.com/award-1',
    logo: { source: 'local', src: awardLogo1, alt: '' },
    date_created: '2026-12-23',
    date_updated: '2026-12-23',
  },
  {
    id: 'award-2',
    slug: 'award-2',
    status: 'published',
    title:
      '\u0417\u0410\u041f\u041e\u041b\u041d\u0418\u0422\u042c: \u043d\u0430\u0433\u0440\u0430\u0434\u0430 2',
    project:
      '\u0417\u0410\u041f\u041e\u041b\u041d\u0418\u0422\u042c: \u043f\u0440\u043e\u0435\u043a\u0442 \u0434\u043b\u044f \u043d\u0430\u0433\u0440\u0430\u0434\u044b 2',
    href: 'https://example.com/award-2',
    logo: { source: 'local', src: awardLogo2, alt: '' },
    date_created: '2026-12-23',
    date_updated: '2026-12-23',
  },
  {
    id: 'award-3',
    slug: 'award-3',
    status: 'published',
    title:
      '\u0417\u0410\u041f\u041e\u041b\u041d\u0418\u0422\u042c: \u043d\u0430\u0433\u0440\u0430\u0434\u0430 3',
    project:
      '\u0417\u0410\u041f\u041e\u041b\u041d\u0418\u0422\u042c: \u043f\u0440\u043e\u0435\u043a\u0442 \u0434\u043b\u044f \u043d\u0430\u0433\u0440\u0430\u0434\u044b 3',
    href: 'https://example.com/award-3',
    logo: { source: 'local', src: awardLogo3, alt: '' },
    date_created: '2026-12-23',
    date_updated: '2026-12-23',
  },
  {
    id: 'award-4',
    slug: 'award-4',
    status: 'published',
    title:
      '\u0417\u0410\u041f\u041e\u041b\u041d\u0418\u0422\u042c: \u043d\u0430\u0433\u0440\u0430\u0434\u0430 4',
    project:
      '\u0417\u0410\u041f\u041e\u041b\u041d\u0418\u0422\u042c: \u043f\u0440\u043e\u0435\u043a\u0442 \u0434\u043b\u044f \u043d\u0430\u0433\u0440\u0430\u0434\u044b 4',
    href: 'https://example.com/award-4',
    logo: { source: 'local', src: awardLogo4, alt: '' },
    date_created: '2026-12-23',
    date_updated: '2026-12-23',
  },
  {
    id: 'award-5',
    slug: 'award-5',
    status: 'published',
    title:
      '\u0417\u0410\u041f\u041e\u041b\u041d\u0418\u0422\u042c: \u043d\u0430\u0433\u0440\u0430\u0434\u0430 5',
    project:
      '\u0417\u0410\u041f\u041e\u041b\u041d\u0418\u0422\u042c: \u043f\u0440\u043e\u0435\u043a\u0442 \u0434\u043b\u044f \u043d\u0430\u0433\u0440\u0430\u0434\u044b 5',
    href: 'https://example.com/award-5',
    logo: { source: 'local', src: awardLogo5, alt: '' },
    date_created: '2026-12-23',
    date_updated: '2026-12-23',
  },
];
