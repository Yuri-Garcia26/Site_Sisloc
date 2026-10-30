import { copyFileSync, rmSync } from 'node:fs';

const production = process.env.NEXT_PUBLIC_ENV === 'production';

// A página de styleguide só existe em homologação.
if (production) rmSync('out/styleguide', { recursive: true, force: true });
copyFileSync(`infra/apache/${production ? 'site-next' : 'staging'}.htaccess`, 'out/.htaccess');
console.log(`build ${production ? 'production' : 'staging'} pronto em out/`);
