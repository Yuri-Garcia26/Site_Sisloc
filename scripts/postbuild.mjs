import { appendFileSync, copyFileSync, rmSync, writeFileSync } from 'node:fs';

const production = process.env.NEXT_PUBLIC_ENV === 'production';

// A página de styleguide só existe em homologação.
if (production) rmSync('out/styleguide', { recursive: true, force: true });
copyFileSync(`infra/apache/${production ? 'site-next' : 'staging'}.htaccess`, 'out/.htaccess');
// O .htaccess só vale no Apache. No Cloudflare (workers.dev) o noindex vai pelo _headers.
if (!production) {
  // Blog, EAD e arquivos do WordPress não existem na homologação: os links /blog/ etc.
  // seguem para o sisloc.com (no domínio oficial o WordPress atende esses caminhos).
  writeFileSync(
    'out/_redirects',
    [
      '# Homologação no Cloudflare (gerado pelo scripts/postbuild.mjs)',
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
console.log(`build ${production ? 'production' : 'staging'} pronto em out/`);
