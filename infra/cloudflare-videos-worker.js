// Worker do site de homologação (teste-site, ver wrangler.jsonc): só roda para /videos/*.
// Os assets estáticos do Workers respondem 200 com o arquivo inteiro mesmo quando o navegador pede um
// pedaço (Range). O Safari do iPhone exige a resposta parcial (206) para tocar vídeo; sem ela, as
// animações do Sisloc Services ficariam só na imagem parada. Aqui o pedaço pedido é recortado do arquivo
// (os vídeos têm menos de 1 MB). Em produção (Apache/nginx) o próprio servidor já faz isso.
export default {
  async fetch(request, env) {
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
  },
};
