'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { prefersReducedMotion } from './fx';
import { SYMBOL_PATH } from './SislocSymbol';
import s from './ErpPage.module.css';

/** Quantidade de camadas empilhadas que dão a espessura do símbolo. */
const LAYERS = 14;

/**
 * Símbolo oficial do Sisloc (o "S" do PDF da marca) com espessura 3D.
 * É o SVG original empilhado em camadas: elas chegam separadas, se juntam,
 * e a peça gira acompanhando o ponteiro.
 */
export function SislocMark3D() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      const t = setTimeout(() => setReady(true), 0);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setReady(true), 120);

    const scene = sceneRef.current!;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;
    const loop = () => {
      cur.x += (target.x - cur.x) * 0.06;
      cur.y += (target.y - cur.y) * 0.06;
      scene.style.setProperty('--mx', `${cur.x}deg`);
      scene.style.setProperty('--my', `${cur.y}deg`);
      raf =
        Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.01
          ? requestAnimationFrame(loop)
          : 0;
    };
    const onMove = (e: PointerEvent) => {
      target.y = (e.clientX / window.innerWidth - 0.5) * 40;
      target.x = -(e.clientY / window.innerHeight - 0.5) * 22;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div className={s.markStage} data-ready={ready || undefined}>
      <div ref={sceneRef} className={s.markScene}>
        <div className={s.markSpin}>
          {Array.from({ length: LAYERS }, (_, i) => {
            const front = i === LAYERS - 1;
            return (
              <svg
                key={i}
                viewBox="0 0 179 213"
                className={s.markLayer}
                style={{ '--i': i, '--n': LAYERS } as CSSProperties}
                aria-hidden
              >
                {front && (
                  <defs>
                    <linearGradient id="mark-face" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#ffb05a" />
                      <stop offset=".5" stopColor="#ff7200" />
                      <stop offset="1" stopColor="#e66700" />
                    </linearGradient>
                    <linearGradient id="mark-sheen" x1="0" y1="0" x2="1" y2="0.6">
                      <stop offset=".35" stopColor="#fff" stopOpacity="0" />
                      <stop offset=".5" stopColor="#fff" stopOpacity=".55" />
                      <stop offset=".65" stopColor="#fff" stopOpacity="0" />
                      <animateTransform
                        attributeName="gradientTransform"
                        type="translate"
                        values="-1 0; 1 0; 1 0"
                        keyTimes="0; .45; 1"
                        dur="5s"
                        repeatCount="indefinite"
                      />
                    </linearGradient>
                  </defs>
                )}
                <path d={SYMBOL_PATH} fill={front ? 'url(#mark-face)' : undefined} />
                {front && <path d={SYMBOL_PATH} fill="url(#mark-sheen)" />}
              </svg>
            );
          })}
        </div>
      </div>
      <span className={s.markShadow} aria-hidden />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={s.markWord} src="/logos/sisloc.svg" width={159} height={46} alt="Sisloc" />
    </div>
  );
}
