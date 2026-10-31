'use client';

/**
 * HeroGradient — fundo animado em WebGL (gradiente "mesh" no estilo Stripe) da Home da Sisloc.
 * Configuração aprovada: paleta "Âmbar suave", velocidade 3×.
 *
 * - Sem dependências. Renderiza em meia resolução, a 30 quadros por segundo.
 * - Inicia depois do load: até lá, aparece o fundo CSS da mesma paleta.
 * - Pausa fora da tela / com a aba oculta.
 * - prefers-reduced-motion: desenha um quadro parado.
 * - Sem WebGL: o gradiente CSS de .sl-hero__bg (styles/sisloc-hero.css) continua visível.
 */

import { useEffect, useRef } from 'react';

type Props = {
  /** 5 cores em hex: base, e 4 camadas que se misturam por cima. */
  colors?: [string, string, string, string, string];
  /** 1 = lenta; 3 = configuração aprovada. */
  speed?: number;
  className?: string;
};

// Paleta "Âmbar suave" (aprovada). Ajuste os hex quando tiver o laranja oficial da marca.
export const PALETTE_AMBAR_SUAVE: [string, string, string, string, string] = [
  '#FFF8EF', // base (quase branco)
  '#FFC27A', // âmbar
  '#FF9A3C', // laranja claro
  '#FFE0B8', // pêssego
  '#F26B1D', // laranja Sisloc (trocar pelo hex oficial)
];

const VERT = `
attribute vec2 p;
void main(){ gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uC0; uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uC3; uniform vec3 uC4;

vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = vec2(uv.x * (uRes.x / uRes.y), uv.y);
  p.y += p.x * 0.22;               // inclinação diagonal, como no Stripe
  float t = uTime * 0.045;

  vec3 col = uC0;
  col = mix(col, uC1, smoothstep(-0.25, 0.65, snoise(vec3(p * vec2(0.85, 1.5), t))));
  col = mix(col, uC2, smoothstep( 0.00, 0.80, snoise(vec3(p * vec2(1.25, 2.1) + vec2(3.1, 1.7), t * 1.3 + 10.0))) * 0.92);
  col = mix(col, uC3, smoothstep( 0.10, 0.90, snoise(vec3(p * vec2(0.70, 1.2) + vec2(-2.0, 4.0), t * 0.8 + 20.0))) * 0.85);
  col = mix(col, uC4, smoothstep( 0.35, 0.95, snoise(vec3(p * 1.9 + vec2(5.0, -3.0), t * 1.6 + 30.0))) * 0.55);

  // grão sutil para evitar "banding" no gradiente
  float g = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  col += (g - 0.5) * (3.0 / 255.0);
  gl_FragColor = vec4(col, 1.0);
}
`;

// O shader bloqueia a thread principal ao compilar: começa depois do load, sobre o fundo CSS.
const START_DELAY_MS = 1200;
// Gradiente lento: 30 quadros por segundo não mudam o visual e reduzem o custo pela metade.
const FRAME_MS = 1000 / 30;

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace('#', ''), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export default function HeroGradient({
  colors = PALETTE_AMBAR_SUAVE,
  speed = 3,
  className,
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    let teardown: (() => void) | undefined;
    let timer: number | undefined;
    const boot = () => {
      teardown = startGradient(canvas, colors, speed);
    };
    const schedule = () => {
      timer = window.setTimeout(() => {
        if ('requestIdleCallback' in window) requestIdleCallback(boot, { timeout: 2000 });
        else boot();
      }, START_DELAY_MS);
    };
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });

    return () => {
      window.removeEventListener('load', schedule);
      window.clearTimeout(timer);
      teardown?.();
    };
  }, [colors, speed]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={className}
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
        opacity: 0,
        transition: 'opacity 900ms ease',
      }}
    />
  );
}

function startGradient(
  canvas: HTMLCanvasElement,
  colors: NonNullable<Props['colors']>,
  speed: number,
) {
  const gl = canvas.getContext('webgl', {
    antialias: false,
    alpha: false,
    powerPreference: 'low-power',
  });
  if (!gl) return; // fallback: gradiente CSS do container

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);

  let stopRender: (() => void) | undefined;
  let poll = 0;

  const render = () => {
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    ['uC0', 'uC1', 'uC2', 'uC3', 'uC4'].forEach((name, i) =>
      gl.uniform3fv(gl.getUniformLocation(prog, name), hexToRgb(colors[i])),
    );

    // Meia resolução: o gradiente é suave, ninguém percebe e a GPU agradece.
    const SCALE = 0.5;
    const resize = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * SCALE));
      const h = Math.max(1, Math.round(canvas.clientHeight * SCALE));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
        gl.uniform2f(uRes, w, h);
      }
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let visible = true;
    let elapsed = 8; // começa num quadro já "bonito"
    let last = performance.now();

    const draw = () => {
      gl.uniform1f(uTime, elapsed);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < FRAME_MS) return;
      elapsed += ((now - last) / 1000) * speed;
      last = now;
      draw();
    };
    const start = () => {
      if (reduced || raf || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);

    draw();
    canvas.style.opacity = '1';
    start();

    stopRender = () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  };

  // Consultar LINK_STATUS trava até o shader compilar: com a extensão, a espera não bloqueia a página.
  const parallel = gl.getExtension('KHR_parallel_shader_compile');
  const waitForShader = () => {
    if (parallel && !gl.getProgramParameter(prog, parallel.COMPLETION_STATUS_KHR)) {
      poll = window.setTimeout(waitForShader, 50);
      return;
    }
    render();
  };
  waitForShader();

  return () => {
    window.clearTimeout(poll);
    stopRender?.();
  };
}
