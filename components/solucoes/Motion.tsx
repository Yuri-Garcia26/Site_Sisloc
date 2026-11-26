'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import s from './Solucoes.module.css';

type Pos = { top?: string; left?: string; right?: string; bottom?: string };

export type MotionChip = Pos & { label: string; value: string; tone?: 'up' | 'down' | 'ok' };
export type MotionDot = { x: string; y: string };

/**
 * Animações por cima da tela real do app (posições em % da imagem, d = segundos no ciclo):
 * - cover: bloco na cor do fundo que sai de cima do conteúdo (o conteúdo "aparece") e volta no fim do ciclo;
 *   slow = revela devagar da esquerda para a direita (texto sendo digitado, assinatura sendo feita);
 * - ping: toque/onda num ponto da tela;
 * - flash: clarão de câmera sobre uma área.
 */
export type ScreenFx =
  | { k: 'cover'; l: number; t: number; w: number; h: number; c: string; d: number; slow?: boolean }
  | { k: 'ping'; x: number; y: number; d: number }
  | { k: 'flash'; l: number; t: number; w: number; h: number; d: number };

const box = (l: number, t: number, w: number, h: number) => ({
  left: `${l}%`,
  top: `${t}%`,
  width: `${w}%`,
  height: `${h}%`,
});

/** Rota do Sisloc Services: o veículo percorre o trajeto e os pinos pulsam em sequência. */
export function RouteFx({
  w,
  h,
  path,
  pins,
}: {
  w: number;
  h: number;
  path: string;
  pins: [number, number][];
}) {
  return (
    <svg className={s.fxRoute} viewBox={`0 0 ${w} ${h}`} aria-hidden>
      <path className={s.fxRouteLine} d={path} pathLength={100} />
      {pins.map(([x, y], i) => (
        <circle
          key={`${x}-${y}`}
          className={s.fxPinRing}
          cx={x}
          cy={y}
          r={14}
          style={{ '--d': `${i * 0.9}s` } as CSSProperties}
        />
      ))}
      <circle className={s.fxCar} r={6}>
        <animateMotion dur="6s" repeatCount="indefinite" path={path} rotate="auto" />
      </circle>
    </svg>
  );
}

/**
 * "Motion" das imagens de produto: a imagem flutua, inclina com o ponteiro, recebe um brilho
 * que passa de tempos em tempos e ganha chips/pontos animados por cima.
 * Com "reduzir movimento" ligado, tudo fica parado (CSS em Solucoes.module.css).
 * still: a imagem fica parada (sem flutuar nem inclinar); só o conteúdo da tela se mexe.
 */
export function Motion({
  children,
  chips = [],
  dots = [],
  fx = [],
  fxDur = 9,
  overlay,
  caption,
  still = false,
  className = '',
}: {
  children: ReactNode;
  chips?: MotionChip[];
  dots?: MotionDot[];
  fx?: ScreenFx[];
  fxDur?: number;
  overlay?: ReactNode;
  caption?: string;
  still?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || still || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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
  }, [still]);

  return (
    <figure className={`${s.motion} ${still ? s.motionStill : ''} ${className}`}>
      <div ref={ref} className={s.motionTilt}>
        <div className={s.motionStage}>
          {children}
          {fx.length > 0 && (
            <div className={s.fx} style={{ '--dur': `${fxDur}s` } as CSSProperties} aria-hidden>
              {fx.map((f, i) => {
                const d = { '--d': `${f.d}s` } as CSSProperties;
                if (f.k === 'ping')
                  return (
                    <span
                      key={i}
                      className={s.fxPing}
                      style={{ ...d, left: `${f.x}%`, top: `${f.y}%` }}
                    />
                  );
                if (f.k === 'flash')
                  return (
                    <span
                      key={i}
                      className={s.fxFlash}
                      style={{ ...d, ...box(f.l, f.t, f.w, f.h) }}
                    />
                  );
                return (
                  <span
                    key={i}
                    className={`${s.fxCover} ${f.slow ? s.fxSlow : ''}`}
                    style={{ ...d, ...box(f.l, f.t, f.w, f.h), background: f.c }}
                  />
                );
              })}
            </div>
          )}
          {overlay}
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
