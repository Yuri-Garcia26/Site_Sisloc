// Imagens em /images/, /home/ e /isa/ têm variantes por largura geradas por
// scripts/optimize-images.mjs (npm run images). O resto (SVG, externas) passa direto.
const WITH_VARIANTS = /^\/(images|home|isa)\/[^?]+\.(png|jpe?g|webp)$/i;

export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (!WITH_VARIANTS.test(src)) return src;
  return `${src.replace(/\.[a-z0-9]+$/i, '')}-${width}.webp`;
}
