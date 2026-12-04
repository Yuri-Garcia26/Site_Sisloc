// Converte um motion do marketing (.mov ProRes 4444 com fundo transparente) para o site:
//   public/videos/<nome>.webm       VP9 com alfa (Chrome, Edge, Firefox, Android)
//   public/videos/<nome>.alpha.mp4  H.264 com a imagem em cima e a transparência embaixo (Safari/iPhone,
//                                   juntadas por WebGL no AnimVideo)
//   public/videos/<nome>.webp       último quadro (reduzir movimento e sem WebGL)
// O quadro é recortado na área que tem conteúdo em algum momento do vídeo (com uma folga), para o
// motion não carregar o fundo vazio de 1920x1080. Ao final, mostra a largura e a altura para o AnimVideo.
// Uso: node scripts/motion-videos.mjs "docs/videos/rotas.mov" services-rotas [largura-maxima]
// Precisa do ffmpeg no PATH.
import { spawnSync } from 'node:child_process';
import { statSync } from 'node:fs';

const [input, nome, maxArg] = process.argv.slice(2);
if (!input || !nome) {
  console.error('Uso: node scripts/motion-videos.mjs <entrada.mov> <nome> [largura-maxima]');
  process.exit(1);
}
const MAX = Number(maxArg ?? 1280);
const FOLGA = 8;
const out = `public/videos/${nome}`;

const ffmpeg = (args) => {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-y', ...args], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(r.stderr.split('\n').slice(-6).join('\n'));
  return r.stderr;
};
const par = (n) => n - (n % 2);

// 1. área com conteúdo: união das caixas do canal alfa (6 quadros por segundo bastam)
const log = ffmpeg(['-i', input, '-vf', 'fps=6,alphaextract,bbox=min_val=8', '-f', 'null', '-']);
let x1 = Infinity;
let y1 = Infinity;
let x2 = 0;
let y2 = 0;
for (const m of log.matchAll(/x1:(\d+) x2:(\d+) y1:(\d+) y2:(\d+)/g)) {
  x1 = Math.min(x1, +m[1]);
  x2 = Math.max(x2, +m[2]);
  y1 = Math.min(y1, +m[3]);
  y2 = Math.max(y2, +m[4]);
}
const [W, H] = ffmpeg(['-i', input, '-frames:v', '1', '-f', 'null', '-'])
  .match(/, (\d{2,5})x(\d{2,5})/)
  .slice(1)
  .map(Number);
x1 = Math.max(0, x1 - FOLGA);
y1 = Math.max(0, y1 - FOLGA);
const cw = par(Math.min(W, x2 + FOLGA + 1) - x1);
const ch = par(Math.min(H, y2 + FOLGA + 1) - y1);
const ow = par(Math.min(MAX, cw));
const oh = par(Math.round((ch * ow) / cw));
const crop = `crop=${cw}:${ch}:${x1}:${y1},scale=${ow}:${oh}:flags=lanczos`;

// 2. WebM VP9 com alfa
ffmpeg([
  '-i',
  input,
  '-vf',
  `${crop},format=yuva420p`,
  '-an',
  '-c:v',
  'libvpx-vp9',
  '-pix_fmt',
  'yuva420p',
  '-b:v',
  '0',
  '-crf',
  '34',
  '-row-mt',
  '1',
  '-deadline',
  'good',
  '-cpu-used',
  '2',
  '-auto-alt-ref',
  '0',
  `${out}.webm`,
]);

// 3. MP4 empilhado (cor em cima, transparência embaixo) para o Safari
ffmpeg([
  '-i',
  input,
  '-filter_complex',
  `[0:v]${crop},format=rgba,split[c][m];[c]format=rgb24[cc];[m]alphaextract,format=rgb24[mm];[cc][mm]vstack,format=yuv420p[o]`,
  '-map',
  '[o]',
  '-an',
  '-c:v',
  'libx264',
  '-preset',
  'slow',
  '-crf',
  '22',
  '-profile:v',
  'high',
  '-movflags',
  '+faststart',
  `${out}.alpha.mp4`,
]);

// 4. último quadro
ffmpeg([
  '-sseof',
  '-0.2',
  '-i',
  input,
  '-vf',
  crop,
  '-frames:v',
  '1',
  '-update',
  '1',
  '-c:v',
  'libwebp',
  '-quality',
  '82',
  `${out}.webp`,
]);

const kb = (f) => `${Math.round(statSync(f).size / 1024)} KB`;
console.log(
  `${nome}: ${ow}x${oh} (recorte ${cw}x${ch} em ${x1},${y1}) · webm ${kb(`${out}.webm`)} · mp4 ${kb(`${out}.alpha.mp4`)} · webp ${kb(`${out}.webp`)}`,
);
