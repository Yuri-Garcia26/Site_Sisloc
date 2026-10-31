import { test } from '@playwright/test';

test('print do núcleo', async ({ page }) => {
  test.skip(!process.env.SCREENSHOTS, 'defina SCREENSHOTS=1 para gerar os prints');
  await page.route(/googletagmanager\.com|loader-scripts/, (r) => r.abort());
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const hub = page.locator('#hub');
  await hub.scrollIntoViewIfNeeded();
  await page.waitForTimeout(2200);
  await hub.screenshot({ path: 'reports/nucleo-1440.png' });
});
