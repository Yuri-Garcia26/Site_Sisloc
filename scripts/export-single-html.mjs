// Gera um único HTML da Home, com CSS, JavaScript, fontes e imagens embutidos, só para visualização.
// Requer um build com webpack (npm run export:single): o Turbopack identifica cada chunk pela URL do
// arquivo e não funciona com scripts embutidos.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';

const OUT = 'out';
const TARGET = process.argv[2] ?? 'reports/sisloc-home-preview.html';
const MIME = {
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

// As fotos de /images/ só existem nas versões geradas por largura: a de 1080px basta para a prévia.
const resolve = (p) =>
  p
    .split('?')[0]
    .replace(/^\/images\/([\w-]+?)(?:-\d+)?\.(?:jpe?g|png|webp)$/, '/images/$1-1080.webp');
const file = (p) => readFileSync(path.join(OUT, resolve(p).replace(/^\//, '')));
const dataUri = (p) =>
  `data:${MIME[path.extname(resolve(p))]};base64,${file(p).toString('base64')}`;

let html = readFileSync(path.join(OUT, 'index.html'), 'utf8');

// Prévia sem rastreamento: o GTM e o RD não carregam.
html = html
  .replaceAll('GTM-W94NT27', 'GTM-PREVIEW')
  .replace(
    /https:\/\/d335luupugsy2\.cloudfront\.net\/js\/loader-scripts\/[\w-]+\.js/g,
    'data:text/javascript,',
  );

// Imagens responsivas viram uma só versão embutida (srcSet some, inclusive dos dados do React).
html = html
  .replace(/\s(?:srcSet|imageSrcSet)="[^"]*"/g, '')
  .replace(/(\\*")(?:srcSet|imageSrcSet)\1:\1[^"\\]*\1,?/g, '');

// Links que não fazem sentido num arquivo solto.
html = html
  .replace(/<link rel="(?:preload|manifest|icon|apple-touch-icon)"[^>]*\/?>/g, '')
  .replace(/<script src="[^"]*" noModule=""><\/script>/g, '');

// CSS embutido, com as fontes em base64.
html = html.replace(/<link rel="stylesheet" href="([^"]+)"[^>]*\/?>/g, (_, href) => {
  const css = file(href)
    .toString('utf8')
    .replace(
      /url\((\.\.\/media\/[^)]+)\)/g,
      (__, rel) => `url(${dataUri(path.posix.join('/_next/static', rel.slice(3)))})`,
    );
  return `<style>${css}</style>`;
});

// Scripts embutidos, na mesma ordem.
html = html.replace(/<script src="(\/_next\/[^"]+)"[^>]*><\/script>/g, (_, src) => {
  const code = file(src)
    .toString('utf8')
    .replace(/<\/script/gi, '<\\/script');
  return `<script>${code}</script>`;
});

// Imagens do site, inclusive dentro dos dados do React.
const ASSET = /\/(?:home|images|logos|isa|icons|og)\/[\w.-]+\.(?:webp|png|jpg|svg)(?:\?w=\d+)?/g;
const cache = new Map();
html = html.replace(ASSET, (p) => {
  if (!cache.has(p)) cache.set(p, dataUri(p));
  return cache.get(p);
});

const missing = html.match(/(?:src|href)="\/_next\/[^"]+"/g);
if (missing) throw new Error(`Recursos não embutidos: ${missing.slice(0, 3).join(', ')}`);

mkdirSync(path.dirname(TARGET), { recursive: true });
writeFileSync(TARGET, html);
console.log(
  `${TARGET} gerado: ${(html.length / 1024 / 1024).toFixed(1)} MB, ${cache.size} imagens`,
);
