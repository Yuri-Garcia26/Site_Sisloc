// Extrai header e footer do build e gera a versão standalone para o tema do WordPress.
import { execSync } from 'node:child_process';
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';
import postcss from 'postcss';

const SITE = 'https://sisloc.com';
const html = readFileSync('out/index.html', 'utf8');
// Só as regras do header e do footer: o resto do CSS da Home afetaria o tema do WordPress.
const CHROME_SELECTORS =
  /^(:root|\.site-header|\.logo|\.nav|\.badge-ia|\.h-right|\.h-client|\.burger|\.mmenu|\.btn(?!-whatsapp)|footer|\.f-)/;

function extract(tag, id) {
  const match = html.match(new RegExp(`<${tag} id="${id}"[\\s\\S]*?</${tag}>`));
  if (!match) throw new Error(`<${tag} id="${id}"> não encontrado em out/index.html`);
  return match[0]
    .replace(/\s+srcSet="[^"]*"/gi, '')
    .replace(/(href|src)="\/(?!\/)/g, `$1="${SITE}/`);
}

function chromeRules() {
  const root = postcss.parse(readFileSync('styles/sisloc-home.css', 'utf8'));
  root.walkAtRules('keyframes', (rule) => rule.remove());
  root.walkRules((rule) => {
    rule.selectors = rule.selectors.filter((selector) => CHROME_SELECTORS.test(selector.trim()));
    if (!rule.selectors.length) rule.remove();
  });
  root.walkAtRules((rule) => {
    if (rule.nodes && !rule.nodes.length) rule.remove();
  });
  return root.toString();
}

mkdirSync('dist-chrome', { recursive: true });
writeFileSync('dist-chrome/header.html', extract('header', 'site-header'));
writeFileSync('dist-chrome/footer.html', extract('footer', 'site-footer'));

execSync('npx @tailwindcss/cli -i scripts/chrome.tailwind.css -o dist-chrome/chrome.css --minify', {
  stdio: 'inherit',
});
appendFileSync('dist-chrome/chrome.css', chromeRules());

await build({
  stdin: {
    contents: "import { initChrome } from './lib/chrome-behavior';\ninitChrome();",
    resolveDir: '.',
    loader: 'ts',
  },
  bundle: true,
  minify: true,
  format: 'iife',
  target: 'es2018',
  outfile: 'dist-chrome/chrome.js',
});
console.log('dist-chrome/ gerado');
