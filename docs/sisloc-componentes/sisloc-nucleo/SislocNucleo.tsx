"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SislocLogo } from "./SislocLogo";
import styles from "./SislocNucleo.module.css";

/** Diagrama desenhado em 860×610 e escalado para a largura disponível. */
const W = 860;
const H = 610;
const CX = 405;
const CY = 330;
const CORE_R = 78;
/** Abaixo desta largura o diagrama vira lista (o texto ficaria pequeno demais). */
const COMPACT_BELOW = 560;
const CYCLE_MS = 2600;
const RESUME_AFTER_MS = 6000;

type Item = { label: string; info: string; x: number; y: number; tone: "core" | "product" };

export const ITEMS: Item[] = [
  { label: "Gestão de ativos imobilizados", info: "Controle completo dos equipamentos da sua frota", x: 400, y: 138, tone: "core" },
  { label: "Gestão de faturamento", info: "Faturamento dos contratos de locação integrado", x: 585, y: 272, tone: "core" },
  { label: "Gestão de suprimentos", info: "Estoque e compras conectados à operação", x: 515, y: 488, tone: "core" },
  { label: "Gestão financeira", info: "Contas a pagar, a receber e fluxo de caixa", x: 288, y: 488, tone: "core" },
  { label: "Movimentação contábil", info: "Movimentações contábeis integradas ao ERP", x: 218, y: 272, tone: "core" },
  { label: "ISA · IA", info: "A 1ª IA para locadoras, assistente de vendas", x: 175, y: 104, tone: "product" },
  { label: "Força de Vendas", info: "Gestão comercial e desempenho dos vendedores", x: 628, y: 104, tone: "product" },
  { label: "Gestão Estratégica", info: "Resultados e aprovações na palma da mão", x: 628, y: 558, tone: "product" },
  { label: "Sisloc Services", info: "Apps de checklist, rotas, remessa e devolução", x: 175, y: 558, tone: "product" },
];

/** Linha levemente curva de cada item até a borda do núcleo. */
const LINKS = ITEMS.map(({ x, y }, i) => {
  const dx = CX - x;
  const dy = CY - y;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const ex = CX - ux * (CORE_R + 8);
  const ey = CY - uy * (CORE_R + 8);
  const bend = (i % 2 ? 1 : -1) * len * 0.12;
  const qx = (x + ex) / 2 - uy * bend;
  const qy = (y + ey) / 2 + ux * bend;
  const r = (n: number) => n.toFixed(1);
  return {
    inbound: `M${r(x)},${r(y)} Q${r(qx)},${r(qy)} ${r(ex)},${r(ey)}`,
    outbound: `M${r(ex)},${r(ey)} Q${r(qx)},${r(qy)} ${r(x)},${r(y)}`,
  };
});

export function SislocNucleo({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(W);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const resume = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(ref.current!);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    return () => {
      ro.disconnect();
      clearTimeout(resume.current);
    };
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % ITEMS.length), CYCLE_MS);
    return () => clearInterval(id);
  }, [paused]);

  const pick = useCallback((i: number) => {
    setActive(i);
    setPaused(true);
    clearTimeout(resume.current);
    resume.current = setTimeout(() => setPaused(false), RESUME_AFTER_MS);
  }, []);

  const compact = width < COMPACT_BELOW;
  const item = ITEMS[active];

  return (
    <div ref={ref} className={`${styles.root} ${className ?? ""}`} data-compact={compact || undefined}>
      {compact ? (
        <div className={styles.list}>
          <Core pulseKey={active} />
          <div className={styles.listItems}>
            {ITEMS.map((it, i) => (
              <Pill key={it.label} item={it} on={i === active} onPick={() => pick(i)} />
            ))}
          </div>
          <Caption item={item} />
        </div>
      ) : (
        <div className={styles.stage}>
          <div className={styles.frame} style={{ transform: `scale(${width / W})` }}>
            <div className={styles.sweep} aria-hidden />

            <svg className={styles.svg} viewBox={`0 0 ${W} ${H}`} aria-hidden>
              <circle cx={CX} cy={CY} r={300} className={styles.orbit} />
              <circle cx={CX} cy={CY} r={240} className={`${styles.orbit} ${styles.orbitDash}`} />
              <circle cx={CX} cy={CY} r={150} className={`${styles.orbit} ${styles.orbitDashRev}`} />

              {LINKS.map((l, i) => {
                const on = i === active;
                return (
                  <g key={i}>
                    <path d={l.inbound} className={on ? styles.linkOn : styles.link} />
                    {!reduced && (
                      <circle r={on ? 3 : 2} className={on ? styles.packetOn : styles.packet}>
                        <animateMotion dur={`${2.4 + (i % 3) * 0.4}s`} begin={`${-i * 0.45}s`} repeatCount="indefinite" path={l.inbound} />
                      </circle>
                    )}
                    {!reduced && on && (
                      <g key={`burst-${active}`}>
                        {[0, 0.3, 0.6].map((dl) => (
                          <circle key={dl} r={3} className={styles.packetOn}>
                            <animateMotion dur="1s" begin={`${dl}s`} repeatCount="indefinite" path={l.outbound} />
                          </circle>
                        ))}
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>

            <div className={styles.coreWrap} style={{ left: CX, top: CY }}>
              <Core pulseKey={active} />
            </div>

            {ITEMS.map((it, i) => (
              <div key={it.label} className={styles.pos} style={{ left: it.x, top: it.y }}>
                <Pill item={it} on={i === active} onPick={() => pick(i)} />
              </div>
            ))}

            <div className={styles.captionWrap}>
              <Caption item={item} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Core({ pulseKey }: { pulseKey: number }) {
  return (
    <div className={styles.core}>
      <i className={styles.coreRing} />
      <i className={styles.coreRingRev} />
      <i key={pulseKey} className={styles.corePulse} />
      <span className={styles.coreBody}>
        <small>Núcleo</small>
        <SislocLogo height={24} color="#fff" />
        <b>ERP</b>
      </span>
    </div>
  );
}

function Pill({ item, on, onPick }: { item: Item; on: boolean; onPick: () => void }) {
  return (
    <button
      type="button"
      className={styles.pill}
      data-tone={item.tone}
      data-on={on || undefined}
      aria-pressed={on}
      onMouseEnter={onPick}
      onFocus={onPick}
      onClick={onPick}
    >
      <i className={styles.dot} />
      {item.label}
    </button>
  );
}

function Caption({ item }: { item: Item }) {
  return (
    <p className={styles.caption} aria-live="polite">
      <b key={item.label}>{item.label}</b>
      <span key={item.info}>{item.info}</span>
    </p>
  );
}
