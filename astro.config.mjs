import { defineConfig } from 'astro/config';
import { site } from './src/config/site.ts';

export default defineConfig({
  site: site.domain, // set the domain once, in src/config/site.ts
  output: 'static',
  build: { inlineStylesheets: 'always' }, // no render-blocking CSS request
  compressHTML: true,
});
