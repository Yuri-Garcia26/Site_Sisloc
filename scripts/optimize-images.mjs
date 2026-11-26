// Gera as larguras pedidas pelo lib/image-loader.ts:
// - fotos de assets/images/ viram public/images/<largura>/<nome>.webp, mais public/images/<nome>.webp
//   (até 1920px). O arquivo publicado mantém o nome da fonte, sem sufixo, como pede o padrão de imagens
//   do marketing (docs "[Site] Imagens"): minúsculas, sem acento, palavras separadas por hífen;
// - imagens de public/home/ e public/isa/ ganham variantes ao lado do original (<nome>-<largura>.webp).
// O original continua lá para quem o usa direto (CSS, <img> da cena da ISA, redes sociais).
import { mkdirSync, readdirSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

// Precisa cobrir deviceSizes + imageSizes de next.config.ts.
const WIDTHS = [96, 256, 360, 384, 640, 828, 1080, 1440, 1920];
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const webp = (file, width) =>
  sharp(file).resize({ width, withoutEnlargement: true }).webp({ quality: 78 });

async function variants(source, target, file) {
  const name = path.parse(file).name;
  for (const width of WIDTHS) {
    await webp(path.join(source, file), width).toFile(path.join(target, `${name}-${width}.webp`));
  }
  console.log(path.join(source, file));
}

for (const width of WIDTHS) mkdirSync(`public/images/${width}`, { recursive: true });
for (const file of readdirSync('assets/images').filter((n) => /\.(png|jpe?g|webp)$/i.test(n))) {
  const name = path.parse(file).name;
  if (!KEBAB.test(name)) {
    throw new Error(`Nome fora do padrão (minúsculas, sem acento, com hífen): ${file}`);
  }
  const src = path.join('assets/images', file);
  for (const width of WIDTHS) await webp(src, width).toFile(`public/images/${width}/${name}.webp`);
  await webp(src, 1920).toFile(`public/images/${name}.webp`);
  console.log(src);
}

for (const dir of ['public/home', 'public/isa']) {
  const originals = readdirSync(dir).filter(
    (n) => /\.(png|jpe?g|webp)$/i.test(n) && !/-\d+\.webp$/i.test(n),
  );
  for (const file of originals) await variants(dir, dir, file);
}
