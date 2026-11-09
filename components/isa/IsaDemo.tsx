'use client';

// Demonstração de uma ISA no WhatsApp: temas escolhíveis à esquerda e um celular com a conversa simulada.
// Começa sozinha quando entra na tela e avança até o usuário escolher um tema.
import Image from 'next/image';
import { useEffect, useRef, type ReactNode } from 'react';
import { createIsaDemo } from './demoEngine';

export type DemoStep = { num: string; t: string; p: string };

type IsaDemoProps = {
  id: string;
  /** Prefixo dos ids dos temas (ex.: "st" gera st-0, st-1...). */
  stepId: string;
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  steps: DemoStep[];
  /** Sem cenários, usa os da ISA Assistente de Vendas embutidos no demoEngine. */
  scenarios?: unknown[];
  chatName: string;
  avatar: string;
  extra?: ReactNode;
};

export default function IsaDemo({
  id,
  stepId,
  eyebrow,
  title,
  lead,
  steps,
  scenarios,
  chatName,
  avatar,
  extra,
}: IsaDemoProps) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => (root.current ? createIsaDemo(root.current, scenarios) : undefined), [scenarios]);

  return (
    <section className="demo-sec grid-bg" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap" ref={root}>
        <div className="sec-head rv" style={{ marginBottom: 0 }}>
          <span className="eyebrow" data-scramble>
            {eyebrow}
          </span>
          <h2 id={`${id}-title`}>{title}</h2>
          <p className="lead">{lead}</p>
          {extra}
        </div>
        <div className="demo">
          <div>
            <div className="steps" role="tablist" aria-label={`Temas: ${eyebrow}`}>
              {steps.map((s, i) => (
                <button
                  key={s.t}
                  className="step"
                  role="tab"
                  type="button"
                  aria-selected={i === 0}
                  data-s={i}
                  id={`${stepId}-${i}`}
                >
                  <span className="num">{s.num}</span>
                  <h3>{s.t}</h3>
                  <p>{s.p}</p>
                  <span className="bar" />
                </button>
              ))}
            </div>
            <p className="step-detail">{steps[0].p}</p>
          </div>
          <div
            className="phone rv"
            role="img"
            aria-label={`Simulação de conversa com a ${chatName} no WhatsApp`}
          >
            <div className="screen">
              <div className="chat-head">
                <Image src={avatar} width={96} height={96} alt="" />
                <div>
                  <b>{chatName}</b>
                  <small className="chat-status">online</small>
                </div>
                <span className="lock">IA</span>
              </div>
              <div className="chat-body" aria-live="off" />
              <div className="chat-input">
                <span className="fake">Mensagem</span>
                <span className="mic">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2"
                  >
                    <rect x="9" y="3" width="6" height="11" rx="3" />
                    <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
        <p className="demo-note">
          <span className="tag-illus">Demonstração · dados fictícios</span>
        </p>
      </div>
    </section>
  );
}
