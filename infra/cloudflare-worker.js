// Worker do sisloc.com no Cloudflare (o mesmo arquivo serve a homologação; ver wrangler.jsonc e
// wrangler.producao.jsonc). Junta o roteamento do marketing com o que o site novo precisa.
//
// Como as requisições chegam aqui:
// - Os arquivos do site novo (páginas, imagens, /isa/*.webp etc.) são entregues direto pelo Cloudflare,
//   ANTES do Worker. Só chega aqui o que não é arquivo do site novo, mais /videos/* (run_worker_first).
// - Em produção o Worker fica numa Route (sisloc.com/*) e o DNS do sisloc.com continua apontando para a
//   TurboCloud com o proxy ligado: o fetch(request) dos caminhos antigos vai para a TurboCloud (blog, EAD,
//   páginas antigas). Não usar "Custom Domain": sem servidor por trás, esses caminhos parariam de funcionar.
// - Fora do sisloc.com (workers.dev de teste) não há TurboCloud por trás: os caminhos antigos são
//   redirecionados para o sisloc.com e nada é indexado.

const OFICIAL = 'sisloc.com';

// Caminhos que continuam na TurboCloud (lista do marketing + o que o WordPress precisa para funcionar).
const LEGACY_PREFIXES = [
  '/.well-known',
  '/blog',
  '/ead',
  '/calculadora',
  '/comunicados',
  '/indicacao',
  '/inscricao',
  '/instalador',
  '/isa', // página antiga; as imagens /isa/*.webp do site novo são entregues antes de chegar aqui
  '/novidade',
  '/novidades',
  '/novidadesdaversao',
  '/saibamais',
  '/sisloc',
  '/uc',
  '/ucgc',
  '/webinar',
  '/afiliados',
  '/arquivos',
  '/bancos_e_carteiras',
  // acrescentados: arquivos do próprio WordPress (a Universidade Corporativa já está no site novo)
  '/wp-content',
  '/wp-includes',
  '/wp-admin',
  '/wp-json',
  '/wp-login.php',
  '/wp-cron.php',
  '/xmlrpc.php',
];

// Redirecionamentos permanentes (301).
const REDIRECTS = [
  // regra que estava no .htaccess: central de ajuda no Document360
  {
    test: (p) => p === '/ajuda' || p.startsWith('/ajuda/'),
    to: 'https://docs.sislocacademy.com.br/',
  },
  // sitemaps antigos do WordPress apontam para o sitemap do site novo
  { test: (p) => p === '/sitemap.xml' || p === '/page-sitemap.xml', to: '/sitemap_index.xml' },
];

const isLegacy = (path) =>
  LEGACY_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.toLowerCase();
    const oficial = url.hostname === OFICIAL;

    // www.sisloc.com → sisloc.com
    if (url.hostname === `www.${OFICIAL}`) {
      url.hostname = OFICIAL;
      return Response.redirect(url.toString(), 301);
    }

    if (path.startsWith('/videos/')) return naoIndexar(await video(request, env), oficial);

    for (const r of REDIRECTS) {
      if (r.test(path)) return Response.redirect(new URL(r.to, url).toString(), 301);
    }

    if (isLegacy(path)) {
      // produção: TurboCloud responde (a URL do visitante continua sisloc.com)
      if (oficial) return fetch(request);
      // teste: não há TurboCloud por trás deste endereço
      return Response.redirect(`https://${OFICIAL}${url.pathname}${url.search}`, 302);
    }

    // site novo; o que não existe mostra a página 404 do site (com status 404). O "not_found_handling"
    // dos assets fica desligado de propósito: ligado, o Cloudflare responderia o 404 sozinho, sem passar
    // por este Worker, e os caminhos antigos acima nunca chegariam aqui.
    let res = await env.ASSETS.fetch(request);
    if (res.status === 404) {
      const pagina = await env.ASSETS.fetch(new URL('/404.html', url));
      res = new Response(pagina.body, { status: 404, headers: pagina.headers });
    }
    return naoIndexar(res, oficial);
  },
};
export default worker;

// Fora do domínio oficial (workers.dev), nunca indexar o que passa pelo Worker (as páginas estáticas
// recebem o noindex pelo _headers, ver scripts/postbuild.mjs): o build de produção também é publicado lá
// para conferência antes da virada.
function naoIndexar(res, oficial) {
  if (oficial) return res;
  const h = new Headers(res.headers);
  h.set('X-Robots-Tag', 'noindex, nofollow');
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
}

// Os assets do Cloudflare respondem 200 com o arquivo inteiro mesmo quando o navegador pede um pedaço
// (Range). O Safari do iPhone exige a resposta parcial (206) para tocar vídeo; sem ela, as animações do
// Sisloc Services ficariam só na imagem parada. Aqui o pedaço pedido é recortado do arquivo (os vídeos
// têm menos de 1 MB).
async function video(request, env) {
  const res = await env.ASSETS.fetch(request);
  const range = request.headers.get('Range');
  const m = range && /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  if (res.status !== 200 || !m || (m[1] === '' && m[2] === '')) {
    const h = new Headers(res.headers);
    h.set('Accept-Ranges', 'bytes');
    return new Response(res.body, { status: res.status, headers: h });
  }
  const buf = await res.arrayBuffer();
  const size = buf.byteLength;
  let start;
  let end;
  if (m[1] === '') {
    start = Math.max(0, size - Number(m[2]));
    end = size - 1;
  } else {
    start = Number(m[1]);
    end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1);
  }
  if (start > end || start >= size) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  }
  const h = new Headers(res.headers);
  h.set('Accept-Ranges', 'bytes');
  h.set('Content-Range', `bytes ${start}-${end}/${size}`);
  h.set('Content-Length', String(end - start + 1));
  h.delete('Content-Encoding');
  return new Response(buf.slice(start, end + 1), { status: 206, headers: h });
}
