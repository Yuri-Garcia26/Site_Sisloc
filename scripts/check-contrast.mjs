const PAIRS = [
  ['Botão primário: ink sobre brand-500', '#0f172a', '#ff7e00'],
  ['Hero: ink sobre brand-600, tom mais escuro da faixa', '#0f172a', '#d96b00'],
  ['Link: brand-800 sobre branco', '#8f4600', '#ffffff'],
  ['Eyebrow: brand-800 sobre branco', '#8f4600', '#ffffff'],
  ['Texto: ink-soft sobre branco', '#334155', '#ffffff'],
  ['Texto: ink-soft sobre surface', '#334155', '#f6f8fa'],
  ['Auxiliar: muted sobre surface', '#526076', '#f6f8fa'],
  ['Footer: slate-200 sobre ink', '#e2e8f0', '#0f172a'],
  ['WhatsApp: branco sobre verde', '#ffffff', '#0f7a40'],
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
