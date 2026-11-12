"use client";

import { useState } from "react";
import { MODULES, getModule } from "./modules";
import { Typewriter, useInterval, useReducedMotion } from "./fx";
import type { StageProps } from "./OrbitalCard";
import styles from "./OrbitalCore.module.css";

const W = 600;
const H = 360;
const CX = 300;
const CY = 165;
const RX = 240;
const RY = 115;
const CORE_R = 40;
const NODE = 40;

const NODES = MODULES.map((m, i) => {
  const a = ((-90 + i * 30) * Math.PI) / 180;
  const x = CX + RX * Math.cos(a);
  const y = CY + RY * Math.sin(a);
  // Linha do nó até a borda do núcleo, usada pelos pacotes de dados.
  const dx = CX - x;
  const dy = CY - y;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const from = [x + ux * (NODE / 2 + 4), y + uy * (NODE / 2 + 4)];
  const to = [CX - ux * (CORE_R + 6), CY - uy * (CORE_R + 6)];
  return { ...m, x, y, inbound: `M${from} L${to}`, outbound: `M${to} L${from}` };
});

export function OrbitalCore({ active, paused, onActiveChange }: StageProps) {
  const reduced = useReducedMotion();
  const [latency, setLatency] = useState(9);
  const activeIndex = MODULES.findIndex((m) => m.id === active);
  const mod = getModule(active);

  useInterval(() => onActiveChange(MODULES[(activeIndex + 1) % MODULES.length].id), paused ? null : 2600);
  useInterval(() => setLatency(6 + Math.round(Math.random() * 8)), 900);

  return (
    <div className={styles.stage}>
      <div className={styles.grid} aria-hidden />
      <div className={styles.sweep} aria-hidden />

      <svg className={styles.svg} viewBox={`0 0 ${W} ${H}`} aria-hidden>
        <defs>
          <radialGradient id="oc-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffb27a" />
            <stop offset="45%" stopColor="#ff6b1a" />
            <stop offset="100%" stopColor="#ff6b1a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="oc-node" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff8a3d" />
            <stop offset="100%" stopColor="#f2540a" />
          </linearGradient>
          <filter id="oc-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Órbitas */}
        <ellipse className={styles.orbit} cx={CX} cy={CY} rx={RX} ry={RY} />
        <ellipse className={`${styles.orbit} ${styles.orbitDash}`} cx={CX} cy={CY} rx={RX * 0.66} ry={RY * 0.66} />
        <ellipse className={`${styles.orbit} ${styles.orbitDashRev}`} cx={CX} cy={CY} rx={RX * 0.38} ry={RY * 0.38} />

        {/* Conexões e pacotes de dados */}
        {NODES.map((n, i) => {
          const on = n.id === active;
          return (
            <g key={n.id}>
              <path d={n.inbound} className={on ? styles.linkOn : styles.link} />
              {!reduced && (
                <circle r={on ? 2.6 : 1.6} className={on ? styles.packetOn : styles.packet}>
                  <animateMotion dur={`${2.2 + (i % 4) * 0.35}s`} begin={`${-i * 0.37}s`} repeatCount="indefinite" path={n.inbound} />
                </circle>
              )}
              {!reduced && on && (
                <g key={`burst-${active}`}>
                  {[0, 0.25, 0.5].map((d) => (
                    <circle key={d} r={2.4} className={styles.packetOn} filter="url(#oc-glow)">
                      <animateMotion dur="0.9s" begin={`${d}s`} repeatCount="indefinite" path={n.outbound} />
                    </circle>
                  ))}
                </g>
              )}
            </g>
          );
        })}

        {/* Núcleo */}
        <circle cx={CX} cy={CY} r={CORE_R * 2.1} fill="url(#oc-core)" className={styles.coreHalo} />
        <circle key={`pulse-${active}`} cx={CX} cy={CY} r={CORE_R} className={styles.corePulse} />
        <circle cx={CX} cy={CY} r={CORE_R + 10} className={styles.coreRing} />
        <circle cx={CX} cy={CY} r={CORE_R + 3} className={styles.coreRingRev} />
        <circle cx={CX} cy={CY} r={CORE_R} className={styles.coreBody} />
        <polygon
          className={styles.coreHex}
          points={Array.from({ length: 6 }, (_, k) => {
            const a = ((60 * k - 90) * Math.PI) / 180;
            return `${CX + 22 * Math.cos(a)},${CY + 22 * Math.sin(a)}`;
          }).join(" ")}
        />
        <text x={CX} y={CY - 2} className={styles.coreLabel}>ERP</text>
        <text x={CX} y={CY + 11} className={styles.coreSub}>SISLOC</text>

        {/* Módulos */}
        {NODES.map(({ id, label, icon: Icon, x, y }) => {
          const on = id === active;
          return (
            <g key={id} className={styles.node} data-on={on || undefined} transform={`translate(${x} ${y})`}>
              {on && <rect className={styles.nodeAura} x={-NODE / 2 - 6} y={-NODE / 2 - 6} width={NODE + 12} height={NODE + 12} rx={16} />}
              <rect
                x={-NODE / 2}
                y={-NODE / 2}
                width={NODE}
                height={NODE}
                rx={12}
                className={styles.nodeBox}
                style={on ? { fill: "url(#oc-node)" } : undefined}
                filter={on ? "url(#oc-glow)" : undefined}
              />
              <Icon x={-9} y={-9} width={18} height={18} strokeWidth={1.75} className={styles.nodeIcon} />
              <text y={NODE / 2 + 14} className={styles.nodeLabel}>{label}</text>
            </g>
          );
        })}
      </svg>

      {/* HUD */}
      <div className={`${styles.hud} ${styles.tl}`}>
        <span className={styles.live} /> ERP.CORE <b>ONLINE</b>
      </div>
      <div className={`${styles.hud} ${styles.tr}`}>
        SYNC <b>{String(latency).padStart(2, "0")}ms</b>
      </div>
      <div className={`${styles.hud} ${styles.bl}`}>
        <span className={styles.tag}>{mod.label}</span>
        <Typewriter text={mod.signal} className={styles.signal} />
        <span className={styles.caret} />
      </div>
      <div className={`${styles.hud} ${styles.br}`}>
        <span className={styles.bars}>
          {MODULES.map((m, i) => (
            <i key={m.id} data-on={i === activeIndex || undefined} style={{ animationDelay: `${i * -0.13}s` }} />
          ))}
        </span>
        <b>12/12</b> SINCRONIZADOS
      </div>
    </div>
  );
}
