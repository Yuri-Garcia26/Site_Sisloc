// Página do Sistema de Gestão (ERP). Base: preview "erp-page" (site-pages/sisloc-sistema-de-gestao),
// adaptada ao site: metadados da planilha de SEO, formulário RD no fim, sem repetir as seções da Home
// (números, cards de soluções, card animado do ERP, depoimentos e fotos), que deram lugar a
// destaques do ERP, fluxo da locação, links para os outros produtos e dúvidas frequentes.
import type { CSSProperties } from 'react';
import { ArrowRight, ArrowUpRight, Boxes, Building2, Headset, PlugZap } from 'lucide-react';
import { RdForm } from '@/components/forms/RdForm';
import HeroGradient from '@/components/home/HeroGradient';
import HomeEffects from '@/components/home/HomeEffects';
import { PALETTE_CTA_ESCURO } from '@/components/home/palettes';
import WhatsAppLink from '@/components/home/WhatsAppLink';
import { ErpFlow } from '@/components/erp/ErpFlow';
import { ALEM_DO_ERP, FAQ_ERP, INTEGRACOES } from '@/components/erp/data';
import { SplitWords, Tilt } from '@/components/erp/fx';
import { IntegrationHub } from '@/components/erp/IntegrationHub';
import { ModuleTabs } from '@/components/erp/ModuleTabs';
import { PinnedStory } from '@/components/erp/PinnedStory';
import { SislocMark3D } from '@/components/erp/SislocMark3D';
import s from '@/components/erp/ErpPage.module.css';
import { JsonLd } from '@/components/seo/JsonLd';
import { company } from '@/content/company';
import { pages } from '@/content/seo';
import { SITE_URL } from '@/lib/env';
import { buildMetadata } from '@/lib/metadata';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata = buildMetadata(pages.erp);

const delay = (i: number) => ({ '--d': `${i * 0.09}s` }) as CSSProperties;

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Sisloc ERP',
  applicationCategory: 'BusinessApplication',
  description: pages.erp.description,
  url: `${SITE_URL}${pages.erp.path}`,
  publisher: { '@type': 'Organization', name: company.name, url: `${SITE_URL}/` },
  featureList: [
    'Fiscal',
    'Financeiro',
    'Controladoria',
    'Suprimentos',
    'Compras',
    'Produção',
    'Comercial',
    'Vendas',
    'Transporte',
    'Gerencial',
    'Locação',
    'Manutenção',
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ERP.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

const DESTAQUES = [
  {
    icon: Boxes,
    titulo: '12 módulos integrados',
    texto: 'Sem planilhas paralelas.',
  },
  {
    icon: Building2,
    titulo: 'Para todos os portes',
    texto: 'Planos que se adaptam e crescem junto com a sua locadora.',
  },
  {
    icon: PlugZap,
    titulo: 'Integrado ao mercado',
    texto: 'Power BI, Autentique, DataValid, Chatloc e APIs oficiais.',
  },
  {
    icon: Headset,
    titulo: 'Suporte especializado',
    texto: 'Chamados ilimitados, também pelo WhatsApp.',
  },
];

// Versões do Sisloc (logos de docs/site_sisloc_images-02, recoloridas para fundo escuro).
// Ordem pedida pelo marketing: Locsis, Start, Light, Sys, Custom e Platinum; o custom substitui o premium (logo gerado a partir do premium).
// O logo do Locsis é provisório (texto) até chegar o arquivo oficial.
// Logos das versões em public/logos/versoes (440x220). A Locsis usa o logo oficial em SVG
// (public/logos/locsis.svg), na versão branca para o fundo escuro.
const VERSOES: { nome: string; cor: string; svg?: string }[] = [
  { nome: 'Locsis', cor: '#ff7200', svg: '/logos/locsis-branco.svg' },
  { nome: 'start', cor: '#d9d5d2' },
  { nome: 'light', cor: '#94c356' },
  { nome: 'sys', cor: '#3ea3dc' },
  { nome: 'custom', cor: '#d7a700' },
  { nome: 'platinum', cor: '#999da2' },
];

function Plus() {
  return (
    <span className="pm" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 14 14">
        <path d="M7 1v12M1 7h12" stroke="#1a1d26" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export default function SistemaDeGestaoPage() {
  return (
    <>
      <JsonLd data={softwareSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd
        data={breadcrumbSchema([
          { label: 'Início', href: '/' },
          { label: 'Soluções', href: '/solucoes/' },
          { label: 'Sistema de Gestão', href: pages.erp.path },
        ])}
      />

      {/* ---------- Hero: gradiente vivo + símbolo 3D ---------- */}
      <section className={`hero ${s.hero}`} aria-labelledby="erp-title">
        <div className="hero-bg" aria-hidden="true">
          <HeroGradient />
        </div>
        <div className={`wrap hero-body ${s.heroBody}`}>
          <div>
            <span className={`eyebrow ${s.heroEyebrow}`}>Sistema de gestão · ERP</span>
            <h1 className={s.heroTitle} id="erp-title">
              <SplitWords>O ERP de locação</SplitWords>
              <em>
                <SplitWords delay={0.28}>mais vendido</SplitWords>
              </em>
              <SplitWords delay={0.5}>do Brasil</SplitWords>
            </h1>
            <p className="lead">
              Software de gestão para <strong>locadoras de equipamentos</strong> tem nome:{' '}
              <strong>Sisloc</strong>. Tudo o que a sua locadora precisa em um único lugar.
            </p>
            <div className="ctas">
              <a className="btn btn-primary mag" href="#contato">
                Fale com um especialista
              </a>
              <a className="btn btn-ghost" href="#modulos-financeiros">
                Ver os módulos <span className="arr">→</span>
              </a>
            </div>
          </div>
          <SislocMark3D />
        </div>
      </section>

      {/* ---------- Destaques do ERP (no lugar dos números, que já estão na Home) ---------- */}
      <section className={s.highlights} aria-label="Destaques do Sisloc ERP">
        <div className="wrap">
          <ul>
            {DESTAQUES.map(({ icon: Icon, titulo, texto }, i) => (
              <li key={titulo} className="rv" style={delay(i)}>
                <span className={s.hlIcon}>
                  <Icon size={22} strokeWidth={1.8} aria-hidden />
                </span>
                <b>{titulo}</b>
                <p>{texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Cada negócio é único (fixa durante a rolagem) ---------- */}
      <PinnedStory />

      {/* ---------- Módulos ---------- */}
      <section className={`sec ${s.modsSec}`} id="modulos-financeiros">
        <span id="modulos-gerenciais" className={s.anchor} aria-hidden="true" />
        <div className="wrap">
          <div className="sec-head rv">
            <span className="eyebrow" data-scramble>
              12 módulos integrados
            </span>
            <h2>
              <SplitWords>Conheça o que o Sisloc</SplitWords>
              <em>
                <SplitWords delay={0.2}>entrega</SplitWords>
              </em>{' '}
              <SplitWords delay={0.3}>para a sua locadora</SplitWords>
            </h2>
          </div>
          <ModuleTabs />
        </div>
      </section>

      {/* ---------- Planos: não importa o tamanho (estático, letra cheia) ---------- */}
      <section className={`dark slant ${s.plansSec}`} aria-labelledby="planos-title">
        <div className={`wrap ${s.plans}`}>
          <div className="rv">
            <span className="eyebrow" data-scramble>
              Planos sob medida
            </span>
            <h2 id="planos-title" className={s.plansTitle}>
              <SplitWords>Não importa o</SplitWords>{' '}
              <em>
                <SplitWords delay={0.2}>tamanho</SplitWords>
              </em>{' '}
              <SplitWords delay={0.3}>da sua locadora</SplitWords>
            </h2>
            <p className="lead">
              Temos planos que se adaptam ao tamanho da sua empresa e crescem junto com você.
            </p>
            <a className="btn btn-primary" href="#contato">
              Solicite uma apresentação
            </a>
          </div>
          <div className={s.versions}>
            <p className={s.versionsLabel}>Versões do Sisloc ERP</p>
            <ul>
              {VERSOES.map((v, i) => (
                <li
                  key={v.nome}
                  className="rv"
                  style={{ '--d': `${0.1 + i * 0.1}s`, '--c': v.cor } as CSSProperties}
                >
                  {v.svg ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      className={s.versionSvg}
                      src={v.svg}
                      width={180}
                      height={29}
                      alt={v.nome}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={`/logos/versoes/sisloc-${v.nome}.webp`}
                      width={440}
                      height={220}
                      alt={`Sisloc ${v.nome}`}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Tudo em um único lugar: fluxo da locação ---------- */}
      <section className={`sec ${s.oneSec}`}>
        <div className="wrap">
          <div className={`sec-head ${s.center} rv`}>
            <span className="eyebrow" data-scramble>
              Tudo em um único lugar
            </span>
            <h2>
              <SplitWords>Um ERP especializado em gestão para</SplitWords>
              <em>
                <SplitWords delay={0.35}>locadoras</SplitWords>
              </em>
            </h2>
            <p className="lead">
              Do orçamento ao recebimento, cada etapa da locação passa pelo módulo certo, com os
              dados de uma etapa seguindo para a próxima.
            </p>
          </div>
          <ErpFlow />
        </div>
      </section>

      {/* ---------- Integrações ---------- */}
      <section className={`sec ${s.soft}`}>
        <div className="wrap">
          <div className={`sec-head ${s.center} rv`}>
            <span className="eyebrow" data-scramble>
              Integrações
            </span>
            <h2>
              <SplitWords>Conecte o Sisloc a tecnologias</SplitWords>
              <em>
                <SplitWords delay={0.3}>essenciais</SplitWords>
              </em>{' '}
              <SplitWords delay={0.4}>para sua locadora</SplitWords>
            </h2>
            <p className="lead">
              O Sisloc integra ferramentas estratégicas do mercado para agilizar seus processos e
              tornar sua operação mais eficiente.
            </p>
          </div>
          <IntegrationHub />
          <div className={s.integs}>
            {INTEGRACOES.map((it, i) => {
              const body = (
                <>
                  <span className="kicker">{it.tipo}</span>
                  <h3>
                    {it.parceiro}
                    {it.href && <ArrowUpRight size={18} className={s.extIcon} aria-hidden />}
                  </h3>
                  <p>{it.texto}</p>
                  {it.href && (
                    <span className="more">
                      Ver documentação <span>→</span>
                    </span>
                  )}
                </>
              );
              return (
                <Tilt key={it.parceiro} className={`${s.integWrap} rv`} style={delay(i)} max={6}>
                  {it.href ? (
                    <a
                      className={`card ${s.integ} ${s.integApi}`}
                      href={it.href}
                      target="_blank"
                      rel="noopener"
                    >
                      {body}
                    </a>
                  ) : (
                    <article className={`card ${s.integ}`}>{body}</article>
                  )}
                </Tilt>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Além do ERP (links para os outros produtos) ---------- */}
      <section className="sec" aria-labelledby="alem-title">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="eyebrow" data-scramble>
              Ecossistema Sisloc
            </span>
            <h2 id="alem-title">
              Além do <em>ERP</em>
            </h2>
            <p className="lead">Os outros produtos da Sisloc já nascem conectados ao Sisloc ERP.</p>
          </div>
          <ul className={s.alem}>
            {ALEM_DO_ERP.map((p, i) => (
              <li key={p.href} className="rv" style={delay(i)}>
                <a href={p.href}>
                  <b>{p.titulo}</b>
                  <span>{p.texto}</span>
                  <ArrowRight size={18} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Dúvidas frequentes ---------- */}
      <section className="sec" id="faq" aria-labelledby="faq-title" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="rv">
            <span className="eyebrow" data-scramble>
              Dúvidas frequentes
            </span>
            <h2 id="faq-title">Perguntas sobre o Sisloc ERP</h2>
          </div>
          <div className="faq rv">
            {FAQ_ERP.map((f) => (
              <details key={f.q}>
                <summary>
                  {f.q}
                  <Plus />
                </summary>
                <div className="ans">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Contato (formulário RD no fim) ---------- */}
      <section className="cta" id="contato" aria-labelledby="cta-title">
        <div className="cta-bg" aria-hidden="true">
          <HeroGradient colors={PALETTE_CTA_ESCURO} speed={1.5} />
        </div>
        <div className="wrap cta-grid">
          <div className="rv">
            <span className="eyebrow" data-scramble>
              Fale com a gente
            </span>
            <h2 id="cta-title">
              Veja o <em>Sisloc ERP</em> funcionando na realidade da sua locadora
            </h2>
            <p>
              Nossa equipe de especialistas apresenta os módulos que fazem sentido para o estágio
              atual do seu negócio e ajuda a planejar o crescimento da sua locadora de maneira{' '}
              <strong>sustentável e rentável.</strong>
            </p>
            <div className="wa-row">
              <WhatsAppLink location="cta_erp" message="Quero conhecer o Sisloc ERP" />
            </div>
          </div>
          <div className="form rv" id="form-erp-apresentacao" style={delay(2)}>
            <h3>Solicite agora uma apresentação do Sisloc</h3>
            <RdForm formId="form-erp-apresentacao" formName="Sistema de Gestão" />
            <p className="legal">
              Ao enviar, você concorda com a{' '}
              <a href="/politica-de-privacidade/" style={{ textDecoration: 'underline' }}>
                Política de Privacidade
              </a>{' '}
              da Sisloc.
            </p>
          </div>
        </div>
      </section>

      <HomeEffects />
    </>
  );
}
