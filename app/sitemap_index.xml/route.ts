import { isProduction, SITE_URL } from '@/lib/env';

export const dynamic = 'force-static';

export function GET() {
  // O sitemap de posts é do WordPress (blog), que só existe no domínio oficial.
  const entries = (
    isProduction ? ['sitemap-pages.xml', 'sitemap-posts.xml'] : ['sitemap-pages.xml']
  )
    .map((file) => `<sitemap><loc>${SITE_URL}/${file}</loc></sitemap>`)
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</sitemapindex>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
