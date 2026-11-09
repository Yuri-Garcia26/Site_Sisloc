// Seção "Soluções integradas" da Home (bento animado, v2).
// Textos, títulos e links iguais aos da versão anterior (SEO preservado); só o visual dos cards mudou.
// Estrutura de todo card: texto em cima → ilustração → rodapé com o link ("Saiba mais") embaixo.
// As cenas animadas ficam em solutions/stages.ts e são controladas por solutions/solutionsEngine.ts.
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import "@/styles/sisloc-solucoes.css";
import SolutionsMotion from "./solutions/SolutionsMotion";
import { STAGE_ERP, STAGE_GE, STAGE_RT, STAGE_ISA } from "./solutions/stages";

// 12 módulos com ícone. data-m liga o módulo à etapa que o notebook está simulando
// (0 Comercial · 1 Locação · 2 Transporte · 3 Fiscal · 4 Financeiro); o módulo da etapa acende.
type Mod = [string, number | undefined, string[]];
const MODS: Mod[] = [
  ["Fiscal", 3, ["M7 3h7l4 4v14H7z", "M14 3v4h4", "M10 12h5", "M10 16h5"]],
  ["Financeiro", 4, ["M3 7h15a3 3 0 0 1 3 3v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", "M3 7l12-4v4", "M17 14h.01"]],
  ["Controladoria", undefined, ["M12 3v9h9", "M21 12a9 9 0 1 1-9-9"]],
  ["Suprimentos", undefined, ["M3 8l9-5 9 5v8l-9 5-9-5z", "M3 8l9 5 9-5", "M12 13v8"]],
  ["Compras", undefined, ["M3 4h2l2.4 11h10.8L21 8H6.2", "M9 20h.01", "M18 20h.01"]],
  ["Produção", undefined, ["M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z", "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"]],
  ["Comercial", 0, ["M4 8h16v12H4z", "M9 8V5h6v3", "M4 13h16"]],
  ["Vendas", undefined, ["M3 17l6-6 4 4 8-8", "M15 7h6v6"]],
  ["Transporte", 2, ["M2 16V6h11v10", "M13 9h5l3 4v3h-8", "M6 18a2 2 0 1 0 0-4a2 2 0 1 0 0 4z", "M17 18a2 2 0 1 0 0-4a2 2 0 1 0 0 4z"]],
  ["Gerencial", undefined, ["M4 20V10", "M10 20V4", "M16 20v-7", "M22 20H2"]],
  ["Locação", 1, ["M8 15a4 4 0 1 0 0-8a4 4 0 1 0 0 8z", "M11 11h10v3", "M17 11v3"]],
  ["Manutenção", undefined, ["M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"]],
];

const FUNNEL: [string, string][] = [["Prospecção · 100%", "100%"], ["Oportunidades · 68%", "68%"], ["Propostas · 44%", "44%"], ["Fechamento", "26%"]];

function Card({ id, cls, href, more, d, children }:
  { id: string; cls: string; href: string; more: string; d?: string; children: ReactNode }) {
  return (
    <Link className={`sx-card ${cls} rv`} id={`sx-${id}`} href={href} style={d ? ({ "--d": d } as CSSProperties) : undefined}>
      {children}
      <div className="sx-foot"><span className="sx-more">{more} <i aria-hidden="true">→</i></span></div>
    </Link>
  );
}

function Body({ tag, title, text, children }: { tag: string; title: string; text: string; children?: ReactNode }) {
  return (
    <div className="sx-body">
      <span className="sx-tag">{tag}</span>
      <h3>{title}</h3>
      <p>{text}</p>
      {children}
    </div>
  );
}

const stage = (html: string) => <div className="sx-stage" aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} />;

export default function Solutions() {
  return (
    <section className="sec" id="solucoes" aria-labelledby="sol-title">
      <div className="wrap">
        <div className="sec-head rv">
          <span className="eyebrow" data-scramble>Soluções integradas</span>
          <h2 id="sol-title">Conheça todas as soluções integradas da Sisloc</h2>
          <p className="lead">Além do Sistema de Gestão (ERP), a Sisloc possui diversos produtos que facilitam o dia a dia da sua locadora e ajudam a sua empresa a crescer.</p>
        </div>

        <div className="sx-root">
          <div className="sx-bento">
            {/* ERP */}
            <Link className="sx-card sx-b-erp rv" id="sx-erp" href="/solucoes/sisloc-sistema-de-gestao/">
              {stage(STAGE_ERP)}
              <div className="sx-body">
                <div className="sx-erp-head">
                  <div>
                    <span className="sx-tag">Sistema de Gestão · ERP</span>
                    <h3>Tudo que você precisa para sua locação está aqui</h3>
                  </div>
                  <p>Na Sisloc, você tem um ERP especializado em gestão para locadoras. Não importa o tamanho da sua locadora: temos planos que se adaptam ao tamanho da sua empresa e crescem junto com você.</p>
                </div>
                <div className="sx-mods" id="sx-mods" aria-label="Módulos do Sisloc ERP">
                  {MODS.map(([name, m, paths]) => (
                    <span key={name} data-m={m}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        {paths.map((d) => <path key={d} d={d} />)}
                      </svg>
                      {name}
                    </span>
                  ))}
                </div>
              </div>
              <div className="sx-foot">
                <span className="sx-cta">Quero conhecer o Sisloc <span aria-hidden="true">→</span></span>
                <span className="sx-foot-note"><b>12 módulos</b> integrados, do orçamento à cobrança</span>
              </div>
            </Link>

            <Card id="fv" cls="sx-b-fv" href="/solucoes/forca-de-vendas/" more="Saiba mais" d=".08s">
              <Body tag="CRM de Vendas" title="Força de Vendas" text="Otimize sua gestão comercial e o desempenho de seus vendedores.">
                <div className="sx-funnel" id="sx-funnel" aria-hidden="true">
                  {FUNNEL.map(([t, w]) => <div key={t} style={{ "--w": w } as CSSProperties}>{t}</div>)}
                </div>
              </Body>
            </Card>

            <Card id="ge" cls="sx-b-ge" href="/solucoes/gestao-estrategica/" more="Saiba mais" d=".16s">
              {stage(STAGE_GE)}
              <Body tag="BI e aprovações" title="Gestão Estratégica" text="Acompanhe os resultados na palma da mão e faça aprovações de qualquer lugar." />
            </Card>

            <Card id="sv" cls="sx-b-sv" href="/solucoes/sisloc-services/" more="Saiba mais">
              <Body tag="Equipe de campo" title="Sisloc Services" text="Aplicativos para facilitar sua operação: Checklist, Gestão de Rotas, Controle de Parte Diária, Manutenção e Devolução.">
                <div className="sx-svimg" id="sx-svImg">
                  <Image src="/home/services.webp" width={560} height={316} alt="Telas do aplicativo Sisloc Services em vários celulares" sizes="(min-width: 1080px) 360px, 100vw" />
                  <div className="sx-svchip" aria-hidden="true">
                    <span className="sx-ck"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
                    <span><small>Checklist</small>Entrega conferida · 12 itens</span>
                  </div>
                </div>
              </Body>
            </Card>

            <Card id="rt" cls="sx-b-rt" href="/solucoes/sisloc-services/#rotas" more="Saiba mais" d=".08s">
              {stage(STAGE_RT)}
              <Body tag="Rotas em tempo real" title="Gestão de Rotas" text="Programe rotas de remessa, devolução e manutenção externa e acompanhe onde estão seus motoristas e técnicos." />
            </Card>

            <Card id="isa" cls="sx-b-isa" href="/solucoes/isa/" more="Conhecer a ISA" d=".16s">
              {stage(STAGE_ISA)}
              <Body tag="Novidade · Inteligência Artificial" title="ISA, a 1ª IA para locadoras" text="Revolucione a sua rotina comercial com uma assistente de vendas que trabalha junto com o seu time." />
            </Card>
          </div>
          <p className="tag-illus sx-note">Ilustração · dados fictícios</p>
        </div>
        <SolutionsMotion />
      </div>
    </section>
  );
}
