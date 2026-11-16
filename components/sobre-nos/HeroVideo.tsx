'use client';

import { useEffect, useRef, useState } from 'react';
import s from './sobre-nos.module.css';
import { hero, midia, numeros } from './conteudo';
import { StatCounter } from './StatCounter';

/** Escolhe 1080p em telas largas / alta densidade; 720p no celular ou com "economia de dados". */
function querHD() {
  if (typeof window === 'undefined') return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return false;
  const largura = Math.max(window.innerWidth, window.screen?.width || 0);
  return largura * Math.min(window.devicePixelRatio || 1, 2) > 1400;
}

export function HeroVideo() {
  const bgRef = useRef<HTMLVideoElement>(null);
  const filmeRef = useRef<HTMLVideoElement>(null);
  const [pausado, setPausado] = useState(false);
  const [modalAberto, setModalAberto] = useState(false);

  // Fonte do vídeo de fundo (definida no cliente para não baixar as duas versões)
  useEffect(() => {
    const bg = bgRef.current;
    if (!bg) return;
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    bg.src = querHD() ? midia.heroLoopHD : midia.heroLoopSD;
    if (reduz) {
      bg.pause();
      // fora do corpo do efeito (evita renderização em cascata)
      queueMicrotask(() => setPausado(true));
    } else {
      bg.play().catch(() => setPausado(true));
    }

    // Se a janela crescer depois (maximizar / girar o celular), sobe para 1080p sem reiniciar
    const onResize = () => {
      if (bg.src.endsWith(midia.heroLoopHD) || !querHD()) return;
      const t = bg.currentTime;
      const tocando = !bg.paused;
      bg.src = midia.heroLoopHD;
      bg.addEventListener(
        'loadedmetadata',
        () => {
          bg.currentTime = t;
          if (tocando) bg.play();
        },
        { once: true },
      );
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const alternarFundo = () => {
    const bg = bgRef.current;
    if (!bg) return;
    if (bg.paused) {
      bg.play();
      setPausado(false);
    } else {
      bg.pause();
      setPausado(true);
    }
  };

  const abrirFilme = () => {
    setModalAberto(true);
    bgRef.current?.pause();
    filmeRef.current?.play().catch(() => {});
  };

  const fecharFilme = () => {
    setModalAberto(false);
    filmeRef.current?.pause();
    if (!pausado) bgRef.current?.play();
  };

  // Esc fecha o modal
  useEffect(() => {
    if (!modalAberto) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && fecharFilme();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <>
      <section className={s.hero}>
        <video
          ref={bgRef}
          className={s.heroVideo}
          muted
          loop
          playsInline
          preload="auto"
          poster={midia.heroPoster}
          aria-hidden="true"
        />
        <button
          type="button"
          className={s.videoToggle}
          onClick={alternarFundo}
          aria-label={pausado ? 'Reproduzir vídeo de fundo' : 'Pausar vídeo de fundo'}
        >
          {pausado ? '▶' : '❚❚'}
        </button>

        <div className={`wrap ${s.heroContent}`}>
          <span className={`eyebrow ${s.rv}`} data-reveal="pre" data-scramble>
            {hero.eyebrow}
          </span>
          <h1 className={s.rv} data-reveal="pre" style={{ '--d': '.08s' } as React.CSSProperties}>
            {hero.tituloAntes}
            <em>{hero.tituloDestaque}</em>
            {hero.tituloDepois}
          </h1>
          <p className={s.rv} data-reveal="pre" style={{ '--d': '.16s' } as React.CSSProperties}>
            {hero.texto}
          </p>
          <div
            className={`${s.acoes} ${s.rv}`}
            data-reveal="pre"
            style={{ '--d': '.24s' } as React.CSSProperties}
          >
            {midia.filme && (
              <button type="button" className="btn btn-primary" onClick={abrirFilme}>
                <span className={s.playIco} />
                Assistir ao filme
              </button>
            )}
            <a className={`${s.btn} ${s.btnGhost}`} href="#historia">
              Conheça nossa história <span className={s.arr}>→</span>
            </a>
          </div>
        </div>

        <div className={s.stats}>
          <div className={`wrap ${s.statsIn}`}>
            {numeros.map((n) => (
              <div className={s.stat} key={n.rotulo}>
                <b>
                  <StatCounter valor={n.valor} />
                  <span>+</span>
                </b>
                <small>{n.rotulo}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filme institucional completo (com áudio e legendas) */}
      {midia.filme && (
        <div
          className={`${s.modal} ${modalAberto ? s.aberto : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label="Filme institucional Sisloc"
          aria-hidden={!modalAberto}
          onClick={(e) => e.target === e.currentTarget && fecharFilme()}
        >
          <button type="button" onClick={fecharFilme} aria-label="Fechar">
            ×
          </button>
          <video ref={filmeRef} controls preload="none" poster={midia.filmePoster}>
            <source src={midia.filme} type="video/mp4" />
          </video>
        </div>
      )}
    </>
  );
}
