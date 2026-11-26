// Gestão Estratégica: Gestão à Vista (BI) e Sisloc Gerencia (aprovações). Conteúdo do site atual,
// no padrão visual das páginas novas.
import type { CSSProperties } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  BadgeCheck,
  BellRing,
  ChartPie,
  CheckCheck,
  CircleDollarSign,
  Clock,
  FileText,
  Gauge,
  Hammer,
  KeyRound,
  MapPin,
  MessageCircle,
  MonitorSmartphone,
  Package,
  Receipt,
  ShoppingCart,
  Target,
  Smartphone,
  TrendingUp,
  UserCheck,
  Wallet,
  Zap,
} from 'lucide-react';
import { SplitWords, Tilt } from '@/components/erp/fx';
import e from '@/components/erp/ErpPage.module.css';
import HeroGradient from '@/components/home/HeroGradient';
import HomeEffects from '@/components/home/HomeEffects';
import { NotClient } from '@/components/solucoes/NotClient';
import { ProductContact } from '@/components/solucoes/ProductContact';
import { BiDashboard } from '@/components/solucoes/visuals';
import { GavCharts } from '@/components/solucoes/GavCharts';
import { Motion } from '@/components/solucoes/Motion';
import s from '@/components/solucoes/Solucoes.module.css';
import { JsonLd } from '@/components/seo/JsonLd';
import { company } from '@/content/company';
import { pages } from '@/content/seo';
import { SITE_URL } from '@/lib/env';
import { buildMetadata } from '@/lib/metadata';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata = buildMetadata(pages.gestaoEstrategica);

const d = (i: number) => ({ '--d': `${i * 0.07}s` }) as CSSProperties;

const GRAFICOS = [
  { icon: Package, t: 'Estoque', p: 'Controle de entradas, saídas e níveis de estoque.' },
  { icon: KeyRound, t: 'Locação', p: 'Taxas de ocupação, rental rate e contratos ativos.' },
  {
    icon: Hammer,
    t: 'Manutenção',
    p: 'Histórico e status das manutenções realizadas nos equipamentos.',
  },
  {
    icon: Wallet,
    t: 'CAR',
    p: 'Dados detalhados sobre contas a receber e evolução da inadimplência.',
  },
  {
    icon: ShoppingCart,
    t: 'Compras',
    p: 'Análise de compras efetuadas, fornecedores e custos associados.',
  },
  {
    icon: TrendingUp,
    t: 'Vendas',
    p: 'Desempenho de vendas, produtos mais vendidos, top clientes e vendedores.',
  },
  {
    icon: Receipt,
    t: 'Faturamento',
    p: 'Relatórios financeiros detalhados sobre faturamento e receitas.',
  },
  {
    icon: CircleDollarSign,
    t: 'CAP',
    p: 'Informações sobre as contas a pagar, vencimentos e títulos em aberto.',
  },
];
// Curvas decorativas dos mini gráficos (uma por área).
const SPARKS = [
  'M0 26 L20 22 L40 24 L60 14 L80 16 L100 6',
  'M0 24 L20 18 L40 20 L60 12 L80 10 L100 4',
  'M0 14 L20 18 L40 12 L60 16 L80 8 L100 10',
  'M0 10 L20 14 L40 12 L60 18 L80 16 L100 22',
  'M0 22 L20 16 L40 18 L60 10 L80 14 L100 8',
  'M0 26 L20 20 L40 16 L60 18 L80 8 L100 4',
  'M0 20 L20 22 L40 14 L60 12 L80 10 L100 6',
  'M0 12 L20 10 L40 16 L60 14 L80 18 L100 16',
];
// Vantagens do Gestão à Vista (grid de 6 cards, priorizando IA e recursos modernos)
const VANTAGENS_GAV = [
  {
    icon: MessageCircle,
    t: 'Consulte os dados da sua locadora por voz ou texto direto no WhatsApp com a ISA',
  },
  { icon: FileText, t: 'Relatórios automáticos em PDF com a ISA sem custo adicional' },
  { icon: BellRing, t: 'Alertas inteligentes e agendados no WhatsApp com a ISA Avisa' },
  { icon: Target, t: 'Decisões mais assertivas e sem "achismo", baseadas em dados reais' },
  {
    icon: Gauge,
    t: 'Mais de 100 gráficos prontos e indicadores personalizados em um só lugar',
  },
  { icon: MonitorSmartphone, t: 'Acesso Web e Mobile com modos Light e Dark' },
];

const VANTAGENS = [
  {
    icon: CheckCheck,
    t: 'Aprovação de solicitações de compra, pedidos de compra e contas a pagar',
  },
  { icon: Zap, t: 'Gestão mais ágil e eficiente' },
  { icon: BadgeCheck, t: 'Autorização em poucos cliques' },
  { icon: Clock, t: 'A empresa não fica parada pendente de aprovações' },
  { icon: MapPin, t: 'Flexibilidade para fazer liberações de qualquer lugar' },
  { icon: Smartphone, t: 'Aplicativo para Android e iOS' },
];

const appsSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Gestão à Vista',
    applicationCategory: 'BusinessApplication',
    description:
      'Ferramenta completa de BI que permite a visualização de vários indicadores estratégicos da locadora de maneira prática, rápida e confiável.',
    url: `${SITE_URL}${pages.gestaoEstrategica.path}#gestao-a-vista`,
    publisher: { '@type': 'Organization', name: company.name, url: `${SITE_URL}/` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Sisloc Gerencia',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Android, iOS',
    description:
      'Aprovações de solicitações de compras, pedidos de compras e contas a pagar de qualquer lugar.',
    url: `${SITE_URL}${pages.gestaoEstrategica.path}#sisloc-gerencia`,
    publisher: { '@type': 'Organization', name: company.name, url: `${SITE_URL}/` },
  },
];

export default function GestaoEstrategicaPage() {
  return (
    <>
      {appsSchema.map((a) => (
        <JsonLd key={a.name} data={a} />
      ))}
      <JsonLd
        data={breadcrumbSchema([
          { label: 'Início', href: '/' },
          { label: 'Soluções', href: '/solucoes/' },
          { label: 'Gestão Estratégica', href: pages.gestaoEstrategica.path },
        ])}
      />

      <section className={`hero ${e.hero}`} aria-labelledby="ge-title">
        <div className="hero-bg" aria-hidden="true">
          <HeroGradient />
        </div>
        <div className={`wrap hero-body ${e.heroBody}`}>
          <div>
            <span className={`eyebrow ${e.heroEyebrow}`}>BI e aprovações</span>
            <h1 className={e.heroTitle} id="ge-title">
              <SplitWords>Gestão à Vista e Sisloc Gerencia:</SplitWords>{' '}
              <em>
                <SplitWords delay={0.35}>o controle na sua mão</SplitWords>
              </em>
            </h1>
            <p className="lead">
              Conheça os aplicativos da Sisloc que vão facilitar o seu dia a dia e a gestão da sua
              locadora.
            </p>
            <div className="ctas">
              <a className="btn btn-primary mag" href="#contato">
                Fale com um especialista
              </a>
              <a className="btn btn-ghost" href="#aplicativos">
                Conheça os aplicativos <span className="arr">→</span>
              </a>
            </div>
          </div>
          <div className={s.heroVis}>
            <BiDashboard />
            <span className={s.tagIllus}>Ilustração · dados fictícios</span>
          </div>
        </div>
      </section>

      {/* Os dois aplicativos */}
      <section className={`sec ${s.soft}`} id="aplicativos" aria-labelledby="apps-title">
        <div className="wrap">
          <div className={`sec-head ${s.center} rv`}>
            <span className="eyebrow" data-scramble>
              Duas aplicações
            </span>
            <h2 id="apps-title">
              Soluções para <em>Gestão Estratégica</em>
            </h2>
            <p className="lead">
              O Gestão à Vista e o Sisloc Gerencia foram desenvolvidos para dar a você, gestor,
              autonomia e facilidade no dia a dia. São duas aplicações que irão possibilitar que
              você foque naquilo que mais importa: os clientes e o crescimento da sua locadora.
            </p>
          </div>
          <div className={s.apps}>
            {[
              {
                icon: ChartPie,
                t: 'Gestão à Vista',
                p: 'O BI e os resultados da sua locadora na palma da mão.',
                href: '#gestao-a-vista',
              },
              {
                icon: UserCheck,
                t: 'Sisloc Gerencia',
                p: 'Controle gerencial para fazer aprovações onde quer que você esteja.',
                href: '#sisloc-gerencia',
              },
            ].map(({ icon: Icon, t, p, href }, i) => (
              <Tilt key={t} className="rv" style={d(i)} max={5}>
                <a className={`card ${s.app}`} href={href}>
                  <span className={s.featIc}>
                    <Icon size={22} strokeWidth={1.8} aria-hidden />
                  </span>
                  <span>
                    <h3>{t}</h3>
                    <p>{p}</p>
                    <span className="more">
                      Saiba mais <span>→</span>
                    </span>
                  </span>
                </a>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      {/* Gestão à Vista */}
      <section className={`sec ${s.anchor}`} id="gestao-a-vista" aria-labelledby="gav-title">
        <div className={`wrap ${s.split} ${s.splitWide}`}>
          <div className="rv">
            <span className="eyebrow" data-scramble>
              Gestão à Vista
            </span>
            <h2 id="gav-title">
              Plataforma de BI para a <em>sua locadora</em>
            </h2>
            <p className="lead">
              O Gestão à Vista é uma ferramenta completa de BI que permite a visualização de vários
              indicadores estratégicos da sua locadora de maneira prática, rápida e confiável.
            </p>
            <p className="lead">
              Com ele, você consegue tomar decisões mais assertivas e baseada em dados para a sua
              locadora.
            </p>
            <a className={`btn btn-primary ${s.btnGap}`} href="#contato">
              Fale com um especialista
            </a>
          </div>
          <div className={`${s.shot} ${s.shotWide} rv`} data-glow style={d(2)}>
            <Motion
              still
              overlay={<GavCharts />}
              caption="Ilustração · dados fictícios"
              chips={[
                { label: 'Faturamento do mês', value: '+12%', top: '0', left: '0' },
                { label: 'Ocupação da frota', value: '87%', tone: 'ok', bottom: '10%', right: '0' },
              ]}
            >
              <Image
                src="/images/dashboard-bi-gestao-a-vista-multiplataforma-sisloc.webp"
                width={609}
                height={377}
                alt="Interface do sistema Gestão à Vista da Sisloc exibindo indicadores gráficos em notebook, tablet e celular"
                sizes="(min-width: 980px) 640px, 100vw"
              />
            </Motion>
          </div>
        </div>
      </section>

      {/* Mais de 100 gráficos */}
      <section className={`sec ${s.soft}`} aria-labelledby="graficos-title">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="eyebrow" data-scramble>
              Indicadores
            </span>
            <h2 id="graficos-title">
              São <em>mais de 100 gráficos</em> para facilitar a sua análise
            </h2>
          </div>
          <div className={`${s.feats} ${s.four}`}>
            {GRAFICOS.map(({ icon: Icon, t, p }, i) => (
              <Tilt key={t} className="rv" style={d(i)} max={6}>
                <article className={`card ${s.feat}`}>
                  <span className={s.featIc}>
                    <Icon size={22} strokeWidth={1.8} aria-hidden />
                  </span>
                  <h3>{t}</h3>
                  <p>{p}</p>
                  <svg className={s.spark} viewBox="0 0 100 30" aria-hidden="true">
                    <path d={SPARKS[i]} pathLength={200} />
                    <path d={`${SPARKS[i]} L100 30 L0 30 Z`} />
                  </svg>
                </article>
              </Tilt>
            ))}
          </div>
          <div className={`${s.ctaBand} rv`} style={{ marginTop: 40 }}>
            <div>
              <h2>Quer saber mais sobre o Gestão à Vista?</h2>
              <p>
                Entre em contato para entender como o Gestão à Vista pode ajudar a sua locadora a
                crescer mais.
              </p>
            </div>
            <a className="btn btn-primary" href="#contato">
              Fale com um especialista <ArrowRight size={16} aria-hidden />
            </a>
          </div>
        </div>
      </section>

      {/* Vantagens do Gestão à Vista */}
      <section className="sec" aria-labelledby="vantagens-gav-title">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="eyebrow" data-scramble>
              Por que usar
            </span>
            <h2 id="vantagens-gav-title">
              Vantagens do <em>Sisloc Gestão à Vista</em>
            </h2>
          </div>
          <ul className={s.adv}>
            {VANTAGENS_GAV.map(({ icon: Icon, t }, i) => (
              <li key={t} className="rv" style={d(i)}>
                <span className={s.benefitIc}>
                  <Icon size={20} aria-hidden />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Sisloc Gerencia */}
      <section
        className={`sec ${s.anchor} ${s.soft}`}
        id="sisloc-gerencia"
        aria-labelledby="gerencia-title"
      >
        <div className={`wrap ${s.split} ${s.splitWide}`}>
          <div className="rv">
            <span className="eyebrow" data-scramble>
              Sisloc Gerencia
            </span>
            <h2 id="gerencia-title">
              Aprovações na <em>palma da sua mão</em>
            </h2>
            <p className="lead">
              O Sisloc Gerencia permite aprovações de solicitações de compras, pedidos de compras e
              contas a pagar de qualquer lugar, de forma ágil, em um aplicativo amigável e simples
              de operar.
            </p>
            <a className={`btn btn-primary ${s.btnGap}`} href="#contato">
              Fale com um especialista
            </a>
          </div>
          <div className={`${s.shot} ${s.shotWide} rv`} data-glow style={d(2)}>
            <Motion
              className={s.motionPhone}
              chips={[
                {
                  label: 'Solicitação 018045',
                  value: 'Aprovada ✓',
                  tone: 'ok',
                  bottom: '14%',
                  left: '0',
                },
              ]}
            >
              <Image
                src="/images/ge-gerencia-tela.webp"
                width={475}
                height={475}
                alt="Tela de Autorização de Compras do aplicativo Sisloc Gerencia, com solicitações aguardando aprovação"
                sizes="(min-width: 980px) 440px, 90vw"
              />
            </Motion>
          </div>
        </div>
      </section>

      {/* Vantagens */}
      <section className="sec" aria-labelledby="vantagens-title">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="eyebrow" data-scramble>
              Por que usar
            </span>
            <h2 id="vantagens-title">
              Vantagens do <em>Sisloc Gerencia</em>
            </h2>
          </div>
          <ul className={s.adv}>
            {VANTAGENS.map(({ icon: Icon, t }, i) => (
              <li key={t} className="rv" style={d(i)}>
                <span className={s.benefitIc}>
                  <Icon size={20} aria-hidden />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProductContact
        title={
          <>
            Quer saber mais sobre nossas soluções para <em>Gestão Estratégica?</em>
          </>
        }
        formId="form-ge-apresentacao"
        formName="Gestão Estratégica"
        waLocation="cta_gestao_estrategica"
        waMessage="Quero conhecer o Gestão à Vista e o Sisloc Gerencia"
      />
      <NotClient />
      <HomeEffects />
    </>
  );
}
