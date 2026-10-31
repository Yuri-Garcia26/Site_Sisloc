// Gera variantes do logo a partir do PNG oficial (fundo laranja vira transparência). Provisório até o SVG.
import { writeFileSync } from 'node:fs';
import sharp from 'sharp';

const SOURCE = 'docs/logo Sisloc com nome.png';
const ORANGE = { r: 236, g: 102, b: 7 }; // #EC6607, tom de docs/logo.png
const WHITE = { r: 255, g: 255, b: 255 };

const { data, info } = await sharp(SOURCE)
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

async function tinted(color) {
  const rgba = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    rgba[i * 4] = color.r;
    rgba[i * 4 + 1] = color.g;
    rgba[i * 4 + 2] = color.b;
    rgba[i * 4 + 3] = data[i * 3 + 2]; // azul: 0 no laranja, 255 no branco
  }
  const raw = { raw: { width: info.width, height: info.height, channels: 4 } };
  return sharp(rgba, raw).trim().png().toBuffer();
}

writeFileSync('public/logos/sisloc-orange.png', await tinted(ORANGE));
const white = await tinted(WHITE);
writeFileSync('public/logos/sisloc-white.png', white);

// Símbolo oficial em docs/logo.png, já com fundo laranja.
const icon = (px) => sharp('docs/logo.png').resize(px, px).png().toBuffer();

writeFileSync('public/icons/apple-touch-icon.png', await icon(180));
writeFileSync('public/icons/android-chrome-192x192.png', await icon(192));
writeFileSync('public/icons/android-chrome-512x512.png', await icon(512));

// Selo do mapa: símbolo oficial com cantos arredondados.
const SEAL = 96;
const corners = Buffer.from(
  `<svg width="${SEAL}" height="${SEAL}"><rect width="${SEAL}" height="${SEAL}" rx="22"/></svg>`,
);
await sharp('docs/logo.png')
  .resize(SEAL, SEAL)
  .composite([{ input: corners, blend: 'dest-in' }])
  .png()
  .toFile('public/logos/sisloc-s.png');

// Avatar da ISA: rosto recortado da ilustração em docs/Isa-logo.png.
await sharp('docs/Isa-logo.png')
  .extract({ left: 265, top: 30, width: 420, height: 420 })
  .resize(120, 120)
  .webp({ quality: 88 })
  .toFile('public/home/isa-avatar.webp');

// ICO com um PNG de 32px embutido.
const png = await icon(32);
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

const logo = await sharp(white).resize({ width: 620 }).png().toBuffer();
const og = await sharp({ create: { width: 1200, height: 630, channels: 4, background: ORANGE } })
  .composite([{ input: logo, gravity: 'center' }])
  .png()
  .toBuffer();
writeFileSync('public/og/default.png', og);
console.log('assets gerados');
