// Fotos em /images/ têm variantes geradas por scripts/optimize-images.mjs; o resto passa direto.
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (!src.startsWith('/images/')) return `${src}?w=${width}`;
  return `${src.replace(/\.[a-z0-9]+$/i, '')}-${width}.webp`;
}
