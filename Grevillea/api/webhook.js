import { verifySignature, replyMessage } from '../lib/line.js';

export const config = { api: { bodyParser: false } };

function readRawBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', chunk => { data += chunk; });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('allow', 'POST'); return res.status(405).end(); }

  const raw = await readRawBody(req);
  if (!verifySignature(raw, req.headers['x-line-signature'], process.env.LINE_CHANNEL_SECRET)) {
    return res.status(401).send('invalid signature');
  }

  let body;
  try { body = JSON.parse(raw || '{}'); } catch { return res.status(400).send('bad request'); }

  const liffId = process.env.LIFF_ID;
  const liffUrl = liffId ? `https://liff.line.me/${liffId}` : null;
  const greeting = liffUrl
    ? `สวัสดีครับ 🌿 แตะลิงก์นี้เพื่อเช็คอาการต้นเกรวิเลีย: ${liffUrl}`
    : 'สวัสดีครับ 🌿 ระบบเช็คอาการกำลังเตรียมพร้อม กลับมาใหม่เร็วๆ นี้ครับ';

  // MVP: every follow/text event just points the user at the LIFF diagnosis flow.
  // The actual decision tree lives in the LIFF app, not in chat turns.
  await Promise.all((body.events || []).map(async event => {
    try {
      if (event.replyToken && (event.type === 'follow' || event.type === 'message')) {
        await replyMessage(event.replyToken, [{ type: 'text', text: greeting }]);
      }
    } catch (error) {
      console.error(error);
    }
  }));

  return res.status(200).end();
}
