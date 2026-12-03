import { getAndCountClick, safeCode } from '../lib/sheets.js';

export default async function handler(req, res) {
  const code = typeof req.query.code === 'string' ? req.query.code : '';
  if (!safeCode(code)) return res.status(404).send('Not found');
  try {
    const destination = await getAndCountClick(code);
    if (!destination) return res.status(404).send('ไม่พบลิงก์นี้');
    res.setHeader('cache-control', 'no-store');
    return res.redirect(302, destination);
  } catch (error) {
    console.error(error);
    return res.status(500).send('ไม่สามารถเปิดลิงก์ได้ในขณะนี้');
  }
}
