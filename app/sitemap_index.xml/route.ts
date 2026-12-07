import { isProduction, SITE_URL } from '@/lib/env';

export const dynamic = 'force-static';

export function GET() {
  // Sitemap de posts do blog (WordPress na TurboCloud): só com o endereço certo. Hoje o /blog/sitemap.xml
  // do WordPress redireciona para uma página 404; quando o marketing corrigir, pôr o endereço aqui.
  const BLOG_SITEMAP: string | null = null;
  const entries = (
    isProduction && BLOG_SITEMAP ? ['sitemap-pages.xml', BLOG_SITEMAP] : ['sitemap-pages.xml']
  )
    .map((file) => `<sitemap><loc>${SITE_URL}/${file}</loc></sitemap>`)
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</sitemapindex>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
