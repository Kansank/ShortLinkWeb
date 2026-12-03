import { google } from 'googleapis';

// The whole "content management system" lives in one Google Sheet with 4 tabs, so a
// non-technical person can add symptoms/products without touching code or redeploying:
//   Steps      A stepId | B question | C image
//   Choices    A stepId | B choiceId | C label | D icon | E nextStepId | F resultKey | G image
//   Diagnoses  A resultKey | B title | C description | D careTips | E image | F keywords
//              | G seoTitle | H metaDescription | I articleBody | J relatedResultKeys
//              (F-J are for the Phase 1 blog / Phase 2 LINE OA keyword doc — all optional,
//              blank rows fall back to the app-card fields B-D)
//   Products   A key | B resultKey | C name | D shopeeUrl | E image | F priceNote | G clicks
//
// Every `image` column above is optional and holds either a full URL or a path to a file
// kept in this project (public/images/... — see that folder's README), never an uploaded
// binary. Blank means "no photo yet" — the app falls back to a drawn icon/illustration
// instead (see RESULT_META/illustrations.js and the icon column on Choices).

const tabs = { steps: 'Steps', choices: 'Choices', diagnoses: 'Diagnoses', products: 'Products' };
let cache = null; // { at, tree }
const cacheMs = 30_000;

function config() {
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;
  const rawCredentials = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  if (!spreadsheetId || !rawCredentials) throw new Error('ยังไม่ได้ตั้งค่า Google Sheets');
  try { return { spreadsheetId, credentials: JSON.parse(rawCredentials) }; }
  catch { throw new Error('GOOGLE_SERVICE_ACCOUNT_JSON ไม่ใช่ JSON ที่ถูกต้อง'); }
}

function range(tab, suffix) { return `'${tab.replace(/'/g, "''")}'!${suffix}`; }

async function client() {
  const { credentials } = config();
  const auth = new google.auth.GoogleAuth({ credentials, scopes: ['https://www.googleapis.com/auth/spreadsheets'] });
  return google.sheets({ version: 'v4', auth });
}

async function readTab(tab, suffix) {
  const { spreadsheetId } = config();
  const sheets = await client();
  const response = await sheets.spreadsheets.values.get({ spreadsheetId, range: range(tab, suffix) });
  return response.data.values || [];
}

export function safeKey(value) { return /^[a-zA-Z0-9_-]{1,64}$/.test(value || ''); }

function buildTree(rows) {
  const steps = {};
  for (const row of rows.stepRows) {
    const [stepId, question, image] = row;
    if (!stepId) continue;
    steps[stepId] = { question: question || '', image: image || '', choices: [] };
  }
  for (const row of rows.choiceRows) {
    const [stepId, choiceId, label, icon, nextStepId, resultKey, image] = row;
    if (!stepId || !steps[stepId]) continue;
    steps[stepId].choices.push({ choiceId: choiceId || '', label: label || '', icon: icon || '', nextStepId: nextStepId || '', resultKey: resultKey || '', image: image || '' });
  }

  const diagnoses = {};
  for (const row of rows.diagnosisRows) {
    const [resultKey, title, description, careTips, image, keywords, seoTitle, metaDescription, articleBody, relatedResultKeys] = row;
    if (!resultKey) continue;
    diagnoses[resultKey] = {
      title: title || '',
      description: description || '',
      careTips: careTips || '',
      image: image || '',
      keywords: (keywords || '').split(',').map(k => k.trim()).filter(Boolean),
      seoTitle: seoTitle || title || '',
      metaDescription: metaDescription || description || '',
      articleBody: articleBody || [description, careTips].filter(Boolean).join('\n\n'),
      relatedResultKeys: (relatedResultKeys || '').split(',').map(k => k.trim()).filter(Boolean),
    };
  }

  const products = {};
  for (const row of rows.productRows) {
    const [key, resultKey, name, , image, priceNote] = row; // shopeeUrl (index 3) stays server-side only
    if (!key || !resultKey || !safeKey(key)) continue;
    (products[resultKey] ||= []).push({ key, name: name || '', image: image || '', priceNote: priceNote || '', goUrl: `/go/${key}` });
  }

  return { startStep: 'start', steps, diagnoses, products };
}

export async function getTree() {
  if (cache && Date.now() - cache.at < cacheMs) return cache.tree;
  const [stepRows, choiceRows, diagnosisRows, productRows] = await Promise.all([
    readTab(tabs.steps, 'A2:C'),
    readTab(tabs.choices, 'A2:G'),
    readTab(tabs.diagnoses, 'A2:J'),
    readTab(tabs.products, 'A2:F'),
  ]);
  const tree = buildTree({ stepRows, choiceRows, diagnosisRows, productRows });
  cache = { at: Date.now(), tree };
  return tree;
}

export async function recordProductClick(key) {
  const rows = await readTab(tabs.products, 'A2:G');
  const rowIndex = rows.findIndex(row => row[0] === key);
  if (rowIndex === -1) return null;
  const row = rows[rowIndex];
  const shopeeUrl = row[3];
  if (!shopeeUrl) return null;
  const clicks = Number(row[6] || 0) + 1;
  const sheets = await client();
  const { spreadsheetId } = config();
  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: range(tabs.products, `G${rowIndex + 2}`),
    valueInputOption: 'RAW',
    requestBody: { values: [[clicks]] },
  });
  return shopeeUrl;
}
