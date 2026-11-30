'use client';

// "Cada negócio é único": vitrine com as 3 etapas à esquerda (a ativa se abre e mostra o progresso)
// e a foto à direita (mesmo estilo do PhotoShowcase da Home: placa laranja, zoom lento e selo de vidro
// com a linha de progresso), com o selo da etapa ativa que troca junto. Avança sozinha com a seção na tela, sem prender
// a rolagem; clicar numa etapa escolhe ela. Com "reduzir movimento" não troca sozinha.
import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import s from './ErpPage.module.css';

const STEPS = [
  {
    titulo: 'Melhores práticas do rental',
    texto:
      'As soluções do nosso software de gestão para locação foram desenvolvidas com as melhores práticas do mercado de locação.',
  },
  {
    titulo: 'Locadoras de todos os portes',
    texto:
      'Total domínio dos processos das locadoras de pequeno, médio e grande porte, com expertise em diversos grupos de equipamentos.',
  },
  {
    titulo: 'Consultoria plena',
    texto:
      'Com ampla experiência no setor de locação, realizamos uma consultoria plena para criar soluções de gestão inteligentes, adaptadas a cada locadora.',
  },
];
const STEP_MS = 5200;

export function PinnedStory() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % STEPS.length), STEP_MS);
    return () => clearTimeout(t);
  }, [active, visible, run]);

  const pick = (i: number) => {
    setActive(i);
    setRun((r) => r + 1);
  };

  return (
    <section ref={ref} className={`sec ${s.story}`} aria-labelledby="story-title">
      <div className={`wrap ${s.storyGrid}`}>
        <div className="rv">
          <span className="eyebrow" data-scramble>
            Cada negócio é único
          </span>
          <h2 id="story-title">
            Soluções feitas para a sua <em>locadora</em>
          </h2>
          <p className="lead">
            Gestão inteligente, adaptada aos interesses específicos de cada locadora.
          </p>
          <ol className={s.storyList}>
            {STEPS.map((st, i) => (
              <li key={st.titulo} data-on={i === active || undefined}>
                <button type="button" aria-expanded={i === active} onClick={() => pick(i)}>
                  <span className={s.storyNum}>{String(i + 1).padStart(2, '0')}</span>
                  <b>{st.titulo}</b>
                </button>
                <div className={s.storyBody}>
                  <p>{st.texto}</p>
                </div>
                {i === active && (
                  <span
                    key={`${active}-${run}-${visible}`}
                    className={s.storyBar}
                    data-run={visible || undefined}
                    style={{ animationDuration: `${STEP_MS}ms` }}
                    aria-hidden="true"
                  />
                )}
              </li>
            ))}
          </ol>
          <a className="btn btn-primary" href="#contato">
            Solicite uma apresentação
          </a>
        </div>

        <div className={`${s.storyShow} rv`} style={{ '--d': '.12s' } as CSSProperties}>
          <div className={s.storyPlate} aria-hidden="true" />
          <div className={s.storyStage}>
            <span className={s.storyZoom}>
              <Image
                src="/images/gestora-equipamentos-pesados-construcao-sisloc-erp.jpg"
                alt="Gestora com capacete e colete de segurança diante de máquinas pesadas em operação gerida pelo Sisloc ERP"
                fill
                sizes="(min-width: 980px) 600px, 100vw"
                className={s.storyPhoto}
              />
            </span>
            <div className={s.storyNote} aria-hidden="true">
              <div key={active} className={s.storyNoteIn}>
                <i />
                <b>Etapa {String(active + 1).padStart(2, '0')}</b>
                <span>{STEPS[active].titulo}</span>
              </div>
              <span
                key={`t-${active}-${run}-${visible}`}
                className={s.storyTimer}
                data-run={visible || undefined}
                style={{ animationDuration: `${STEP_MS}ms` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
