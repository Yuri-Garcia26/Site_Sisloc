'use client';

// Animação em vídeo com fundo transparente (WebM VP9 com alfa, gerado a partir dos .mov do marketing em
// docs/melhorias site/video). Toca uma vez quando aparece na tela e fica parada no último quadro, como um
// motion. Nada é baixado antes de o bloco chegar perto da tela.
// Safari e iPhone/iPad não mostram a transparência do WebM (o fundo ficaria preto). Neles toca o
// nome.alpha.mp4: H.264 com a imagem em cima e a transparência (em tons de cinza) embaixo, juntadas num
// <canvas> por WebGL. Sem WebGL, se o vídeo falhar e com "reduzir movimento", aparece a imagem do último
// quadro (mesmo nome, .webp).
// Para gerar o .alpha.mp4 a partir do .webm:
//   ffmpeg -c:v libvpx-vp9 -i nome.webm -filter_complex "[0:v]format=rgba,split[c][m];[c]format=rgb24[cc];
//     [m]alphaextract,format=rgb24[mm];[cc][mm]vstack,format=yuv420p[o]" -map "[o]" -an -c:v libx264
//     -preset slow -crf 20 -movflags +faststart nome.alpha.mp4
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import s from './Solucoes.module.css';

type Props = {
  /** caminho sem extensão: /videos/nome → nome.webm (vídeo), nome.alpha.mp4 (Safari) e nome.webp (último quadro) */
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

/** 'decidir': antes de saber o que o navegador suporta (nada toca ainda) */
type Modo = 'decidir' | 'webm' | 'canvas' | 'imagem';

const semAlfa = () => {
  const ua = navigator.userAgent;
  const ios = /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const safari = /Safari/.test(ua) && !/Chrome|Chromium|CriOS|Edg|OPR|Firefox|FxiOS/.test(ua);
  return ios || safari;
};

const temWebGL = () => {
  try {
    return !!document.createElement('canvas').getContext('webgl');
  } catch {
    return false;
  }
};

/** começa a tocar quando boa parte da animação está visível, para a entrada não passar sem ser vista */
function tocarAoAparecer(alvo: Element, video: HTMLVideoElement, falhou: () => void) {
  // depois da limpeza (troca de modo), uma recusa atrasada do play() não pode mudar o modo de novo
  let ativo = true;
  const io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      video.preload = 'auto';
      video.play().catch(() => ativo && falhou());
    },
    { threshold: 0.35 },
  );
  io.observe(alvo);
  return () => {
    ativo = false;
    io.disconnect();
  };
}

const VERT = `attribute vec2 p; varying vec2 uv;
void main() { uv = vec2((p.x + 1.0) * 0.5, (1.0 - p.y) * 0.5); gl_Position = vec4(p, 0.0, 1.0); }`;
// metade de cima: a cor; metade de baixo: a transparência. Sai com alfa pré-multiplicado (padrão do canvas).
const FRAG = `precision mediump float; varying vec2 uv; uniform sampler2D t;
void main() {
  vec3 c = texture2D(t, vec2(uv.x, uv.y * 0.5)).rgb;
  float a = texture2D(t, vec2(uv.x, 0.5 + uv.y * 0.5)).r;
  gl_FragColor = vec4(c * a, a);
}`;

/** desenha cada quadro do vídeo empilhado no canvas; devolve a função que para tudo */
function pintar(canvas: HTMLCanvasElement, video: HTMLVideoElement, falhou: () => void) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false });
  if (!gl) {
    falhou();
    return () => {};
  }
  const sh = (tipo: number, src: string) => {
    const s = gl.createShader(tipo)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    falhou();
    return () => {};
  }
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.clearColor(0, 0, 0, 0);

  const desenhar = () => {
    if (video.readyState < 2) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  // um desenho por quadro novo do vídeo (requestVideoFrameCallback); sem ele, a cada quadro da tela
  let parado = false;
  let id = 0;
  const rvfc = 'requestVideoFrameCallback' in video;
  const laco = () => {
    if (parado) return;
    desenhar();
    if (video.ended) return;
    id = rvfc ? video.requestVideoFrameCallback(laco) : requestAnimationFrame(laco);
  };
  const iniciar = () => {
    if (!parado) laco();
  };
  video.addEventListener('playing', iniciar);
  video.addEventListener('ended', desenhar);
  canvas.addEventListener('webglcontextlost', falhou);

  return () => {
    parado = true;
    if (rvfc) video.cancelVideoFrameCallback(id);
    else cancelAnimationFrame(id);
    video.removeEventListener('playing', iniciar);
    video.removeEventListener('ended', desenhar);
    canvas.removeEventListener('webglcontextlost', falhou);
  };
}

export function AnimVideo({ src, width, height, alt, className, style, onEnded }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [modo, setModo] = useState<Modo>('decidir');
  const imagem = modo === 'imagem';
  // aparece (mesma revelação do .rv) quando o vídeo começa a tocar; a imagem parada já entra pronta
  const [tocando, setTocando] = useState(false);
  const cls = `${className ?? ''} ${s.animIn}`;
  const pronto = imagem || tocando ? '' : undefined;

  // escolhe como mostrar a animação neste navegador
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let escolha: Modo = 'webm';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) escolha = 'imagem';
    else if (semAlfa() || !video.canPlayType('video/webm; codecs="vp9"'))
      escolha =
        temWebGL() && video.canPlayType('video/mp4; codecs="avc1.640028"') ? 'canvas' : 'imagem';
    // fora do corpo do efeito (evita renderização em cascata)
    queueMicrotask(() => setModo(escolha));
  }, []);

  // WebM com alfa: o próprio <video> aparece na tela
  useEffect(() => {
    const video = ref.current;
    if (modo !== 'webm' || !video) return;
    return tocarAoAparecer(video, video, () => setModo('imagem'));
  }, [modo]);

  // Safari: o vídeo empilhado fica escondido e o canvas mostra cada quadro já com a transparência
  useEffect(() => {
    const video = ref.current;
    const canvas = canvasRef.current;
    if (modo !== 'canvas' || !video || !canvas) return;
    const falhou = () => setModo('imagem');
    const parar = pintar(canvas, video, falhou);
    const pararIo = tocarAoAparecer(canvas, video, falhou);
    return () => {
      parar();
      pararIo();
    };
  }, [modo]);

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
        className={cls}
        style={style}
        data-pronto={pronto}
        decoding="async"
      />
    );
  }
  if (modo === 'canvas') {
    return (
      <>
        <canvas
          ref={canvasRef}
          className={cls}
          style={style}
          data-pronto={pronto}
          width={width}
          height={height}
          role="img"
          aria-label={alt}
        />
        {/* só fornece os quadros: invisível, mas no documento para o iPhone decodificar */}
        <video
          key="alpha"
          ref={ref}
          muted
          playsInline
          preload="none"
          aria-hidden
          style={{ position: 'absolute', width: 1, height: 1, opacity: 0, pointerEvents: 'none' }}
          onError={() => setModo('imagem')}
          onPlaying={() => setTocando(true)}
          onEnded={() => onEnded?.(true)}
        >
          <source src={`${src}.alpha.mp4`} type="video/mp4" onError={() => setModo('imagem')} />
        </video>
      </>
    );
  }
  return (
    <video
      key="webm"
      ref={ref}
      className={cls}
      style={style}
      data-pronto={pronto}
      width={width}
      height={height}
      muted
      playsInline
      preload="none"
      aria-label={alt}
      role="img"
      onError={() => setModo('imagem')}
      onPlaying={() => setTocando(true)}
      onEnded={() => onEnded?.(true)}
    >
      <source src={`${src}.webm`} type='video/webm; codecs="vp9"' />
    </video>
  );
}
