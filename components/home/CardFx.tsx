// Avisos animados sobre a imagem do card Sisloc Services (só CSS, sem JavaScript).
// Decorativos: o texto acessível continua no alt da imagem e no conteúdo do card.

const TOASTS = {
  services: [
    { tag: 'Checklist', text: 'Entrega conferida · 12 itens' },
    { tag: 'Parte diária', text: 'Horímetro enviado da obra' },
    { tag: 'Devolução', text: 'Equipamento recebido na base' },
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
