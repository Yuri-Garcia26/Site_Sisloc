import path from 'node:path';
import { test, type Page } from '@playwright/test';

test.skip(!process.env.SCREENSHOTS, 'defina SCREENSHOTS=1 para gerar os prints');

const reference = (file: string) => `file:///${path.resolve(file).replace(/\\/g, '/')}`;

const PAGES = [
  ['home', '/', 'docs/home-aprovada/referencia/home-futurista-sisloc.html'],
  ['isa', '/solucoes/isa/', 'docs/isa-aprovada/referencia/isa-sisloc.html'],
];

// Rola a página inteira para disparar as revelações, e volta ao topo para o print.
async function reveal(page: Page) {
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.6;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((resolve) => setTimeout(resolve, 180));
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  await page.waitForTimeout(1500);
}

for (const [name, route, file] of PAGES) {
  for (const width of [390, 1440]) {
    test(`${name} ${width}`, async ({ page }) => {
      test.setTimeout(90000);
      await page.route(/googletagmanager\.com|loader-scripts/, (r) => r.abort());
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      await page.waitForTimeout(3500);
      await page.screenshot({ path: `reports/${name}-${width}-topo.png` });
      await reveal(page);
      await page.screenshot({ path: `reports/${name}-${width}.png`, fullPage: true });
    });

    test(`referência ${name} ${width}`, async ({ page }) => {
      test.setTimeout(90000);
      await page.setViewportSize({ width, height: 900 });
      await page.goto(reference(file));
      await page.waitForTimeout(3500);
      await page.screenshot({ path: `reports/referencia-${name}-${width}-topo.png` });
      await reveal(page);
      await page.screenshot({ path: `reports/referencia-${name}-${width}.png`, fullPage: true });
    });
  }
}
