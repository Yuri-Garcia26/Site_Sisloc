// Soluções: página que reúne os produtos da Sisloc. No site antigo, /solucoes/ era uma versão antiga da
// página do ERP; aqui ela vira o índice das soluções (destino do "Início › Soluções" das páginas de
// produto), com o título do site antigo e os textos curtos do menu Soluções.
import type { CSSProperties } from 'react';
import Image from 'next/image';
import {
  Bot,
  Building2,
  ChartPie,
  Handshake,
  LayoutGrid,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';
import { SplitWords, Tilt } from '@/components/erp/fx';
import e from '@/components/erp/ErpPage.module.css';
import HeroGradient from '@/components/home/HeroGradient';
import HomeEffects from '@/components/home/HomeEffects';
import { ProductContact } from '@/components/solucoes/ProductContact';
import s from '@/components/solucoes/Solucoes.module.css';
import { JsonLd } from '@/components/seo/JsonLd';
import { solutionsMenu } from '@/content/navigation';
import { pages } from '@/content/seo';
import { SITE_URL } from '@/lib/env';
import { buildMetadata } from '@/lib/metadata';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata = buildMetadata(pages.solucoes);

const d = (i: number) => ({ '--d': `${i * 0.07}s` }) as CSSProperties;

// Mesma ordem e textos do menu Soluções; o ícone de cada produto fica aqui.
const ICONES: Record<string, LucideIcon> = {
  'ERP Sisloc': LayoutGrid,
  Locsis: Building2,
  'CRM de Vendas': Handshake,
  'Gestão Estratégica': ChartPie,
  'Serviços Operacionais': Smartphone,
  ISA: Bot,
};

const listaSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Soluções Sisloc',
  itemListElement: solutionsMenu.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.label,
    url: item.href.startsWith('http') ? item.href : `${SITE_URL}${item.href}`,
  })),
};

export default function SolucoesPage() {
  return (
    <>
      <JsonLd data={listaSchema} />
      <JsonLd
        data={breadcrumbSchema([
          { label: 'Início', href: '/' },
          { label: 'Soluções', href: pages.solucoes.path },
        ])}
      />

      <section className={`hero ${e.hero}`} aria-labelledby="solucoes-title">
        <div className="hero-bg" aria-hidden="true">
          <HeroGradient />
        </div>
        <div className={`wrap hero-body ${e.heroBody}`}>
          <div>
            <span className={`eyebrow ${e.heroEyebrow}`}>Soluções</span>
            <h1 className={e.heroTitle} id="solucoes-title">
              <SplitWords>Software de gestão para locadoras tem nome:</SplitWords>{' '}
              <em>
                <SplitWords delay={0.35}>Sisloc</SplitWords>
              </em>
            </h1>
            <p className="lead">
              O sistema de gestão mais vendido do Brasil e um conjunto de soluções integradas que
              facilitam o dia a dia da sua locadora e ajudam a sua empresa a crescer.
            </p>
            <div className="ctas">
              <a className="btn btn-primary mag" href="#contato">
                Fale com um especialista
              </a>
              <a className="btn btn-ghost" href="#produtos">
                Conheça as soluções <span className="arr">→</span>
              </a>
            </div>
          </div>
          <div className={s.heroVis}>
            <Image
              src="/images/dashboard-bi-gestao-a-vista-multiplataforma-sisloc.webp"
              width={609}
              height={377}
              alt="Sistemas da Sisloc em notebook, tablet e celular"
              className={s.heroImg}
              sizes="(min-width: 980px) 620px, 100vw"
              priority
            />
          </div>
        </div>
      </section>

      <section className={`sec ${s.soft}`} id="produtos" aria-labelledby="produtos-title">
        <div className="wrap">
          <div className={`sec-head ${s.center} rv`}>
            <span className="eyebrow" data-scramble>
              Tudo em um único lugar
            </span>
            <h2 id="produtos-title">
              Conheça todas as soluções <em>integradas da Sisloc</em>
            </h2>
            <p className="lead">
              Além do Sistema de Gestão (ERP), a Sisloc possui diversos produtos que facilitam o dia
              a dia da sua locadora e ajudam a sua empresa a crescer.
            </p>
          </div>
          <div className={`${s.feats} ${s.three}`}>
            {solutionsMenu.map(({ label, href, desc }, i) => {
              const Icon = ICONES[label] ?? LayoutGrid;
              const externo = href.startsWith('http');
              return (
                <Tilt key={label} className="rv" style={d(i)} max={6}>
                  <a
                    className={`card ${s.feat} ${s.featLink}`}
                    href={href}
                    {...(externo ? { target: '_blank', rel: 'noopener' } : {})}
                  >
                    <span className={s.featIc}>
                      <Icon size={22} strokeWidth={1.8} aria-hidden />
                    </span>
                    <h3>{label}</h3>
                    <p>{desc}</p>
                    <span className="more">
                      {externo ? 'Visitar o site' : 'Saiba mais'} <span>→</span>
                    </span>
                  </a>
                </Tilt>
              );
            })}
          </div>
        </div>
      </section>

      <ProductContact
        title={
          <>
            Quer saber qual solução é a ideal para a <em>sua locadora?</em>
          </>
        }
        formId="form-solucoes-apresentacao"
        formName="Soluções"
        waLocation="cta_solucoes"
        waMessage="Quero conhecer as soluções da Sisloc"
      />
      <HomeEffects />
    </>
  );
}
