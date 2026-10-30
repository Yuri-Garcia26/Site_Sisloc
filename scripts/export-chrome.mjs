// Extrai header e footer do build e gera a versão standalone para o tema do WordPress.
import { execSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';

const SITE = 'https://sisloc.com';
const html = readFileSync('out/index.html', 'utf8');

function extract(tag, id) {
  const match = html.match(new RegExp(`<${tag} id="${id}"[\\s\\S]*?</${tag}>`));
  if (!match) throw new Error(`<${tag} id="${id}"> não encontrado em out/index.html`);
  return match[0]
    .replace(/\s+srcSet="[^"]*"/gi, '')
    .replace(/(href|src)="\/(?!\/)/g, `$1="${SITE}/`);
}

mkdirSync('dist-chrome', { recursive: true });
writeFileSync('dist-chrome/header.html', extract('header', 'site-header'));
writeFileSync('dist-chrome/footer.html', extract('footer', 'site-footer'));

execSync('npx @tailwindcss/cli -i scripts/chrome.tailwind.css -o dist-chrome/chrome.css --minify', {
  stdio: 'inherit',
});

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
