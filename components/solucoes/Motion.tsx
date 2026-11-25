'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import s from './Solucoes.module.css';

type Pos = { top?: string; left?: string; right?: string; bottom?: string };

export type MotionChip = Pos & { label: string; value: string; tone?: 'up' | 'down' | 'ok' };
export type MotionDot = { x: string; y: string };

/**
 * "Motion" das imagens de produto: a imagem flutua, inclina com o ponteiro, recebe um brilho
 * que passa de tempos em tempos e ganha chips/pontos animados por cima.
 * Com "reduzir movimento" ligado, tudo fica parado (CSS em Solucoes.module.css).
 */
export function Motion({
  children,
  chips = [],
  dots = [],
  caption,
  className = '',
}: {
  children: ReactNode;
  chips?: MotionChip[];
  dots?: MotionDot[];
  caption?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover)').matches) return;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;
    const loop = () => {
      cur.x += (target.x - cur.x) * 0.08;
      cur.y += (target.y - cur.y) * 0.08;
      el.style.setProperty('--rx', `${cur.x.toFixed(2)}deg`);
      el.style.setProperty('--ry', `${cur.y.toFixed(2)}deg`);
      raf =
        Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.01
          ? requestAnimationFrame(loop)
          : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.y = ((e.clientX - r.left) / r.width - 0.5) * 10;
      target.x = -((e.clientY - r.top) / r.height - 0.5) * 8;
      kick();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      kick();
    };
    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <figure className={`${s.motion} ${className}`}>
      <div ref={ref} className={s.motionTilt}>
        <div className={s.motionStage}>
          {children}
          <span className={s.motionSheen} aria-hidden />
          {dots.map((p, i) => (
            <span
              key={`${p.x}-${p.y}`}
              className={s.motionDot}
              style={{ left: p.x, top: p.y, '--k': i, '--n': dots.length } as CSSProperties}
              aria-hidden
            />
          ))}
        </div>
        {chips.map(({ label, value, tone = 'up', ...pos }, i) => (
          <span
            key={label}
            className={s.motionChip}
            data-tone={tone}
            style={{ ...pos, '--k': i } as CSSProperties}
            aria-hidden
          >
            <small>{label}</small>
            <b>{value}</b>
          </span>
        ))}
      </div>
      {caption && <figcaption className={s.motionCaption}>{caption}</figcaption>}
    </figure>
  );
}
