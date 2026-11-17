'use client';

import { useEffect, useRef, useState } from 'react';
import s from './sobre-nos.module.css';
import { hero, midia, numeros } from './conteudo';
import { StatCounter } from './StatCounter';

/**
 * O fundo fica sob uma camada escura, então o 720p (7,6 MB) basta na maioria das telas.
 * O 1080p (19 MB) só entra em telas muito grandes com conexão rápida, sem "economia de dados".
 */
function querHD() {
  if (typeof window === 'undefined') return false;
  const conn = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string; downlink?: number };
    }
  ).connection;
  if (!conn || conn.saveData || conn.effectiveType !== '4g' || (conn.downlink ?? 0) < 20)
    return false;
  return window.innerWidth * Math.min(window.devicePixelRatio || 1, 2) > 2200;
}

export function HeroVideo() {
  const bgRef = useRef<HTMLVideoElement>(null);
  const fecharRef = useRef<HTMLButtonElement>(null);
  const [pausado, setPausado] = useState(false);
  const [modalAberto, setModalAberto] = useState(false);

  // Fonte do vídeo de fundo (definida no cliente para não baixar as duas versões).
  // A foto (poster) fica na tela até o vídeo ter carregado o bastante para tocar sem engasgar.
  useEffect(() => {
    const bg = bgRef.current;
    if (!bg) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // fora do corpo do efeito (evita renderização em cascata)
      queueMicrotask(() => setPausado(true));
      return;
    }
    const tocar = () => {
      if (bg.dataset.parado) return;
      bg.play().catch(() => setPausado(true));
    };
    bg.addEventListener('canplaythrough', tocar, { once: true });
    bg.src = querHD() ? midia.heroLoopHD : midia.heroLoopSD;
    bg.load();
    return () => bg.removeEventListener('canplaythrough', tocar);
  }, []);

  const alternarFundo = () => {
    const bg = bgRef.current;
    if (!bg) return;
    if (bg.paused) {
      delete bg.dataset.parado;
      if (!bg.currentSrc) bg.src = querHD() ? midia.heroLoopHD : midia.heroLoopSD;
      bg.play().catch(() => setPausado(true));
      setPausado(false);
    } else {
      // marca a pausa do usuário para o vídeo não começar sozinho quando terminar de carregar
      bg.dataset.parado = '1';
      bg.pause();
      setPausado(true);
    }
  };

  const abrirFilme = () => {
    setModalAberto(true);
    bgRef.current?.pause();
    fecharRef.current?.focus();
  };

  // Fechar tira o player da página, o que também para o filme.
  const fecharFilme = () => {
    setModalAberto(false);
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
          preload="none"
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
            {midia.filmeYoutubeId && (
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
      {midia.filmeYoutubeId && (
        <div
          className={`${s.modal} ${modalAberto ? s.aberto : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label="Filme institucional Sisloc"
          aria-hidden={!modalAberto}
          onClick={(e) => e.target === e.currentTarget && fecharFilme()}
        >
          <button ref={fecharRef} type="button" onClick={fecharFilme} aria-label="Fechar">
            ×
          </button>
          <div className={s.player}>
            {modalAberto && (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${midia.filmeYoutubeId}?autoplay=1&rel=0&modestbranding=1`}
                title="Filme institucional Sisloc"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}
