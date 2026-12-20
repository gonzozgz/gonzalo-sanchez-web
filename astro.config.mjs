import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// En GitHub Pages sin dominio propio la web vive en /gonzalo-sanchez-web/.
// Con dominio propio: SITE=https://tudominio.es BASE=/ (y archivo public/CNAME).
export default defineConfig({
  site: process.env.SITE || 'https://gonzozgz.github.io',
  base: process.env.BASE || '/gonzalo-sanchez-web',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
