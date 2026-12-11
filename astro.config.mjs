// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.nakvetlo.cz',
  trailingSlash: 'never',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  // 301 ze starých URL (WebRedakce) – zachová SEO a odkazy z Google Map/FB
  redirects: {
    '/vitejte-na-strankach-kvetinarstvi-nakvetlocz': '/#o-nas',
    '/nabidka-sluzeb': '/sluzby',
    '/nabidka-sluzeb/rezane-a-darkove-balene-kvetiny': '/sluzby/kytice',
    '/nabidka-sluzeb/pokojove-kvetiny': '/sluzby/pokojove-rostliny',
    '/nabidka-sluzeb/dekoracni-vence': '/sluzby/dekoracni-vence',
    '/nabidka-sluzeb/kvetinova-aranz': '/sluzby/aranzmany',
    '/nabidka-sluzeb/trvanliva-aranz-a-susina': '/sluzby/susene-kvetiny',
    '/nabidka-sluzeb/svatebni-kvetiny': '/sluzby/svatby',
    '/nabidka-sluzeb/smutecni-kvetiny': '/sluzby/smutecni-floristika',
    '/nabidka-sluzeb/advent': '/sluzby/advent',
    '/fotogalerie': '/galerie',
  },
});
