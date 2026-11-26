import type { CSSProperties } from 'react';
import { INTEGRACOES } from './data';
import s from './ErpPage.module.css';

const W = 1000;
const H = 380;
const CX = 500;
const CY = 330;

const NODES = INTEGRACOES.map((it, i, all) => {
  const a = ((200 + (140 / (all.length - 1)) * i) * Math.PI) / 180;
  const x = CX + 420 * Math.cos(a);
  const y = CY + 250 * Math.sin(a);
  return {
    ...it,
    x,
    y,
    d: `M${CX},${CY - 20} C${CX},${(y + CY) / 2} ${x},${CY - 10} ${x.toFixed(1)},${(y + 22).toFixed(1)}`,
  };
});

/** Sisloc no centro ligado às integrações por feixes de luz que correm até cada uma. */
export function IntegrationHub() {
  return (
    <div className={`${s.hub} rv pre`} aria-hidden>
      <svg viewBox={`0 0 ${W} ${H}`} className={s.hubSvg}>
        <defs>
          <linearGradient id="hub-beam" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#ff7200" stopOpacity="0" />
            <stop offset=".6" stopColor="#ff7200" />
            <stop offset="1" stopColor="#ffc27a" />
          </linearGradient>
        </defs>
        {NODES.map((n, i) => (
          <g key={n.parceiro}>
            <path d={n.d} className={s.hubLine} />
            <path
              d={n.d}
              className={s.hubBeam}
              style={{ '--i': i } as CSSProperties}
              pathLength={1000}
            />
          </g>
        ))}
      </svg>

      {NODES.map((n, i) => (
        <span
          key={n.parceiro}
          className={s.hubNode}
          style={
            { left: `${(n.x / W) * 100}%`, top: `${(n.y / H) * 100}%`, '--i': i } as CSSProperties
          }
        >
          <i />
          {n.parceiro}
        </span>
      ))}

      <span className={s.hubCore} style={{ left: `${(CX / W) * 100}%`, top: `${(CY / H) * 100}%` }}>
        <i />
        <i />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={s.hubLogo}
          src="/logos/sisloc-simbolo.svg"
          width={34}
          height={40}
          alt=""
          aria-hidden="true"
        />
      </span>
    </div>
  );
}
