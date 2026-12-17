import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import newTab from './new-tab.mjs';
import { updated } from './src/lib/updated.mjs';
export default defineConfig({
  site: 'https://gointomedicalbilling.com',
  trailingSlash: 'always',
  integrations: [sitemap({ serialize: (item) => ({ ...item, lastmod: updated(new URL(item.url).pathname) }) }), newTab()],
});
