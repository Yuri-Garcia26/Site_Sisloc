import next from 'eslint-config-next/core-web-vitals';
import ts from 'eslint-config-next/typescript';

const config = [
  ...next,
  ...ts,
  {
    ignores: [
      '.next/**',
      'out/**',
      'docs/**',
      'dist-chrome/**',
      'reports/**',
      'next-env.d.ts',
      'playwright-report/**',
      'test-results/**',
    ],
  },
  // Navegação entre páginas com <a>: as tags "All Pages" do GTM dependem de carga completa.
  { rules: { '@next/next/no-html-link-for-pages': 'off' } },
];

export default config;
