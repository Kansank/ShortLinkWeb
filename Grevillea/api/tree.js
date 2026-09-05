import { getTree } from '../lib/sheets.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') { res.setHeader('allow', 'GET'); return res.status(405).end(); }
  try {
    res.setHeader('cache-control', 'public, max-age=30');
    return res.status(200).json(await getTree());
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: error.message || 'โหลดข้อมูลไม่สำเร็จ' });
  }
}
