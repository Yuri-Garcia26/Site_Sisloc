const PAIRS = [
  ['Botão primário: branco sobre brand-strong', '#ffffff', '#c2410c'],
  ['Botão escuro: branco sobre navy', '#ffffff', '#141824'],
  ['Eyebrow: brand-strong sobre branco', '#c2410c', '#ffffff'],
  ['Texto: ink-soft sobre branco', '#4b5160', '#ffffff'],
  ['Texto: ink-soft sobre surface', '#4b5160', '#f7f6f4'],
  ['Título: ink sobre âmbar do hero', '#1a1d26', '#ff9a3c'],
  ['Texto do hero: ink-soft sobre pêssego', '#4b5160', '#ffe0b8'],
  ['Texto do CTA: on-dark sobre navy', '#eef0f5', '#141824'],
  ['Footer: slate-200 sobre navy', '#e2e8f0', '#141824'],
  ['Barra ISA: âmbar sobre navy', '#ffb27a', '#141824'],
  ['Selo NOVIDADE: branco sobre brand-strong', '#ffffff', '#c2410c'],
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
