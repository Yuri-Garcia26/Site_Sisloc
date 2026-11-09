// Gera as imagens derivadas dos logos oficiais. Fonte: public/logos/*.svg, vetores extraídos de
// docs/logo-sisloc.pdf (páginas 2 e 8).
import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const BRAND = '#ff7523'; // laranja do logo oficial
const GRAY = '#322b2a';

const svg = (file, recolor) => {
  const text = readFileSync(`public/logos/${file}`, 'utf8');
  return Buffer.from(recolor ? text.replace(/fill="#[0-9a-f]{6}"/gi, `fill="${recolor}"`) : text);
};
const render = (buffer, width) =>
  sharp(buffer, { density: 600 }).resize({ width }).png().toBuffer();

// Selo: símbolo branco sobre quadrado laranja arredondado (favicons e mapa).
async function seal(px, radius = 0.22) {
  const symbol = await sharp(svg('sisloc-simbolo.svg', '#ffffff'), { density: 600 })
    .resize(Math.round(px * 0.62), Math.round(px * 0.62), {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();
  const r = Math.round(px * radius);
  const base = Buffer.from(
    `<svg width="${px}" height="${px}"><rect width="${px}" height="${px}" rx="${r}" fill="${BRAND}"/></svg>`,
  );
  return sharp(base)
    .composite([{ input: symbol, gravity: 'center' }])
    .png()
    .toBuffer();
}

writeFileSync('public/logos/sisloc-selo.png', await seal(96));
writeFileSync('public/icons/apple-touch-icon.png', await seal(180, 0));
writeFileSync('public/icons/android-chrome-192x192.png', await seal(192, 0));
writeFileSync('public/icons/android-chrome-512x512.png', await seal(512, 0));

// ICO com um PNG de 32px embutido.
const png = await seal(32, 0.18);
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header[6] = 32;
header[7] = 32;
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(png.length, 14);
header.writeUInt32LE(22, 18);
writeFileSync('public/favicon.ico', Buffer.concat([header, png]));

// Logo raster para dados estruturados (o Google prefere PNG a SVG).
writeFileSync('public/logos/sisloc-logo.png', await render(svg('sisloc.svg'), 600));

// Imagem de compartilhamento: logo branco sobre o cinza da marca.
const ogLogo = await render(svg('sisloc-branco.svg'), 640);
writeFileSync(
  'public/og/default.png',
  await sharp({ create: { width: 1200, height: 630, channels: 4, background: GRAY } })
    .composite([{ input: ogLogo, gravity: 'center' }])
    .png()
    .toBuffer(),
);

// Avatares das ISAs para o WhatsApp: rosto recortado de cada ilustração.
const faces = [
  ['public/isa/isa-analista.webp', 'public/isa/isa-analista-face.webp', 215],
  ['public/isa/isa-avisa.webp', 'public/isa/isa-avisa-face.webp', 280],
];
for (const [source, target, left] of faces) {
  await sharp(source)
    .extract({ left, top: 35, width: 400, height: 400 })
    .resize(120, 120)
    .flatten({ background: '#efeae2' })
    .webp({ quality: 88 })
    .toFile(target);
}

// Avatar da ISA no chip do hero da Home: rosto recortado de docs/Isa-logo.png.
await sharp('docs/Isa-logo.png')
  .extract({ left: 265, top: 30, width: 420, height: 420 })
  .resize(120, 120)
  .webp({ quality: 88 })
  .toFile('public/home/isa-avatar.webp');
console.log('assets gerados');
