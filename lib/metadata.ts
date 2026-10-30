import type { Metadata } from 'next';
import type { PageSeo } from '@/content/seo';
import { SITE_URL } from './env';

export function buildMetadata(page: PageSeo): Metadata {
  const url = `${SITE_URL}${page.path}`;
  const image = page.ogImage ?? '/og/default.png';
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      siteName: 'Sisloc',
      url,
      title: page.title,
      description: page.description,
      images: [{ url: image, width: 1200, height: 630, alt: page.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: [image],
    },
  };
}
