// Camadas animadas sobre as imagens dos cards de soluções (só CSS, sem JavaScript):
// notificações que entram em sequência e, no card de rotas, um veículo percorrendo a rota.
// Decorativas: o texto acessível continua no alt da imagem e no conteúdo do card.

const TOASTS = {
  services: [
    { tag: 'Checklist', text: 'Entrega conferida · 12 itens' },
    { tag: 'Parte diária', text: 'Horímetro enviado da obra' },
    { tag: 'Devolução', text: 'Equipamento recebido na base' },
  ],
  routes: [
    { tag: 'Remessa #10482', text: 'Motorista a 6 min do cliente' },
    { tag: 'Manutenção externa', text: 'Técnico chegou ao local' },
    { tag: 'Devolução', text: 'Coleta concluída · rota 3' },
  ],
  strategic: [
    { tag: 'Aprovação', text: 'Pedido de compra #2291 aprovado' },
    { tag: 'Desconto', text: 'Proposta com 8% liberada' },
    { tag: 'Resultado', text: 'Faturamento do dia: R$ 48 mil' },
  ],
} as const;

export function CardToasts({ kind }: { kind: keyof typeof TOASTS }) {
  return (
    <div className={`cfx-toasts cfx-${kind}`} aria-hidden="true">
      {TOASTS[kind].map((t, i) => (
        <div className="cfx-toast" key={t.tag} style={{ '--k': i } as React.CSSProperties}>
          <span className="cfx-ic">
            <svg width="12" height="12" viewBox="0 0 24 24">
              <path
                d="M5 12.5l4.5 4.5L19 7.5"
                stroke="#fff"
                strokeWidth="3.2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span>
            <small>{t.tag}</small>
            {t.text}
          </span>
        </div>
      ))}
    </div>
  );
}

// Rota desenhada sobre a foto do celular com o mapa (coordenadas da imagem 560×387).
const ROUTE = 'M255 222 C 290 214, 318 196, 350 178 S 392 140, 405 118';
const PINS: [number, number][] = [
  [255, 222],
  [350, 178],
  [405, 118],
  [138, 165],
];

export function RouteOverlay() {
  return (
    <svg className="cfx-route" viewBox="0 0 560 387" aria-hidden="true">
      {PINS.map(([x, y], i) => (
        <circle
          key={i}
          className="cfx-pin-ping"
          cx={x}
          cy={y}
          r="9"
          style={{ animationDelay: `${i * 0.7}s` }}
        />
      ))}
      <path className="cfx-route-bg" d={ROUTE} />
      <path className="cfx-route-ln" d={ROUTE} pathLength={100} />
      <g className="cfx-car">
        <circle r="9" fill="#ff7200" opacity=".25" />
        <circle r="5.5" fill="#fff" stroke="#ff7200" strokeWidth="3" />
        <animateMotion
          dur="4.8s"
          repeatCount="indefinite"
          path={ROUTE}
          keyPoints="0;1;1"
          keyTimes="0;.8;1"
          calcMode="linear"
        />
      </g>
    </svg>
  );
}
