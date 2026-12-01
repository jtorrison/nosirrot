import { defineConfig } from 'astro/config';

export default defineConfig({
  // Set to your production URL (also update site.domain in src/config/site.ts).
  site: 'https://www.YOUR-DOMAIN.com',
  output: 'static',
  build: { inlineStylesheets: 'always' }, // no render-blocking CSS request
  compressHTML: true,
});
