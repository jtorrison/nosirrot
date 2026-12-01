import { site } from '../config/site';

export function GET() {
  return new Response(`User-agent: *\nAllow: /\nDisallow: /bigmike\n\nSitemap: ${site.domain}/sitemap.xml\n`, {
    headers: { 'Content-Type': 'text/plain' },
  });
}
