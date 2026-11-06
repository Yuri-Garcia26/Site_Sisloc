'use client';

// Palco do hero com as 3 ISAs: a atual se "desmaterializa" (glitch) e a próxima surge com
// feixe de luz e aberração cromática. Um holograma por ISA, balão de fala e placa com seletor.
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { usePersona } from './PersonaContext';
import { PERSONAS, PERSONA_DURATION } from './personas';

const HOLOS = [
  <span className="typing3" key="v">
    <i />
    <i />
    <i />
  </span>,
  <span className="bars" key="a">
    {[
      ['40%', '0s'],
      ['70%', '.2s'],
      ['55%', '.4s'],
      ['90%', '.6s'],
      ['75%', '.8s'],
    ].map(([h, d]) => (
      <i key={d} style={{ '--h': h, '--dl': d } as React.CSSProperties} />
    ))}
  </span>,
  <span className="bell" key="b">
    <svg
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#ff8a5c"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.9 1.9 0 0 0 3.4 0" />
    </svg>
  </span>,
];

export default function IsaStage() {
  const { index, prev, run, select, reduced } = usePersona();
  const stage = useRef<HTMLDivElement>(null);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const p = PERSONAS[index];

  // Reinicia o "flash" de troca e a barra de progresso da ISA atual.
  useEffect(() => {
    const el = stage.current;
    if (el && run > 0 && prev !== index) {
      el.classList.remove('switching');
      void el.offsetWidth;
      el.classList.add('switching');
    }
    bars.current.forEach((b, i) => {
      if (!b) return;
      b.getAnimations?.().forEach((a) => a.cancel());
      b.style.width = i < index ? '100%' : '0';
      if (i === index && !reduced && b.animate)
        b.animate([{ width: '0%' }, { width: '100%' }], {
          duration: PERSONA_DURATION,
          fill: 'forwards',
          easing: 'linear',
        });
    });
  }, [run, index, prev, reduced]);

  // Paralaxe leve com o mouse
  useEffect(() => {
    const hero = stage.current?.closest('.ihero') as HTMLElement | null;
    const swap = stage.current?.querySelector('.isa-swap') as HTMLElement | null;
    if (!hero || !swap || reduced || !window.matchMedia('(pointer: fine)').matches) return;
    const onMove = (e: MouseEvent) => {
      const r = stage.current!.getBoundingClientRect();
      swap.style.setProperty(
        '--px',
        `${(((e.clientX - (r.left + r.width / 2)) / window.innerWidth) * 18).toFixed(1)}px`,
      );
      swap.style.setProperty(
        '--py',
        `${(((e.clientY - (r.top + r.height / 2)) / window.innerHeight) * 12).toFixed(1)}px`,
      );
    };
    hero.addEventListener('mousemove', onMove);
    return () => hero.removeEventListener('mousemove', onMove);
  }, [reduced]);

  return (
    <div className="isa-stage" ref={stage} data-p={index}>
      <div className="halo" aria-hidden="true" />
      <div className="orbit o1" aria-hidden="true" />
      <div className="orbit o2" aria-hidden="true" />
      <div className="ring-rot" aria-hidden="true" />
      <div className="platform" aria-hidden="true" />
      <div className="beam-up" aria-hidden="true" />
      <div className="isa-swap" aria-hidden="true">
        {PERSONAS.map((x, i) => (
          <Image
            key={x.key}
            className={`isa-img${i === index ? ' on' : ''}${i === prev && prev !== index && run > 0 ? ' out' : ''}`}
            src={x.img}
            width={822}
            height={1069}
            alt=""
            priority={i === 0}
            sizes="(min-width: 980px) 440px, 90vw"
          />
        ))}
      </div>
      <div className="scanline" aria-hidden="true" />
      {HOLOS.map((h, i) => (
        <div key={i} className={`holo${i === index ? ' on' : ''}`} aria-hidden="true">
          {h}
        </div>
      ))}
      <div className="speech" aria-hidden="true">
        <span className="sp" key={`sp-${run}`}>
          {index === 0 ? 'Oi! Eu sou a ' : 'Sou a '}
          <b>{p.speechName}</b>. {p.speechRest}
        </span>
      </div>
      <div className="nameplate">
        <div className="np-bars" role="tablist" aria-label="Escolha uma ISA">
          {PERSONAS.map((x, i) => (
            <button
              key={x.key}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={x.key === 'avisa' ? 'ISA AVISA' : `ISA ${x.name}`}
              onClick={() => select(i)}
              onKeyDown={(e) => {
                if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
                e.preventDefault();
                const n =
                  (i + (e.key === 'ArrowRight' ? 1 : PERSONAS.length - 1)) % PERSONAS.length;
                (e.currentTarget.parentElement?.children[n] as HTMLElement)?.focus();
                select(n);
              }}
            >
              <span
                ref={(el) => {
                  bars.current[i] = el;
                }}
              />
            </button>
          ))}
        </div>
        <div className="np-txt" key={`np-${run}`}>
          <span className="np-k">{p.kicker}</span>
          <span className="np-n">{p.name}</span>
          <span className="np-d">{p.short}</span>
          {p.exclusive && <span className="np-x">EXCLUSIVO · ANALISTA DE DADOS</span>}
        </div>
      </div>
    </div>
  );
}
