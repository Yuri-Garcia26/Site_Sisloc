// Cursos da Universidade Corporativa (Sisloc Academy): conteúdo da página do site antigo
// (sisloc.com/universidade_corporativa/cursos/), no padrão visual das páginas novas, no mesmo endereço.
// No site antigo, o "Saiba mais" de cada curso abria um formulário do WordPress; aqui a inscrição vai
// direto para o site da Academy.
import type { CSSProperties } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Banknote,
  BarChart3,
  Calculator,
  Clock,
  Coins,
  Construction,
  FileText,
  HandCoins,
  Landmark,
  Monitor,
  Package,
  ShoppingCart,
  Store,
  TrendingUp,
  Truck,
  UserCheck,
  Wallet,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { SplitWords, Tilt } from '@/components/erp/fx';
import e from '@/components/erp/ErpPage.module.css';
import HeroGradient from '@/components/home/HeroGradient';
import HomeEffects from '@/components/home/HomeEffects';
import { NotClient } from '@/components/solucoes/NotClient';
import s from '@/components/solucoes/Solucoes.module.css';
import { JsonLd } from '@/components/seo/JsonLd';
import { company, externalLinks } from '@/content/company';
import { pages } from '@/content/seo';
import { SITE_URL } from '@/lib/env';
import { buildMetadata } from '@/lib/metadata';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata = buildMetadata(pages.cursos);

const d = (i: number) => ({ '--d': `${(i % 3) * 0.07}s` }) as CSSProperties;

// Mesmos cursos, textos e cargas horárias do site antigo, na mesma ordem.
const CURSOS: { icon: LucideIcon; t: string; p: string; h: number }[] = [
  {
    icon: Banknote,
    t: 'Força de Vendas',
    p: 'Possibilita gerir a rotina da equipe comercial, a carteira de potenciais clientes, as oportunidades de venda e as negociações das propostas.',
    h: 4,
  },
  {
    icon: Truck,
    t: 'Services',
    p: 'Se destina a execução de atividades de campo em geral como logística das remessas e devoluções, rotas de atividades, checklists e manutenções.',
    h: 4,
  },
  {
    icon: UserCheck,
    t: 'Gerencia',
    p: 'Valide e gerencie as autorizações de processos financeiros de qualquer lugar por meio das áreas de alçada da sua locadora.',
    h: 2,
  },
  {
    icon: BarChart3,
    t: 'Gestão à Vista',
    p: 'Visualize os dados e indicadores estratégicos de forma prática, rápida e confiável.',
    h: 2,
  },
  {
    icon: Store,
    t: 'Sisloc Store',
    p: 'Ferramenta desenvolvida para permitir que as locadoras ofereçam, de forma simples, a opção para que seus clientes realizem locações online.',
    h: 3,
  },
  {
    icon: Monitor,
    t: 'Usabilidade e cadastro',
    p: 'Entenda como funcionam as telas do sistema Sisloc, recursos disponíveis e principais cadastros.',
    h: 2,
  },
  {
    icon: Construction,
    t: 'Módulo Locação',
    p: 'Saiba como executar as principais atividades de uma empresa locadora.',
    h: 8,
  },
  {
    icon: Package,
    t: 'Módulo Estoque',
    p: 'Saiba as funções para controlar seu almoxarifado de maneira eficaz e gerenciar o estoque da sua locadora.',
    h: 12,
  },
  {
    icon: ShoppingCart,
    t: 'Módulo Compras',
    p: 'Veja os recursos essenciais para um controle eficiente na gestão de compras da sua locadora.',
    h: 6,
  },
  {
    icon: TrendingUp,
    t: 'Módulo Vendas',
    p: 'Conheça os recursos para cada tipo de venda e seus requisitos necessários.',
    h: 10,
  },
  {
    icon: Wrench,
    t: 'Manutenção Preventiva',
    p: 'Monitore seus equipamentos para reduzir possíveis falhas no funcionamento e garantir maior durabilidade.',
    h: 9,
  },
  {
    icon: Wrench,
    t: 'Manutenção Corretiva',
    p: 'Manutenção Corretiva é a tratativa da manutenção não periódica. Esta ocorre por falhas e danificações dos equipamentos.',
    h: 10,
  },
  {
    icon: Wallet,
    t: 'Contas a pagar',
    p: 'Gerencie as despesas da empresa através de processos como: controle dos pagamentos (a vencer/vencido/liquidado) e emissão de recibo.',
    h: 8,
  },
  {
    icon: HandCoins,
    t: 'Contas a Receber',
    p: 'Este módulo está ligado ao setor de cobrança da empresa, gerenciando as receitas da locadora.',
    h: 8,
  },
  {
    icon: Calculator,
    t: 'Tesouraria',
    p: 'Controle as contas bancárias e seus saldos, analisando através de fluxo de caixa e balancetes o que está entrando e saindo, em termos financeiros.',
    h: 8,
  },
  {
    icon: Coins,
    t: 'Conciliação de Saldo',
    p: 'Verifique se existem inconsistências entre o saldo demonstrado em documento e o saldo registrado em sistema.',
    h: 2,
  },
  {
    icon: FileText,
    t: 'Nota Fiscal',
    p: 'Aprenda diversas funções do universo fiscal e tributário como as operações de gerenciamento das notas fiscais de entrada e saída da empresa.',
    h: 17,
  },
  {
    icon: Landmark,
    t: 'Integração Bancária de Pagamento',
    p: 'Processo entre o sistema e o banco para realizar de forma automática os pagamentos das despesas da empresa.',
    h: 2,
  },
  {
    icon: Landmark,
    t: 'Integração Bancária de Recebimento',
    p: 'Processo de automação utilizado pelo banco para receber (remessa) e enviar (retorno) de informações para as empresas clientes usando arquivos ou API.',
    h: 2,
  },
];

const horas = (h: number) => `${String(h).padStart(2, '0')}h`;

const cursosSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Treinamentos disponíveis na Sisloc Academy',
  itemListElement: CURSOS.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Course',
      name: c.t,
      description: c.p,
      provider: { '@type': 'Organization', name: company.name, url: `${SITE_URL}/` },
      hasCourseInstance: {
        '@type': 'CourseInstance',
        courseMode: 'Online',
        courseWorkload: `PT${c.h}H`,
      },
      offers: { '@type': 'Offer', category: 'Gratuito para clientes Sisloc' },
    },
  })),
};

export default function CursosPage() {
  return (
    <>
      <JsonLd data={cursosSchema} />
      <JsonLd
        data={breadcrumbSchema([
          { label: 'Início', href: '/' },
          { label: 'Universidade Corporativa', href: pages.universidade.path },
          { label: 'Cursos', href: pages.cursos.path },
        ])}
      />

      <section className={`hero ${e.hero}`} aria-labelledby="cursos-title">
        <div className="hero-bg" aria-hidden="true">
          <HeroGradient />
        </div>
        <div className={`wrap hero-body ${e.heroBody}`}>
          <div>
            <span className={`eyebrow ${e.heroEyebrow}`}>Cursos da Sisloc Academy</span>
            <h1 className={e.heroTitle} id="cursos-title">
              <SplitWords>Treinamentos completos</SplitWords>{' '}
              <em>
                <SplitWords delay={0.3}>na modalidade EAD</SplitWords>
              </em>
            </h1>
            <p className="lead">
              Para garantir que os clientes Sisloc aproveitem ao máximo nossas soluções, oferecemos
              treinamentos completos na modalidade EAD.
            </p>
            <div className="ctas">
              <a className="btn btn-primary mag" href={externalLinks.academy}>
                Acessar
              </a>
              <a className="btn btn-ghost" href={externalLinks.academy}>
                Solicitar Inscrição <span className="arr">→</span>
              </a>
            </div>
          </div>
          <div className={s.heroVis}>
            <Image
              src="/images/academy-cursos-aluno-notebook-sisloc.webp"
              width={452}
              height={500}
              alt="Jovem sorrindo segurando um notebook, pronto para estudar na Sisloc Academy"
              className={s.heroImg}
              sizes="(min-width: 980px) 460px, 90vw"
              priority
            />
          </div>
        </div>
      </section>

      <section className={`sec ${s.soft}`} aria-labelledby="domine-title">
        <div className="wrap">
          <div className={`sec-head ${s.center} rv`}>
            <span className="eyebrow" data-scramble>
              Capacitação
            </span>
            <h2 id="domine-title">
              <em>Domine o sistema</em> mais utilizado do mercado
            </h2>
            <p className="lead">
              Com os treinamentos online da Sisloc Academy, você poderá aprimorar suas habilidades,
              elevando o padrão de atendimento, gestão e controle em sua locadora.
            </p>
            <p className="lead">
              Invista em seu desenvolvimento profissional e se qualifique conhecendo profundamente o
              Sisloc, o sistema mais utilizado por locadoras de todo o Brasil!
            </p>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="treinamentos-title">
        <div className="wrap">
          <div className={`sec-head ${s.center} rv`}>
            <span className="eyebrow" data-scramble>
              {CURSOS.length} treinamentos
            </span>
            <h2 id="treinamentos-title">
              Treinamentos disponíveis na <em>Academy</em>
            </h2>
          </div>
          <div className={`${s.feats} ${s.three}`}>
            {CURSOS.map(({ icon: Icon, t, p, h }, i) => (
              <Tilt key={t} className="rv" style={d(i)} max={5}>
                <article className={`card ${s.feat} ${s.curso}`}>
                  <span className={s.featIc}>
                    <Icon size={22} strokeWidth={1.8} aria-hidden />
                  </span>
                  <h3>{t}</h3>
                  <p>{p}</p>
                  <span className={s.cursoHoras}>
                    <Clock size={14} aria-hidden /> {horas(h)}
                    <span className="sr-only"> de carga horária</span>
                  </span>
                </article>
              </Tilt>
            ))}
          </div>
          <div className={`${s.ctaBand} rv`} style={{ marginTop: 40 }}>
            <div>
              <h2>Ainda não é cadastrado na Sisloc Academy?</h2>
              <p>
                Acreditamos no ensino como ferramenta essencial para melhoria contínua dos
                profissionais, processos e serviços, por isso, oferecemos gratuitamente aos nossos
                clientes o acesso à nossa plataforma completa de cursos. Acesse sislocacademy.com.br
                e solicite sua inscrição.
              </p>
            </div>
            <a className="btn btn-primary" href={externalLinks.academy}>
              Solicite sua Inscrição <ArrowRight size={16} aria-hidden />
            </a>
          </div>
        </div>
      </section>

      <NotClient label="Quero conhecer o Sisloc" />
      <HomeEffects />
    </>
  );
}
