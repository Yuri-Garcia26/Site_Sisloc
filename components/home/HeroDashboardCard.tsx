// Painel flutuante do hero: ilustração do Gestão à Vista com dados fictícios.
// Decorativo (aria-hidden) para não poluir a leitura de buscadores e leitores de tela.
export default function HeroDashboardCard() {
  return (
    <div className="sl-panel-wrap" aria-hidden="true">
      <span className="sl-illus">Ilustração · dados fictícios</span>
      <div className="sl-panel">
        <div className="sl-panel__head">
          <b>Gestão à Vista</b>
          <span className="sl-live">ao vivo</span>
        </div>
        <div className="sl-kpis">
          <div className="sl-kpi">
            <small>Taxa de ocupação</small>
            <strong>87%</strong>
            <span className="sl-up">▲ 4,2</span>
          </div>
          <div className="sl-kpi">
            <small>Contratos ativos</small>
            <strong>1.248</strong>
          </div>
        </div>
        <div className="sl-spark">
          <small>Rental rate · últimos 12 meses</small>
          <svg viewBox="0 0 300 70" preserveAspectRatio="none">
            <defs>
              <linearGradient id="sl-spark-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" style={{ stopColor: 'var(--sl-brand)' }} stopOpacity=".28" />
                <stop offset="1" style={{ stopColor: 'var(--sl-brand)' }} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 52 L27 48 L54 50 L81 41 L108 44 L136 35 L163 37 L190 28 L218 30 L245 21 L272 18 L300 10 L300 70 L0 70 Z"
              fill="url(#sl-spark-fill)"
            />
            <path
              d="M0 52 L27 48 L54 50 L81 41 L108 44 L136 35 L163 37 L190 28 L218 30 L245 21 L272 18 L300 10"
              fill="none"
              style={{ stroke: 'var(--sl-brand)' }}
              strokeWidth="2.2"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="296" cy="11" r="4" style={{ fill: 'var(--sl-brand-strong)' }} />
          </svg>
        </div>
        <div className="sl-rows">
          <div className="sl-row">
            <span>Remessas de hoje</span>
            <span className="sl-pill sl-pill--ok">42 concluídas</span>
          </div>
          <div className="sl-row">
            <span>Ordens de manutenção</span>
            <span className="sl-pill">9 abertas</span>
          </div>
        </div>
      </div>
      <div className="sl-isa-chip">
        <span className="sl-isa-dot" />
        <span>
          <b>ISA:</b> 3 propostas prontas para enviar hoje.
        </span>
      </div>
    </div>
  );
}
