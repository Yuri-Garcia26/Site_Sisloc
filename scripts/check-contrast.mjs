const PAIRS = [
  ['Botão primário: branco sobre laranja #ff7200', '#ffffff', '#ff7200'],
  ['Texto laranja #ff7200 sobre branco', '#ff7200', '#ffffff'],
  ['Texto laranja #ff7200 sobre surface', '#ff7200', '#f7f6f4'],
  ['Texto laranja #ff7200 sobre cinza #322b2a', '#ff7200', '#322b2a'],
  ['Selo exclusivo: ink sobre laranja', '#1a1d26', '#ff7200'],
  ['Botão escuro: branco sobre cinza', '#ffffff', '#322b2a'],
  ['Texto: ink-soft sobre branco', '#4b5160', '#ffffff'],
  ['Texto do CTA: on-dark sobre cinza', '#f3efee', '#322b2a'],
  ['Texto suave: on-dark-soft sobre cinza', '#c9c1bf', '#322b2a'],
  ['Texto suave: on-dark-soft sobre cinza claro', '#c9c1bf', '#3d3534'],
];

const channel = (v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => channel(parseInt(hex.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

let failed = false;
for (const [label, fg, bg] of PAIRS) {
  const value = ratio(fg, bg);
  failed ||= value < 4.5;
  console.log(`${value >= 4.5 ? 'AA   ' : 'FALHA'} ${value.toFixed(2)}  ${label}`);
}
process.exit(failed ? 1 : 0);
