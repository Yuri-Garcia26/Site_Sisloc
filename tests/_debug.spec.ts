import path from 'node:path';
import { test } from '@playwright/test';

const FILE = `file:///${path.resolve('reports/sisloc-home-preview.html').replace(/\\/g, '/')}`;

for (const [name, url] of [
  ['arquivo', FILE],
  ['servidor', '/'],
]) {
  test(`estado ${name}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message.slice(0, 200)));
    page.on('console', (m) => m.type() === 'error' && errors.push('console: ' + m.text().slice(0, 200)));
    await page.goto(url);
    await page.waitForTimeout(5000);
    const state = await page.evaluate(() => ({
      ready: document.readyState,
      canvas: getComputedStyle(document.querySelector('.hero-bg canvas')!).opacity,
      webgl: !!document.createElement('canvas').getContext('webgl'),
      hydrated: !!document.querySelector('#site-header')?.getAttribute('data-scroll-header'),
      chatShown: document.querySelectorAll('.b-isa .chat-log:not(.chat-ghost) .bubble').length,
      panelKpi: document.querySelector('.hero .kpi strong')?.textContent,
    }));
    console.log(name, JSON.stringify(state), JSON.stringify(errors.slice(0, 6)));
  });
}
