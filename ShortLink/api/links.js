import { createLink, deleteLink, listLinks, safeCode, validUrl } from '../lib/sheets.js';
import { requireAdmin } from '../lib/auth.js';

export default async function handler(req, res) {
  try {
    if (!requireAdmin(req, res)) return;
    if (req.method === 'GET') return res.status(200).json(await listLinks());
    if (req.method === 'DELETE') {
      const code = typeof req.query.code === 'string' ? req.query.code : '';
      if (!safeCode(code)) return res.status(400).json({ error: 'รหัสลิงก์ไม่ถูกต้อง' });
      return (await deleteLink(code)) ? res.status(204).end() : res.status(404).json({ error: 'ไม่พบลิงก์' });
    }
    if (req.method !== 'POST') { res.setHeader('allow', 'GET, POST, DELETE'); return res.status(405).json({ error: 'Method not allowed' }); }
    const input = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    if (!validUrl(input.url)) return res.status(400).json({ error: 'กรุณาใส่ URL ที่ขึ้นต้นด้วย http:// หรือ https://' });
    if (input.code && !safeCode(input.code.trim())) return res.status(400).json({ error: 'รหัสใช้ได้เฉพาะ a-z, 0-9, - และ _ ความยาว 3–32 ตัว' });
    return res.status(201).json(await createLink(input));
  } catch (error) {
    console.error(error);
    return res.status(error.status || 500).json({ error: error.message || 'เกิดข้อผิดพลาด' });
  }
}
