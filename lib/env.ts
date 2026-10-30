export const SITE_URL = 'https://sisloc.com';

export const siteEnv = process.env.NEXT_PUBLIC_ENV === 'production' ? 'production' : 'staging';
export const isProduction = siteEnv === 'production';
export const consentModeEnabled = process.env.NEXT_PUBLIC_CONSENT_MODE === 'true';
export const bingVerification = process.env.NEXT_PUBLIC_BING_VERIFICATION || undefined;
