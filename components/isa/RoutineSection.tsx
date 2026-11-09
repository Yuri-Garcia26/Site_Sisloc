// "A rotina do vendedor": tarefas antigas riscadas e substituídas pela ISA, com a cena animada das 3 ISAs.
import IsaScene from './IsaScene';

type RoutineTask = { old: string; neu: string };

const TASKS: RoutineTask[] = [
  {
    old: 'Ligar para o escritório para saber se o cliente está em dia',
    neu: 'Visão 360º do cliente em segundos',
  },
  {
    old: 'Ligar para a base para saber estoque e preço',
    neu: 'Disponibilidade e último preço na hora',
  },
  {
    old: 'Digitar placas de obra e cartões de visita',
    neu: 'Uma foto da placa ou do cartão consulta o Sisloc',
  },
  {
    old: 'Procurar obras novas sem saber por onde começar',
    neu: 'Prospects em até 10 km, com rota no GPS',
  },
];

export default function RoutineSection() {
  return (
    <section className="sec routine-sec" aria-labelledby="rot-title" style={{ paddingTop: 56 }}>
      <div className="wrap">
        <div className="sec-head rv">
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
        </div>
        <IsaScene />
        <div className="swaps" id="swaps">
          {TASKS.map(({ old, neu }, i) => (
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
    </section>
  );
}
