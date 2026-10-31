import { test } from '@playwright/test';

test('print do chip da ISA', async ({ page }) => {
  test.skip(!process.env.SCREENSHOTS, 'defina SCREENSHOTS=1 para gerar os prints');
  await page.route(/googletagmanager\.com|loader-scripts/, (r) => r.abort());
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.waitForTimeout(4000);
  await page.locator('.panel-wrap').screenshot({ path: 'reports/isa-chip-1440.png', scale: 'css' });
  await page.setViewportSize({ width: 390, height: 900 });
  await page.locator('.isa-chip').scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  await page.locator('.isa-chip').screenshot({ path: 'reports/isa-chip-390.png' });
});
