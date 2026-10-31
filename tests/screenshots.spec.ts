import path from 'node:path';
import { test, type Page } from '@playwright/test';

test.skip(!process.env.SCREENSHOTS, 'defina SCREENSHOTS=1 para gerar os prints');

const REFERENCE = `file:///${path
  .resolve('docs/home-aprovada/referencia/home-futurista-sisloc.html')
  .replace(/\\/g, '/')}`;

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

for (const width of [390, 1440]) {
  test(`home ${width}`, async ({ page }) => {
    test.setTimeout(90000);
    await page.route(/googletagmanager\.com|loader-scripts/, (r) => r.abort());
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.waitForTimeout(3500);
    await page.screenshot({ path: `reports/home-${width}-topo.png` });
    await reveal(page);
    await page.screenshot({ path: `reports/home-${width}.png`, fullPage: true });
  });

  test(`referência ${width}`, async ({ page }) => {
    test.setTimeout(90000);
    await page.setViewportSize({ width, height: 900 });
    await page.goto(REFERENCE);
    await page.waitForTimeout(3500);
    await page.screenshot({ path: `reports/referencia-${width}-topo.png` });
    await reveal(page);
    await page.screenshot({ path: `reports/referencia-${width}.png`, fullPage: true });
  });
}
