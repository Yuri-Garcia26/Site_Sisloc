import { publishedPages } from '@/content/seo';
import { isProduction, SITE_URL } from '@/lib/env';

export const dynamic = 'force-static';

export function GET() {
  const entries = isProduction
    ? publishedPages.map((page) => `<url><loc>${SITE_URL}${page.path}</loc></url>`).join('')
    : '';
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
