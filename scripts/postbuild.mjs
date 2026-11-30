import { appendFileSync, copyFileSync, rmSync } from 'node:fs';

const production = process.env.NEXT_PUBLIC_ENV === 'production';

// A página de styleguide só existe em homologação.
if (production) rmSync('out/styleguide', { recursive: true, force: true });
copyFileSync(`infra/apache/${production ? 'site-next' : 'staging'}.htaccess`, 'out/.htaccess');
// O .htaccess só vale no Apache. No Cloudflare (workers.dev) o noindex vai pelo _headers.
if (!production) {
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
