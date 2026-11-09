'use client';

// Painel flutuante do hero (ilustração do Gestão à Vista com dados fictícios):
// inclina com o mouse, KPIs "ao vivo" e a ISA digitando mensagens.
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const ISA_MSGS = [
  '3 propostas prontas para enviar hoje.',
  '12 contratos vencem esta semana: sugiro renovar.',
  'Construtora Alfa abriu a proposta #2318.',
  'Plataforma 12 m volta da manutenção amanhã.',
];

export default function HeroPanel() {
  const wrap = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [occ, setOcc] = useState(87);
  const [ct, setCt] = useState(1248);
  const [rem, setRem] = useState(42);
  const [isa, setIsa] = useState(ISA_MSGS[0]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const timers: number[] = [];
    const w = wrap.current,
      p = panel.current;

    let onMove: ((e: MouseEvent) => void) | undefined, onLeave: (() => void) | undefined;
    if (w && p && fine && !reduced) {
      onMove = (e) => {
        const r = w.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5,
          y = (e.clientY - r.top) / r.height - 0.5;
        p.style.setProperty('--ry', `${-8 + x * 12}deg`);
        p.style.setProperty('--rx', `${4 - y * 10}deg`);
      };
      onLeave = () => {
        p.style.setProperty('--ry', '-8deg');
        p.style.setProperty('--rx', '4deg');
      };
      w.addEventListener('mousemove', onMove);
      w.addEventListener('mouseleave', onLeave);
    }

    if (!reduced) {
      timers.push(
        window.setInterval(() => {
          if (document.hidden) return;
          setOcc(86 + Math.round(Math.random() * 2));
          if (Math.random() < 0.6) setCt((v) => v + 1);
          if (Math.random() < 0.5) setRem((v) => v + 1);
        }, 2600),
      );

      let mi = 1,
        alive = true;
      const typeNext = () => {
        if (!alive) return;
        const s = ISA_MSGS[mi++ % ISA_MSGS.length];
        let i = 0;
        const t = window.setInterval(() => {
          i++;
          setIsa(s.slice(0, i));
          if (i >= s.length) {
            clearInterval(t);
            timers.push(window.setTimeout(typeNext, 3200));
          }
        }, 28);
        timers.push(t);
      };
      timers.push(window.setTimeout(typeNext, 3400));
      return () => {
        alive = false;
        timers.forEach((t) => {
          clearInterval(t);
          clearTimeout(t);
        });
        if (w && onMove && onLeave) {
          w.removeEventListener('mousemove', onMove);
          w.removeEventListener('mouseleave', onLeave);
        }
      };
    }
  }, []);

  return (
    <div className="panel-wrap" ref={wrap} aria-hidden="true">
      <span className="tag-illus">Ilustração · dados fictícios</span>
      <div className="panel" ref={panel}>
        <div className="p-head">
          <b>Gestão à Vista</b>
          <span className="live">ao vivo</span>
        </div>
        <div className="kpis2">
          <div className="kpi">
            <small>Taxa de ocupação</small>
            <strong>{occ}%</strong>
            <span className="up">▲ 4,2</span>
          </div>
          <div className="kpi">
            <small>Contratos ativos</small>
            <strong>{ct.toLocaleString('pt-BR')}</strong>
          </div>
        </div>
        <div className="spark">
          <small>Rental rate · últimos 12 meses</small>
          <svg viewBox="0 0 300 70" preserveAspectRatio="none">
            <defs>
              <linearGradient id="sg" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#ff7200" stopOpacity=".28" />
                <stop offset="1" stopColor="#ff7200" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              className="fill"
              d="M0 52 L27 48 L54 50 L81 41 L108 44 L136 35 L163 37 L190 28 L218 30 L245 21 L272 18 L300 10 L300 70 L0 70 Z"
              fill="url(#sg)"
            />
            <path
              className="line"
              d="M0 52 L27 48 L54 50 L81 41 L108 44 L136 35 L163 37 L190 28 L218 30 L245 21 L272 18 L300 10"
              fill="none"
              stroke="#ff7200"
              strokeWidth="2.2"
            />
            <circle cx="296" cy="11" r="4" fill="#ff7200" />
          </svg>
        </div>
        <div className="rows">
          <div className="row">
            <span>Remessas de hoje</span>
            <span className="pill ok">{rem} concluídas</span>
          </div>
          <div className="row">
            <span>Ordens de manutenção</span>
            <span className="pill">9 abertas</span>
          </div>
        </div>
      </div>
      <div className="isa-chip">
        <Image className="isa-avatar" src="/home/isa-avatar.webp" alt="" width={30} height={30} />
        <span>
          <b>ISA:</b> <span className="caret">{isa}</span>
        </span>
      </div>
    </div>
  );
}
