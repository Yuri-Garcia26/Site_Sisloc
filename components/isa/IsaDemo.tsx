'use client';

// Exemplos de uma ISA no WhatsApp: temas à esquerda e um celular com a conversa simulada.
// Começa sozinho quando aparece e avança até o usuário escolher um tema.
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { createIsaDemo } from './demoEngine';
import type { DemoPersona } from './demoScenarios';

export default function IsaDemo({ persona }: { persona: DemoPersona }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(
    () => (root.current ? createIsaDemo(root.current, persona.scenarios) : undefined),
    [persona],
  );

  return (
    <div className="demo-panel" ref={root}>
      <div className="demo-intro">
        <span className="demo-who">
          <span className="demo-who-face" aria-hidden="true">
            <Image src={persona.img} width={822} height={1069} alt="" sizes="96px" />
          </span>
          Exemplos da <b>{persona.name}</b>
        </span>
        <h3>{persona.tagline}</h3>
        <p>{persona.intro}</p>
        {persona.exclusive && (
          <span className="demo-excl">
            FUNCIONA COM A ISA ASSISTENTE DE VENDAS E A ISA ANALISTA DE DADOS
          </span>
        )}
      </div>
      <div className="demo">
        <div>
          <div className="steps" role="tablist" aria-label={`Exemplos da ${persona.name}`}>
            {persona.steps.map((s, i) => (
              <button
                key={s.t}
                className="step"
                role="tab"
                type="button"
                aria-selected={i === 0}
                data-s={i}
                id={`${persona.stepId}-${i}`}
              >
                <span className="num">{s.num}</span>
                <h4>{s.t}</h4>
                <p>{s.p}</p>
                <span className="bar" />
              </button>
            ))}
          </div>
          <p className="step-detail">{persona.steps[0].p}</p>
          <p className="demo-slogan">{persona.slogan}</p>
        </div>
        <div
          className="phone"
          role="img"
          aria-label={`Simulação de conversa com a ${persona.name} no WhatsApp`}
        >
          <div className="screen">
            <div className="chat-head">
              <Image src={persona.avatar} width={96} height={96} alt="" />
              <div>
                <b>{persona.chatName}</b>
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
  );
}
