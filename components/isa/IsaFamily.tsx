'use client';

// "Família ISA": as 3 ISAs como seletor. Clicar em uma abre os exemplos dela no WhatsApp, logo abaixo.
// A Assistente de Vendas vem aberta por padrão.
import Image from 'next/image';
import { useState, type CSSProperties, type KeyboardEvent } from 'react';
import IsaDemo from './IsaDemo';
import { DEMO_PERSONAS } from './demoScenarios';
import NeuralCanvas from './NeuralCanvas';

const CARDS = [
  {
    num: 'ISA 01 · VENDAS',
    p: 'Sua parceira para impulsionar oportunidades, acompanhar negociações e fechar mais contratos com confiança.',
  },
  {
    num: 'ISA 02 · DADOS',
    p: 'Transforma dados em insights valiosos para apoiar decisões, otimizar recursos e gerar resultados.',
  },
  {
    num: 'ISA 03 · AVISA',
    p: 'Alertas proativos sobre os indicadores vitais da sua operação, antes de você perguntar.',
  },
];

export default function IsaFamily() {
  const [active, setActive] = useState(0);
  const persona = DEMO_PERSONAS[active];

  // No celular os cartões ficam empilhados: rola até os exemplos se eles estiverem fora da tela.
  const choose = (i: number) => {
    setActive(i);
    requestAnimationFrame(() => {
      const panel = document.getElementById('demo');
      if (panel && panel.getBoundingClientRect().top > window.innerHeight * 0.6) {
        panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const n = (i + (e.key === 'ArrowRight' ? 1 : DEMO_PERSONAS.length - 1)) % DEMO_PERSONAS.length;
    setActive(n);
    document.getElementById(`fam-${n}`)?.focus();
  };

  return (
    <section className="fam-sec" id="familia" aria-labelledby="fam-title">
      <NeuralCanvas id="neural-fam" />
      <div className="fam-glow" aria-hidden="true" />
      <div className="wrap">
        <div className="sec-head rv">
          <span className="eyebrow" data-scramble>
            Família ISA
          </span>
          <h2 id="fam-title">
            Três inteligências, <em>um time completo</em> para a sua locadora
          </h2>
          <p className="lead">
            Escolha uma ISA e veja exemplos de como ela conversa com você no WhatsApp.
          </p>
        </div>
        <div className="family" role="tablist" aria-label="Ver exemplos de cada ISA">
          {DEMO_PERSONAS.map((f, i) => (
            <button
              key={f.key}
              id={`fam-${i}`}
              className="fam rv"
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls="demo"
              tabIndex={i === active ? 0 : -1}
              onClick={() => choose(i)}
              onKeyDown={(e) => onKey(e, i)}
              style={{ '--d': `${i * 0.08}s` } as CSSProperties}
            >
              <span className="fam-art" aria-hidden="true">
                <Image
                  src={f.img}
                  width={822}
                  height={1069}
                  alt=""
                  sizes="(min-width: 760px) 200px, 150px"
                />
              </span>
              <span className="fam-txt">
                <span className="num">{CARDS[i].num}</span>
                <span className="fam-t">{f.name}</span>
                <span className="fam-p">{CARDS[i].p}</span>
                {f.exclusive && <span className="excl">EXCLUSIVO · ANALISTA DE DADOS</span>}
                <span className="more">
                  {i === active ? 'Exibindo exemplos' : 'Ver exemplos'}{' '}
                  <span aria-hidden="true">{i === active ? '↓' : '→'}</span>
                </span>
              </span>
            </button>
          ))}
        </div>
        <div
          id="demo"
          className="demo-stage"
          role="tabpanel"
          aria-labelledby={`fam-${active}`}
          style={{ '--tail': active } as CSSProperties}
        >
          <IsaDemo key={persona.key} persona={persona} />
        </div>
      </div>
    </section>
  );
}
