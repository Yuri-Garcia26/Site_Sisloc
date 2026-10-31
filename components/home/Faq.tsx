// FAQ (texto idêntico ao site atual) com schema FAQPage gerado a partir do mesmo conteúdo.
export const FAQ = [
  {
    q: 'Como funciona o programa de cadastro de equipamentos da Sisloc?',
    a: 'O nosso programa de cadastro de equipamentos foi desenhado para eliminar o controle manual em planilhas. Com o Sisloc, você registra toda a sua frota de forma centralizada, acompanhando em tempo real o histórico de manutenção, a depreciação, a localização de cada máquina e a disponibilidade para novos orçamentos de locação.',
  },
  {
    q: 'Quais as vantagens de usar um programa de cadastro de equipamentos na minha locadora?',
    a: 'Utilizar um programa de cadastro de equipamentos dedicado reduz o extravio de ativos e previne falhas na manutenção preventiva. Ao ter o registro completo de cada item no sistema, a sua equipe comercial sabe exatamente o que está disponível no pátio, garantindo orçamentos mais rápidos e aumentando a vida útil de cada máquina alugada.',
  },
];

function Plus() {
  return (
    <span className="pm" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 14 14">
        <path d="M7 1v12M1 7h12" stroke="#1a1d26" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export default function Faq() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  return (
    <section className="sec" id="faq" aria-labelledby="faq-title" style={{ paddingTop: 0 }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="wrap">
        <div className="rv">
          <span className="eyebrow" data-scramble>
            Dúvidas frequentes
          </span>
          <h2 id="faq-title">FAQ</h2>
        </div>
        <div className="faq rv">
          {FAQ.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                {f.q}
                <Plus />
              </summary>
              <div className="ans">{f.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
