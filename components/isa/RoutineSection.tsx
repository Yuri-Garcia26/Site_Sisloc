// "A rotina do vendedor": tarefas antigas riscadas e substituídas pela ISA (animação em IsaEffects).
import Image from 'next/image';

const SWAPS = [
  [
    'Ligar para o escritório para saber se o cliente está em dia',
    'Visão 360º do cliente em segundos',
  ],
  ['Voltar à base para montar a proposta', 'Proposta em PDF direto no WhatsApp'],
  ['Digitar placas de obra e cartões de visita', 'Uma foto vira cadastro no Sisloc'],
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
            base para montar proposta e digitando contatos. A ISA leva os dados do Sisloc para o
            celular e resolve essas tarefas na conversa.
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
        <div className="photo-wrap">
          <div className="photo-glow" aria-hidden="true" />
          {/* TROCAR por uma foto em alta resolução (ex.: vendedor de capacete digitando no celular, licença livre). */}
          <div className="photo pre" data-photo>
            <Image
              src="/home/mobile.webp"
              width={956}
              height={580}
              alt="Vendedor de locadora usando o celular em campo"
              data-par="0.05"
              sizes="(min-width: 980px) 540px, 100vw"
            />
            <span className="sweep" />
          </div>
          <div className="hud h1" aria-hidden="true">
            <i />
            <b>ISA</b> Construtora Alfa está em dia
          </div>
          <div className="hud h3" aria-hidden="true">
            <b>PROPOSTA #2341</b> Enviada em PDF
          </div>
        </div>
      </div>
    </section>
  );
}
