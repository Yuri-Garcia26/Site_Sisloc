import { test } from '@playwright/test';

test.skip(!process.env.SCREENSHOTS, 'defina SCREENSHOTS=1 para gerar os prints');
test.beforeEach(async ({ page }) => {
  await page.route(/googletagmanager\.com|loader-scripts/, (r) => r.abort());
});

for (const width of [390, 1440]) {
  test(`faixa do hero ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await page.waitForTimeout(600);
    await page.screenshot({ path: `reports/hero-${width}-a.png` });
    await page.waitForTimeout(6000);
    await page.screenshot({ path: `reports/hero-${width}-b.png` });
  });
}

test('menus abertos', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 800 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Soluções' }).click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'reports/menu-1440.png' });
  await page.setViewportSize({ width: 390, height: 800 });
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Abrir menu' }).click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'reports/menu-390.png' });
});
