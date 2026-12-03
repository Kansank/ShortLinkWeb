import { google } from 'googleapis';
import { randomBytes } from 'node:crypto';

const columns = ['code', 'url', 'title', 'clicks', 'createdAt'];

function config() {
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;
  const rawCredentials = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  const sheetName = process.env.GOOGLE_SHEET_NAME || 'Links';
  if (!spreadsheetId || !rawCredentials) throw new Error('ยังไม่ได้ตั้งค่า Google Sheets');
  try { return { spreadsheetId, credentials: JSON.parse(rawCredentials), sheetName }; }
  catch { throw new Error('GOOGLE_SERVICE_ACCOUNT_JSON ไม่ใช่ JSON ที่ถูกต้อง'); }
}

function range(sheetName, suffix = 'A2:E') { return `'${sheetName.replace(/'/g, "''")}'!${suffix}`; }

async function client() {
  const { credentials } = config();
  const auth = new google.auth.GoogleAuth({ credentials, scopes: ['https://www.googleapis.com/auth/spreadsheets'] });
  return google.sheets({ version: 'v4', auth });
}

function toLink(row) { return { code: row[0], url: row[1], title: row[2] || '', clicks: Number(row[3] || 0), createdAt: row[4] || '' }; }

async function rows() {
  const { spreadsheetId, sheetName } = config();
  const sheets = await client();
  const response = await sheets.spreadsheets.values.get({ spreadsheetId, range: range(sheetName) });
  return (response.data.values || []).map((row, index) => ({ rowNumber: index + 2, link: toLink(row) })).filter(item => item.link.code);
}

export async function listLinks() { return (await rows()).map(item => item.link).sort((a, b) => b.createdAt.localeCompare(a.createdAt)); }

export function validUrl(value) {
  try { const url = new URL(value); return ['http:', 'https:'].includes(url.protocol); }
  catch { return false; }
}

export function safeCode(value) { return /^[a-zA-Z0-9_-]{3,32}$/.test(value || ''); }

export async function createLink(input) {
  const { spreadsheetId, sheetName } = config();
  const existing = await rows();
  let code = (input.code || '').trim();
  const exists = candidate => existing.some(item => item.link.code.toLowerCase() === candidate.toLowerCase());
  if (code && exists(code)) { const error = new Error('รหัสนี้ถูกใช้งานแล้ว กรุณาใช้รหัสอื่น'); error.status = 409; throw error; }
  while (!code) { const candidate = randomBytes(4).toString('base64url').slice(0, 6); if (!exists(candidate)) code = candidate; }
  const link = { code, url: input.url.trim(), title: (input.title || '').trim(), clicks: 0, createdAt: new Date().toISOString() };
  const sheets = await client();
  await sheets.spreadsheets.values.append({ spreadsheetId, range: range(sheetName, 'A:E'), valueInputOption: 'RAW', requestBody: { values: [columns.map(column => link[column])] } });
  return link;
}

export async function deleteLink(code) {
  const { spreadsheetId, sheetName } = config();
  const found = (await rows()).find(item => item.link.code.toLowerCase() === code.toLowerCase());
  if (!found) return false;
  const sheets = await client();
  await sheets.spreadsheets.values.clear({ spreadsheetId, range: range(sheetName, `A${found.rowNumber}:E${found.rowNumber}`) });
  return true;
}

export async function getAndCountClick(code) {
  const { spreadsheetId, sheetName } = config();
  const found = (await rows()).find(item => item.link.code.toLowerCase() === code.toLowerCase());
  if (!found) return null;
  const sheets = await client();
  await sheets.spreadsheets.values.update({ spreadsheetId, range: range(sheetName, `D${found.rowNumber}`), valueInputOption: 'RAW', requestBody: { values: [[found.link.clicks + 1]] } });
  return found.link.url;
}
