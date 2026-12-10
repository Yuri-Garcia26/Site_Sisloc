// Cursos da Universidade Corporativa (Sisloc Academy): conteúdo da página do site antigo
// (sisloc.com/universidade_corporativa/cursos/), no padrão visual das páginas novas, no mesmo endereço.
// O "Saiba mais" de cada curso abre uma janela com o que o curso ensina, como os pop-ups do site
// antigo (CursoSaibaMais), com o botão de inscrição no site da Academy.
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
import { CursoSaibaMais } from '@/components/solucoes/CursoSaibaMais';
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

// Mesmos cursos, textos, cargas horárias e tópicos ("Neste curso você aprenderá", do pop-up do
// "Saiba mais") do site antigo, na mesma ordem.
const CURSOS: { icon: LucideIcon; t: string; p: string; h: number; topicos: string[] }[] = [
  {
    icon: Banknote,
    t: 'Força de Vendas',
    p: 'Possibilita gerir a rotina da equipe comercial, a carteira de potenciais clientes, as oportunidades de venda e as negociações das propostas.',
    h: 4,
    topicos: [
      'Usabilidade',
      'Configurações',
      'Como fazer cadastros',
      'Processos e Consulta',
      'Indicadores',
      'Uso da ferramenta Mobile',
    ],
  },
  {
    icon: Truck,
    t: 'Services',
    p: 'Se destina a execução de atividades de campo em geral como logística das remessas e devoluções, rotas de atividades, checklists e manutenções.',
    h: 4,
    topicos: [
      'Usabilidade',
      'Checklist operacional e de equipamentos',
      'Operações relacionadas à Ordem de manutenção',
      'Apontamento de serviços',
      'Gestão de Rotas',
      'Movimentação interna de materiais',
      'Painel de controle e Painel de Indicadores',
    ],
  },
  {
    icon: UserCheck,
    t: 'Gerencia',
    p: 'Valide e gerencie as autorizações de processos financeiros de qualquer lugar por meio das áreas de alçada da sua locadora.',
    h: 2,
    topicos: [
      'Configurações necessárias',
      'Configuração de alçadas',
      'Autorização de Solicitação de Compra',
      'Autorização de Compras',
      'Autorização de Títulos a Pagar',
    ],
  },
  {
    icon: BarChart3,
    t: 'Gestão à Vista',
    p: 'Visualize os dados e indicadores estratégicos de forma prática, rápida e confiável.',
    h: 2,
    topicos: [
      'Configurações necessárias',
      'Indicadores de Locação',
      'Indicadores de Estoque',
      'Indicadores de Manutenção',
      'Indicadores de Compra e Venda',
      'Indicadores Financeiros',
    ],
  },
  {
    icon: Store,
    t: 'Sisloc Store',
    p: 'Ferramenta desenvolvida para permitir que as locadoras ofereçam, de forma simples, a opção para que seus clientes realizem locações online.',
    h: 3,
    topicos: [
      'Cadastrar sua locadora e personalizar a loja virtual',
      'Configurar os produtos, preços e estoque',
      'Fazer as configurações para a sua equipe e para os clientes',
      'Integrar a loja com o Sistema Sisloc',
    ],
  },
  {
    icon: Monitor,
    t: 'Usabilidade e cadastro',
    p: 'Entenda como funcionam as telas do sistema Sisloc, recursos disponíveis e principais cadastros.',
    h: 2,
    topicos: [
      'Tela Inicial',
      'Recursos de pesquisa',
      'Anotações e Anexos',
      'Como gerar relatórios',
      'Atalhos personalizados',
      'Diversos tipos de cadastros (Pessoa, produtos, almoxarifado, banco, documento, serviços e mais)...',
    ],
  },
  {
    icon: Construction,
    t: 'Módulo Locação',
    p: 'Saiba como executar as principais atividades de uma empresa locadora.',
    h: 8,
    topicos: [
      'Cadastros iniciais e como usar a Ficha de Locação',
      'Inclusão de um Orçamento e geração da Proposta',
      'Gerar Contrato / Saída de Equipamentos',
      'Etapa de devolução dos equipamentos',
      'Processo de faturamento de um contrato',
      'Indenização e Manutenção de equipamentos',
    ],
  },
  {
    icon: Package,
    t: 'Módulo Estoque',
    p: 'Saiba as funções para controlar seu almoxarifado de maneira eficaz e gerenciar o estoque da sua locadora.',
    h: 12,
    topicos: [
      'Os cadastros essenciais e os principais processos do módulo',
      'Registrar preços de venda, indenização e compra para os produtos',
      'Como cadastrar alguns tipos de produtos',
      'Como fazer o controle de checklist',
      'Sobre os relatórios de estoque',
    ],
  },
  {
    icon: ShoppingCart,
    t: 'Módulo Compras',
    p: 'Veja os recursos essenciais para um controle eficiente na gestão de compras da sua locadora.',
    h: 6,
    topicos: [
      'Gerar um Pedido de Compra',
      'Processos do Pedido de Compra, desde a autorização de fornecimento e entrada em estoque até o encerramento do Pedido',
      'Controle de autorização por Alçada',
      'Processos adicionais: Associar Solicitação, Abrir Mapa de Cotação, Gerar CAP Provisório, Rateio de Frete e mais',
    ],
  },
  {
    icon: TrendingUp,
    t: 'Módulo Vendas',
    p: 'Conheça os recursos para cada tipo de venda e seus requisitos necessários.',
    h: 10,
    topicos: [
      'Configurações: Tipo de venda, condição de pagamento, Cliente, Empresa, Produto, Operações NF',
      'Emitir proposta de venda, controlar a saída de mercadorias, definir condições de recebimento, gerar contas a receber e gerar nota fiscal',
      'Tipos de venda: venda de imobilizado e vendas calculando ICMS, ICMS ST e IPI',
      'Venda de Balcão',
    ],
  },
  {
    icon: Wrench,
    t: 'Manutenção Preventiva',
    p: 'Monitore seus equipamentos para reduzir possíveis falhas no funcionamento e garantir maior durabilidade.',
    h: 9,
    topicos: [
      'Acompanhar e executar atividades da oficina e do setor comercial',
      'Configurações necessárias para a utilização do módulo e a realização deste controle no sistema',
    ],
  },
  {
    icon: Wrench,
    t: 'Manutenção Corretiva',
    p: 'Manutenção Corretiva é a tratativa da manutenção não periódica. Esta ocorre por falhas e danificações dos equipamentos.',
    h: 10,
    topicos: [
      'Tela de Dados da OM',
      'Agrupamento de Ordem de Manutenção (OM)',
      'Checklist dos equipamentos para a manutenção',
      'Relatórios de informações das manutenções',
    ],
  },
  {
    icon: Wallet,
    t: 'Contas a pagar',
    p: 'Gerencie as despesas da empresa através de processos como: controle dos pagamentos (a vencer/vencido/liquidado) e emissão de recibo.',
    h: 8,
    topicos: [
      'Cadastros para a utilização do módulo',
      'Inclusão de título a pagar',
      'Liquidação de títulos',
      'Gerar títulos provisórios',
      'Emissão e cancelamento de recibo',
      'Autorização de título',
    ],
  },
  {
    icon: HandCoins,
    t: 'Contas a Receber',
    p: 'Este módulo está ligado ao setor de cobrança da empresa, gerenciando as receitas da locadora.',
    h: 8,
    topicos: [
      'Os campos e os processos do formulário onde são registrados os títulos a receber',
      'Liquidação dos títulos recebidos',
      'Recursos como: provisão futura, emissão de recibo, bloqueio de clientes inadimplentes e custas de cobrança',
      'Relatório de Cobrança, Relatório de Eficiência de Cobrança e Relatório de CAR',
    ],
  },
  {
    icon: Calculator,
    t: 'Tesouraria',
    p: 'Controle as contas bancárias e seus saldos, analisando através de fluxo de caixa e balancetes o que está entrando e saindo, em termos financeiros.',
    h: 8,
    topicos: [
      'Verificar os lançamentos de crédito e débito para cada conta',
      'Realizar transferências entre contas',
      'Emissão de extrato de conta corrente',
      'Balancetes financeiros e fluxo de caixa',
      'Planejamento orçamentário',
    ],
  },
  {
    icon: Coins,
    t: 'Conciliação de Saldo',
    p: 'Verifique se existem inconsistências entre o saldo demonstrado em documento e o saldo registrado em sistema.',
    h: 2,
    topicos: [
      'Como fazer a Conciliação Manual',
      'Como fazer a Conciliação Automática',
      'Cancelamento de Conciliação',
    ],
  },
  {
    icon: FileText,
    t: 'Nota Fiscal',
    p: 'Aprenda diversas funções do universo fiscal e tributário como as operações de gerenciamento das notas fiscais de entrada e saída da empresa.',
    h: 17,
    topicos: [
      'Cadastros iniciais e principais conceitos',
      'Tipos de nota fiscal e seus processos',
      'Carta de Correção',
      'Como emitir um cupom Fiscal',
      'Recursos para facilitar e auxiliar na emissão de uma nota fiscal',
      'Relatórios que podem ser emitidos no módulo Nota Fiscal',
    ],
  },
  {
    icon: Landmark,
    t: 'Integração Bancária de Pagamento',
    p: 'Processo entre o sistema e o banco para realizar de forma automática os pagamentos das despesas da empresa.',
    h: 2,
    topicos: [
      'Configuração',
      'Fluxo do Processo',
      'Borderô de Pagamento',
      'Gerar Remessa',
      'Processamento de Retorno',
    ],
  },
  {
    icon: Landmark,
    t: 'Integração Bancária de Recebimento',
    p: 'Processo de automação utilizado pelo banco para receber (remessa) e enviar (retorno) de informações para as empresas clientes usando arquivos ou API.',
    h: 2,
    topicos: [
      'Configuração',
      'Fluxo do Processo',
      'Gerar Remessa',
      'Processamento de Retorno',
      'Duplicatas',
    ],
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
              className={`${s.heroImg} ${s.heroImgBusto}`}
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
            {CURSOS.map(({ icon: Icon, t, p, h, topicos }, i) => (
              <Tilt key={t} className="rv" style={d(i)} max={5}>
                <article className={`card ${s.feat} ${s.curso}`}>
                  <span className={s.featIc}>
                    <Icon size={22} strokeWidth={1.8} aria-hidden />
                  </span>
                  <h3>{t}</h3>
                  <p>{p}</p>
                  <div className={s.cursoFoot}>
                    <span className={s.cursoHoras}>
                      <Clock size={14} aria-hidden /> {horas(h)}
                      <span className="sr-only"> de carga horária</span>
                    </span>
                    <CursoSaibaMais
                      id={`curso-${i + 1}`}
                      titulo={t}
                      horas={horas(h)}
                      topicos={topicos}
                      inscricao={externalLinks.academy}
                    />
                  </div>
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
