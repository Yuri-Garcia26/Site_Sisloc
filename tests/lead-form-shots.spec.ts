import { test } from '@playwright/test';

test.skip(!process.env.SCREENSHOTS, 'defina SCREENSHOTS=1 para gerar os prints');

for (const width of [390, 1440]) {
  test(`card do formulário ${width}`, async ({ page }) => {
    await page.route(/googletagmanager\.com|loader-scripts/, (r) => r.abort());
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const section = page.locator('#fale-conosco');
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await section.screenshot({ path: `reports/form-${width}-fechado.png` });
    await page.locator('#formulario summary').click();
    await page.locator('.rd-form-slot form').waitFor({ timeout: 15000 });
    await page.waitForTimeout(800);
    await section.screenshot({ path: `reports/form-${width}-aberto.png` });
  });
}
