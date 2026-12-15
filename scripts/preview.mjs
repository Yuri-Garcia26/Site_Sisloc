// Prévia de um pull request no Worker "sisloc-site" (pipeline, Build.Reason = PullRequest).
// Envia uma versão sem publicá-la: o site no ar não muda. Endereço:
// https://pr-<id>-sisloc-site.devops-9ce.workers.dev (build de homologação, com noindex).
// Uso: node scripts/preview.mjs <id do pull request>
import { execSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync } from 'node:fs';

const id = process.argv[2];
if (!/^\d+$/.test(id ?? '')) throw new Error('informe o número do pull request');
const alias = `pr-${id}`;
const url = `https://${alias}-sisloc-site.devops-9ce.workers.dev`;
const run = (cmd, env = {}) => execSync(cmd, { stdio: 'inherit', env: { ...process.env, ...env } });

run('npm run build', { NEXT_PUBLIC_ENV: 'staging', NEXT_PUBLIC_SITE_URL: url });

rmSync('reports/cloudflare-producao', { recursive: true, force: true });
mkdirSync('reports/cloudflare-producao', { recursive: true });
cpSync('out', 'reports/cloudflare-producao', { recursive: true });
rmSync('reports/cloudflare-producao/.htaccess', { force: true });

run(
  `npx wrangler versions upload -c wrangler.producao.jsonc --preview-alias ${alias} --message "${alias}"`,
);
console.log(`##vso[task.setvariable variable=PREVIEW_URL]${url}`);
