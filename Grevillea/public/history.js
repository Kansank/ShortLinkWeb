// Per-device diagnosis history + symptom tracking, stored entirely in localStorage.
// No server, no account, no cost — but also doesn't sync across devices and can be
// cleared by the browser (private mode, "clear site data") like any localStorage.

const KEY = 'grevillea-history-v1';
const MAX_ENTRIES = 100;

function load() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function save(entries) {
  try { localStorage.setItem(KEY, JSON.stringify(entries.slice(0, MAX_ENTRIES))); } catch { /* storage unavailable — degrade to session-only, silently */ }
}

export function addEntry(resultKey, title) {
  const entries = load();
  const entry = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, resultKey, title, createdAt: Date.now(), checkins: [] };
  entries.unshift(entry);
  save(entries);
  return entry;
}

// status: 'better' | 'same' | 'worse'
export function addCheckin(entryId, status) {
  const entries = load();
  const entry = entries.find(item => item.id === entryId);
  if (!entry) return null;
  entry.checkins.unshift({ status, at: Date.now() });
  save(entries);
  return entry;
}

export function listEntries() { return load(); }
export function getEntry(id) { return load().find(item => item.id === id) || null; }
export function removeEntry(id) { save(load().filter(item => item.id !== id)); }
export function clearAll() { save([]); }

export function formatWhen(ts) {
  const date = new Date(ts);
  const now = new Date();
  const sameDay = date.toDateString() === now.toDateString();
  const yesterday = new Date(now); yesterday.setDate(now.getDate() - 1);
  const time = date.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
  if (sameDay) return `วันนี้ ${time}`;
  if (date.toDateString() === yesterday.toDateString()) return `เมื่อวาน ${time}`;
  return date.toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' });
}
