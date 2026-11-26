// Fotos em /images/ têm um arquivo por largura em /images/<largura>/<nome>.webp, gerado por
// scripts/optimize-images.mjs (npm run images): o nome publicado é o nome padronizado da foto.
// /home/ e /isa/ seguem com variantes ao lado do original (<nome>-<largura>.webp).
// O resto (SVG, externas) passa direto.
const IMAGES = /^\/images\/([^/?]+)\.(png|jpe?g|webp)$/i;
const WITH_SUFFIX = /^\/(home|isa)\/[^?]+\.(png|jpe?g|webp)$/i;

export default function imageLoader({ src, width }: { src: string; width: number }) {
  const m = IMAGES.exec(src);
  if (m) return `/images/${width}/${m[1]}.webp`;
  if (!WITH_SUFFIX.test(src)) return src;
  return `${src.replace(/\.[a-z0-9]+$/i, '')}-${width}.webp`;
}
