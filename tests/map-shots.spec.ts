import { test } from '@playwright/test';

test.skip(!process.env.SCREENSHOTS, 'defina SCREENSHOTS=1 para gerar os prints');

for (const width of [390, 1440]) {
  test(`mapa ${width}`, async ({ page }) => {
    test.setTimeout(60000);
    await page.route(/googletagmanager\.com|loader-scripts/, (r) => r.abort());
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const map = page.locator('#brazil');
    await map.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    let elapsed = 600;
    for (const moment of [4000, 9000, 19000]) {
      await page.waitForTimeout(moment - elapsed);
      elapsed = moment;
      await map.screenshot({ path: `reports/mapa-${width}-${moment / 1000}s.png` });
    }
  });
}
