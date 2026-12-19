// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://pryw.dev',
  // URLs without a trailing slash: matches internal links, canonicals and the sitemap
  trailingSlash: 'never',
  // Renamed project slugs: keep old links working
  redirects: {
    '/proyectos/dashboard-asamblea-nacional': '/proyectos/retrowiki',
    '/en/projects/dashboard-asamblea-nacional': '/en/projects/retrowiki',
    '/proyectos/gad-ibarra-name-checker': '/proyectos/name-checker',
    '/en/projects/gad-ibarra-name-checker': '/en/projects/name-checker',
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'es', locales: { es: 'es-EC', en: 'en-US' } },
      // Build date as lastmod: tells crawlers every page should be re-read after a deploy
      serialize(item) {
        item.lastmod = new Date().toISOString();
        return item;
      },
    }),
    mdx(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});