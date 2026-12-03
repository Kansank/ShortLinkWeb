import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

const cookieName = 'shortlink_admin';
const sessionAge = 60 * 60 * 24 * 7;

function secret() {
  const value = process.env.ADMIN_SESSION_SECRET;
  if (!value) throw new Error('ยังไม่ได้ตั้งค่า ADMIN_SESSION_SECRET');
  return value;
}

function sign(value) { return createHmac('sha256', secret()).update(value).digest('base64url'); }

function readCookie(req, name) {
  const item = (req.headers.cookie || '').split(';').map(value => value.trim()).find(value => value.startsWith(`${name}=`));
  return item ? decodeURIComponent(item.slice(name.length + 1)) : null;
}

function validToken(token) {
  if (!token || !token.includes('.')) return false;
  const [payload, signature] = token.split('.');
  const expected = sign(payload);
  if (signature.length !== expected.length || !timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return false;
  try { return JSON.parse(Buffer.from(payload, 'base64url')).expiresAt > Date.now(); }
  catch { return false; }
}

function secureCookie(req) { return req.headers['x-forwarded-proto'] === 'https' || process.env.NODE_ENV === 'production' ? '; Secure' : ''; }

export function isAdmin(req) { return validToken(readCookie(req, cookieName)); }

export function requireAdmin(req, res) {
  if (isAdmin(req)) return true;
  res.status(401).json({ error: 'กรุณาเข้าสู่ระบบแอดมิน' });
  return false;
}

export function login(req, res, password) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) throw new Error('ยังไม่ได้ตั้งค่า ADMIN_PASSWORD');
  const input = String(password || '');
  const correct = input.length === expected.length && timingSafeEqual(Buffer.from(input), Buffer.from(expected));
  if (!correct) return false;
  const payload = Buffer.from(JSON.stringify({ expiresAt: Date.now() + sessionAge * 1000, nonce: randomBytes(12).toString('hex') })).toString('base64url');
  res.setHeader('set-cookie', `${cookieName}=${payload}.${sign(payload)}; Max-Age=${sessionAge}; Path=/; HttpOnly; SameSite=Lax${secureCookie(req)}`);
  return true;
}

export function logout(req, res) {
  res.setHeader('set-cookie', `${cookieName}=; Max-Age=0; Path=/; HttpOnly; SameSite=Lax${secureCookie(req)}`);
}
