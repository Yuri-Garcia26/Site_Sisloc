// Grade "bento" das soluções. Imagens com next/image (arquivos em public/home/).
// ERP: card próprio em erp/ (veio de docs/sisloc-erp-card). Gestão Estratégica e Gestão de Rotas usam as
// cenas animadas de solutions/ (stages.ts + solutionsEngine.ts);
// Força de Vendas, Sisloc Services e ISA seguem com o card .card de antes.
import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { ISA_PATH } from '@/content/navigation';
import { CardToasts } from './CardFx';
import { ErpCard } from './erp/ErpCard';
import IsaChat from './IsaChat';
import SolutionsMotion from './solutions/SolutionsMotion';
import { STAGE_GE, STAGE_RT } from './solutions/stages';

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
          <ErpCard href="/solucoes/sisloc-sistema-de-gestao/" />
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
