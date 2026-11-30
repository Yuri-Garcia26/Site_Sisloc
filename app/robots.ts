import type { MetadataRoute } from 'next';
import { isProduction, SITE_URL } from '@/lib/env';

export const dynamic = 'force-static';

const AI_BOTS = [
  'GPTBot',
  'ChatGPT-User',
  'ClaudeBot',
  'anthropic-ai',
  'PerplexityBot',
  'Google-Extended',
];

export default function robots(): MetadataRoute.Robots {
  // Fora do domínio oficial o rastreio fica liberado de propósito: o robô precisa abrir a página
  // para ler o noindex, nofollow (meta tag e cabeçalho X-Robots-Tag) e tirar a URL do índice.
  if (!isProduction) {
    return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE_URL}/sitemap_index.xml` };
  }
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/wp-admin/', '/styleguide/', '/api/'] },
      { userAgent: AI_BOTS, allow: '/' },
    ],
    sitemap: `${SITE_URL}/sitemap_index.xml`,
  };
}
