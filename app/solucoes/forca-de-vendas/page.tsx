// Força de Vendas (CRM de Vendas). Conteúdo do site atual, no padrão visual das páginas novas.
import type { CSSProperties } from 'react';
import {
  BarChart3,
  Contact,
  FileSignature,
  Filter,
  Layers,
  ListChecks,
  MessageSquareText,
  ShieldCheck,
  Target,
  TrendingUp,
  UserCheck,
  Users,
} from 'lucide-react';
import { SplitWords, Tilt } from '@/components/erp/fx';
import e from '@/components/erp/ErpPage.module.css';
import HeroGradient from '@/components/home/HeroGradient';
import HomeEffects from '@/components/home/HomeEffects';
import { NotClient } from '@/components/solucoes/NotClient';
import { ProductContact } from '@/components/solucoes/ProductContact';
import { CrmPipeline } from '@/components/solucoes/visuals';
import s from '@/components/solucoes/Solucoes.module.css';
import { JsonLd } from '@/components/seo/JsonLd';
import { company } from '@/content/company';
import { pages } from '@/content/seo';
import { SITE_URL } from '@/lib/env';
import { buildMetadata } from '@/lib/metadata';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata = buildMetadata(pages.forcaDeVendas);

const d = (i: number) => ({ '--d': `${i * 0.08}s` }) as CSSProperties;

const BENEFICIOS_ESQ = [
  { icon: Target, t: 'Garantir que nenhuma oportunidade de negócio seja perdida' },
  { icon: Layers, t: 'Centralizar as informações de vendas' },
  { icon: Users, t: 'Facilitar a gestão da equipe de vendas' },
];
const BENEFICIOS_DIR = [
  { icon: UserCheck, t: 'Fazer um acompanhamento consistente de um cliente potencial' },
  { icon: BarChart3, t: 'Gerar indicadores da equipe de vendas' },
  { icon: ShieldCheck, t: 'Conhecer e fidelizar seus clientes' },
];
const PROCESSOS = [
  'Prospecção de clientes',
  'Cadastro de contas',
  'Registro de oportunidades',
  'Monitoramento de propostas',
  'Controle do funil de vendas',
  'Gestão de atividades',
  'Controle de assinatura',
];
const RECURSOS = [
  {
    icon: TrendingUp,
    t: 'Análise de indicadores',
    p: 'Mais de 50 gráficos para acompanhamento do desempenho comercial de forma simples e acessível',
  },
  {
    icon: Filter,
    t: 'Funil de Vendas',
    p: 'Acompanhe o processo de vendas através de um funil prático e visual',
  },
  {
    icon: ListChecks,
    t: 'Organização das atividades',
    p: 'Acompanhe as tarefas para manter um contato contínuo e eficaz com possíveis clientes',
  },
  {
    icon: Contact,
    t: 'Registro de Contatos',
    p: 'Registro de forma detalhada de todas as interações realizadas, desde o primeiro contato até o fechamento',
  },
  {
    icon: MessageSquareText,
    t: 'Atendimento personalizado',
    p: 'Melhore a experiência do cliente conhecendo suas preferências e construa relacionamentos sólidos',
  },
  {
    icon: FileSignature,
    t: 'Proposta comercial',
    p: 'Gere, envie e assine propostas de forma personalizada e 100% digital. Faça o monitoramento do processo diretamente na plataforma.',
  },
];

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Força de Vendas Sisloc',
  applicationCategory: 'BusinessApplication',
  description: pages.forcaDeVendas.description,
  url: `${SITE_URL}${pages.forcaDeVendas.path}`,
  publisher: { '@type': 'Organization', name: company.name, url: `${SITE_URL}/` },
  featureList: [...PROCESSOS, ...RECURSOS.map((r) => r.t)],
};

export default function ForcaDeVendasPage() {
  return (
    <>
      <JsonLd data={softwareSchema} />
      <JsonLd
        data={breadcrumbSchema([
          { label: 'Início', href: '/' },
          { label: 'Soluções', href: '/solucoes/' },
          { label: 'Força de Vendas', href: pages.forcaDeVendas.path },
        ])}
      />

      <section className={`hero ${e.hero}`} aria-labelledby="fv-title">
        <div className="hero-bg" aria-hidden="true">
          <HeroGradient />
        </div>
        <div className={`wrap hero-body ${e.heroBody}`}>
          <div>
            <span className={`eyebrow ${e.heroEyebrow}`}>CRM de Vendas</span>
            <h1 className={e.heroTitle} id="fv-title">
              <SplitWords>Força de Vendas: o</SplitWords>{' '}
              <em>
                <SplitWords delay={0.25}>CRM para sua locadora</SplitWords>
              </em>{' '}
              <SplitWords delay={0.5}>alugar mais</SplitWords>
            </h1>
            <p className="lead">
              O Força de Vendas é um CRM para locadoras. Ele possibilita uma gestão completa do
              processo de vendas e garante um acompanhamento eficiente do cliente potencial.
            </p>
            <div className="ctas">
              <a className="btn btn-primary mag" href="#contato">
                Fale com um especialista
              </a>
              <a className="btn btn-ghost" href="#recursos">
                Conheça os recursos <span className="arr">→</span>
              </a>
            </div>
          </div>
          <div className={s.heroVis}>
            <CrmPipeline />
            <span className={s.tagIllus}>Ilustração · dados fictícios</span>
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="sec" aria-labelledby="beneficios-title">
        <div className="wrap">
          <div className={`sec-head ${s.center} rv`}>
            <span className="eyebrow" data-scramble>
              Por que usar um CRM
            </span>
            <h2 id="beneficios-title">
              Os benefícios de um CRM <em>para o seu negócio</em>
            </h2>
            <p className="lead">
              O CRM é uma poderosa ferramenta que vai além do armazenamento de informações e
              cadastro das vendas e que vai te ajudar a alugar mais
            </p>
          </div>
          <div className={s.hub}>
            <div className={s.hubCol}>
              {BENEFICIOS_ESQ.map(({ icon: Icon, t }, i) => (
                <div key={t} className={`${s.benefit} rv`} style={d(i)}>
                  <span className={s.benefitIc}>
                    <Icon size={20} aria-hidden />
                  </span>
                  {t}
                </div>
              ))}
            </div>
            <div className={`${s.hubCore} rv`} aria-hidden="true">
              <span>
                <b>
                  Alugar
                  <br />
                  +mais
                </b>
                <small>com o Força de Vendas</small>
              </span>
            </div>
            <div className={s.hubCol}>
              {BENEFICIOS_DIR.map(({ icon: Icon, t }, i) => (
                <div key={t} className={`${s.benefit} rv`} style={d(i + 3)}>
                  <span className={s.benefitIc}>
                    <Icon size={20} aria-hidden />
                  </span>
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Processos */}
      <section className={`sec ${s.soft}`} aria-labelledby="facilite-title">
        <div className={`wrap ${s.split}`}>
          <div className="rv">
            <span className="eyebrow" data-scramble>
              Do primeiro contato à assinatura
            </span>
            <h2 id="facilite-title">
              Facilite sua gestão com o <em>Força de Vendas</em>
            </h2>
            <p className="lead">Otimize os processos de vendas da sua locadora com o nosso CRM</p>
            <a className="btn btn-primary" href="#contato">
              Quero saber mais
            </a>
          </div>
          <ol className={s.steps}>
            {PROCESSOS.map((t, i) => (
              <li key={t} className="rv" style={d(i)}>
                {t}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Recursos */}
      <section className="sec" id="recursos" aria-labelledby="recursos-title">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="eyebrow" data-scramble>
              Recursos
            </span>
            <h2 id="recursos-title">
              Conheça o <em>Força de Vendas</em>
            </h2>
            <p className="lead">
              Saiba como o nosso CRM vai facilitar o dia a dia e a gestão da sua equipe de vendas
            </p>
          </div>
          <div className={s.feats}>
            {RECURSOS.map(({ icon: Icon, t, p }, i) => (
              <Tilt key={t} className="rv" style={d(i)} max={6}>
                <article className={`card ${s.feat}`}>
                  <span className={s.featIc}>
                    <Icon size={22} strokeWidth={1.8} aria-hidden />
                  </span>
                  <h3>{t}</h3>
                  <p>{p}</p>
                </article>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      <ProductContact
        title={
          <>
            Quer saber mais sobre o <em>Força de Vendas?</em>
          </>
        }
        formId="form-fv-apresentacao"
        formName="Força de Vendas"
        waLocation="cta_forca_de_vendas"
        waMessage="Quero conhecer o Força de Vendas"
      />
      <NotClient label="Quero o Sisloc" />
      <HomeEffects />
    </>
  );
}
