import { appendFileSync, copyFileSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const production = process.env.NEXT_PUBLIC_ENV === 'production';

// A página de styleguide só existe em homologação.
if (production) rmSync('out/styleguide', { recursive: true, force: true });
copyFileSync(`infra/apache/${production ? 'site-next' : 'staging'}.htaccess`, 'out/.htaccess');
// Endereços antigos do WordPress (infra/redirects.csv). O _redirects vale no Cloudflare; no Apache e no
// nginx as mesmas regras estão em infra/apache/root-block.htaccess e infra/nginx/sisloc.conf.
writeFileSync(
  'out/_redirects',
  [
    '# Endereços antigos do WordPress (gerado pelo scripts/postbuild.mjs; ver infra/redirects.csv)',
    '/sobre /sobre-nos/ 301',
    '/sobre/ /sobre-nos/ 301',
    '/sisloc-sistema-de-gestao /solucoes/sisloc-sistema-de-gestao/ 301',
    '/sisloc-sistema-de-gestao/ /solucoes/sisloc-sistema-de-gestao/ 301',
    '',
  ].join('\n'),
);
// O .htaccess só vale no Apache. No Cloudflare (workers.dev) o noindex vai pelo _headers.
if (!production) {
  // Blog, EAD e arquivos do WordPress não existem na homologação: os links /blog/ etc.
  // seguem para o sisloc.com (no domínio oficial o WordPress atende esses caminhos).
  appendFileSync(
    'out/_redirects',
    [
      '# Homologação no Cloudflare',
      '/blog https://sisloc.com/blog/ 302',
      '/blog/* https://sisloc.com/blog/:splat 302',
      '/ead https://sisloc.com/ead/ 302',
      '/ead/* https://sisloc.com/ead/:splat 302',
      '/wp-content/* https://sisloc.com/wp-content/:splat 302',
      '',
    ].join('\n'),
  );
  appendFileSync(
    'out/_headers',
    [
      '',
      '# Homologação: nunca indexar (gerado pelo scripts/postbuild.mjs)',
      '/*',
      '  X-Robots-Tag: noindex, nofollow',
      '',
    ].join('\n'),
  );
}
// Produção no Cloudflare: os cabeçalhos de segurança do .htaccess (que só vale no Apache) vão para o
// _headers, lidos do próprio infra/apache/site-next.htaccess para as duas versões não se separarem.
if (production) {
  const htaccess = readFileSync('infra/apache/site-next.htaccess', 'utf8');
  const headers = [...htaccess.matchAll(/^\s*Header always set (\S+) "(.*)"\s*$/gm)].map(
    ([, name, value]) => `  ${name}: ${value}`,
  );
  appendFileSync(
    'out/_headers',
    [
      '',
      '# Segurança (gerado pelo scripts/postbuild.mjs a partir do site-next.htaccess)',
      '/*',
      ...headers,
      '',
      // O build de produção também fica no workers.dev para conferência antes da virada. As páginas
      // estáticas são entregues antes do Worker, então o noindex do Worker não chega a elas: vai aqui.
      '# Endereço workers.dev: nunca indexar',
      // host explícito: a regra com placeholders (https://:worker.:subdomain.workers.dev/*) não pegou
      'https://sisloc-site.devops-9ce.workers.dev/*',
      '  X-Robots-Tag: noindex, nofollow',
      '',
    ].join('\n'),
  );
}
console.log(`build ${production ? 'production' : 'staging'} pronto em out/`);
