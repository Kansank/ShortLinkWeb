import { iconBadge, iconMarkup, RESULT_META, SEVERITY_LABEL } from './icons.js';
import { illustrationMarkup } from './illustrations.js';
import { addEntry, addCheckin, listEntries, getEntry, removeEntry, clearAll, formatWhen } from './history.js';

const app = document.getElementById('app');
const stepStack = []; // stepIds visited this run, so the back button can retrace taps
let currentTree = null;

const CHECKIN_META = {
  better: { text: 'ดีขึ้น', icon: 'trendUp', className: 'checkin-better' },
  same: { text: 'เหมือนเดิม', icon: 'trendFlat', className: 'checkin-same' },
  worse: { text: 'แย่ลง', icon: 'trendDown', className: 'checkin-worse' },
};

document.getElementById('topbar-logo').innerHTML = iconMarkup('logo');
const historyBtn = document.getElementById('history-btn');
historyBtn.innerHTML = iconMarkup('history');
historyBtn.addEventListener('click', () => { if (currentTree) renderHistoryList(currentTree); });

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// Swaps the screen and resets scroll position — without this, navigating deep into the
// decision tree on a long result page leaves the next screen scrolled halfway down.
function mount(node) {
  node.classList.add('fade-in');
  app.replaceChildren(node);
  window.scrollTo(0, 0);
}

function renderError(message) {
  const wrap = el('div', 'error');
  wrap.appendChild(iconBadge('warningTriangle', { size: 40 }));
  wrap.appendChild(el('p', null, message));
  const retry = el('button', 'restart', 'ลองใหม่อีกครั้ง');
  retry.addEventListener('click', start);
  wrap.appendChild(retry);
  mount(wrap);
}

// Tries public/images/<resultKey>.{jpg,jpeg,png,webp} in order (see that folder's README) —
// no Sheet or code change needed to add a real photo, just drop the file in and deploy.
// Calls onNotFound() if none of the extensions exist.
const LOCAL_PHOTO_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp'];

function loadLocalPhoto(container, resultKey, alt, onNotFound) {
  let extensionIndex = 0;
  const img = document.createElement('img');
  img.className = 'diagnosis-photo';
  img.alt = alt;
  img.onerror = () => {
    extensionIndex += 1;
    if (extensionIndex < LOCAL_PHOTO_EXTENSIONS.length) {
      img.src = `/images/${resultKey}.${LOCAL_PHOTO_EXTENSIONS[extensionIndex]}`;
    } else {
      img.remove();
      onNotFound();
    }
  };
  img.src = `/images/${resultKey}.${LOCAL_PHOTO_EXTENSIONS[0]}`;
  container.appendChild(img);
}

function renderStep(tree, stepId) {
  const step = tree.steps[stepId];
  if (!step) return renderError('ไม่พบขั้นตอนนี้ กรุณาลองใหม่');

  const wrap = el('div', 'step');

  const nav = el('div', 'step-nav');
  if (stepStack.length) nav.appendChild(navBackButton('← ย้อนกลับ', () => renderStep(tree, stepStack.pop())));
  nav.appendChild(el('span', 'step-progress', `ขั้นที่ ${stepStack.length + 1}`));
  wrap.appendChild(nav);

  // Optional hero photo for this question, set via the `image` column on the Steps tab
  // (a path to a file under public/images/, or a full URL) — purely decorative, blank by
  // default, no fallback drawing (unlike the result screen's diagnosis photo).
  if (step.image) {
    const hero = document.createElement('img');
    hero.className = 'step-photo';
    hero.src = step.image;
    hero.alt = '';
    wrap.appendChild(hero);
  }

  wrap.appendChild(el('h2', 'question', step.question));

  const choices = el('div', 'choices');
  for (const choice of step.choices) {
    const button = el('button', 'choice');
    // Same idea as the step photo above, set via the `image` column on the Choices tab —
    // replaces the small icon badge with a real thumbnail when present.
    if (choice.image) {
      const thumb = document.createElement('img');
      thumb.className = 'choice-photo';
      thumb.src = choice.image;
      thumb.alt = '';
      button.appendChild(thumb);
    } else {
      button.appendChild(iconBadge(choice.icon));
    }
    button.appendChild(el('span', 'label', choice.label));
    button.addEventListener('click', () => {
      stepStack.push(stepId);
      if (choice.resultKey) return renderResult(tree, choice.resultKey);
      if (choice.nextStepId) return renderStep(tree, choice.nextStepId);
      renderError('ยังไม่ได้ตั้งค่าขั้นตอนถัดไปสำหรับตัวเลือกนี้');
    });
    choices.appendChild(button);
  }
  wrap.appendChild(choices);
  mount(wrap);
}

function navBackButton(label, onClick) {
  const button = el('button', 'back', label);
  button.addEventListener('click', onClick);
  return button;
}

// The shared diagnosis card (photo, icon, title, severity, description, care tips,
// products, disclaimer) used both for a fresh result and for a past entry's detail view.
function buildDiagnosisCard(tree, resultKey) {
  const diagnosis = tree.diagnoses[resultKey];
  if (!diagnosis) return null;

  const meta = RESULT_META[resultKey] || { icon: 'leafYellow', severity: 'moderate' };
  const severity = SEVERITY_LABEL[meta.severity];
  const products = tree.products[resultKey] || [];

  const card = el('div', 'result');

  // Reserve the top slot up front — what fills it resolves async (local photo probing
  // below tries several file extensions), so the card's element order can't depend on
  // that resolution finishing before the rest of the card is built.
  const media = el('div', 'media-slot');
  card.appendChild(media);

  if (diagnosis.image) {
    // An explicit URL in the Sheet always wins (e.g. pointing at a Wikimedia photo).
    const photo = document.createElement('img');
    photo.className = 'diagnosis-photo';
    photo.src = diagnosis.image;
    photo.alt = diagnosis.title;
    media.appendChild(photo);
  } else {
    // No Sheet override — try a real photo dropped in public/images/ (see that folder's
    // README) before falling back to the drawn illustration.
    loadLocalPhoto(media, resultKey, diagnosis.title, () => {
      const markup = illustrationMarkup(resultKey);
      if (markup) {
        const illustration = el('div', 'diagnosis-illustration');
        illustration.innerHTML = markup;
        media.appendChild(illustration);
      }
    });
  }

  const head = el('div', 'result-head');
  head.appendChild(iconBadge(meta.icon, { size: 56 }));
  const headText = el('div', 'result-head-text');
  headText.appendChild(el('h2', 'diagnosis-title', diagnosis.title));
  if (severity) {
    const pill = el('span', `severity-pill ${severity.className}`);
    pill.appendChild(iconBadge(severity.icon, { size: 16 }));
    pill.appendChild(el('span', null, severity.text));
    headText.appendChild(pill);
  }
  head.appendChild(headText);
  card.appendChild(head);

  card.appendChild(el('p', 'diagnosis-desc', diagnosis.description));
  if (diagnosis.careTips) {
    card.appendChild(el('h3', 'care-heading', 'วิธีดูแลเบื้องต้น'));
    card.appendChild(el('p', 'care-tips', diagnosis.careTips));
  }

  if (products.length) {
    card.appendChild(el('h3', 'products-heading', 'สินค้าที่แนะนำ'));
    const list = el('div', 'products');
    for (const product of products) {
      const productCard = el('a', 'product-card');
      productCard.href = product.goUrl;
      productCard.target = '_blank';
      productCard.rel = 'noopener';
      if (product.image) {
        const img = document.createElement('img');
        img.src = product.image;
        img.alt = product.name;
        productCard.appendChild(img);
      } else {
        productCard.appendChild(iconBadge(meta.icon, { size: 40 }));
      }
      productCard.appendChild(el('span', 'product-name', product.name));
      if (product.priceNote) productCard.appendChild(el('span', 'product-price', product.priceNote));
      const cta = el('span', 'product-cta');
      cta.appendChild(iconBadge('cart', { size: 16 }));
      cta.appendChild(el('span', null, 'ซื้อใน Shopee'));
      productCard.appendChild(cta);
      list.appendChild(productCard);
    }
    card.appendChild(list);
  }

  const disclaimer = el('p', 'disclaimer');
  disclaimer.appendChild(iconBadge('alertInfo', { size: 16 }));
  disclaimer.appendChild(el('span', null, 'ข้อมูลนี้เป็นแนวทางเบื้องต้นสำหรับการดูแลทั่วไป หากอาการรุนแรง ลุกลามเร็ว หรือดูแลแล้วไม่ดีขึ้น ควรปรึกษาร้านต้นไม้หรือผู้เชี่ยวชาญด้านโรคพืชใกล้บ้าน'));
  card.appendChild(disclaimer);

  return card;
}

function renderResult(tree, resultKey) {
  const diagnosis = tree.diagnoses[resultKey];
  if (!diagnosis) return renderError('ยังไม่มีข้อมูลอาการนี้ กรุณาลองใหม่ภายหลัง');

  addEntry(resultKey, diagnosis.title); // log this run to the in-device history

  const wrap = el('div', 'result-page');
  wrap.appendChild(navBackButton('← ย้อนกลับ', () => renderStep(tree, stepStack.pop())));
  wrap.appendChild(buildDiagnosisCard(tree, resultKey));

  const restart = el('button', 'restart', 'เช็คอาการอื่นอีกครั้ง');
  restart.addEventListener('click', () => { stepStack.length = 0; renderStep(tree, tree.startStep); });
  wrap.appendChild(restart);

  mount(wrap);
}

function renderHistoryList(tree) {
  const entries = listEntries();
  const wrap = el('div', 'history-view');
  wrap.appendChild(navBackButton('← กลับไปเช็คอาการ', () => renderStep(tree, tree.startStep)));
  wrap.appendChild(el('h2', 'question', 'ประวัติการเช็ค'));

  if (!entries.length) {
    wrap.appendChild(el('p', 'history-empty', 'ยังไม่มีประวัติการเช็คในเครื่องนี้ ลองเช็คอาการต้นเกรวิเลียดูก่อนสิ'));
    mount(wrap);
    return;
  }

  const list = el('div', 'history-list');
  for (const entry of entries) {
    const meta = RESULT_META[entry.resultKey] || { icon: 'leafYellow' };
    const card = el('div', 'history-card');

    const main = el('button', 'history-card-main');
    main.appendChild(iconBadge(meta.icon, { size: 36 }));
    const info = el('div', 'history-card-info');
    info.appendChild(el('span', 'history-card-title', entry.title));
    const metaLine = el('span', 'history-card-meta', formatWhen(entry.createdAt));
    info.appendChild(metaLine);
    if (entry.checkins.length) {
      const latest = CHECKIN_META[entry.checkins[0].status];
      if (latest) {
        const trend = el('span', `history-trend ${latest.className}`);
        trend.appendChild(iconBadge(latest.icon, { size: 14 }));
        trend.appendChild(el('span', null, `${latest.text} · เช็คซ้ำ ${entry.checkins.length} ครั้ง`));
        info.appendChild(trend);
      }
    }
    main.appendChild(info);
    main.addEventListener('click', () => renderHistoryDetail(tree, entry.id));
    card.appendChild(main);

    const del = el('button', 'history-card-delete');
    del.appendChild(iconBadge('trash', { size: 16 }));
    del.addEventListener('click', () => { removeEntry(entry.id); renderHistoryList(tree); });
    card.appendChild(del);

    list.appendChild(card);
  }
  wrap.appendChild(list);

  const clearBtn = el('button', 'history-clear', 'ลบประวัติทั้งหมด');
  clearBtn.addEventListener('click', () => {
    if (window.confirm('ลบประวัติการเช็คทั้งหมดในเครื่องนี้?')) { clearAll(); renderHistoryList(tree); }
  });
  wrap.appendChild(clearBtn);

  mount(wrap);
}

function renderHistoryDetail(tree, entryId) {
  const entry = getEntry(entryId);
  if (!entry) return renderHistoryList(tree);

  const wrap = el('div', 'history-view');
  wrap.appendChild(navBackButton('← ประวัติการเช็ค', () => renderHistoryList(tree)));

  const card = buildDiagnosisCard(tree, entry.resultKey);
  if (card) {
    wrap.appendChild(card);
  } else {
    wrap.appendChild(el('h2', 'diagnosis-title', entry.title));
    wrap.appendChild(el('p', 'diagnosis-desc', 'ไม่พบรายละเอียดอาการนี้ในระบบแล้ว (อาจถูกแก้ไขหรือลบออกจากฐานข้อมูล)'));
  }

  wrap.appendChild(el('h3', 'care-heading', 'บันทึกอาการวันนี้'));
  const actions = el('div', 'checkin-actions');
  for (const status of ['better', 'same', 'worse']) {
    const meta = CHECKIN_META[status];
    const button = el('button', `checkin-btn ${meta.className}`);
    button.appendChild(iconBadge(meta.icon, { size: 20 }));
    button.appendChild(el('span', null, meta.text));
    button.addEventListener('click', () => { addCheckin(entry.id, status); renderHistoryDetail(tree, entry.id); });
    actions.appendChild(button);
  }
  wrap.appendChild(actions);

  const timelineEntries = [...entry.checkins.map(c => ({ ...c, label: CHECKIN_META[c.status]?.text || c.status, icon: CHECKIN_META[c.status]?.icon || 'history' })), { at: entry.createdAt, label: 'เริ่มเช็คครั้งแรก', icon: metaIconFor(entry.resultKey) }];
  wrap.appendChild(el('h3', 'products-heading', 'ประวัติการติดตาม'));
  const timeline = el('div', 'timeline');
  for (const item of timelineEntries) {
    const row = el('div', 'timeline-item');
    row.appendChild(iconBadge(item.icon, { size: 22 }));
    const text = el('div', 'timeline-text');
    text.appendChild(el('span', 'timeline-label', item.label));
    text.appendChild(el('span', 'timeline-when', formatWhen(item.at)));
    row.appendChild(text);
    timeline.appendChild(row);
  }
  wrap.appendChild(timeline);

  const del = el('button', 'restart history-delete-entry', 'ลบรายการนี้');
  del.addEventListener('click', () => { removeEntry(entry.id); renderHistoryList(tree); });
  wrap.appendChild(del);

  mount(wrap);
}

function metaIconFor(resultKey) {
  return (RESULT_META[resultKey] || { icon: 'leafYellow' }).icon;
}

async function start() {
  try {
    if (window.liff && window.LIFF_ID) {
      try { await liff.init({ liffId: window.LIFF_ID }); } catch (error) { console.warn('LIFF init failed, continuing as a plain web page', error); }
    }
    const response = await fetch('/api/tree');
    if (!response.ok) throw new Error((await response.json().catch(() => ({}))).error || 'โหลดข้อมูลไม่สำเร็จ');
    const tree = await response.json();
    if (!tree.steps[tree.startStep]) return renderError('ยังไม่ได้ตั้งค่าขั้นตอนเริ่มต้น (start) ใน Google Sheet');
    currentTree = tree;
    renderStep(tree, tree.startStep);
  } catch (error) {
    renderError(error.message || 'เกิดข้อผิดพลาด กรุณาลองใหม่');
  }
}

start();
