import HomeEffects from '@/components/home/HomeEffects';
import Advantages from '@/components/isa/Advantages';
import HowItWorks from '@/components/isa/HowItWorks';
import IntegrationStrip from '@/components/isa/IntegrationStrip';
import IsaFamily from '@/components/isa/IsaFamily';
import IsaContact from '@/components/isa/IsaContact';
import IsaEffects from '@/components/isa/IsaEffects';
import IsaHero from '@/components/isa/IsaHero';
import RoutineSection from '@/components/isa/RoutineSection';
import { JsonLd } from '@/components/seo/JsonLd';
import { company } from '@/content/company';
import { pages } from '@/content/seo';
import { SITE_URL } from '@/lib/env';
import { buildMetadata } from '@/lib/metadata';
import { breadcrumbSchema } from '@/lib/schema';
import '@/styles/sisloc-isa.css';
import '@/styles/isa-whatsapp.css';
import '@/styles/isa-family.css';
import '@/styles/isa-scene.css';
import '@/styles/isa-integr.css';

export const metadata = buildMetadata(pages.isa);

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'ISA — Inteligência Artificial da Sisloc',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Artificial Intelligence',
  operatingSystem: 'WhatsApp (Android, iOS, Web)',
  description: pages.isa.description,
  url: `${SITE_URL}${pages.isa.path}`,
  publisher: { '@type': 'Organization', name: company.name, url: `${SITE_URL}/` },
  featureList: [
    'ISA Assistente de Vendas',
    'ISA Analista de Dados',
    'ISA Avisa: alertas proativos (para usuários da ISA Assistente de Vendas e da ISA Analista de Dados)',
    'Criação de propostas pelo WhatsApp',
    'Visão 360º do cliente',
    'Prospecção por geolocalização (raio de até 10 km)',
    'Visão computacional: da foto ao cadastro no Sisloc',
    'Relatório Visão 360º do cliente em PDF',
    'Relatórios em PDF para análise',
    'Integração com Sisloc ERP e CRM Força de Vendas',
  ],
};

export default function IsaPage() {
  return (
    <>
      <JsonLd data={softwareSchema} />
      <JsonLd
        data={breadcrumbSchema([
          { label: 'Início', href: '/' },
          { label: 'Soluções', href: '/solucoes/' },
          { label: 'ISA', href: pages.isa.path },
        ])}
      />
      <IsaHero />
      <IntegrationStrip />
      <IsaFamily />
      <RoutineSection />
      <HowItWorks />
      <Advantages />
      <IsaContact />
      <HomeEffects />
      <IsaEffects />
    </>
  );
}
