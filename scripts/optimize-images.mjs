// Gera as larguras pedidas pelo lib/image-loader.ts:
// - fotos de assets/images/ viram public/images/<nome>-<largura>.webp;
// - imagens de public/home/ e public/isa/ ganham variantes ao lado do original (<nome>-<largura>.webp).
// O original continua lá para quem o usa direto (CSS, <img> da cena da ISA, redes sociais).
import { mkdirSync, readdirSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

// Precisa cobrir deviceSizes + imageSizes de next.config.ts.
const WIDTHS = [96, 256, 360, 384, 640, 828, 1080, 1440, 1920];

async function variants(source, target, file) {
  const name = path.parse(file).name;
  for (const width of WIDTHS) {
    await sharp(path.join(source, file))
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(path.join(target, `${name}-${width}.webp`));
  }
  console.log(path.join(source, file));
}

mkdirSync('public/images', { recursive: true });
for (const file of readdirSync('assets/images').filter((n) => /\.(png|jpe?g|webp)$/i.test(n))) {
  await variants('assets/images', 'public/images', file);
}

for (const dir of ['public/home', 'public/isa']) {
  const originals = readdirSync(dir).filter(
    (n) => /\.(png|jpe?g|webp)$/i.test(n) && !/-\d+\.webp$/i.test(n),
  );
  for (const file of originals) await variants(dir, dir, file);
}
