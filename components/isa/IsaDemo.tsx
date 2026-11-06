'use client';

// "Veja a ISA em ação": quatro situações escolhíveis e um celular com a conversa simulada.
// Começa sozinha quando entra na tela e avança até o usuário escolher uma situação.
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { createIsaDemo } from './demoEngine';

const STEPS = [
  {
    num: '01 · RELATÓRIO',
    t: 'Visão 360º do cliente',
    p: 'Faturamento, contratos, equipamentos locados, situação financeira e histórico comercial em um relatório só.',
  },
  {
    num: '02 · PROSPECÇÃO',
    t: 'Geolocalização',
    p: 'Clientes, obras e prospects em um raio de até 10 km de onde você está, com o caminho pelo GPS.',
  },
  {
    num: '03 · VISÃO COMPUTACIONAL',
    t: 'Foto vira cadastro',
    p: 'Fotografe a placa da obra ou um cartão de visitas e a ISA cadastra o prospect no Sisloc.',
  },
  {
    num: '04 · PROPOSTAS',
    t: 'Proposta pelo WhatsApp',
    p: 'A proposta de locação é montada na conversa, integrada ao Sisloc ERP e ao CRM, e chega em PDF.',
  },
];

export default function IsaDemo() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => (root.current ? createIsaDemo(root.current) : undefined), []);

  return (
    <section className="demo-sec grid-bg" id="demo" aria-labelledby="demo-title">
      <div className="wrap" ref={root}>
        <div className="sec-head rv" style={{ marginBottom: 0 }}>
          <span className="eyebrow" data-scramble style={{ color: '#ffb27a' }}>
            ISA Assistente de Vendas em ação
          </span>
          <h2 id="demo-title" style={{ color: '#fff' }}>
            Uma consultora comercial <em style={{ color: '#ff9a3c' }}>dentro do seu WhatsApp</em>
          </h2>
          <p className="lead">
            Escolha uma situação e veja como a ISA responde com os dados do Sisloc, por texto ou
            áudio.
          </p>
        </div>
        <div className="demo">
          <div>
            <div className="steps" role="tablist" aria-label="Situações da demonstração">
              {STEPS.map((s, i) => (
                <button
                  key={s.t}
                  className="step"
                  role="tab"
                  type="button"
                  aria-selected={i === 0}
                  data-s={i}
                  id={`st-${i}`}
                >
                  <span className="num">{s.num}</span>
                  <h3>{s.t}</h3>
                  <p>{s.p}</p>
                  <span className="bar" />
                </button>
              ))}
            </div>
            <p className="step-detail">{STEPS[0].p}</p>
          </div>
          <div
            className="phone rv"
            role="img"
            aria-label="Simulação de conversa com a ISA no WhatsApp"
          >
            <div className="screen">
              <div className="chat-head">
                <Image src="/isa/isa-face.webp" width={96} height={96} alt="" />
                <div>
                  <b>ISA · Sisloc</b>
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
