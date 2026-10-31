// Faixa "Integrada ao que a sua locadora já usa".
export default function IntegrationStrip() {
  return (
    <section className="integr" aria-label="Integrações da ISA">
      <div className="wrap row-i">
        <span className="tag-illus">Integrada ao que a sua locadora já usa</span>
        <span className="pill-i">
          <i>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#c2410c"
              strokeWidth="2"
            >
              <rect x="3" y="4" width="18" height="14" rx="2" />
              <path d="M8 21h8M12 18v3" />
            </svg>
          </i>
          Sisloc ERP
        </span>
        <span className="plus">+</span>
        <span className="pill-i">
          <i>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#c2410c"
              strokeWidth="2"
            >
              <path d="M3 4h18l-7 8v6l-4 2v-8Z" />
            </svg>
          </i>
          CRM Força de Vendas
        </span>
        <span className="plus">+</span>
        <span className="pill-i">
          <i>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#15803d"
              strokeWidth="2"
            >
              <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19Z" />
            </svg>
          </i>
          WhatsApp
        </span>
      </div>
    </section>
  );
}
