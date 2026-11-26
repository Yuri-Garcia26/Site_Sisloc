'use client';

// Animação do card do ERP (Home) em 3 atos: cliente fecha contrato → Sisloc automatiza → entrega na obra.
// Veio de docs/sisloc-erp-card, adaptada à paleta e aos logos oficiais do site. Ilustração com dados fictícios.
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Check, FileSignature } from 'lucide-react';
import styles from './ObraJourney.module.css';

/** Palco desenhado em 600×360 e escalado para a largura do card. A barra de etapas (os 44px do topo)
 *  fica fora da escala, em HTML normal, para continuar legível no celular. */
const FRAME_W = 600;
const NAV_H = 44;

const PHASES = [
  { label: 'Cliente fecha contrato', duration: 6000 },
  { label: 'Sisloc automatiza', duration: 5600 },
  { label: 'Entrega na obra', duration: 7200 },
];

const TASKS = [
  { text: 'Contrato registrado', module: 'Locação' },
  { text: 'Plataforma reservada', module: 'Suprimentos' },
  { text: 'Nota fiscal emitida', module: 'Fiscal' },
  { text: 'Entrega agendada · 8h', module: 'Transporte' },
  { text: 'Boleto enviado', module: 'Financeiro' },
];
const TASK_START = 0.6;
const TASK_GAP = 0.7;

const d = (s: number) => ({ '--d': `${s}s` }) as CSSProperties;

export function ObraJourney() {
  const [phase, setPhase] = useState(0);
  const [run, setRun] = useState(0);
  const [scale, setScale] = useState(1);
  const [visible, setVisible] = useState(false);
  const viewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = viewRef.current!;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / FRAME_W));
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  // Só avança com o card na tela; com "reduzir movimento" não troca sozinho (as etapas seguem clicáveis).
  useEffect(() => {
    if (!visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setPhase((p) => (p + 1) % PHASES.length), PHASES[phase].duration);
    return () => clearTimeout(t);
  }, [phase, run, visible]);

  const sceneKey = `${phase}-${run}`;

  return (
    <div className={styles.stage}>
      <div className={styles.steps} role="group" aria-label="Etapas da demonstração">
        {PHASES.map((p, i) => (
          <button
            key={p.label}
            type="button"
            className={styles.step}
            aria-pressed={i === phase}
            data-state={i < phase ? 'done' : i === phase ? 'on' : undefined}
            onClick={() => {
              setPhase(i);
              setRun((r) => r + 1);
            }}
          >
            <span className={styles.stepDot}>
              {i < phase ? <Check size={10} strokeWidth={3.5} /> : i + 1}
            </span>
            {p.label}
            {i === phase && visible && (
              <span
                key={sceneKey}
                className={styles.stepBar}
                style={{ animationDuration: `${p.duration}ms` }}
              />
            )}
          </button>
        ))}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.logo} src="/logos/sisloc.svg" width={52} height={15} alt="Sisloc" />
      </div>
      <div ref={viewRef} className={styles.view} aria-hidden="true">
        <div
          className={styles.frame}
          style={{ transform: `scale(${scale}) translateY(-${NAV_H}px)` }}
        >
          <span className={styles.blobA} />
          <span className={styles.blobB} />
          <div key={sceneKey} className={styles.scene}>
            {phase === 0 && <SceneContract />}
            {phase === 1 && <SceneSisloc />}
            {phase === 2 && <SceneDelivery />}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Cena 1: cliente fecha o contrato ---------- */

function SceneContract() {
  return (
    <>
      <div className={styles.phone}>
        <div className={styles.notch} />
        <p className={styles.phoneTitle}>Contrato de locação</p>
        <p className={styles.phoneSub}>LC-4821 · Construtora Aurora</p>

        <div className={`${styles.item} ${styles.rise}`} style={d(0.2)}>
          <span className={styles.itemIcon}>
            <svg viewBox="0 0 74 86" width="22" height="26" aria-hidden>
              <LiftShape />
            </svg>
          </span>
          <span>
            <b>Plataforma tesoura 10m</b>
            <small>30 dias · entrega amanhã</small>
          </span>
        </div>

        <div className={`${styles.total} ${styles.rise}`} style={d(0.35)}>
          <span>Total</span>
          <b>R$ 3.480,00</b>
        </div>

        <div className={`${styles.signBox} ${styles.rise}`} style={d(0.5)}>
          <small>Assinatura do cliente</small>
          <svg viewBox="0 0 140 34" aria-hidden>
            <path
              className={styles.signature}
              pathLength={1}
              d="M6,24 C14,6 22,30 30,18 S44,4 50,20 S62,30 70,14 S86,8 92,22 S110,26 118,12 S130,10 134,16"
            />
          </svg>
        </div>

        <div className={styles.signBtn}>
          <span>
            <FileSignature size={13} /> Assinar contrato
          </span>
          <span className={styles.signBtnDone}>
            <Check size={14} strokeWidth={3} /> Assinado
          </span>
          <i className={styles.tap} />
        </div>
        <i className={styles.finger} />
      </div>

      <div className={`${styles.client} ${styles.rise}`} style={d(0.1)}>
        <span className={styles.avatar}>CA</span>
        <span>
          <b>Construtora Aurora</b>
          <small>Cliente desde 2019 · Obra Residencial</small>
        </span>
      </div>

      <p className={`${styles.bubble} ${styles.bubbleIn} ${styles.rise}`} style={d(0.5)}>
        Fechado! Preciso da plataforma amanhã cedo na obra.
      </p>
      <p className={`${styles.bubble} ${styles.bubbleOut} ${styles.rise}`} style={d(1.2)}>
        Perfeito! Enviei o contrato com assinatura digital, pode assinar de onde estiver.
      </p>

      <div className={`${styles.toast} ${styles.pop}`} style={d(2.7)}>
        <span className={styles.toastCheck}>
          <Check size={14} strokeWidth={3} />
        </span>
        <span>
          <b>Contrato assinado</b>
          <small>LC-4821 · agora mesmo</small>
        </span>
      </div>
    </>
  );
}

/* ---------- Cena 2: o Sisloc age sozinho ---------- */

function SceneSisloc() {
  return (
    <>
      <svg className={styles.wires} viewBox="0 0 600 360" aria-hidden>
        <path className={styles.wire} d="M164,206 C190,206 186,206 196,206" />
        {TASKS.map((_, i) => (
          <path
            key={i}
            className={styles.wire}
            d={`M286,206 C312,206 300,${126 + i * 46} 322,${126 + i * 46}`}
          />
        ))}
      </svg>

      <div className={`${styles.mini} ${styles.rise}`} style={d(0)}>
        <FileSignature size={16} />
        <b>LC-4821</b>
        <small>Construtora Aurora</small>
        <span className={styles.pillGreen}>
          <Check size={10} strokeWidth={3.5} /> Assinado
        </span>
      </div>

      <div className={styles.hub}>
        <i className={styles.ring} />
        <i className={styles.ring} style={{ animationDelay: '0.9s' }} />
        <span className={styles.hubCore}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logos/sisloc-simbolo.svg" width={37} height={44} alt="" aria-hidden="true" />
        </span>
        <b className={styles.hubLabel}>Sisloc em ação</b>
      </div>

      <div className={`${styles.tasks} ${styles.rise}`} style={d(0.15)}>
        <p className={styles.tasksTitle}>
          Tudo integrado <small>no mesmo sistema</small>
        </p>
        {TASKS.map((t, i) => {
          const at = TASK_START + i * TASK_GAP;
          return (
            <div key={t.text} className={`${styles.task} ${styles.rise}`} style={d(at)}>
              <span className={`${styles.taskCheck} ${styles.pop}`} style={d(at + 0.35)}>
                <Check size={11} strokeWidth={3.5} />
              </span>
              <span className={styles.taskText}>{t.text}</span>
              <span className={styles.taskMod}>{t.module}</span>
            </div>
          );
        })}
      </div>
    </>
  );
}

/* ---------- Cena 3: entrega na obra ---------- */

function SceneDelivery() {
  return (
    <>
      <svg className={styles.site} viewBox="0 0 600 360" aria-hidden>
        <path d="M0,274 C120,256 220,268 320,260 S520,250 600,264 V360 H0z" fill="#f4e6da" />
        <path d="M0,296 H600" stroke="#e3cfbf" strokeWidth="22" />
        <path
          d="M0,296 H600"
          stroke="#fff"
          strokeWidth="2"
          strokeDasharray="14 12"
          className={styles.roadLine}
        />

        <g className={styles.fade} style={d(0)}>
          <rect x="380" y="120" width="150" height="150" rx="4" fill="#fff" stroke="#eadbd0" />
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2].map((c) => (
              <rect
                key={`${r}${c}`}
                x={396 + c * 44}
                y={134 + r * 32}
                width="30"
                height="20"
                rx="3"
                fill={r < 2 ? '#e8f1fb' : '#f3ece6'}
              />
            )),
          )}
          <Scaffold x={352} y={162} />
        </g>

        <g className={styles.fade} style={d(0.15)} transform="translate(170 230) scale(.95)">
          <GeneratorShape />
        </g>

        <g className={styles.unload} style={d(1.7)}>
          <g transform="translate(240 248)">
            <g className={styles.raise} style={d(2.4)}>
              <LiftScissor />
            </g>
            <LiftBase />
          </g>
        </g>

        <g className={styles.drive} style={d(0)}>
          <g transform="translate(30 250)">
            <TruckShape />
          </g>
        </g>

        <g className={styles.fade} style={d(0.3)}>
          <path d="M40,126 V250" className={styles.leader} />
        </g>
        <g className={styles.fade} style={d(2.9)}>
          <path d="M265,162 V176" className={styles.leader} />
        </g>
        <g className={styles.fade} style={d(3.4)}>
          <path d="M196,208 V230" className={styles.leader} />
        </g>
      </svg>

      <div
        className={`${styles.tag} ${styles.pop}`}
        style={{ ...d(0.3), left: 16, top: 86, width: 168 }}
      >
        <span className={styles.tagIcon} data-tone="blue" />
        <span>
          <b>Entrega hoje</b>
          <small>Chegando · 14h05</small>
        </span>
        <div className={`${styles.tagSwap} ${styles.pop}`} style={d(1.9)}>
          <span className={styles.tagIcon} data-tone="green">
            <Check size={11} strokeWidth={3.5} />
          </span>
          <span>
            <b>Entregue na obra</b>
            <small>Assinado pelo responsável</small>
          </span>
        </div>
      </div>

      <div className={`${styles.tag} ${styles.pop}`} style={{ ...d(2.9), left: 196, top: 122 }}>
        <span className={styles.tagIcon} data-tone="orange" />
        <span>
          <b>Plataforma 10m</b>
          <small>Locada · LC-4821</small>
        </span>
      </div>

      <div className={`${styles.tag} ${styles.pop}`} style={{ ...d(3.4), left: 64, top: 168 }}>
        <span className={styles.tagIcon} data-tone="green" />
        <span>
          <b>Gerador 115 kVA</b>
          <small>Manutenção em dia</small>
        </span>
      </div>

      <div className={`${styles.badge} ${styles.pop}`} style={{ ...d(3.9), right: 18, top: 54 }}>
        <span className={styles.toastCheck}>
          <Check size={12} strokeWidth={3} />
        </span>
        <span>
          <b>Obra Residencial</b>
          <small>4 equipamentos ativos</small>
        </span>
      </div>

      <div className={`${styles.toast} ${styles.toastLow} ${styles.pop}`} style={d(4.6)}>
        <span className={styles.toastCheck}>
          <Check size={14} strokeWidth={3} />
        </span>
        <span>
          <b>Checklist de entrega</b>
          <small>Fotos e assinatura registradas</small>
        </span>
      </div>
    </>
  );
}

/* ---------- Ilustrações ---------- */

function TruckShape() {
  return (
    <>
      <rect x="0" y="0" width="58" height="32" rx="5" fill="#ff7200" />
      <rect x="5" y="6" width="22" height="3" rx="1.5" fill="#fff" opacity=".6" />
      <path d="M60,8 h14 l10,12 v12 h-24z" fill="#fff" stroke="#e7d9cf" />
      <path d="M64,11 h9 l6,8 h-15z" fill="#cfe3f7" />
      <rect x="-2" y="30" width="88" height="5" rx="2.5" fill="#4a3c35" />
      {[16, 70].map((x) => (
        <g key={x} transform={`translate(${x} 37)`}>
          <circle r="7" fill="#3a2e28" />
          <circle r="3" fill="#ddd" />
        </g>
      ))}
    </>
  );
}

function LiftBase() {
  return (
    <>
      <rect x="0" y="0" width="70" height="16" rx="4" fill="#ff7200" />
      <circle cx="12" cy="20" r="6" fill="#3a2e28" />
      <circle cx="58" cy="20" r="6" fill="#3a2e28" />
    </>
  );
}

function LiftScissor() {
  return (
    <>
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <line x1="8" y1={-k * 18} x2="62" y2={-(k + 1) * 18} stroke="#6b5d55" strokeWidth="3" />
          <line x1="62" y1={-k * 18} x2="8" y2={-(k + 1) * 18} stroke="#6b5d55" strokeWidth="3" />
        </g>
      ))}
      <rect x="-2" y="-62" width="74" height="8" rx="2" fill="#ff7200" />
      <path d="M0,-62 v-14 h70 v14 M0,-69 h70" fill="none" stroke="#f3a271" strokeWidth="2.5" />
    </>
  );
}

function LiftShape() {
  return (
    <g transform="translate(2 62)">
      <LiftScissor />
      <LiftBase />
    </g>
  );
}

function GeneratorShape() {
  return (
    <>
      <rect x="0" y="0" width="64" height="40" rx="6" fill="#ffd166" />
      <rect x="0" y="0" width="64" height="9" rx="4" fill="#f2b33d" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={8 + i * 7} y="15" width="3" height="16" rx="1.5" fill="#e09b1a" />
      ))}
      <rect x="46" y="15" width="11" height="8" rx="2" fill="#fff" opacity=".8" />
      <rect x="4" y="40" width="10" height="5" fill="#4a3c35" />
      <rect x="50" y="40" width="10" height="5" fill="#4a3c35" />
    </>
  );
}

function Scaffold({ x, y }: { x: number; y: number }) {
  const w = 70;
  const h = 108;
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 1, 2, 3].map((i) => (
        <line
          key={`v${i}`}
          x1={(i * w) / 3}
          y1="0"
          x2={(i * w) / 3}
          y2={h}
          stroke="#9aa3ad"
          strokeWidth="3"
        />
      ))}
      {[0, 1, 2, 3, 4].map((j) => (
        <line
          key={`h${j}`}
          x1="0"
          y1={(j * h) / 4}
          x2={w}
          y2={(j * h) / 4}
          stroke="#9aa3ad"
          strokeWidth="3"
        />
      ))}
      {[1, 2, 3].map((j) => (
        <rect
          key={`p${j}`}
          x="-4"
          y={(j * h) / 4 - 4}
          width={w + 8}
          height="5"
          rx="2"
          fill="#d99a63"
        />
      ))}
    </g>
  );
}
