import { expect, test } from '@playwright/test';
import { publishedPages } from '../content/seo';

// Mesmo endereço que o build:staging grava em canonical, sitemaps e llms.txt.
const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://teste-site.yuri-garciasisloc.workers.dev';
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
    await expect(browser.locator('.btn-whatsapp-float')).toHaveCount(0);

    const schemas = await browser.locator('script[type="application/ld+json"]').allTextContents();
    expect(schemas.length).toBeGreaterThan(0);
    for (const schema of schemas) expect(() => JSON.parse(schema)).not.toThrow();
  });

  test(`sem scroll horizontal em 360 e 390px ${page.path}`, async ({ page: browser }) => {
    await browser.setViewportSize({ width: 390, height: 800 });
    await browser.goto(page.path);
    expect(
      await browser.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    ).toBeLessThanOrEqual(0);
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
  await page.locator('html[data-chrome="ready"]').waitFor({ state: 'attached' });
  await page.locator('.wa-row a').click();
  const events = await page.evaluate(() =>
    (window.dataLayer ?? []).filter((item) => item.event === 'click_contact'),
  );
  expect(events).toHaveLength(1);
  expect(events[0]).toMatchObject({ channel: 'whatsapp', page_path: '/' });
});

test('UTMs da sessão acompanham o link para a página da ISA', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/?utm_source=google&utm_campaign=teste');
  await page.waitForFunction(() => document.cookie.includes('sisloc_lt'));
  // link ISA do menu principal (a barra de novidade saiu do topo)
  await page.locator('#site-header .nav > ul > li > a[href^="/solucoes/isa/"]').click();
  await page.waitForURL('**/solucoes/isa/**');
  const url = new URL(page.url());
  expect(url.pathname).toBe('/solucoes/isa/');
  expect(url.searchParams.get('utm_source')).toBe('google');
  expect(url.searchParams.get('utm_campaign')).toBe('teste');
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
  await expect.poll(() => page.evaluate(() => document.documentElement.style.overflow)).toBe('');
});

test('CTA do hero leva ao formulário e o WhatsApp do contato é rastreado', async ({
  page,
  context,
}) => {
  await context.route('https://wa.me/**', (route) => route.abort());
  await page.goto('/');
  await page.getByRole('link', { name: 'Solicite uma apresentação' }).first().click();
  await expect(page).toHaveURL(/#contato$/);
  await expect(page.locator('#form-home-apresentacao')).toBeInViewport();
  await page.locator('.wa-row a').click();
  const events = await page.evaluate(() =>
    (window.dataLayer ?? []).filter((item) => item.event === 'click_contact'),
  );
  expect(events[0]).toMatchObject({ channel: 'whatsapp', location: 'cta_home' });
});

test('formulário da Home é o embed do RD Station e recebe as UTMs', async ({ page }) => {
  // RD fora do ar no teste: um substituto mínimo cria o formulário no lugar indicado.
  await page.route('https://d335luupugsy2.cloudfront.net/**', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'text/javascript',
      body: `window.RDStationForms = class { constructor(id) { this.id = id; }
        createForm() { document.getElementById(this.id).innerHTML =
          '<form><input name="email"></form>'; } };`,
    }),
  );
  await page.goto('/?utm_source=google&utm_medium=cpc');
  await page.waitForFunction(() => document.cookie.includes('sisloc_lt'));
  const box = page.locator('#form-home-apresentacao');
  await box.scrollIntoViewIfNeeded();
  await expect(
    box.locator('#formulario-padrao-todas-as-paginas-52b3e23cc271ebbecab5 form'),
  ).toHaveCount(1);
  await expect(box.locator('input[name="utm_source"]')).toHaveValue('google');
});

test('form_submission leva event_id, e-mail e telefone para Google Ads e Meta', async ({
  page,
}) => {
  // Substituto do RD: envia o formulário pelo XHR de conversão, como o embed real.
  await page.route('https://d335luupugsy2.cloudfront.net/**', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'text/javascript',
      body: `window.RDStationForms = class { constructor(id) { this.id = id; }
        createForm() { const box = document.getElementById(this.id);
          box.innerHTML = '<form><input type="email" name="email"><input name="personal_phone"><button>Enviar</button></form>';
          box.querySelector('form').addEventListener('submit', (e) => { e.preventDefault();
            const x = new XMLHttpRequest(); x.open('POST', 'https://api.rd.services/platform/conversions.json');
            x.send('{}'); box.innerHTML = '<p>Obrigado!</p>'; }); } };`,
    }),
  );
  await page.route('https://api.rd.services/**', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: '{}' }),
  );
  await page.goto('/?gbraid=abc123&utm_source=google');
  await page.waitForFunction(() => document.cookie.includes('sisloc_lt'));
  const box = page.locator('#form-home-apresentacao');
  await box.scrollIntoViewIfNeeded();
  await box.locator('input[name="email"]').fill('  Joao@Locadora.com.br ');
  await box.locator('input[name="personal_phone"]').fill('(11) 98765-4321');
  await box.locator('button').click();
  await expect(box.getByText('Obrigado!')).toBeVisible();
  // O evento sai na resposta do XHR de conversão, depois da mensagem de obrigado.
  const formEvents = () =>
    page.evaluate(() =>
      (window.dataLayer ?? []).filter((item) => item.event === 'form_submission'),
    );
  await expect.poll(async () => (await formEvents()).length).toBe(1);
  const events = await formEvents();
  expect(events[0]).toMatchObject({
    form_id: 'form-home-apresentacao',
    user_data: { email: 'joao@locadora.com.br', phone_number: '+5511987654321' },
    gbraid: 'abc123',
    utm_source: 'google',
  });
  expect(events[0].event_id).toMatch(/^[\w-]{16,}$/);
});

test('sem botão flutuante do WhatsApp, só o chat do AZpost', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.btn-whatsapp-float')).toHaveCount(0);
  expect(
    await page.evaluate(() => (window as unknown as { chatwootSettings: object }).chatwootSettings),
  ).toMatchObject({ position: 'right' });
  await expect(page.locator('.wa-row .num')).toHaveCount(0);
});

test('mapa: logo na sede e selos que surgem nas capitais', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#brazil .hq-logo')).toHaveCount(1);
  const logos = page.locator('#brazil .city-logo');
  await expect(logos).toHaveCount(26);
  await expect(page.locator('#brazil .arc')).toHaveCount(26);
  await page.locator('#brazil').scrollIntoViewIfNeeded();
  await expect
    .poll(() => logos.first().evaluate((el) => el.getAnimations().length))
    .toBeGreaterThan(0);
  await expect.poll(() => logos.last().evaluate((el) => getComputedStyle(el).opacity)).toBe('0');
  await expect
    .poll(() => logos.first().evaluate((el) => Number(getComputedStyle(el).opacity)), {
      timeout: 6000,
    })
    .toBe(1);
});

test('logo da Sisloc no núcleo do ecossistema', async ({ page }) => {
  await page.goto('/');
  const logo = page.locator('.eco-nucleo img[alt="Sisloc"]:visible');
  await expect(logo).toHaveCount(1);
  await logo.scrollIntoViewIfNeeded();
  await expect
    .poll(() => logo.evaluate((el) => (el as HTMLImageElement).naturalWidth))
    .toBeGreaterThan(0);
});

test('chip da ISA usa o avatar oficial', async ({ page }) => {
  await page.goto('/');
  const avatar = page.locator('.isa-chip .isa-avatar');
  await expect(avatar).toHaveCount(1);
  await expect
    .poll(() => avatar.evaluate((el) => (el as HTMLImageElement).naturalWidth))
    .toBeGreaterThan(0);
  await expect(page.locator('.isa-chip .orb-s')).toHaveCount(0);
});

test('sem a barra de novidade da ISA no topo das páginas', async ({ page }) => {
  for (const path of [
    '/',
    '/sobre-nos/',
    '/solucoes/sisloc-sistema-de-gestao/',
    '/solucoes/isa/',
  ]) {
    const html = await (await page.request.get(path)).text();
    expect(html, path).not.toContain('isa-bar');
  }
  await page.goto('/');
  await expect(page.locator('.isa-bar')).toHaveCount(0);
});

test('header fica claro sobre o hero escuro até rolar', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/solucoes/isa/');
  const header = page.locator('#site-header');
  await expect(header).toHaveClass(/on-dark/);
  await expect(header).not.toHaveClass(/scrolled/);
  await expect(page.locator('.logo-light')).toBeVisible();
  await expect(page.locator('.logo-color')).toBeHidden();
  const color = () =>
    page
      .locator('.nav button')
      .first()
      .evaluate((el) => getComputedStyle(el).color);
  expect(await color()).toBe('rgb(243, 239, 238)');
  await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }));
  await expect(header).toHaveClass(/scrolled/);
  await expect(page.locator('.logo-color')).toBeVisible();
  await expect(page.locator('.logo-light')).toBeHidden();
  await page.goto('/');
  await expect(page.locator('#site-header')).not.toHaveClass(/on-dark/);
});

test('ISA: form-isa-01 é o embed do RD Station e recebe as UTMs', async ({ page }) => {
  await page.route('https://d335luupugsy2.cloudfront.net/**', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'text/javascript',
      body: `window.RDStationForms = class { constructor(id) { this.id = id; }
        createForm() { document.getElementById(this.id).innerHTML =
          '<form><input name="email"></form>'; } };`,
    }),
  );
  await page.goto('/solucoes/isa/?utm_source=google');
  await page.waitForFunction(() => document.cookie.includes('sisloc_lt'));
  const box = page.locator('#form-isa-01');
  await expect(box).toHaveCount(1);
  await box.scrollIntoViewIfNeeded();
  await expect(
    box.locator('#formulario-padrao-todas-as-paginas-52b3e23cc271ebbecab5 form'),
  ).toHaveCount(1);
  await expect(box.locator('input[name="utm_source"]')).toHaveValue('google');
});

test('ISA: sem barra lateral, WhatsApp no contato e links internos', async ({
  page,
  request,
  context,
}) => {
  await context.route('https://wa.me/**', (route) => route.abort());
  await page.goto('/solucoes/isa/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('.btn-whatsapp-float')).toHaveCount(0);
  await page.locator('#contato .wa-row a').click();
  const events = await page.evaluate(() =>
    (window.dataLayer ?? []).filter((item) => item.event === 'click_contact'),
  );
  expect(events[0]).toMatchObject({
    channel: 'whatsapp',
    location: 'cta_isa',
    page_path: '/solucoes/isa/',
  });
  expect(await (await request.get('/llms.txt')).text()).toContain(`${SITE}/solucoes/isa/`);
  const hrefs = await page
    .locator('main a[href^="/"]')
    .evaluateAll((els) => els.map((el) => el.getAttribute('href')!.split('#')[0]).filter(Boolean));
  for (const href of hrefs) expect(href.endsWith('/'), href).toBe(true);
});

test('mapa mantém todos os pontos em um traço único', async ({ page }) => {
  await page.goto('/');
  const path = await page.locator('#brazil .d-base').getAttribute('d');
  const fixed = path!.match(/M/g)!.length;
  const hot = await page.locator('#brazil .d.hot').count();
  expect(fixed + hot).toBe(973);
  expect(hot).toBeGreaterThan(50);
});

test('núcleo do ecossistema troca o destaque sozinho e ao passar o mouse', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const nucleo = page.locator('.eco-nucleo');
  await nucleo.scrollIntoViewIfNeeded();
  const pills = nucleo.locator('button:visible');
  await expect(pills).toHaveCount(9);
  const on = nucleo.locator('button[aria-pressed="true"]:visible');
  const first = await on.textContent();
  await expect(on).not.toHaveText(first!, { timeout: 4000 });
  await nucleo.getByRole('button', { name: 'Sisloc Services' }).first().hover();
  await expect(on).toHaveText('Sisloc Services');
  await expect(
    nucleo.getByText('Apps de checklist, rotas, remessa e devolução').first(),
  ).toBeVisible();
});

test('cards ERP, Gestão Estratégica e Rotas animam; os demais seguem iguais', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('#graficos')).toHaveCount(0);
  await expect(page.locator('#solucoes .sx-card')).toHaveCount(3);
  await expect(page.locator('#solucoes .bento > .card')).toHaveCount(3);
  const erp = page.locator('#sx-erp');
  await erp.scrollIntoViewIfNeeded();
  await expect(erp.getByText('Contrato de locação')).toBeVisible();
  await expect(erp.getByText('Sisloc em ação')).toBeVisible({ timeout: 9000 });
  // a linha do tempo avança sozinha: contrato → Sisloc → entrega na obra (≈ 12 s até concluir)
  await expect(erp.getByText('Checklist de entrega')).toBeVisible({ timeout: 15000 });
  await expect(erp.getByText('Entrega concluída')).toBeVisible({ timeout: 15000 });
  await expect(erp.locator('a[href="/solucoes/sisloc-sistema-de-gestao/"]')).toHaveCount(1);
  const ge = page.locator('#sx-ge');
  await ge.scrollIntoViewIfNeeded();
  await expect(page.locator('#sx-geAp')).toHaveText('16', { timeout: 4000 });
  const rt = page.locator('#sx-rt');
  await rt.scrollIntoViewIfNeeded();
  await expect(page.locator('#sx-etaV')).toHaveText('Chegou', { timeout: 9000 });
  const box = await page.locator('#sx-map').boundingBox();
  const dot = await page.locator('#sx-tDot').boundingBox();
  expect(dot!.x).toBeGreaterThan(box!.x - 20);
  expect(dot!.x).toBeLessThan(box!.x + box!.width);
});

test('demo da ISA não duplica mensagens ao trocar de situação', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('/solucoes/isa/');
  await page.locator('#demo').scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);
  for (const step of [1, 2, 1, 3, 1]) {
    await page.locator(`#st-${step}`).click();
    await page.waitForTimeout(500);
  }
  await page.waitForTimeout(1800);
  await expect(page.locator('.chat-body .msg-u')).toHaveCount(1);
  await expect(page.locator('.chat-body .msg-i')).toHaveCount(1);
});

test('menu suspenso legível sobre o hero escuro da ISA', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/solucoes/isa/');
  await page.getByRole('button', { name: 'Soluções' }).click();
  const link = page.locator('#menu-solucoes a').first();
  await expect(link).toBeVisible();
  expect(await link.evaluate((el) => getComputedStyle(el).color)).toBe('rgb(26, 29, 38)');
});

test('menu Soluções reúne ERP Sisloc e Locsis, sem Sistema de Gestão nem Academy', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Sistema de Gestão' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Soluções' }).click();
  const links = page.locator('#menu-solucoes a');
  await expect(links).toHaveCount(6);
  await expect(links.nth(0)).toHaveAttribute('href', '/solucoes/sisloc-sistema-de-gestao/');
  await expect(links.nth(0)).toContainText('ERP Sisloc');
  await expect(links.nth(1)).toHaveAttribute('href', 'https://locsis.com/');
  await expect(links.nth(1)).toHaveAttribute('target', '_blank');
  await expect(links.filter({ hasText: 'Academy' })).toHaveCount(0);
  await expect(links.locator('small')).toHaveCount(6);
});

test('fotos novas com o layout de destaque', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#necessidade .showcase')).toHaveCount(2);
  await expect(page.locator('#necessidade .hud')).toHaveCount(0);
  await page.goto('/solucoes/isa/');
  await expect(page.locator('.routine-sec .scene-box')).toHaveCount(1);
});

test('FAQ começa com todas as perguntas fechadas', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#faq details')).toHaveCount(2);
  await expect(page.locator('#faq details[open]')).toHaveCount(0);
  await page.locator('#faq summary').first().click();
  await expect(page.locator('#faq details[open]')).toHaveCount(1);
});

test('conversa da ISA na Home com o visual do WhatsApp', async ({ page }) => {
  await page.goto('/');
  const card = page.locator('.b-isa');
  await card.scrollIntoViewIfNeeded();
  await expect(card.locator('.chat-wa-head')).toContainText('ISA · Sisloc');
  await expect(card.locator('.chat-log:not(.chat-ghost) .bubble.isa').first()).toBeVisible({
    timeout: 8000,
  });
  expect(
    await card
      .locator('.bubble.me')
      .first()
      .evaluate((el) => getComputedStyle(el).backgroundColor),
  ).toBe('rgb(217, 253, 211)');
  expect(
    await card
      .locator('.bubble.isa')
      .first()
      .evaluate((el) => getComputedStyle(el).backgroundColor),
  ).toBe('rgb(255, 255, 255)');
});

test('card da ISA na Home não muda de altura durante a conversa', async ({ page }) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const card = page.locator('.b-isa');
    await card.scrollIntoViewIfNeeded();
    const before = (await card.boundingBox())!.height;
    await expect(card.locator('.chat-log:not(.chat-ghost) .bubble')).toHaveCount(4, {
      timeout: 9000,
    });
    expect((await card.boundingBox())!.height, `largura ${width}`).toBe(before);
  }
});

test('ISA v2: três ISAs no destaque, sincronizadas com o WhatsApp do hero', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/solucoes/isa/');
  const bars = page.getByRole('tablist', { name: 'Escolha uma ISA' }).getByRole('tab');
  await expect(bars).toHaveCount(3);
  const names = ['ISA Assistente de Vendas', 'ISA Analista de Dados', 'ISA Avisa'];
  for (const [i, name] of names.entries()) {
    await bars.and(page.getByRole('tab', { name, exact: true })).click();
    await expect(bars.nth(i)).toHaveAttribute('aria-selected', 'true');
  }
  await expect(page.locator('.ihero .wa')).toHaveCount(1);
  await expect(page.locator('#familia .fam')).toHaveCount(3);
  await expect(page.locator('#demo .phone')).toHaveCount(1);
});

test('cinza da marca como fundo escuro na Home e na ISA', async ({ page }) => {
  const navy = () =>
    page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--navy').trim(),
    );
  await page.goto('/');
  expect(await navy()).toBe('#322b2a');
  await page.goto('/solucoes/isa/');
  expect(await navy()).toBe('#322b2a');
});

test('ISA v2: demonstração continua no estilo WhatsApp', async ({ page }) => {
  await page.goto('/solucoes/isa/');
  const head = page.locator('#demo .chat-head');
  expect(await head.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(
    'rgb(0, 128, 105)',
  );
  await page.locator('#demo').scrollIntoViewIfNeeded();
  await expect(page.locator('#demo .chat-body .msg-u')).toHaveCount(1, { timeout: 6000 });
  expect(
    await page
      .locator('#demo .chat-body .msg-u')
      .evaluate((el) => getComputedStyle(el).backgroundColor),
  ).toBe('rgb(217, 253, 211)');
});

test('ISA: clicar em cada ISA abre os exemplos dela no WhatsApp', async ({ page }) => {
  await page.goto('/solucoes/isa/');
  const names = ['ISA · Assistente de Vendas', 'ISA · Analista de Dados', 'ISA Avisa'];
  // a Assistente de Vendas abre com "Criação de proposta" e tem 5 exemplos; as outras, 4
  const steps = [5, 4, 4];
  await expect(page.locator('#fam-0')).toHaveAttribute('aria-selected', 'true');
  for (const [i, name] of names.entries()) {
    await page.locator(`#fam-${i}`).click();
    await expect(page.locator(`#fam-${i}`)).toHaveAttribute('aria-selected', 'true');
    const demo = page.locator('#demo');
    await expect(demo.locator('.phone')).toHaveCount(1);
    await expect(demo.locator('.chat-head b')).toHaveText(name);
    await expect(demo.locator('.step')).toHaveCount(steps[i]);
    await demo.scrollIntoViewIfNeeded();
    await expect(demo.locator('.chat-body > *').first()).toBeVisible({ timeout: 6000 });
  }
  await expect(page.locator('.ihero .breadcrumb')).toHaveCount(0);
  await expect(page.locator('.ihero h1 .w-ia')).toHaveText('IA');
  await expect(page.locator('.nameplate .np-k')).toHaveCount(0);
});

test('logos oficiais em SVG no header e no footer', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#site-header .logo img').first()).toHaveAttribute('src', /sisloc.svg/);
  await expect(page.locator('#site-footer img').first()).toHaveAttribute(
    'src',
    /sisloc-branco.svg/,
  );
  const loaded = await page
    .locator('#site-header .logo img')
    .first()
    .evaluate((el) => (el as HTMLImageElement).naturalWidth);
  expect(loaded).toBeGreaterThan(0);
});

test('ISA: cena do escritório mostra os cards de uma ISA por vez', async ({ page }) => {
  await page.goto('/solucoes/isa/');
  const scene = page.locator('.routine-sec .scene-box');
  await scene.scrollIntoViewIfNeeded();
  await expect(scene.locator('.sc.in[data-g="0"]').first()).toBeVisible({ timeout: 5000 });
  await expect(scene.locator('.sc.in[data-g="1"]')).toHaveCount(0);
  await page.locator('.scene-tabs button[data-s="2"]').click();
  await expect(scene.locator('.sc.in[data-g="2"]').first()).toBeVisible({ timeout: 5000 });
  await expect(page.locator('.routine-sec .swap')).toHaveCount(4);
});

test('configuração aprovada do hero', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-bg canvas')).toHaveCount(1);
  await expect(page.locator('.cta-bg canvas')).toHaveCount(1);
  await expect(page.locator('.beam')).toHaveCount(3);
  await expect(page.locator('.grid-dots')).toHaveCount(0);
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

test('página do ERP: abas de módulos, fluxo da locação e formulário no fim', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/solucoes/sisloc-sistema-de-gestao/#modulos-gerenciais');
  // a âncora do menu abre a aba certa
  await expect(page.getByRole('tab', { name: 'Gerencial, vendas e serviços' })).toHaveAttribute(
    'aria-selected',
    'true',
  );
  await expect(page.getByRole('heading', { name: 'Locação', level: 3 })).toBeVisible();
  await page.getByRole('tab', { name: 'Financeiro e administrativo' }).click();
  await expect(page.getByRole('heading', { name: 'Fiscal', level: 3 })).toBeVisible();
  // fluxo: clicar numa etapa mostra o módulo dela
  const flow = page.getByRole('button', { name: /Remessa/ });
  await flow.scrollIntoViewIfNeeded();
  await flow.click();
  await expect(flow).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('Entrega programada e acompanhada até a obra.')).toBeVisible();
  // sem moldura de navegador e sem as seções da Home
  await expect(page.getByText('sisloc.com · ERP')).toHaveCount(0);
  await expect(page.getByText('O que dizem nossos clientes')).toHaveCount(0);
  // formulário RD no fim, com id próprio
  await expect(page.locator('#contato #form-erp-apresentacao')).toHaveCount(1);
  const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(schemas.some((t) => t.includes('"FAQPage"'))).toBe(true);
});

test('Sisloc Academy no menu principal, antes do Blog, com o link externo', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const labels = await page.locator('.nav a').allTextContents();
  const academy = labels.findIndex((t) => t.trim() === 'Sisloc Academy');
  expect(academy).toBeGreaterThan(-1);
  expect(academy).toBeLessThan(labels.findIndex((t) => t.trim() === 'Blog'));
  await expect(page.locator('.nav a', { hasText: 'Sisloc Academy' })).toHaveAttribute(
    'href',
    'https://sislocacademy.com.br/',
  );
});

for (const [path, formId] of [
  ['/solucoes/forca-de-vendas/', 'form-fv-apresentacao'],
  ['/solucoes/gestao-estrategica/', 'form-ge-apresentacao'],
  ['/solucoes/sisloc-services/', 'form-services-apresentacao'],
] as const) {
  test(`${path}: formulário RD no contato e link para o ERP`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator(`#contato #${formId}`)).toHaveCount(1);
    await expect(page.locator('a[href="/solucoes/sisloc-sistema-de-gestao/"].btn')).toHaveCount(1);
  });
}

test('Services mantém as âncoras dos 5 módulos', async ({ page }) => {
  await page.goto('/solucoes/sisloc-services/');
  for (const id of ['checklist', 'rotas', 'manutencao', 'diaria', 'devolucao']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
    await expect(page.locator(`#modulos a[href="#${id}"]`)).toHaveCount(1);
  }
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

test('homologação: noindex, nofollow em todas as páginas, sem bloquear o rastreio', async ({
  page,
  request,
}) => {
  for (const p of publishedPages) {
    await page.goto(p.path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow',
    );
  }
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toMatch(/Allow: \//);
  expect(robots).not.toMatch(/Disallow: \/\s*$/m);
  expect(robots).toContain(`Sitemap: ${SITE}/sitemap_index.xml`);
});

test('ISA: primeiro exemplo da Assistente de Vendas é a criação de proposta', async ({ page }) => {
  await page.goto('/solucoes/isa/');
  await expect(page.locator('#demo .step h4').first()).toHaveText('Criação de proposta');
  await expect(page.locator('.pnode')).toHaveCount(3);
  await expect(page.locator('#cta-title + p')).toHaveCount(0);
  await expect(page.locator('.integr .flow-node')).toHaveCount(3);
  await expect(page.locator('.integr').getByText('Sisloc Services')).toHaveCount(0);
});

test('Services: animações do marketing com fundo transparente tocam no lugar das imagens', async ({
  page,
}) => {
  await page.goto('/solucoes/sisloc-services/');
  const nomes = [
    'services-celulares',
    'services-modulos',
    'services-checklist-chamadas',
    'services-manutencao',
    'services-rotas',
    'services-diaria',
    'services-devolucao',
  ];
  const videos = page.locator('video[role="img"]');
  await expect(videos).toHaveCount(nomes.length);
  const srcs = await videos.locator('source').evaluateAll((els) =>
    els.map((e) => e.getAttribute('src')),
  );
  expect([...srcs].sort()).toEqual(nomes.map((n) => `/videos/${n}.webm`).sort());
  for (let i = 0; i < nomes.length; i++) {
    const v = videos.nth(i);
    await v.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await expect.poll(() => v.evaluate((el: HTMLVideoElement) => el.currentTime > 0)).toBe(true);
  }
  // imagem do último quadro (sem vídeo) e versão do Safari (transparência por canvas)
  for (const nome of nomes) {
    expect((await page.request.get(`/videos/${nome}.webp`)).ok()).toBe(true);
    expect((await page.request.get(`/videos/${nome}.alpha.mp4`)).ok()).toBe(true);
  }
});

test('Cursos: "Saiba mais" abre a janela do curso, fecha com Esc e no fundo, e devolve a rolagem', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/universidade_corporativa/cursos/');
  const botoes = page.getByRole('button', { name: /Saiba mais/ });
  expect(await botoes.count()).toBeGreaterThan(0);
  const janela = page.locator('dialog#curso-1');
  // os tópicos ficam no HTML mesmo com a janela fechada (o Google lê)
  expect(await janela.locator('li').count()).toBeGreaterThan(0);
  await botoes.first().click();
  await expect(janela).toBeVisible();
  const caixa = await janela.boundingBox();
  // centralizada na tela, mesmo dentro do card com efeito 3D
  expect(Math.abs(caixa!.x + caixa!.width / 2 - 720)).toBeLessThan(40);
  expect(caixa!.y).toBeGreaterThanOrEqual(0);
  expect(caixa!.y + caixa!.height).toBeLessThanOrEqual(900);
  await expect(janela.getByRole('link', { name: /Solicitar inscrição/ })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe('hidden');
  await page.keyboard.press('Escape');
  await expect(janela).toBeHidden();
  await expect.poll(() => page.evaluate(() => document.documentElement.style.overflow)).toBe('');
  // clique no fundo escurecido também fecha
  await botoes.first().click();
  await expect(janela).toBeVisible();
  await page.mouse.click(10, 10);
  await expect(janela).toBeHidden();
  await expect.poll(() => page.evaluate(() => document.documentElement.style.overflow)).toBe('');
});
