import { defineConfig } from 'astro/config';
import { site } from './src/config/site.ts';

/**
 * Launch gate. On GitHub Actions (CI=true) the build FAILS while any of
 * these are unresolved, so an unfinished site can't be deployed by accident.
 * Local builds only print warnings.
 */
const blockers = [
  site.domain.includes('YOUR-DOMAIN') && 'site.domain is still a placeholder',
  !site.contact.bookingEmailConfirmed && 'contact.bookingEmail is not confirmed (set bookingEmailConfirmed: true)',
  !/^G-[A-Z0-9]+$/.test(site.analytics.ga4Id) && 'analytics.ga4Id is not set',
  site.showPlaceholders && 'showPlaceholders is true (placeholder boxes would be visible)',
].filter(Boolean);

if (blockers.length) {
  const msg = `\n[launch gate] Not ready to publish:\n  - ${blockers.join('\n  - ')}\n`;
  if (process.env.CI) throw new Error(msg);
  console.warn(msg);
}

export default defineConfig({
  site: site.domain, // set the domain once, in src/config/site.ts
  output: 'static',
  build: { inlineStylesheets: 'always' }, // no render-blocking CSS request
  compressHTML: true,
});
