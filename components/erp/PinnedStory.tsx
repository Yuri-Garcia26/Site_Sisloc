'use client';

import type { CSSProperties } from 'react';
import { Gem, Handshake, Layers } from 'lucide-react';
import { useScrollProgress } from './fx';
import s from './ErpPage.module.css';

const STEPS = [
  {
    icon: Layers,
    titulo: 'Melhores práticas do rental',
    texto:
      'As soluções do nosso software de gestão para locação foram desenvolvidas com as melhores práticas do mercado de locação.',
  },
  {
    icon: Gem,
    titulo: 'Locadoras de todos os portes',
    texto:
      'Total domínio dos processos das locadoras de pequeno, médio e grande porte, com expertise em diversos grupos de equipamentos.',
  },
  {
    icon: Handshake,
    titulo: 'Consultoria plena',
    texto:
      'Com ampla experiência no setor de locação, realizamos uma consultoria plena para criar soluções de gestão inteligentes, adaptadas a cada locadora.',
  },
];

/**
 * Seção fixa na tela enquanto a rolagem avança pelas 3 etapas:
 * os cartões passam como um baralho e as barras de progresso enchem.
 */
export function PinnedStory() {
  const [ref, p] = useScrollProgress<HTMLElement>('pinned');
  const pos = p * STEPS.length;
  const active = Math.min(STEPS.length - 1, Math.floor(pos));

  return (
    <section ref={ref} className={s.story}>
      <div className={s.storySticky}>
        <div className={`wrap ${s.storyGrid}`}>
          <div>
            <span className="eyebrow">Cada negócio é único</span>
            <h2>
              Soluções feitas para a <em>sua</em> locadora
            </h2>
            <p className="lead">
              Gestão inteligente, adaptada aos interesses específicos de cada locadora.
            </p>
            <ol className={s.storyBars} aria-hidden>
              {STEPS.map((st, i) => (
                <li key={st.titulo} data-on={i === active || undefined}>
                  <span style={{ '--k': Math.min(1, Math.max(0, pos - i)) } as CSSProperties} />
                  {String(i + 1).padStart(2, '0')}
                </li>
              ))}
            </ol>
            <a className="btn btn-primary" href="#contato">
              Solicite uma apresentação
            </a>
          </div>

          <div className={s.deck}>
            {STEPS.map(({ icon: Icon, titulo, texto }, i) => {
              const d = i - pos + 0.5; // >0 ainda vai chegar, <0 já passou
              const state = i < active ? 'past' : i === active ? 'on' : 'next';
              return (
                <article
                  key={titulo}
                  className={s.deckCard}
                  data-state={state}
                  style={{ '--d': d, '--depth': Math.max(0, i - active) } as CSSProperties}
                >
                  <span className={s.deckNum}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={s.deckIcon}>
                    <Icon size={26} strokeWidth={1.6} />
                  </span>
                  <h3>{titulo}</h3>
                  <p>{texto}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
