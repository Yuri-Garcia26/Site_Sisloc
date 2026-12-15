// Publica o build de PRODUÇÃO do site novo no Worker "sisloc-site" da conta Cloudflare da Sisloc.
// Uso: automático pelo azure-pipelines.yml a cada push na main (token em CLOUDFLARE_API_TOKEN).
// Manual: npm run deploy:producao   (login na conta da Sisloc: npx wrangler login)
// Isto NÃO coloca o site no ar no sisloc.com: o Worker fica só no endereço workers.dev (com noindex) até
// alguém ligar a Route sisloc.com/* no painel (ver wrangler.producao.jsonc). Depois da virada, rodar este
// comando atualiza o site no ar.
import { execSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync } from 'node:fs';

const run = (cmd) => execSync(cmd, { stdio: 'inherit' });

run('npm run build:production');

rmSync('reports/cloudflare-producao', { recursive: true, force: true });
mkdirSync('reports/cloudflare-producao', { recursive: true });
cpSync('out', 'reports/cloudflare-producao', { recursive: true });
// o .htaccess só vale no Apache
rmSync('reports/cloudflare-producao/.htaccess', { force: true });

run('npx wrangler deploy -c wrangler.producao.jsonc');
