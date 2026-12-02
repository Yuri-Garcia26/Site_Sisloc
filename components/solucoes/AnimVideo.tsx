'use client';

// Animação em vídeo com fundo transparente (WebM VP9 com alfa, gerado a partir dos .mov do marketing em
// docs/melhorias site/video). Toca uma vez quando aparece na tela e fica parada no último quadro, como um
// motion. Nada é baixado antes de o bloco chegar perto da tela.
// Safari e iPhone/iPad não mostram a transparência do WebM (o fundo ficaria preto): nesses casos, e com
// "reduzir movimento", aparece a imagem do último quadro (mesmo nome, .webp).
import { useEffect, useRef, useState, type CSSProperties } from 'react';

type Props = {
  /** caminho sem extensão: /videos/nome → nome.webm (vídeo) e nome.webp (último quadro) */
  src: string;
  width: number;
  height: number;
  /** descrição do que a animação mostra */
  alt: string;
  className?: string;
  style?: CSSProperties;
  /** chamado quando a animação termina (video = true) ou logo de cara, quando fica só a imagem do
   *  último quadro (video = false) */
  onEnded?: (video: boolean) => void;
};

const semAlfa = () => {
  const ua = navigator.userAgent;
  const ios = /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const safari = /Safari/.test(ua) && !/Chrome|Chromium|CriOS|Edg|OPR|Firefox|FxiOS/.test(ua);
  return ios || safari;
};

export function AnimVideo({ src, width, height, alt, className, style, onEnded }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [imagem, setImagem] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (
      semAlfa() ||
      !video.canPlayType('video/webm; codecs="vp9"') ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      // fora do corpo do efeito (evita renderização em cascata)
      queueMicrotask(() => setImagem(true));
      return;
    }
    // só começa quando boa parte da animação está visível, para a entrada não passar sem ser vista
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        video.preload = 'auto';
        video.play().catch(() => setImagem(true));
      },
      { threshold: 0.35 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  // a imagem já é o último quadro: avisa quem espera o fim da animação
  useEffect(() => {
    if (imagem) onEnded?.(false);
  }, [imagem, onEnded]);

  if (imagem) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`${src}.webp`}
        width={width}
        height={height}
        alt={alt}
        className={className}
        style={style}
        decoding="async"
      />
    );
  }
  return (
    <video
      ref={ref}
      className={className}
      style={style}
      width={width}
      height={height}
      muted
      playsInline
      preload="none"
      aria-label={alt}
      role="img"
      onError={() => setImagem(true)}
      onEnded={() => onEnded?.(true)}
    >
      <source src={`${src}.webm`} type='video/webm; codecs="vp9"' />
    </video>
  );
}
