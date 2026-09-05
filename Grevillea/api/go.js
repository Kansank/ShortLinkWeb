import { recordProductClick, safeKey } from '../lib/sheets.js';

export default async function handler(req, res) {
  const key = typeof req.query.key === 'string' ? req.query.key : '';
  if (!safeKey(key)) return res.status(404).send('Not found');
  try {
    const destination = await recordProductClick(key);
    if (!destination) return res.status(404).send('ไม่พบสินค้านี้');
    res.setHeader('cache-control', 'no-store');
    return res.redirect(302, destination);
  } catch (error) {
    console.error(error);
    return res.status(500).send('ไม่สามารถเปิดลิงก์ได้ในขณะนี้');
  }
}
