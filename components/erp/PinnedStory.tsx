'use client';

// "Cada negócio é único": vitrine com as 3 etapas à esquerda (a ativa se abre e mostra o progresso)
// e um painel ilustrado à direita que troca junto. Avança sozinha com a seção na tela, sem prender
// a rolagem; clicar numa etapa escolhe ela. Com "reduzir movimento" não troca sozinha.
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Gem, Handshake, Layers } from 'lucide-react';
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
const STEP_MS = 5200;
const d = (sec: number) => ({ '--d': `${sec}s` }) as CSSProperties;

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
  const Icon = STEPS[active].icon;

  return (
    <section ref={ref} className={`sec ${s.story}`} aria-labelledby="story-title">
      <div className={`wrap ${s.storyGrid}`}>
        <div className="rv">
          <span className="eyebrow" data-scramble>
            Cada negócio é único
          </span>
          <h2 id="story-title">
            Soluções feitas para a <em>sua</em> locadora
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

        <div className={`${s.storyStage} rv`} aria-hidden="true" style={d(0.12)}>
          <span className={s.storyBlobA} />
          <span className={s.storyBlobB} />
          <span className={s.storyBig}>{String(active + 1).padStart(2, '0')}</span>
          <div key={active} className={s.storyScene}>
            <span className={s.storyBadge}>
              <Icon size={26} strokeWidth={1.7} />
            </span>
            {active === 0 && <SceneLayers />}
            {active === 1 && <ScenePortes />}
            {active === 2 && <SceneConsultoria />}
            <p className={s.storyCaption}>{STEPS[active].titulo}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 01 · camadas de boas práticas que se encaixam */
function SceneLayers() {
  return (
    <div className={s.sLayers}>
      {['Processos', 'Controles', 'Resultados'].map((t, i) => (
        <span key={t} style={d(0.15 + i * 0.18)}>
          <i />
          {t}
        </span>
      ))}
    </div>
  );
}

/* 02 · pequeno, médio e grande porte crescendo */
function ScenePortes() {
  return (
    <div className={s.sPortes}>
      {[
        ['Pequeno', 38],
        ['Médio', 64],
        ['Grande', 100],
      ].map(([t, h], i) => (
        <span key={t} style={{ ...d(0.15 + i * 0.16), '--h': `${h}%` } as CSSProperties}>
          <i />
          <small>{t}</small>
        </span>
      ))}
    </div>
  );
}

/* 03 · locadora e especialista Sisloc chegando juntos a uma solução */
function SceneConsultoria() {
  return (
    <div className={s.sConsult}>
      <span className={s.sNode} style={d(0.1)}>
        Sua locadora
      </span>
      <span className={s.sLink} style={d(0.35)} />
      <span className={`${s.sNode} ${s.sNodeOn}`} style={d(0.55)}>
        Solução sob medida
      </span>
      <span className={s.sLink} style={d(0.35)} />
      <span className={s.sNode} style={d(0.1)}>
        Especialista Sisloc
      </span>
    </div>
  );
}
