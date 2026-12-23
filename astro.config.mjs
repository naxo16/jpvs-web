// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://jpvs.cl',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      changefreq: 'monthly',
      priority: 0.7,
      lastmod: new Date(),
      serialize(item) {
        if (item.url === 'https://jpvs.cl/') {
          return {
            ...item,
            changefreq: 'weekly',
            priority: 1.0,
          };
        }
        if (item.url.includes('/servicios/')) {
          return {
            ...item,
            changefreq: 'monthly',
            priority: 0.8,
          };
        }
        if (
          item.url.includes('/politicas-de-privacidad') ||
          item.url.includes('/terminos-y-condiciones')
        ) {
          return {
            ...item,
            changefreq: 'yearly',
            priority: 0.3,
          };
        }
        return item;
      },
    }),
  ],
});
