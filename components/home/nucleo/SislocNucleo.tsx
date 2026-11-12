'use client';

// Diagrama do Núcleo Sisloc (seção Ecossistema da Home), a partir de docs/sisloc-componentes/sisloc-nucleo.
// Núcleo ERP no centro e as 9 soluções em volta; a cada 2,6 s um item acende e a legenda mostra o que ele faz.
// Passar o mouse ou clicar num item seleciona ele e pausa a troca por 6 s. Só troca com a seção na tela.
// Em larguras pequenas (container < 560 px) o CSS mostra a versão em lista no lugar do diagrama.
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import styles from './SislocNucleo.module.css';

/** Diagrama desenhado em 860×610 e escalado para a largura disponível. */
const W = 860;
const H = 610;
const CX = 405;
const CY = 330;
const CORE_R = 78;
const CYCLE_MS = 2600;
const RESUME_AFTER_MS = 6000;

type Item = { label: string; info: string; x: number; y: number; tone: 'core' | 'product' };

export const ITEMS: Item[] = [
  {
    label: 'Gestão de ativos imobilizados',
    info: 'Controle completo dos equipamentos da sua frota',
    x: 400,
    y: 138,
    tone: 'core',
  },
  {
    label: 'Gestão de faturamento',
    info: 'Faturamento dos contratos de locação integrado',
    x: 610,
    y: 272,
    tone: 'core',
  },
  {
    label: 'Gestão de suprimentos',
    info: 'Estoque e compras conectados à operação',
    x: 540,
    y: 488,
    tone: 'core',
  },
  {
    label: 'Gestão financeira',
    info: 'Contas a pagar, a receber e fluxo de caixa',
    x: 268,
    y: 488,
    tone: 'core',
  },
  {
    label: 'Movimentação contábil',
    info: 'Movimentações contábeis integradas ao ERP',
    x: 196,
    y: 272,
    tone: 'core',
  },
  {
    label: 'ISA · IA',
    info: 'A 1ª IA para locadoras, assistente de vendas',
    x: 150,
    y: 96,
    tone: 'product',
  },
  {
    label: 'Força de Vendas',
    info: 'Gestão comercial e desempenho dos vendedores',
    x: 660,
    y: 96,
    tone: 'product',
  },
  {
    label: 'Gestão Estratégica',
    info: 'Resultados e aprovações na palma da mão',
    x: 650,
    y: 570,
    tone: 'product',
  },
  {
    label: 'Sisloc Services',
    info: 'Apps de checklist, rotas, remessa e devolução',
    x: 160,
    y: 570,
    tone: 'product',
  },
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

// "Reduzir movimento", lido sem setState em efeito; no HTML estático vale "false".
const REDUCED = '(prefers-reduced-motion: reduce)';
const subscribeReduced = (onChange: () => void) => {
  const q = window.matchMedia(REDUCED);
  q.addEventListener('change', onChange);
  return () => q.removeEventListener('change', onChange);
};

export function SislocNucleo() {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const resume = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );

  useEffect(() => {
    const el = ref.current!;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / W));
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.2,
    });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
      clearTimeout(resume.current);
    };
  }, []);

  useEffect(() => {
    if (paused || reduced || !visible) return;
    const id = setInterval(() => setActive((a) => (a + 1) % ITEMS.length), CYCLE_MS);
    return () => clearInterval(id);
  }, [paused, reduced, visible]);

  const pick = useCallback((i: number) => {
    setActive(i);
    setPaused(true);
    clearTimeout(resume.current);
    resume.current = setTimeout(() => setPaused(false), RESUME_AFTER_MS);
  }, []);

  const item = ITEMS[active];
  const animate = !reduced && visible;

  return (
    <div ref={ref} className={styles.root}>
      {/* Diagrama (telas largas) */}
      <div className={styles.stage}>
        <div
          className={styles.frame}
          style={{ transform: `scale(${scale || 0.7})`, visibility: scale ? undefined : 'hidden' }}
        >
          <div className={styles.sweep} aria-hidden="true" />

          <svg className={styles.svg} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
            <circle cx={CX} cy={CY} r={300} className={styles.orbit} />
            <circle cx={CX} cy={CY} r={240} className={`${styles.orbit} ${styles.orbitDash}`} />
            <circle cx={CX} cy={CY} r={150} className={`${styles.orbit} ${styles.orbitDashRev}`} />

            {LINKS.map((l, i) => {
              const on = i === active;
              return (
                <g key={i}>
                  <path d={l.inbound} className={on ? styles.linkOn : styles.link} />
                  {animate && (
                    <circle r={on ? 3 : 2} className={on ? styles.packetOn : styles.packet}>
                      <animateMotion
                        dur={`${2.4 + (i % 3) * 0.4}s`}
                        begin={`${-i * 0.45}s`}
                        repeatCount="indefinite"
                        path={l.inbound}
                      />
                    </circle>
                  )}
                  {animate && on && (
                    <g key={`burst-${active}`}>
                      {[0, 0.3, 0.6].map((dl) => (
                        <circle key={dl} r={3} className={styles.packetOn}>
                          <animateMotion
                            dur="1s"
                            begin={`${dl}s`}
                            repeatCount="indefinite"
                            path={l.outbound}
                          />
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

      {/* Lista (telas estreitas): o mesmo conteúdo, sem o texto ficar pequeno demais */}
      <div className={styles.list}>
        <Core pulseKey={active} />
        <Caption item={item} />
        <div className={styles.listItems}>
          {ITEMS.map((it, i) => (
            <Pill key={it.label} item={it} on={i === active} onPick={() => pick(i)} />
          ))}
        </div>
      </div>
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
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logos/sisloc-branco.svg" width={86} height={25} alt="Sisloc" />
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
    <p className={styles.caption}>
      <b key={item.label}>{item.label}</b>
      <span key={item.info}>{item.info}</span>
    </p>
  );
}
