import type { Metadata } from 'next';
import { Sparkles } from 'lucide-react';
import { LeadFormSection } from '@/components/forms/LeadFormSection';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { CtaBanner } from '@/components/ui/CtaBanner';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { IsaHighlight } from '@/components/ui/IsaHighlight';
import { LogoStrip } from '@/components/ui/LogoStrip';
import { Section } from '@/components/ui/Section';
import { StatCounter } from '@/components/ui/StatCounter';
import { TestimonialsCarousel } from '@/components/ui/TestimonialsCarousel';
import { faq, testimonials } from '@/content/home';
import { integrations, stats } from '@/content/products';

export const metadata: Metadata = {
  title: 'Styleguide | Sisloc',
  robots: { index: false, follow: false },
};

const brandScale = [
  ['50', 'bg-brand-50'],
  ['100', 'bg-brand-100'],
  ['200', 'bg-brand-200'],
  ['300', 'bg-brand-300'],
  ['400', 'bg-brand-400'],
  ['500', 'bg-brand-500'],
  ['600', 'bg-brand-600'],
  ['700', 'bg-brand-700'],
  ['800', 'bg-brand-800'],
  ['900', 'bg-brand-900'],
];

export default function StyleguidePage() {
  return (
    <>
      <section aria-labelledby="styleguide-titulo" className="relative px-4 pt-16 pb-28 sm:px-6">
        <div data-pause-offscreen className="mesh" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="relative mx-auto max-w-6xl">
          <p className="font-bold tracking-widest text-brand-800">FASE 0</p>
          <h1
            id="styleguide-titulo"
            className="mt-3 text-4xl font-extrabold tracking-tight sm:text-6xl"
          >
            Styleguide Sisloc
          </h1>
          <p className="mt-5 max-w-2xl text-xl text-ink-soft">
            Tokens e componentes para aprovação antes da Home.
          </p>
        </div>
      </section>

      <Section id="cores" title="Cores">
        <ul className="grid grid-cols-5 gap-2 sm:grid-cols-10">
          {brandScale.map(([name, color]) => (
            <li key={name}>
              <span className={`block h-14 rounded-control ${color}`} />
              <span className="text-sm">{name}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="tipografia" title="Tipografia" tone="surface">
        <p className="text-4xl font-extrabold tracking-tight sm:text-6xl">Título de hero</p>
        <p className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Título de seção</p>
        <p className="mt-4 text-lg font-bold">Título de card</p>
        <p className="mt-4 max-w-2xl text-ink-soft">
          Texto base de 16px com entrelinha generosa, para leitura confortável no celular.
        </p>
      </Section>

      <Section id="botoes" title="Botões">
        <div className="flex flex-wrap items-center gap-4">
          <Button href="#botoes">Solicite uma apresentação</Button>
          <Button href="#botoes" variant="dark">
            Fale com um especialista
          </Button>
          <Button href="#botoes" variant="outline">
            Quero saber mais
          </Button>
          <Button href="#botoes" variant="link">
            Saiba mais
          </Button>
        </div>
      </Section>

      <Section id="cartoes" title="Cards" tone="surface">
        <div className="grid gap-5 md:grid-cols-3">
          <Card title="Fiscal" icon={<Sparkles aria-hidden="true" className="size-6" />}>
            Emissão de notas fiscais
          </Card>
          <Card title="Força de Vendas" href="#cartoes">
            Otimize sua gestão comercial e o desempenho de seus vendedores
          </Card>
          <Card title="Gestão estratégica" href="#cartoes">
            Acompanhe os resultados na palma da mão e faça aprovações de qualquer lugar
          </Card>
        </div>
      </Section>

      <Section id="numeros" title="Números de impacto">
        <StatCounter stats={stats} />
      </Section>

      <Section id="breadcrumb" title="Breadcrumb" tone="surface">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Soluções', href: '/solucoes/' },
            { label: 'Força de Vendas', href: '/solucoes/forca-de-vendas/' },
          ]}
        />
      </Section>

      <div className="py-section">
        <IsaHighlight />
      </div>

      <Section id="depoimentos" title="O que dizem nossos clientes" tone="surface">
        <TestimonialsCarousel items={testimonials} />
      </Section>

      <Section id="integracoes" title="Integrações">
        <LogoStrip names={integrations} />
      </Section>

      <Section id="faq" title="FAQ" tone="surface">
        <FaqAccordion items={faq} />
      </Section>

      <LeadFormSection
        id="fale-conosco"
        title="Fale com a gente!"
        formId="styleguide"
        formName="Styleguide"
      >
        Formulário real do RD Station, carregado ao entrar na tela. Não envie dados de teste aqui.
      </LeadFormSection>

      <CtaBanner
        id="cta"
        title="Fale com a gente!"
        action={<Button href="#cta">Solicite agora uma apresentação do Sisloc</Button>}
      >
        Esteja entre as maiores e melhores locadoras do Brasil com o Sisloc!
      </CtaBanner>
    </>
  );
}
