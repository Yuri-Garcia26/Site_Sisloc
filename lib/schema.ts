import { company } from '@/content/company';
import { SITE_URL } from './env';

const address = {
  '@type': 'PostalAddress',
  streetAddress: company.address.street,
  addressLocality: company.address.city,
  addressRegion: company.address.state,
  postalCode: company.address.postalCode,
  addressCountry: company.address.country,
};

const identity = {
  name: company.name,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logos/sisloc-orange.png`,
  telephone: company.phone.e164,
  address,
  foundingDate: String(company.foundingYear),
  ...(company.legalName ? { legalName: company.legalName } : {}),
  ...(company.cnpj ? { taxID: company.cnpj } : {}),
  ...(company.social.length ? { sameAs: company.social.map((s) => s.url) } : {}),
};

const context = { '@context': 'https://schema.org' };

export const organizationSchema = () => ({ ...context, '@type': 'Organization', ...identity });

export const localBusinessSchema = () => ({
  ...context,
  '@type': 'LocalBusiness',
  ...identity,
  image: `${SITE_URL}/og/default.png`,
});

export const websiteSchema = () => ({
  ...context,
  '@type': 'WebSite',
  name: company.brand,
  url: `${SITE_URL}/`,
  inLanguage: 'pt-BR',
});

export const faqSchema = (items: { question: string; answer: string }[]) => ({
  ...context,
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
});

export const softwareSchema = (data: {
  name: string;
  description: string;
  path: string;
  operatingSystem: string;
  about?: string;
}) => ({
  ...context,
  '@type': 'SoftwareApplication',
  name: data.name,
  description: data.description,
  url: `${SITE_URL}${data.path}`,
  applicationCategory: 'BusinessApplication',
  operatingSystem: data.operatingSystem,
  publisher: { '@type': 'Organization', name: company.name },
  ...(data.about ? { about: data.about } : {}),
});

export const breadcrumbSchema = (items: { label: string; href: string }[]) => ({
  ...context,
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.label,
    item: `${SITE_URL}${item.href}`,
  })),
});
