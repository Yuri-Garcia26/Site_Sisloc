// Faixa "Integrada ao que a sua locadora já usa": os sistemas ligados por um fluxo de dados até o WhatsApp.
// Elementos decorativos, sem link: não têm cursor de clique nem efeito de hover.
import type { CSSProperties, ReactNode } from 'react';

const icon = (path: ReactNode, color = '#fff') => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {path}
  </svg>
);

const NODES = [
  {
    name: 'Sisloc ERP',
    sub: 'Contratos, estoque e financeiro',
    icon: icon(
      <>
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M8 21h8M12 18v3" />
      </>,
    ),
  },
  {
    name: 'CRM Força de Vendas',
    sub: 'Clientes, funil e histórico',
    icon: icon(<path d="M3 4h18l-7 8v6l-4 2v-8Z" />),
  },
  {
    name: 'Sisloc Services',
    sub: 'Equipe de campo e operação',
    icon: icon(
      <>
        <rect x="6" y="2" width="12" height="20" rx="2.5" />
        <path d="M10 18h4M9 8l2 2 4-4" />
      </>,
    ),
  },
  {
    name: 'WhatsApp',
    sub: 'Onde a ISA conversa com você',
    wa: true,
    icon: icon(
      <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19Z M9 9.5c.4 1.8 1.8 3.4 3.6 4.1l1.1-1.1 1.8.8-.4 1.6c-3.4.2-6.6-3-6.4-6.4l1.6-.4.8 1.8Z" />,
    ),
  },
];

export default function IntegrationStrip() {
  return (
    <section className="integr" aria-label="Integrações da ISA">
      <div className="wrap">
        <span className="tag-illus integr-tag">Integrada ao que a sua locadora já usa</span>
        <ul className="flow">
          {NODES.map((n, i) => (
            <li
              key={n.name}
              className={`flow-node${n.wa ? ' is-wa' : ''}`}
              style={{ '--i': i } as CSSProperties}
            >
              <span className="flow-ic">{n.icon}</span>
              <span className="flow-txt">
                <b>{n.name}</b>
                <small>{n.sub}</small>
              </span>
              {i < NODES.length - 1 && <span className="flow-link" aria-hidden="true" />}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
