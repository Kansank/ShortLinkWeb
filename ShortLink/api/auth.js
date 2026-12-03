import { isAdmin, login, logout } from '../lib/auth.js';

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') return res.status(200).json({ authenticated: isAdmin(req) });
    if (req.method === 'DELETE') { logout(req, res); return res.status(204).end(); }
    if (req.method !== 'POST') { res.setHeader('allow', 'GET, POST, DELETE'); return res.status(405).end(); }
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    if (!login(req, res, body.password)) return res.status(401).json({ error: 'รหัสผ่านไม่ถูกต้อง' });
    return res.status(200).json({ authenticated: true });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: error.message || 'เกิดข้อผิดพลาด' });
  }
}
