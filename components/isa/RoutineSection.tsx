// "A rotina da locadora": tarefas antigas riscadas e substituídas pelas 3 ISAs (vendas, dados e alertas),
// com a cena animada das 3 ISAs. Cada card diz qual ISA resolve a tarefa.
import IsaScene from './IsaScene';

type RoutineTask = { old: string; neu: string; isa: string };

const TASKS: RoutineTask[] = [
  {
    old: 'Ligar para o escritório para saber se o cliente está em dia',
    neu: 'Visão 360º do cliente em segundos',
    isa: 'Assistente de Vendas',
  },
  {
    old: 'Ligar para a base para saber estoque e preço',
    neu: 'Disponibilidade e último preço na hora',
    isa: 'Assistente de Vendas',
  },
  {
    old: 'Esperar o relatório para saber como vão os números',
    neu: 'Indicadores em tempo real, perguntando no WhatsApp',
    isa: 'Analista de Dados',
  },
  {
    old: 'Descobrir pendências só quando viram problema',
    neu: 'Resumo de faturamento e pendências antes de você perguntar',
    isa: 'ISA Avisa',
  },
];

export default function RoutineSection() {
  return (
    <section className="sec routine-sec" aria-labelledby="rot-title" style={{ paddingTop: 56 }}>
      <div className="wrap">
        <div className="sec-head rv">
          <span className="eyebrow" data-scramble>
            A rotina da locadora
          </span>
          <h2 id="rot-title">
            Sua locadora não para, <em>a informação precisa ir junto.</em>
          </h2>
          <p className="lead">
            O vendedor perde tempo ligando para a base, o gestor espera o relatório para saber como
            vão os números e as pendências só aparecem quando viram problema. As ISAs levam os dados
            do Sisloc para o WhatsApp: a Assistente de Vendas responde na rua, a Analista de Dados
            traz os indicadores e a ISA Avisa avisa antes de você perguntar.
          </p>
        </div>
        <IsaScene />
        <div className="swaps" id="swaps">
          {TASKS.map(({ old, neu, isa }, i) => (
            <div
              className="swap"
              key={old}
              style={{ '--d2': `${0.2 + i * 0.5}s` } as React.CSSProperties}
            >
              <span className="who">{isa}</span>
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
