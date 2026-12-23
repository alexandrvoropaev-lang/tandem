// @ts-check
import { defineConfig, envField } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import partytown from '@astrojs/partytown';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://tandem-digital.ru',
  output: 'static',
  trailingSlash: 'always',
  prefetch: true,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/privacy/'),
    }),
    partytown({
      config: { forward: ['dataLayer.push', 'gtag'] },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  env: {
    schema: {
      PUBLIC_STAGING: envField.boolean({
        context: 'client',
        access: 'public',
        default: false,
      }),
      DIRECTUS_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
      DIRECTUS_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
      DIRECTUS_PREVIEW_TOKEN: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
    },
  },
});
