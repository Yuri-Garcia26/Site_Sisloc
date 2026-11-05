import path from 'node:path';
import { expect, test } from '@playwright/test';

const FILE = `file:///${path.resolve('reports/sisloc-home-preview.html').replace(/\\/g, '/')}`;

test('HTML único funciona aberto do disco', async ({ page }) => {
  test.setTimeout(90000);
  const errors: string[] = [];
  const external: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('requestfailed', (r) => external.push(`falhou ${r.url().slice(0, 90)}`));
  page.on('request', (r) => {
    if (!r.url().startsWith('data:') && !r.url().startsWith('file:')) external.push(r.url().slice(0, 90));
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(FILE);
  await page.waitForTimeout(3500);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('.hero-bg canvas')).toHaveCSS('opacity', '1');
  await page.screenshot({ path: 'reports/single-topo.png' });

  await page.getByRole('button', { name: 'Sistema de Gestão' }).click();
  await expect(page.locator('#menu-sistema')).toBeVisible();
  await page.keyboard.press('Escape');

  await page.locator('.b-isa').scrollIntoViewIfNeeded();
  await expect(page.locator('.b-isa .chat-log:not(.chat-ghost) .bubble')).toHaveCount(4, { timeout: 10000 });

  await page.locator('#graficos').scrollIntoViewIfNeeded();
  await expect.poll(() => page.locator('#graficos .lc-grid line').count(), { timeout: 8000 }).toBeGreaterThan(0);
  await page.getByRole('tab', { name: 'Faturamento' }).click();
  await expect(page.locator('#graficos .lc-title')).toHaveText('Faturamento');

  await page.locator('#brazil').scrollIntoViewIfNeeded();
  await expect.poll(() => page.locator('#brazil .arc').first().evaluate((el) => el.getAnimations().length), { timeout: 8000 }).toBeGreaterThan(0);

  await page.locator('#necessidade .showcase').first().scrollIntoViewIfNeeded();
  await expect(page.locator('#necessidade .showcase').first()).toHaveClass(/in/, { timeout: 6000 });
  const img = page.locator('#necessidade .showcase img').first();
  expect(await img.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);

  console.log('erros', JSON.stringify(errors));
  console.log('pedidos externos', JSON.stringify(external.slice(0, 10)));
  expect(errors).toEqual([]);
});
