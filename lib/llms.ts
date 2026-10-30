import { company, fullAddress, yearsSinceFounding } from '@/content/company';
import { integrations, isa, products, stats } from '@/content/products';
import { SITE_URL } from './env';

export function buildLlmsTxt() {
  const lines = [
    '# Sisloc',
    '',
    `> ERP para locadoras de equipamentos e bens móveis, desde ${company.foundingYear}, em ${company.address.city}/${company.address.state}.`,
    '',
    '## Empresa',
    `- Nome: ${company.name}`,
    `- Endereço: ${fullAddress}`,
    `- Telefone: ${company.phone.display}`,
    `- Tempo de mercado: ${yearsSinceFounding()} anos`,
    '',
    '## Números',
    ...stats.map((stat) => `- ${stat.value}: ${stat.label}`),
    '',
    '## Soluções',
    ...products.map((p) => `- [${p.name}](${SITE_URL}${p.url}): ${p.summary}`),
    `- [${isa.name}](${isa.url}): ${isa.summary}`,
    '',
    '## Integrações',
    ...integrations.map((name) => `- ${name}`),
    '',
    '## Páginas principais',
    `- [Home](${SITE_URL}/)`,
    `- [Sobre Nós](${SITE_URL}/sobre-nos/)`,
    `- [Blog](${SITE_URL}/blog/)`,
  ];
  return `${lines.join('\n')}\n`;
}
