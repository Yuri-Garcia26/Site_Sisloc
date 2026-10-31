import { expect, test } from '@playwright/test';
import { publishedPages } from '../content/seo';

const SITE = 'https://sisloc.com';
// Testes não podem gerar hits reais nas propriedades de produção.
const THIRD_PARTY = /googletagmanager\.com|cloudfront\.net\/js\/loader-scripts/;

test.beforeEach(async ({ page }) => {
  await page.route(THIRD_PARTY, (route) => route.abort());
});

for (const page of publishedPages) {
  test(`paridade SEO ${page.path}`, async ({ page: browser }) => {
    const response = await browser.goto(page.path);
    expect(response?.status()).toBe(200);
    expect(await browser.title()).toBe(page.title);
    await expect(browser.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      page.description,
    );
    await expect(browser.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `${SITE}${page.path}`,
    );
    await expect(browser.locator('h1')).toHaveCount(1);
    await expect(browser.locator('.btn-whatsapp-float')).toHaveCount(1);

    const schemas = await browser.locator('script[type="application/ld+json"]').allTextContents();
    expect(schemas.length).toBeGreaterThan(0);
    for (const schema of schemas) expect(() => JSON.parse(schema)).not.toThrow();
  });

  test(`sem scroll horizontal em 360px ${page.path}`, async ({ page: browser }) => {
    await browser.setViewportSize({ width: 360, height: 740 });
    await browser.goto(page.path);
    const overflow = await browser.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test('GTM instalado uma única vez', async ({ page }) => {
  await page.unroute(THIRD_PARTY);
  const requests: string[] = [];
  await page.route(/googletagmanager\.com\/gtm\.js/, (route) => {
    requests.push(route.request().url());
    return route.fulfill({ status: 200, contentType: 'text/javascript', body: '' });
  });
  const html = await (await page.request.get('/')).text();
  await page.goto('/');
  await page.waitForFunction(() => window.dataLayer?.some((item) => 'gtm.start' in item));
  expect(requests).toHaveLength(1);
  expect(requests[0]).toContain('id=GTM-W94NT27');
  expect(html.match(/<iframe[^>]*ns\.html\?id=GTM-W94NT27/g)).toHaveLength(1);
});

test('click_contact dispara no WhatsApp com o nome exato', async ({ page, context }) => {
  await context.route('https://wa.me/**', (route) => route.abort());
  await page.goto('/');
  await page.locator('.btn-whatsapp-float').click();
  const events = await page.evaluate(() =>
    (window.dataLayer ?? []).filter((item) => item.event === 'click_contact'),
  );
  expect(events).toHaveLength(1);
  expect(events[0]).toMatchObject({ channel: 'whatsapp', page_path: '/' });
});

test('UTMs ficam salvas e seguem para a LP da ISA sem trocar a origem', async ({
  page,
  context,
}) => {
  await context.route('https://lp.sisloc.com.br/**', (route) =>
    route.fulfill({ status: 200, contentType: 'text/html', body: 'ok' }),
  );
  await page.goto('/?utm_source=google&utm_campaign=teste');
  await page.waitForFunction(() => document.cookie.includes('sisloc_lt'));
  const popup = page.waitForEvent('popup');
  await page.locator('.sl-isa-bar a').click();
  const url = new URL((await popup).url());
  expect(url.searchParams.get('utm_source')).toBe('google');
  expect(url.searchParams.get('utm_campaign')).toBe('teste');
  expect(url.searchParams.get('utm_medium')).toBe('organic');
});

test('menu mobile: abre, prende foco, fecha com Esc e destrava o scroll', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/');
  await page.waitForLoadState('networkidle').catch(() => {});
  const opener = page.locator('[data-drawer-open]');
  await opener.click();
  await expect(opener).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('[data-drawer]')).toBeVisible();
  for (let i = 0; i < 12; i++) await page.keyboard.press('Tab');
  expect(await page.evaluate(() => !!document.activeElement?.closest('[data-drawer]'))).toBe(true);
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-drawer]')).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe('');
});

test('CTAs do hero: formulário e WhatsApp com rastreamento', async ({ page, context }) => {
  await context.route('https://wa.me/**', (route) => route.abort());
  await page.goto('/');
  await page.getByRole('link', { name: 'Solicite uma apresentação' }).first().click();
  await expect(page).toHaveURL(/#fale-conosco$/);
  await expect(page.locator('#fale-conosco')).toBeInViewport();
  await expect(page.locator('#formulario')).toHaveAttribute('open', '');
  await expect(page.locator('.rd-form-slot form')).toBeVisible({ timeout: 15000 });
  await page.goto('/');
  await page.locator('.sl-ctas a[data-contact-channel="whatsapp"]').click();
  const events = await page.evaluate(() =>
    (window.dataLayer ?? []).filter((item) => item.event === 'click_contact'),
  );
  expect(events[0]).toMatchObject({ channel: 'whatsapp', location: 'hero' });
});

test('formulário começa recolhido e expande no clique', async ({ page }) => {
  await page.goto('/');
  const form = page.locator('#formulario');
  await expect(form).not.toHaveAttribute('open', '');
  await expect(page.locator('.rd-form-slot')).toBeHidden();
  await form.locator('summary').click();
  await expect(page.locator('.rd-form-slot')).toBeVisible();
});

test('WhatsApp flutuante não cobre o formulário aberto no celular', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/');
  const whatsapp = page.locator('.btn-whatsapp-float');
  await expect(whatsapp).toBeVisible();
  await page.locator('#formulario summary').click();
  await expect(whatsapp).toBeHidden();
  await expect(whatsapp).toHaveCount(1);
  await page.locator('#formulario summary').click();
  await expect(whatsapp).toBeVisible();
});

test('link direto para o contato já abre o formulário', async ({ page }) => {
  await page.goto('/#fale-conosco');
  await expect(page.locator('#formulario')).toHaveAttribute('open', '');
});

test('configuração aprovada do hero', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.sl-hero__bg canvas')).toHaveCount(1);
  await expect(page.locator('.sl-beam')).toHaveCount(3);
  await expect(page.locator('.sl-grid')).toHaveCount(0);
});

test('menu desktop abre com transição e fecha com Esc', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.waitForLoadState('load');
  const panel = page.locator('#menu-solucoes');
  await page.getByRole('button', { name: 'Soluções' }).click();
  await expect(panel).toBeVisible();
  const animating = await panel.evaluate((el) => el.getAnimations().length);
  expect(animating).toBeGreaterThan(0);
  await expect(panel.getByRole('link', { name: /ISA/ })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
});

test('404 personalizado com links de saída', async ({ page }) => {
  const response = await page.goto('/nao-existe/');
  expect(response?.status()).toBe(404);
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute('content', /noindex/);
  await expect(page.locator('main a[href="/blog/"]')).toBeVisible();
});

test('arquivos de infraestrutura respondem', async ({ request }) => {
  const files = [
    '/robots.txt',
    '/sitemap_index.xml',
    '/sitemap-pages.xml',
    '/llms.txt',
    '/manifest.webmanifest',
    '/favicon.ico',
  ];
  for (const file of files) expect((await request.get(file)).status(), file).toBe(200);
});
