'use client';

// A ISA sobre a plataforma de luz: anéis, escaneamento, balão de fala, paralaxe com o mouse
// e UM cartão de função por vez (alterna a cada ~3 s).
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const CHIPS = [
  {
    k: 'RELATÓRIO',
    t: 'Visão 360º',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18M3 12h18" />
      </>
    ),
  },
  {
    k: 'RAIO DE 10 KM',
    t: 'Geolocalização',
    icon: (
      <>
        <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  },
  {
    k: 'FOTO → CADASTRO',
    t: 'Visão computacional',
    icon: (
      <>
        <path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
  {
    k: 'NO WHATSAPP',
    t: 'Proposta em PDF',
    icon: (
      <>
        <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z" />
        <path d="M14 3v6h6M9 14h6M9 17h4" />
      </>
    ),
  },
];

export default function IsaStage() {
  const stage = useRef<HTMLDivElement>(null);
  const [chip, setChip] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const timers: number[] = [];
    if (!reduced)
      timers.push(
        window.setInterval(() => {
          if (!document.hidden) setChip((c) => (c + 1) % CHIPS.length);
        }, 2800),
      );
    const hero = stage.current?.closest('.ihero') as HTMLElement | null;
    const img = stage.current?.querySelector('.isa-img') as HTMLElement | null;
    const onMove = (e: MouseEvent) => {
      if (!stage.current || !img) return;
      const r = stage.current.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / window.innerWidth,
        y = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      img.style.setProperty('--px', `${(x * 18).toFixed(1)}px`);
      img.style.setProperty('--py', `${(y * 12).toFixed(1)}px`);
    };
    if (hero && fine && !reduced) hero.addEventListener('mousemove', onMove);
    return () => {
      timers.forEach(clearInterval);
      hero?.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <div className="isa-stage" ref={stage} aria-hidden="true">
      <div className="halo" />
      <div className="orbit o1" />
      <div className="orbit o2" />
      <div className="ring-rot" />
      <div className="platform" />
      <Image
        className="isa-img"
        src="/isa/isa.webp"
        width={822}
        height={1069}
        alt=""
        priority
        sizes="(min-width: 980px) 440px, 90vw"
      />
      <div className="scanline" />
      <div className="speech">
        Oi! Eu sou a <b>ISA</b>. Me mande um áudio, uma foto ou sua localização.
      </div>
      {CHIPS.map((c, i) => (
        <div key={c.t} className={`fchip${i === chip ? ' on' : ''}`}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ffb27a"
            strokeWidth="2"
          >
            {c.icon}
          </svg>
          <span>
            <small>{c.k}</small>
            {c.t}
          </span>
        </div>
      ))}
    </div>
  );
}
