const form = document.querySelector('#link-form');
const message = document.querySelector('#message');
const list = document.querySelector('#links');
const template = document.querySelector('#link-template');
const adminApp = document.querySelector('main');
const loginView = document.createElement('section');
loginView.className = 'login card';
loginView.innerHTML = `<p class="eyebrow">ADMIN ONLY</p><h1>เข้าสู่ระบบแอดมิน</h1><p>กรอกรหัสผ่านเพื่อจัดการลิงก์</p><form id="login-form"><label>รหัสผ่าน<input name="password" type="password" autocomplete="current-password" required /></label><button type="submit">เข้าสู่ระบบ</button><p id="login-message" role="status"></p></form>`;
adminApp.before(loginView);
adminApp.hidden = true;

const shortUrl = code => `${location.origin}/${code}`;
function setMessage(text, isError = false) { message.textContent = text; message.className = isError ? 'error' : 'success'; }

async function loadLinks() {
  const response = await fetch('/api/links');
  if (response.status === 401) return showLogin();
  const links = await response.json();
  list.replaceChildren();
  if (!links.length) { list.innerHTML = '<p class="empty">ยังไม่มีลิงก์ ลองสร้างลิงก์แรกของคุณได้เลย</p>'; return; }
  links.forEach(link => {
    const item = template.content.cloneNode(true);
    item.querySelector('.title').textContent = link.title || link.code;
    const short = item.querySelector('.short'); short.href = shortUrl(link.code); short.textContent = shortUrl(link.code);
    item.querySelector('.destination').textContent = link.url;
    item.querySelector('.clicks').textContent = `${link.clicks} คลิก`;
    item.querySelector('.copy').onclick = async () => { await navigator.clipboard.writeText(shortUrl(link.code)); setMessage('คัดลอกลิงก์แล้ว'); };
    item.querySelector('.delete').onclick = async () => { if (!confirm(`ลบ ${link.code} ใช่ไหม?`)) return; await fetch(`/api/links?code=${encodeURIComponent(link.code)}`, { method: 'DELETE' }); loadLinks(); };
    list.append(item);
  });
}

function showLogin() { loginView.hidden = false; adminApp.hidden = true; }
function showAdmin() { loginView.hidden = true; adminApp.hidden = false; loadLinks(); }

document.querySelector('#login-form').onsubmit = async event => {
  event.preventDefault();
  const loginMessage = document.querySelector('#login-message');
  loginMessage.textContent = 'กำลังตรวจสอบ…';
  const password = new FormData(event.currentTarget).get('password');
  const response = await fetch('/api/auth', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password }) });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) { loginMessage.textContent = result.error || 'เข้าสู่ระบบไม่สำเร็จ'; loginMessage.className = 'error'; return; }
  event.currentTarget.reset(); showAdmin();
};

form.onsubmit = async event => {
  event.preventDefault(); setMessage('กำลังบันทึก…');
  const data = Object.fromEntries(new FormData(form));
  const response = await fetch('/api/links', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) return setMessage(result.error || 'บันทึกไม่สำเร็จ', true);
  form.reset(); setMessage(`สร้างแล้ว: ${shortUrl(result.code)}`); loadLinks();
};
document.querySelector('#refresh').onclick = loadLinks;
document.querySelector('#logout').onclick = async () => { await fetch('/api/auth', { method: 'DELETE' }); showLogin(); };
fetch('/api/auth').then(response => response.json()).then(result => result.authenticated ? showAdmin() : showLogin()).catch(showLogin);
