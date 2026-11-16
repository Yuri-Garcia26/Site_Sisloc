// Sobre Nós: pacote aprovado (docs/sobre-nos-nextjs), integrado ao site com os metadados da planilha de SEO.
import { SobreNos } from '@/components/sobre-nos/SobreNos';
import { JsonLd } from '@/components/seo/JsonLd';
import { company } from '@/content/company';
import { pages } from '@/content/seo';
import { SITE_URL } from '@/lib/env';
import { buildMetadata } from '@/lib/metadata';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata = buildMetadata(pages.sobreNos);

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: pages.sobreNos.title,
  description: pages.sobreNos.description,
  url: `${SITE_URL}${pages.sobreNos.path}`,
  about: { '@type': 'Organization', name: company.name, url: `${SITE_URL}/`, foundingDate: '1991' },
};

export default function SobreNosPage() {
  return (
    <>
      <JsonLd data={aboutSchema} />
      <JsonLd
        data={breadcrumbSchema([
          { label: 'Início', href: '/' },
          { label: 'Sobre Nós', href: pages.sobreNos.path },
        ])}
      />
      <SobreNos />
    </>
  );
}
