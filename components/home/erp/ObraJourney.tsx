'use client';

// Animação do card do ERP (Home): 3 cards empilhados que entram um depois do outro —
// cliente fecha contrato → Sisloc automatiza → entrega na obra — ligados por uma linha do tempo.
// Cada cena é desenhada em 560 px de largura e escalada para caber no card. Ilustração com dados fictícios.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Check, FileSignature } from 'lucide-react';
import styles from './ObraJourney.module.css';

const SCENE_W = 560;
/** Recuo da coluna dos cards (espaço da linha do tempo à esquerda) + bordas do card. Ver .flow no CSS. */
const FLOW_INDENT = 44 + 2;
/** Largura máxima de .flow no CSS. */
const FLOW_MAX = 660;

const TASKS = [
  { text: 'Contrato registrado', module: 'Locação' },
  { text: 'Plataforma reservada', module: 'Suprimentos' },
  { text: 'Nota fiscal emitida', module: 'Fiscal' },
  { text: 'Entrega agendada · 8h', module: 'Transporte' },
  { text: 'Boleto enviado', module: 'Financeiro' },
];

/**
 * Linha do tempo em "fases": cada fase dura `ms` e libera o próximo passo.
 * 1 card 1 entra · 2 card 1 conclui · 3 card 1 vira resumo e o card 2 entra logo abaixo · 4 card 2 conclui ·
 * 5 card 2 vira resumo e o card 3 entra · 6 card 3 conclui (segura o final) · 7 some tudo e recomeça.
 */
const PHASE_MS = [200, 3200, 400, 3200, 400, 4400, 4300, 700];
const LAST = PHASE_MS.length - 1;

/** Espaço entre cards — igual ao CSS. A altura do cabeçalho vem de --head-h (lida no componente). */
const GAP = 16;

const STEPS = [
  {
    title: 'Cliente fecha contrato',
    tag: 'Comercial',
    summary: 'Contrato LC-4821 assinado',
    h: 264,
    show: 1,
    done: 2,
  },
  {
    title: 'Sisloc automatiza',
    tag: 'Tudo integrado',
    summary: '5 tarefas feitas sozinho',
    h: 204,
    show: 3,
    done: 4,
  },
  {
    title: 'Entrega na obra',
    tag: 'Transporte',
    summary: 'Entrega concluída',
    h: 200,
    show: 5,
    done: 6,
  },
];
const SCENES = [SceneContract, SceneSisloc, SceneDelivery];

const d = (s: number) => ({ '--d': `${s}s` }) as CSSProperties;

export function ObraJourney() {
  const [phase, setPhase] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [visible, setVisible] = useState(false);
  const [scale, setScale] = useState(1);
  const [headH, setHeadH] = useState(46);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    // largura útil = palco sem o padding, limitada à largura máxima de .flow
    const ro = new ResizeObserver(() => {
      const cs = getComputedStyle(el);
      const w = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      setScale(Math.min(1.1, (Math.min(w, FLOW_MAX) - FLOW_INDENT) / SCENE_W));
      // altura do cabeçalho (--head-h no CSS, muda no celular) + bordas do card
      setHeadH((parseFloat(cs.getPropertyValue('--head-h')) || 44) + 2);
    });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.2,
    });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  // Só avança com o card na tela. Com "reduzir movimento" vai direto para o final, sem repetir.
  useEffect(() => {
    if (!visible) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(
      () => {
        if (reduced) return setPhase(6);
        if (phase === LAST) {
          setCycle((c) => c + 1);
          setPhase(0);
        } else setPhase(phase + 1);
      },
      reduced ? 0 : PHASE_MS[phase],
    );
    return () => clearTimeout(t);
  }, [phase, visible]);

  // Reserva a altura do momento mais alto, para o card nunca crescer e voltar durante a animação.
  // Inclui o início de cada troca: o cabeçalho do card novo já entrou e o anterior ainda está aberto
  // (as duas cenas trocam de altura juntas, uma encolhe enquanto a outra cresce).
  const minH = Math.max(
    headH + STEPS[0].h * scale,
    2 * headH + GAP + Math.max(STEPS[0].h, STEPS[1].h) * scale,
    3 * headH + 2 * GAP + Math.max(STEPS[1].h, STEPS[2].h) * scale,
  );

  return (
    <div ref={ref} className={styles.stage}>
      <div
        key={cycle}
        className={`${styles.flow} ${phase === LAST ? styles.out : ''}`}
        style={{ minHeight: minH }}
      >
        {STEPS.map((st, i) => {
          const Scene = SCENES[i];
          const next = STEPS[i + 1];
          const collapsed = !!next && phase >= next.show;
          const done = phase >= st.done;
          return (
            <Step
              key={st.title}
              n={i + 1}
              title={st.title}
              tag={done ? st.summary : st.tag}
              h={st.h}
              scale={scale}
              reached={phase >= st.show}
              done={done}
              collapsed={collapsed}
            >
              <Scene />
            </Step>
          );
        })}
      </div>
    </div>
  );
}

function Step({
  n,
  title,
  tag,
  h,
  scale,
  reached,
  done,
  collapsed,
  children,
}: {
  n: number;
  title: string;
  tag: string;
  h: number;
  scale: number;
  reached: boolean;
  done: boolean;
  collapsed: boolean;
  children: ReactNode;
}) {
  const cls = [
    styles.step,
    reached ? styles.play : styles.pending,
    done ? styles.done : '',
    collapsed ? styles.collapsed : '',
  ].join(' ');
  return (
    <div className={cls}>
      <span className={styles.node}>
        <span className={styles.nodeNum}>{n}</span>
        <Check className={styles.nodeCheck} size={14} strokeWidth={3} />
      </span>
      <div className={styles.card}>
        <div className={styles.cardHead}>
          {title}
          <small className={done ? styles.summary : undefined}>
            {done && <Check size={11} strokeWidth={3.5} />}
            {tag}
          </small>
        </div>
        <div
          className={styles.view}
          style={{ height: collapsed ? 0 : h * scale }}
          aria-hidden="true"
        >
          <div className={styles.scene} style={{ height: h, transform: `scale(${scale})` }}>
            {children}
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
      <div className={`${styles.sheet} ${styles.rise}`} style={d(0)}>
        <p className={styles.sheetTitle}>Contrato de locação</p>
        <p className={styles.sheetSub}>LC-4821 · Construtora Aurora</p>

        <div className={`${styles.item} ${styles.rise}`} style={d(0.2)}>
          <span className={styles.itemIcon}>
            <svg viewBox="0 0 74 86" width="20" height="24" aria-hidden>
              <g transform="translate(2 62)">
                <LiftScissor />
                <LiftBase />
              </g>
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
      </div>
      <i className={styles.finger} />

      <div className={`${styles.client} ${styles.rise}`} style={d(0.1)}>
        <span className={styles.avatar}>CA</span>
        <b>Construtora Aurora</b>
      </div>
      <p className={`${styles.bubble} ${styles.bubbleIn} ${styles.rise}`} style={d(0.5)}>
        Fechado! Preciso da plataforma amanhã cedo na obra.
      </p>
      <p className={`${styles.bubble} ${styles.bubbleOut} ${styles.rise}`} style={d(1.2)}>
        Perfeito! Enviei o contrato com assinatura digital, pode assinar de onde estiver.
      </p>
    </>
  );
}

/* ---------- Cena 2: o Sisloc age sozinho ---------- */

// Fios do Sisloc até cada tarefa: 12 (topo da lista) + 10 (padding) + 14 (meia linha) + 33 por linha.
const taskY = (i: number) => 36 + i * 33;

function SceneSisloc() {
  return (
    <>
      <svg className={styles.wires} viewBox="0 0 560 204" aria-hidden>
        <path className={styles.wire} d="M142,92 C160,92 160,92 176,92" />
        {TASKS.map((_, i) => (
          <path
            key={i}
            className={styles.wire}
            d={`M256,92 C280,92 272,${taskY(i)} 296,${taskY(i)}`}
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

      <div className={`${styles.hub} ${styles.pop}`} style={d(0.1)}>
        <i className={styles.ring} />
        <i className={styles.ring} />
        <span className={styles.hubCore}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logos/sisloc-simbolo.svg" width={32} height={38} alt="" aria-hidden="true" />
        </span>
        <b className={styles.hubLabel}>Sisloc em ação</b>
      </div>

      <div className={`${styles.tasks} ${styles.rise}`} style={d(0.15)}>
        {TASKS.map((t, i) => {
          const at = 0.6 + i * 0.45;
          return (
            <div key={t.text} className={`${styles.task} ${styles.rise}`} style={d(at)}>
              <span className={`${styles.taskCheck} ${styles.pop}`} style={d(at + 0.3)}>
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
      <svg className={styles.site} viewBox="0 0 560 200" aria-hidden>
        <path d="M0,150 C110,136 210,146 300,140 S480,132 560,144 V200 H0z" fill="#f4e6da" />
        <path d="M0,172 H560" stroke="#e3cfbf" strokeWidth="22" />
        <path
          d="M0,172 H560"
          stroke="#fff"
          strokeWidth="2"
          strokeDasharray="14 12"
          className={styles.roadLine}
        />

        <g className={styles.fade} style={d(0)}>
          <rect x="392" y="40" width="140" height="120" rx="4" fill="#fff" stroke="#eadbd0" />
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2].map((c) => (
              <rect
                key={`${r}${c}`}
                x={406 + c * 42}
                y={54 + r * 26}
                width="28"
                height="16"
                rx="3"
                fill={r < 2 ? '#e8f1fb' : '#f3ece6'}
              />
            )),
          )}
        </g>

        <g className={styles.unload} style={d(1.7)}>
          <g transform="translate(250 136)">
            <g className={styles.raise} style={d(2.4)}>
              <LiftScissor />
              <path
                d="M0,-62 v-14 h70 v14 M0,-69 h70"
                fill="none"
                stroke="#f3a271"
                strokeWidth="2.5"
              />
            </g>
            <LiftBase />
          </g>
        </g>

        <g className={styles.drive} style={d(0)}>
          <g transform="translate(30 128)">
            <TruckShape />
          </g>
        </g>

        <g className={styles.fade} style={d(0.3)}>
          <path d="M50,56 V126" className={styles.leader} />
        </g>
        <g className={styles.fade} style={d(2.9)}>
          <path d="M285,50 V58" className={styles.leader} />
        </g>
      </svg>

      <div
        className={`${styles.tag} ${styles.pop}`}
        style={{ ...d(0.3), left: 14, top: 14, width: 172 }}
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

      <div className={`${styles.tag} ${styles.pop}`} style={{ ...d(2.9), left: 210, top: 8 }}>
        <span className={styles.tagIcon} data-tone="orange" />
        <span>
          <b>Plataforma 10m</b>
          <small>Locada · LC-4821</small>
        </span>
      </div>

      <div className={`${styles.toast} ${styles.pop}`} style={{ ...d(3.6), right: 14, top: 14 }}>
        <span className={styles.toastCheck}>
          <Check size={13} strokeWidth={3} />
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
    </>
  );
}
