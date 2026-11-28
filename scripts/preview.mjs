import http from 'node:http';
import { gzipSync } from 'node:zlib';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
const root = path.resolve('dist');
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
};
http
  .createServer(async (req, res) => {
    let pathname;
    try {
      pathname = decodeURIComponent(
        new URL(req.url, 'http://localhost').pathname,
      );
    } catch {
      res.writeHead(400).end();
      return;
    }
    let file = path.resolve(root, '.' + pathname);
    if (file !== root && !file.startsWith(root + path.sep)) {
      res.writeHead(403).end();
      return;
    }
    let status = 200;
    try {
      if ((await stat(file)).isDirectory())
        file = path.join(file, 'index.html');
      await stat(file);
    } catch {
      file = path.join(root, '404.html');
      status = 404;
    }
    try {
      const bytes = await readFile(file);
      const compress =
        /\.(html|css|js|xml|txt)$/.test(file) &&
        req.headers['accept-encoding']?.includes('gzip');
      res.writeHead(status, {
        ...(compress
          ? { 'Content-Encoding': 'gzip', Vary: 'Accept-Encoding' }
          : {}),
        'Cache-Control': /\.(avif|webp|woff2|jpg)$/.test(file)
          ? 'public, max-age=3600'
          : 'no-cache',
        'Content-Type': mime[path.extname(file)] ?? 'application/octet-stream',
        'X-Robots-Tag': 'noindex, nofollow',
        'Content-Security-Policy':
          "default-src 'none'; style-src 'self'; font-src 'self'; img-src 'self'; media-src 'self'; script-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
      });
      res.end(compress ? gzipSync(bytes) : bytes);
    } catch {
      res.writeHead(500).end();
    }
  })
  .listen(4321, '127.0.0.1', () => console.log('Local: http://localhost:4321'));
