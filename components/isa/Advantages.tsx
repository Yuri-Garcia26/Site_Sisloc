// Vantagens: o que muda na locadora com as ISAs. Os ícones se desenham ao entrar na tela.
const ADV = [
  {
    t: 'Fim das ligações para a base',
    p: 'O vendedor consulta estoque, preço e histórico sem depender de ninguém do escritório.',
    icon: (
      <>
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M14 7h7v7" />
      </>
    ),
  },
  {
    t: 'Visita sem surpresa',
    p: 'Ele chega à reunião sabendo o tamanho do cliente, o que está locado e se há pendências.',
    icon: (
      <>
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <path d="M11 18h2" />
      </>
    ),
  },
  {
    t: 'Decisão sem esperar relatório',
    p: 'O gestor pergunta o indicador e recebe a análise na hora.',
    icon: (
      <>
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l3 2M9 2h6" />
      </>
    ),
  },
  {
    t: 'Dinheiro que não escapa',
    p: 'Notas em aberto e manutenção atrasada aparecem antes de virar prejuízo.',
    icon: (
      <>
        <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  },
];

export default function Advantages() {
  return (
    <section className="sec" aria-labelledby="adv-title" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sec-head rv">
          <span className="eyebrow" data-scramble>
            Vantagens
          </span>
          <h2 id="adv-title">
            O que muda na sua locadora <em>com a ISA</em>
          </h2>
        </div>
        <div className="adv" id="adv">
          {ADV.map((a, i) => (
            <div
              key={a.t}
              className="card rv"
              style={{ '--d': `${i * 0.08}s` } as React.CSSProperties}
            >
              <div className="ico">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ff7200"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  {a.icon}
                </svg>
              </div>
              <h3>{a.t}</h3>
              <p>{a.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
