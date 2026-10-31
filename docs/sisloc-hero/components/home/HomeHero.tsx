// Hero da Home (sisloc.com/). Server component; só o HeroGradient roda no cliente.
// Configuração aprovada: Âmbar suave · feixes de luz ligados · grade de pontos desligada · velocidade 3×.
// O <h1> é o único da página e é o elemento LCP.

import Link from "next/link";
import HeroGradient from "./HeroGradient";
import HeroDashboardCard from "./HeroDashboardCard";

export default function HomeHero() {
  return (
    <section className="sl-hero" aria-labelledby="hero-title">
      <div className="sl-hero__bg" aria-hidden="true">
        <HeroGradient speed={3} />
        {/* Grade de pontos desligada. Para ligar: <div className="sl-grid" /> */}
        <div className="sl-beams">
          <span className="sl-beam" />
          <span className="sl-beam" />
          <span className="sl-beam" />
        </div>
      </div>

      <div className="sl-wrap sl-hero__body">
        <div>
          <div className="sl-eyebrow">Sisloc ERP</div>
          <h1 id="hero-title">
            Software #1 de <em>Gestão para Locadoras</em>
          </h1>
          <p className="sl-lead">
            Sisloc é o sistema mais completo para gestão de locadoras de bens móveis e equipamentos do Brasil,{" "}
            <strong>agora impulsionado pela ISA</strong>, a 1ª Inteligência Artificial do setor.
          </p>
          <div className="sl-ctas">
            {/* Destino do CTA: seção/formulário de apresentação (definir na Fase 1) */}
            <Link className="sl-btn sl-btn--primary" href="/solucoes/sisloc-sistema-de-gestao/">
              Solicite uma apresentação
            </Link>
            <Link className="sl-btn sl-btn--link" href="/solucoes/sisloc-sistema-de-gestao/">
              Fale com um especialista <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <HeroDashboardCard />
      </div>
    </section>
  );
}
