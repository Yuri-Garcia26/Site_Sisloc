// "A rotina do vendedor": tarefas antigas riscadas e substituídas pela ISA (animação em IsaEffects).
import { PhotoShowcase } from '@/components/ui/PhotoShowcase';

const SWAPS = [
  [
    'Ligar para o escritório para saber se o cliente está em dia',
    'Visão 360º do cliente em segundos',
  ],
  ['Ligar para a base para saber estoque e preço', 'Disponibilidade e último preço na hora'],
  [
    'Digitar placas de obra e cartões de visita',
    'Uma foto da placa ou do cartão consulta o Sisloc',
  ],
  ['Procurar obras novas sem saber por onde começar', 'Prospects em até 10 km, com rota no GPS'],
];

export default function RoutineSection() {
  return (
    <section className="sec" aria-labelledby="rot-title" style={{ paddingTop: 56 }}>
      <div className="wrap routine split">
        <div className="rv">
          <span className="eyebrow" data-scramble>
            A rotina do vendedor
          </span>
          <h2 id="rot-title">
            O vendedor de locadora vive na rua. <em>A informação precisa ir junto.</em>
          </h2>
          <p className="lead">
            Entre uma visita e outra, o vendedor perde tempo ligando para o escritório, voltando à
            base para consultar estoque e preço e digitando contatos. A ISA leva os dados do Sisloc
            para o celular e resolve essas tarefas na conversa.
          </p>
          <div className="swaps" id="swaps">
            {SWAPS.map(([old, neu], i) => (
              <div
                className="swap"
                key={old}
                style={{ '--d2': `${0.2 + i * 0.5}s` } as React.CSSProperties}
              >
                <span className="old">{old}</span>
                <span className="new">
                  <i>
                    <svg width="12" height="12" viewBox="0 0 24 24">
                      <path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="3" fill="none" />
                    </svg>
                  </i>
                  {neu}
                </span>
              </div>
            ))}
          </div>
        </div>
        <PhotoShowcase
          src="/images/isa-vendedora.jpg"
          alt="Profissional de locadora com capacete e protetor auricular usando o notebook em campo"
          focus="60% 0%"
          notes={[
            { tag: 'ISA', text: 'Construtora Alfa está em dia' },
            { tag: 'Visão 360º', text: 'Relatório do cliente em PDF' },
          ]}
        />
      </div>
    </section>
  );
}
