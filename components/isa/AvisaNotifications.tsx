'use client';

// Celular com notificações da ISA AVISA chegando (exemplos ilustrativos).
import { useEffect, useRef, useState } from 'react';

const NT = [
  ['Máquina parada', 'Escavadeira 320 sem locação há 3 dias no pátio de Contagem.'],
  ['Nota fiscal pendente', 'Remessa #10482 entregue ontem e ainda sem NF emitida.'],
  ['Fluxo de caixa', 'R$ 48 mil vencem amanhã sem cobrança enviada.'],
  ['Contratos vencendo', '6 plataformas da Construtora Alfa vencem em 9 dias.'],
];

export default function AvisaNotifications() {
  const ref = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState<{ id: number; n: string[] }[]>([]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let i = 0,
      timer = 0;
    const push = () => {
      const id = i++;
      setItems((s) => [{ id, n: NT[id % NT.length] }, ...s].slice(0, 4));
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (reduced) {
          NT.forEach(push);
          return;
        }
        push();
        timer = window.setInterval(() => {
          if (!document.hidden) push();
        }, 2600);
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="lock-phone" ref={ref} aria-hidden="true">
      <div className="lock-screen">
        <div className="radar2" />
        <div className="lock-time">
          <b>08:12</b>
          <span>Notificações da ISA AVISA</span>
        </div>
        <div className="notifs">
          {items.map(({ id, n }, k) => (
            <div key={id} className={`ntf${k === 0 ? ' new' : ''}`}>
              <span className="ap">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2.4"
                >
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                </svg>
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="tt">
                  <b>ISA AVISA · {n[0]}</b>
                  <span>agora</span>
                </div>
                {n[1]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
