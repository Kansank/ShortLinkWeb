import { createServer } from 'node:http';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getTree, recordProductClick, safeKey } from './lib/sheets.js';
import { verifySignature, replyMessage } from './lib/line.js';

const root = dirname(fileURLToPath(import.meta.url));
const envFile = join(root, '.env');
if (existsSync(envFile)) process.loadEnvFile(envFile);
const publicDir = join(root, 'public');
const port = Number(process.env.PORT || 3000);

function send(res, status, body, type = 'application/json; charset=utf-8') {
  res.writeHead(status, { 'content-type': type });
  res.end(body);
}

function readRawBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', chunk => { data += chunk; });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

const mime = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp',
};

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  try {
    if (req.method === 'GET' && url.pathname === '/api/tree') {
      return send(res, 200, JSON.stringify(await getTree()));
    }

    const goKey = url.pathname.match(/^\/go\/([a-zA-Z0-9_-]+)$/)?.[1];
    if (req.method === 'GET' && goKey && safeKey(goKey)) {
      const destination = await recordProductClick(goKey);
      if (!destination) return send(res, 404, 'ไม่พบสินค้านี้', 'text/plain');
      res.writeHead(302, { location: destination, 'cache-control': 'no-store' });
      return res.end();
    }

    if (req.method === 'POST' && url.pathname === '/api/webhook') {
      const raw = await readRawBody(req);
      if (!verifySignature(raw, req.headers['x-line-signature'], process.env.LINE_CHANNEL_SECRET)) {
        return send(res, 401, 'invalid signature', 'text/plain');
      }
      const body = JSON.parse(raw || '{}');
      const liffUrl = process.env.LIFF_ID ? `https://liff.line.me/${process.env.LIFF_ID}` : null;
      const greeting = liffUrl ? `สวัสดีครับ 🌿 แตะลิงก์นี้เพื่อเช็คอาการต้นเกรวิเลีย: ${liffUrl}` : 'สวัสดีครับ 🌿 ระบบกำลังเตรียมพร้อม';
      await Promise.all((body.events || []).map(event => event.replyToken ? replyMessage(event.replyToken, [{ type: 'text', text: greeting }]).catch(console.error) : null));
      return send(res, 200, '', 'text/plain');
    }

    const requested = url.pathname === '/' ? '/index.html' : url.pathname;
    const target = normalize(join(publicDir, requested));
    if (!target.startsWith(publicDir)) return send(res, 403, 'Forbidden', 'text/plain');
    const content = await readFile(target);
    return send(res, 200, content, mime[extname(target)] || 'application/octet-stream');
  } catch (error) {
    if (error.code === 'ENOENT') return send(res, 404, 'Not found', 'text/plain');
    console.error(error);
    return send(res, 500, JSON.stringify({ error: error.message || 'เกิดข้อผิดพลาด' }));
  }
});

server.listen(port, () => console.log(`Grevillea doctor: http://localhost:${port}`));
