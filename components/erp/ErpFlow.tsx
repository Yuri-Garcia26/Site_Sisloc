'use client';

// "Do orçamento ao recebimento": as 5 etapas de uma locação e o módulo do Sisloc que cuida de cada uma.
// Não mostra telas do sistema. A etapa em destaque avança sozinha com a seção na tela; clicar escolhe uma.
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Briefcase, FileText, KeyRound, Truck, Wallet, type LucideIcon } from 'lucide-react';
import s from './ErpPage.module.css';

const FLOW: { etapa: string; modulo: string; texto: string; icon: LucideIcon }[] = [
  {
    etapa: 'Orçamento',
    modulo: 'Comercial',
    texto: 'Proposta com equipamentos, período e valores.',
    icon: Briefcase,
  },
  {
    etapa: 'Contrato',
    modulo: 'Locação',
    texto: 'O orçamento aprovado vira contrato, sem redigitar.',
    icon: KeyRound,
  },
  {
    etapa: 'Remessa',
    modulo: 'Transporte',
    texto: 'Entrega programada e acompanhada até a obra.',
    icon: Truck,
  },
  {
    etapa: 'Faturamento',
    modulo: 'Fiscal',
    texto: 'Notas e faturas geradas a partir do contrato.',
    icon: FileText,
  },
  {
    etapa: 'Recebimento',
    modulo: 'Financeiro',
    texto: 'Cobrança e baixa dos pagamentos no financeiro.',
    icon: Wallet,
  },
];
const STEP_MS = 2600;

export function ErpFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.3,
    });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % FLOW.length), STEP_MS);
    return () => clearTimeout(t);
  }, [active, visible, run]);

  const cur = FLOW[active];

  return (
    <div ref={ref} className={`${s.flow} rv`}>
      <div className={s.flowRail}>
        <span className={s.flowTrack} aria-hidden="true">
          <span
            className={s.flowFill}
            style={{ '--p': active / (FLOW.length - 1) } as CSSProperties}
          />
        </span>
        <ol className={s.flowSteps}>
          {FLOW.map(({ etapa, modulo, icon: Icon }, i) => (
            <li key={etapa} data-state={i < active ? 'done' : i === active ? 'on' : undefined}>
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => {
                  setActive(i);
                  setRun((r) => r + 1);
                }}
              >
                <span className={s.flowIcon}>
                  <Icon size={24} strokeWidth={1.8} aria-hidden />
                  <i>{i + 1}</i>
                </span>
                <b>{etapa}</b>
                <small>Módulo {modulo}</small>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <p className={s.flowCap} key={active}>
        <b>{cur.modulo}</b>
        {cur.texto}
      </p>
    </div>
  );
}
