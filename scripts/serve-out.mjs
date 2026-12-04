// Servidor mínimo do out/ para testes: reproduz a barra final e o 404 do servidor real.
import { createReadStream, existsSync, statSync } from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createGzip } from 'node:zlib';

const ROOT = path.resolve('out');
const PORT = Number(process.env.PORT ?? 4173);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.webm': 'video/webm',
  '.mp4': 'video/mp4',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};

http
  .createServer((req, res) => {
    const { pathname } = new URL(req.url, 'http://localhost');
    let file = path.join(ROOT, decodeURIComponent(pathname));
    if (!file.startsWith(ROOT)) file = path.join(ROOT, '404.html');

    if (existsSync(file) && statSync(file).isDirectory()) {
      if (!pathname.endsWith('/')) {
        res.writeHead(301, { Location: `${pathname}/` }).end();
        return;
      }
      file = path.join(file, 'index.html');
    }
    const found = existsSync(file);
    const target = found ? file : path.join(ROOT, '404.html');
    const type = TYPES[path.extname(target)] ?? 'application/octet-stream';
    const compress = /text|javascript|xml|json/.test(type);
    res.writeHead(found ? 200 : 404, {
      'Content-Type': type,
      ...(compress ? { 'Content-Encoding': 'gzip' } : {}),
    });
    const stream = createReadStream(target);
    (compress ? stream.pipe(createGzip()) : stream).pipe(res);
  })
  .listen(PORT, () => console.log(`out/ em http://localhost:${PORT}`));
