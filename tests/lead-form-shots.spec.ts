import { test } from '@playwright/test';

test.skip(!process.env.SCREENSHOTS, 'defina SCREENSHOTS=1 para gerar os prints');

for (const width of [390, 1440]) {
  test(`card do formulário ${width}`, async ({ page }) => {
    await page.route(/googletagmanager\.com|loader-scripts/, (r) => r.abort());
    await page.route(/conversions/, (r) => r.abort());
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
    await page.locator('.phone-input-group .select2-choice').click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: `reports/form-${width}-paises.png` });
    await page.keyboard.press('Escape');
    await page.locator('input[type="email"]').fill('invalido');
    await page.locator('.rd-form-slot .bricks-form__submit button').click();
    await page.waitForTimeout(300);
    await section.screenshot({ path: `reports/form-${width}-erro.png` });
  });
}
