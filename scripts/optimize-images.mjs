// Gera as larguras pedidas pelo lib/image-loader.ts a partir dos originais em assets/images/.
import { mkdirSync, readdirSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const WIDTHS = [96, 256, 360, 384, 640, 828, 1080, 1440, 1920];
const SOURCE = 'assets/images';
const TARGET = 'public/images';

mkdirSync(TARGET, { recursive: true });
for (const file of readdirSync(SOURCE).filter((name) => /\.(png|jpe?g|webp)$/i.test(name))) {
  const name = path.parse(file).name;
  for (const width of WIDTHS) {
    await sharp(path.join(SOURCE, file))
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(path.join(TARGET, `${name}-${width}.webp`));
  }
  console.log(file);
}
