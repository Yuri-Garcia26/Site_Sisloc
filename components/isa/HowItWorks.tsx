// "Como a ISA trabalha": 4 etapas com pacotes de dados correndo entre elas (IsaEffects).
const NODES = [
  {
    t: 'Você pede',
    p: 'Pelo WhatsApp, do jeito que for mais prático na hora.',
    tags: ['texto', 'áudio', 'foto', 'localização'],
    core: false,
    stroke: '#15803d',
    icon: <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19Z" />,
  },
  {
    t: 'A ISA entende',
    p: 'Interpreta o pedido, lê imagens e decide o que consultar.',
    tags: ['linguagem natural', 'visão computacional'],
    core: true,
    stroke: '#ff9a3c',
    icon: (
      <>
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2" />
        <circle cx="12" cy="12" r="4" />
      </>
    ),
  },
  {
    t: 'Consulta o Sisloc',
    p: 'Busca os dados no ERP e registra no CRM o que precisar.',
    tags: ['Sisloc ERP', 'Força de Vendas'],
    core: false,
    stroke: '#c2410c',
    icon: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </>
    ),
  },
  {
    t: 'Entrega pronto',
    p: 'Relatório, rota, cadastro ou proposta, de volta na conversa.',
    tags: ['relatório', 'rota GPS', 'PDF'],
    core: false,
    stroke: '#c2410c',
    icon: (
      <>
        <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z" />
        <path d="M14 3v6h6" />
        <path d="M9 15l2 2 4-4" />
      </>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="sec" aria-labelledby="how-title">
      <div className="wrap">
        <div className="sec-head rv">
          <span className="eyebrow" data-scramble>
            Como a ISA trabalha
          </span>
          <h2 id="how-title">
            Do seu WhatsApp ao Sisloc, <em>sem trocar de tela</em>
          </h2>
          <p className="lead">
            Você fala com a ISA como fala com um colega. Ela entende o pedido, consulta o Sisloc e
            devolve a resposta pronta para usar.
          </p>
        </div>
        <div className="pipe" id="pipe">
          <svg className="pipe-svg" aria-hidden="true" />
          <div className="pipe-grid">
            {NODES.map((n, i) => (
              <div
                key={n.t}
                className={`pnode rv${n.core ? ' core-n' : ''}`}
                style={{ '--d': `${i * 0.1}s` } as React.CSSProperties}
              >
                <span className="stepn">0{i + 1}</span>
                <div className="ic">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={n.stroke}
                    strokeWidth="2"
                  >
                    {n.icon}
                  </svg>
                </div>
                <h3>{n.t}</h3>
                <p>{n.p}</p>
                <div className="tags">
                  {n.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
