// Publica o site de homologação no Cloudflare (teste-site.yuri-garciasisloc.workers.dev).
// Uso: npm run deploy:teste
//   1. gera o build de staging (noindex, URLs do workers.dev);
//   2. monta reports/cloudflare (sem o styleguide) e o reports/sisloc-cloudflare.zip;
//   3. roda `wrangler deploy` (configuração em wrangler.jsonc).
// Precisa do login no Cloudflare uma única vez: `npx wrangler login`.
// Nunca publica no sisloc.com: o worker é só o teste-site.
import { execSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';

const run = (cmd, opts = {}) => execSync(cmd, { stdio: 'inherit', ...opts });

run('npm run build:staging');

rmSync('reports/cloudflare', { recursive: true, force: true });
mkdirSync('reports/cloudflare', { recursive: true });
cpSync('out', 'reports/cloudflare', { recursive: true });
rmSync('reports/cloudflare/styleguide', { recursive: true, force: true });

// Zip para upload manual no painel. tar.exe do Windows grava caminhos com "/" (o Compress-Archive não).
if (process.platform === 'win32' && existsSync('C:/Windows/System32/tar.exe')) {
  rmSync('reports/sisloc-cloudflare.zip', { force: true });
  run('C:/Windows/System32/tar.exe -a -c -f ../sisloc-cloudflare.zip *', {
    cwd: 'reports/cloudflare',
    shell: 'cmd.exe',
  });
}

run('npx wrangler deploy');
