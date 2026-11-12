// Grade "bento" das soluções. Imagens com next/image (arquivos em public/home/).
// ERP, Gestão Estratégica e Gestão de Rotas usam as cenas animadas de solutions/ (stages.ts + solutionsEngine.ts);
// Força de Vendas, Sisloc Services e ISA seguem com o card .card de antes.
import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { ISA_PATH } from '@/content/navigation';
import { CardToasts } from './CardFx';
import IsaChat from './IsaChat';
import SolutionsMotion from './solutions/SolutionsMotion';
import { STAGE_GE, STAGE_RT } from './solutions/stages';

// 12 módulos com ícone. data-m liga o módulo à etapa do fluxo da locação em destaque
// (0 Comercial · 1 Locação · 2 Transporte · 3 Fiscal · 4 Financeiro); o módulo da etapa acende.
type Mod = [string, number | undefined, string[]];
const MODS: Mod[] = [
  ['Fiscal', 3, ['M7 3h7l4 4v14H7z', 'M14 3v4h4', 'M10 12h5', 'M10 16h5']],
  [
    'Financeiro',
    4,
    ['M3 7h15a3 3 0 0 1 3 3v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', 'M3 7l12-4v4', 'M17 14h.01'],
  ],
  ['Controladoria', undefined, ['M12 3v9h9', 'M21 12a9 9 0 1 1-9-9']],
  ['Suprimentos', undefined, ['M3 8l9-5 9 5v8l-9 5-9-5z', 'M3 8l9 5 9-5', 'M12 13v8']],
  ['Compras', undefined, ['M3 4h2l2.4 11h10.8L21 8H6.2', 'M9 20h.01', 'M18 20h.01']],
  [
    'Produção',
    undefined,
    [
      'M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z',
      'M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1',
    ],
  ],
  ['Comercial', 0, ['M4 8h16v12H4z', 'M9 8V5h6v3', 'M4 13h16']],
  ['Vendas', undefined, ['M3 17l6-6 4 4 8-8', 'M15 7h6v6']],
  [
    'Transporte',
    2,
    [
      'M2 16V6h11v10',
      'M13 9h5l3 4v3h-8',
      'M6 18a2 2 0 1 0 0-4a2 2 0 1 0 0 4z',
      'M17 18a2 2 0 1 0 0-4a2 2 0 1 0 0 4z',
    ],
  ],
  ['Gerencial', undefined, ['M4 20V10', 'M10 20V4', 'M16 20v-7', 'M22 20H2']],
  ['Locação', 1, ['M8 15a4 4 0 1 0 0-8a4 4 0 1 0 0 8z', 'M11 11h10v3', 'M17 11v3']],
  [
    'Manutenção',
    undefined,
    ['M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z'],
  ],
];

// Fluxo de uma locação no ERP (sem mostrar telas do sistema): etapa, módulo e o que acontece.
const FLOW: [string, string, string][] = [
  ['Orçamento', 'Comercial', 'Proposta com equipamentos, período e valores.'],
  ['Contrato', 'Locação', 'O orçamento aprovado vira contrato, sem redigitar.'],
  ['Remessa', 'Transporte', 'Entrega programada e acompanhada até a obra.'],
  ['Faturamento', 'Fiscal', 'Notas e faturas geradas a partir do contrato.'],
  ['Recebimento', 'Financeiro', 'Cobrança e baixa dos pagamentos no financeiro.'],
];
const modPaths = (name: string) => MODS.find(([n]) => n === name)![2];

function ErpFlow() {
  return (
    <div className="sx-stage sx-flow-stage" aria-hidden="true">
      <span className="sx-glow" />
      <span className="sx-flow-k">Uma locação no Sisloc, do início ao fim</span>
      <div className="sx-flow-wrap">
        <span className="sx-flow-track">
          <span className="sx-flow-fill" id="sx-flowFill" />
        </span>
        <ol className="sx-flow" id="sx-flow">
          {FLOW.map(([step, mod, text], i) => (
            <li key={step} data-f={i} data-mod={mod} data-cap={text}>
              <span className="sx-fi">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {modPaths(mod).map((p) => (
                    <path key={p} d={p} />
                  ))}
                </svg>
                <i>{i + 1}</i>
              </span>
              <b>{step}</b>
              <small>{mod}</small>
            </li>
          ))}
        </ol>
      </div>
      <p className="sx-flow-cap" id="sx-flowCap">
        <b id="sx-capM">{FLOW[0][1]}</b>
        <span id="sx-capT">{FLOW[0][2]}</span>
      </p>
    </div>
  );
}

const stage = (html: string) => (
  <div className="sx-stage" aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} />
);

// Card com cena animada: texto em cima, ilustração no meio e o link no rodapé.
function SxCard({
  id,
  cls,
  href,
  d,
  tag,
  title,
  text,
  html,
}: {
  id: string;
  cls: string;
  href: string;
  d?: string;
  tag: string;
  title: string;
  text: ReactNode;
  html: string;
}) {
  return (
    <a
      className={`sx-card ${cls} rv`}
      id={`sx-${id}`}
      href={href}
      style={d ? ({ '--d': d } as CSSProperties) : undefined}
    >
      {stage(html)}
      <div className="sx-body">
        <span className="sx-tag">{tag}</span>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <div className="sx-foot">
        <span className="sx-more">
          Saiba mais <i aria-hidden="true">→</i>
        </span>
      </div>
    </a>
  );
}

export default function Solutions() {
  return (
    <section className="sec" id="solucoes" aria-labelledby="sol-title">
      <div className="wrap">
        <div className="sec-head rv">
          <span className="eyebrow" data-scramble>
            Soluções integradas
          </span>
          <h2 id="sol-title">Conheça todas as soluções integradas da Sisloc</h2>
          <p className="lead">
            Além do Sistema de Gestão (ERP), a Sisloc possui diversos produtos que facilitam o dia a
            dia da sua locadora e ajudam a sua empresa a crescer.
          </p>
        </div>
        <div className="bento">
          <a className="sx-card sx-b-erp rv" id="sx-erp" href="/solucoes/sisloc-sistema-de-gestao/">
            <ErpFlow />
            <div className="sx-body">
              <div className="sx-erp-head">
                <div>
                  <span className="sx-tag">Sistema de Gestão · ERP</span>
                  <h3>Tudo que você precisa para sua locação está aqui</h3>
                </div>
                <p>
                  Na Sisloc, você tem um ERP especializado em gestão para locadoras. Não importa o
                  tamanho da sua locadora: temos planos que se adaptam ao tamanho da sua empresa e
                  crescem junto com você.
                </p>
              </div>
              <div className="sx-mods" id="sx-mods" aria-label="Módulos do Sisloc ERP">
                {MODS.map(([name, m, paths]) => (
                  <span key={name} data-m={m}>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {paths.map((p) => (
                        <path key={p} d={p} />
                      ))}
                    </svg>
                    {name}
                  </span>
                ))}
              </div>
            </div>
            <div className="sx-foot">
              <span className="sx-cta">
                Quero conhecer o Sisloc <span aria-hidden="true">→</span>
              </span>
              <span className="sx-foot-note">
                <b>12 módulos</b> integrados, do orçamento à cobrança
              </span>
            </div>
          </a>
          <a
            className="card rv"
            href="/solucoes/forca-de-vendas/"
            style={{ '--d': '.08s' } as CSSProperties}
          >
            <span className="kicker">CRM de Vendas</span>
            <h3>Força de Vendas</h3>
            <p>Otimize sua gestão comercial e o desempenho de seus vendedores.</p>
            <div className="funnel pre" id="funnel">
              <div style={{ '--w': '100%' } as CSSProperties}>Prospecção · 100%</div>
              <div style={{ '--w': '68%' } as CSSProperties}>Oportunidades · 68%</div>
              <div style={{ '--w': '44%' } as CSSProperties}>Propostas · 44%</div>
              <div style={{ '--w': '26%' } as CSSProperties}>Fechamento</div>
            </div>
            <span className="more">
              Saiba mais <span>→</span>
            </span>
          </a>
          <SxCard
            id="ge"
            cls="sx-b-ge"
            href="/solucoes/gestao-estrategica/"
            d=".16s"
            tag="BI e aprovações"
            title="Gestão Estratégica"
            text="Acompanhe os resultados na palma da mão e faça aprovações de qualquer lugar."
            html={STAGE_GE}
          />
          <a className="card rv" href="/solucoes/sisloc-services/">
            <span className="kicker">Equipe de campo</span>
            <h3>Sisloc Services</h3>
            <p>
              Aplicativos para facilitar sua operação: Checklist, Gestão de Rotas, Controle de Parte
              Diária, Manutenção e Devolução.
            </p>
            <div className="media cfx-media">
              <CardToasts kind="services" />
              <Image
                src="/home/services.webp"
                width={560}
                height={316}
                alt="Telas do aplicativo Sisloc Services em vários celulares"
              />
            </div>
            <span className="more">
              Saiba mais <span>→</span>
            </span>
          </a>
          <SxCard
            id="rt"
            cls="sx-b-rt"
            href="/solucoes/sisloc-services/#rotas"
            d=".08s"
            tag="Rotas em tempo real"
            title="Gestão de Rotas"
            text="Programe rotas de remessa, devolução e manutenção externa e acompanhe onde estão seus motoristas e técnicos."
            html={STAGE_RT}
          />
          <a className="card b-isa rv" href={ISA_PATH} style={{ '--d': '.16s' } as CSSProperties}>
            <span className="kicker">Novidade · Inteligência Artificial</span>
            <h3>ISA, a 1ª IA para locadoras</h3>
            <p>
              Revolucione a sua rotina comercial com uma assistente de vendas que trabalha junto com
              o seu time.
            </p>
            <IsaChat />
            <span className="more">
              Conhecer a ISA <span>→</span>
            </span>
          </a>
        </div>
        <p className="tag-illus sx-note">Ilustração · dados fictícios</p>
        <SolutionsMotion />
      </div>
    </section>
  );
}
