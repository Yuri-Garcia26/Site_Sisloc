'use client';

// Conversa da ISA que se digita sozinha (começa quando o card entra na tela).
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

type Msg = { who: 'me' | 'isa'; text: string };
const CONVO: Msg[] = [
  { who: 'me', text: 'ISA, quais clientes devo priorizar hoje?' },
  { who: 'isa', text: 'Construtora Alfa abriu sua proposta 3 vezes. Sugiro ligar agora.' },
  { who: 'me', text: 'E os contratos que vencem?' },
  { who: 'isa', text: '12 vencem esta semana. Quer a lista com os contatos de cada cliente?' },
];

export default function IsaChat() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const timer = window.setTimeout(() => setShown(CONVO));
      return () => window.clearTimeout(timer);
    }
    const timers: number[] = [];
    let alive = true;
    const run = () => {
      let i = 0;
      const next = () => {
        if (!alive) return;
        if (i >= CONVO.length) {
          timers.push(
            window.setTimeout(() => {
              setShown([]);
              run();
            }, 4200),
          );
          return;
        }
        const m = CONVO[i++];
        const add = () => {
          setTyping(false);
          setShown((s) => [...s, m]);
          timers.push(window.setTimeout(next, 1300));
        };
        if (m.who === 'isa') {
          setTyping(true);
          timers.push(window.setTimeout(add, 1100));
        } else add();
      };
      next();
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => {
      alive = false;
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="chat" ref={ref} aria-hidden="true">
      <div className="chat-wa-head">
        <Image src="/isa/isa-face.webp" width={48} height={48} alt="" />
        <span>
          <b>ISA · Sisloc</b>
          <small>online</small>
        </span>
      </div>
      {/* A conversa completa, invisível, reserva a altura final: o card não muda de tamanho. */}
      <div className="chat-stage">
        <div className="chat-log chat-ghost">
          {CONVO.map((m) => (
            <div key={m.text} className={`bubble ${m.who}`}>
              {m.text}
            </div>
          ))}
        </div>
        <div className="chat-log">
          {shown.map((m, i) => (
            <div key={i} className={`bubble ${m.who}`}>
              {m.text}
            </div>
          ))}
          {typing && (
            <div className="typing">
              <i />
              <i />
              <i />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
