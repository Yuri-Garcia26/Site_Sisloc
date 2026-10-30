import { test } from '@playwright/test';

const ROUTES = [
  ['home', '/'],
  ['styleguide', '/styleguide/'],
];

for (const [name, route] of ROUTES) {
  for (const width of [390, 1440]) {
    test(`print ${name} ${width}`, async ({ page }) => {
      test.skip(!process.env.SCREENSHOTS, 'defina SCREENSHOTS=1 para gerar os prints');
      await page.route(/googletagmanager\.com|loader-scripts/, (r) => r.abort());
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const form = page.locator('.rd-form-slot');
      if (await form.count()) await form.scrollIntoViewIfNeeded();
      await page.waitForTimeout(2500);
      await page.screenshot({ path: `reports/${name}-${width}.png`, fullPage: true });
    });
  }
}
