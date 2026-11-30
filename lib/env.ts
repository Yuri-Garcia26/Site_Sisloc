// Domínio oficial. O site só libera indexação quando é publicado nele.
export const OFFICIAL_URL = 'https://sisloc.com';

// URL base de canonical, Open Graph, sitemaps, robots.txt, llms.txt e JSON-LD.
// Vem de NEXT_PUBLIC_SITE_URL (os scripts build:staging e build:production já definem).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || OFFICIAL_URL).replace(/\/+$/, '');

// Indexação só com as duas chaves: build de produção E URL do domínio oficial.
// Qualquer outro caso (workers.dev, homologação, build sem variável) sai com noindex, nofollow.
export const isProduction =
  process.env.NEXT_PUBLIC_ENV === 'production' && SITE_URL === OFFICIAL_URL;
export const siteEnv = isProduction ? 'production' : 'staging';
export const consentModeEnabled = process.env.NEXT_PUBLIC_CONSENT_MODE === 'true';
export const bingVerification = process.env.NEXT_PUBLIC_BING_VERIFICATION || undefined;
