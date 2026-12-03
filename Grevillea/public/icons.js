// Small hand-drawn icon set (no external image files, no CDN) — keeps the app self-contained
// and crisp at any size in LINE's in-app browser. Each glyph is built from simple SVG
// primitives (circle/ellipse/line/path with straight or arc segments) to stay low-risk to
// hand-author and render reliably. Tint (text + background) is baked in per glyph via CSS
// classes in style.css (.icon-<name>).

const STROKE = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';

const GLYPHS = {
  logo: `<path ${STROKE} d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z" transform="rotate(-18 12 12) scale(0.85) translate(2 2)"/>
    <path ${STROKE} d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z" transform="rotate(18 12 12) scale(0.85) translate(-2 2)"/>`,

  leafYellow: `<ellipse ${STROKE} cx="12" cy="12" rx="7" ry="9" transform="rotate(-12 12 12)"/>
    <line ${STROKE} x1="12" y1="4" x2="12" y2="20" transform="rotate(-12 12 12)"/>`,

  leafSpot: `<ellipse ${STROKE} cx="12" cy="12" rx="7" ry="9" transform="rotate(-12 12 12)"/>
    <line ${STROKE} x1="12" y1="4" x2="12" y2="20" transform="rotate(-12 12 12)"/>
    <circle cx="9.5" cy="9.5" r="1" fill="currentColor" stroke="none"/>
    <circle cx="14.5" cy="12.5" r="1.2" fill="currentColor" stroke="none"/>
    <circle cx="10" cy="16" r="0.8" fill="currentColor" stroke="none"/>`,

  leafBurn: `<ellipse ${STROKE} cx="10.5" cy="12" rx="6.2" ry="8" transform="rotate(-12 10.5 12)"/>
    <line ${STROKE} x1="10.5" y1="4.5" x2="10.5" y2="19.5" transform="rotate(-12 10.5 12)"/>
    <path fill="currentColor" stroke="none" d="M17 5.5c1.6 1.4 2.3 2.9 1.8 4.5-.4-.5-.9-.8-1.4-.7.6 1.3-.1 2.4-1.3 2.3.5-2.1-.8-3.7.9-6.1z"/>`,

  bug: `<ellipse ${STROKE} cx="12" cy="14.5" rx="3.6" ry="5.6"/>
    <circle ${STROKE} cx="12" cy="6.8" r="2.1"/>
    <path ${STROKE} d="M8.6 10.5L5.5 8.3M8.6 14.5H4M8.6 18.5l-3.1 2.2M15.4 10.5l3.1-2.2M15.4 14.5H20M15.4 18.5l3.1 2.2"/>`,

  wilt: `<path ${STROKE} d="M12 4v6l-5.5 8.5"/>
    <ellipse ${STROKE} cx="6" cy="19.5" rx="2.4" ry="1.6" transform="rotate(-35 6 19.5)"/>`,

  hole: `<rect ${STROKE} x="9.5" y="4" width="5" height="17" rx="1.5"/>
    <circle ${STROKE} cx="12" cy="10" r="1.6"/>
    <circle cx="16" cy="15" r="0.6" fill="currentColor" stroke="none"/>
    <circle cx="17.3" cy="17.5" r="0.5" fill="currentColor" stroke="none"/>
    <circle cx="15.5" cy="18.3" r="0.5" fill="currentColor" stroke="none"/>`,

  flowerFade: Array.from({ length: 5 }, (_, i) =>
    `<ellipse ${STROKE} cx="12" cy="6.5" rx="2.1" ry="4" opacity="0.55" transform="rotate(${i * 72} 12 12)"/>`
  ).join('') + `<circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/>`,

  sprout: `<path ${STROKE} d="M12 21v-9"/>
    <path ${STROKE} d="M12 12c0-3.5-2.5-5-6-5 .3 3.3 2.3 5.3 6 5z"/>
    <path ${STROKE} d="M12 9c0-3 2.2-4.5 5.5-4.7-.2 3-2 4.9-5.5 4.7z"/>`,

  drop: `<path ${STROKE} d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>`,

  flask: `<path ${STROKE} d="M10 3h4M11 3v5.5l-5 8.7A2.2 2.2 0 0 0 7.9 21h8.2a2.2 2.2 0 0 0 1.9-3.3l-5-8.7V3"/>
    <line ${STROKE} x1="8.7" y1="14.5" x2="15.3" y2="14.5"/>`,

  cloud: `<circle ${STROKE} cx="9" cy="14" r="3"/>
    <circle ${STROKE} cx="13.2" cy="11.3" r="3.9"/>
    <circle ${STROKE} cx="16.6" cy="14.2" r="2.5"/>
    <line ${STROKE} x1="6.3" y1="16.8" x2="19.2" y2="16.8"/>`,

  branchDark: `<path ${STROKE} d="M4 19L20 6"/>
    <circle cx="9.5" cy="15.2" r="1.3" fill="currentColor" stroke="none"/>
    <circle cx="14.5" cy="10.6" r="1.1" fill="currentColor" stroke="none"/>`,

  mushroom: `<path ${STROKE} d="M4 12a8 4 0 0 1 16 0z"/>
    <rect ${STROKE} x="10" y="12" width="4" height="7.5" rx="1.4"/>
    <circle cx="8.5" cy="9.5" r="0.7" fill="currentColor" stroke="none"/>
    <circle cx="13" cy="8" r="0.6" fill="currentColor" stroke="none"/>`,

  cotton: `<circle ${STROKE} cx="10" cy="13" r="2.6"/>
    <circle ${STROKE} cx="15" cy="11.5" r="2"/>
    <circle ${STROKE} cx="14" cy="16" r="1.9"/>
    <circle ${STROKE} cx="9" cy="8.5" r="1.6"/>`,

  web: `<circle ${STROKE} cx="12" cy="12" r="8"/>
    <circle ${STROKE} cx="12" cy="12" r="4.3"/>
    <path ${STROKE} d="M12 4v16M4 12h16M6.3 6.3l11.4 11.4M17.7 6.3L6.3 17.7"/>`,

  worm: Array.from({ length: 5 }, (_, i) =>
    `<circle ${STROKE} cx="${5 + i * 3.5}" cy="${14 + (i % 2 === 0 ? 0 : -2.2)}" r="1.9"/>`
  ).join('') + `<path ${STROKE} d="M4 10.5l-1.4-1.6M5.6 10.5l.3-2.1"/>`,

  soot: `<circle ${STROKE} cx="9" cy="14" r="3" fill="currentColor" opacity="0.18"/>
    <circle ${STROKE} cx="13.2" cy="11.3" r="3.9" fill="currentColor" opacity="0.18"/>
    <circle ${STROKE} cx="16.6" cy="14.2" r="2.5" fill="currentColor" opacity="0.18"/>
    <line ${STROKE} x1="6.3" y1="16.8" x2="19.2" y2="16.8"/>`,

  sun: `<circle cx="12" cy="12" r="4.3" fill="currentColor" stroke="none"/>
    <path ${STROKE} d="M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.6 5.4l-2.1 2.1M7.5 16.5l-2.1 2.1M18.6 18.6l-2.1-2.1M7.5 7.5l-2.1-2.1"/>`,

  warningTriangle: `<path ${STROKE} d="M12 4.5l8.5 14.7H3.5z"/>
    <line ${STROKE} x1="12" y1="10" x2="12" y2="14.7"/>
    <circle cx="12" cy="17.2" r="0.75" fill="currentColor" stroke="none"/>`,

  alertInfo: `<circle ${STROKE} cx="12" cy="12" r="8.5"/>
    <line ${STROKE} x1="12" y1="11" x2="12" y2="16.3"/>
    <circle cx="12" cy="7.8" r="0.8" fill="currentColor" stroke="none"/>`,

  checkCircle: `<circle ${STROKE} cx="12" cy="12" r="8.5"/>
    <path ${STROKE} d="M8 12.3l2.6 2.6 5.4-6"/>`,

  cart: `<circle ${STROKE} cx="10" cy="20" r="1.3"/>
    <circle ${STROKE} cx="17" cy="20" r="1.3"/>
    <path ${STROKE} d="M3 4h2.2L8 15.3h9.5L20 7H6.3"/>`,

  history: `<circle ${STROKE} cx="12" cy="13" r="8"/>
    <path ${STROKE} d="M12 8.5V13l3.2 2"/>
    <path ${STROKE} d="M6 4.5L3.5 7M18 4.5L20.5 7"/>`,

  trendUp: `<path ${STROKE} d="M4 16l6-6 4 4 6-8"/>
    <path ${STROKE} d="M14 6h6v6"/>`,

  trendFlat: `<path ${STROKE} d="M4 12h13"/>
    <path ${STROKE} d="M14 8l4 4-4 4"/>`,

  trendDown: `<path ${STROKE} d="M4 8l6 6 4-4 6 8"/>
    <path ${STROKE} d="M14 18h6v-6"/>`,

  trash: `<path ${STROKE} d="M5 7h14"/>
    <path ${STROKE} d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
    <path ${STROKE} d="M7 7l1 13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1l1-13"/>
    <path ${STROKE} d="M10 11v6M14 11v6"/>`,

  pot: `<line ${STROKE} x1="6" y1="10" x2="18" y2="10"/>
    <path ${STROKE} d="M7 10h10l-1.3 9.5a1.5 1.5 0 0 1-1.5 1.3H9.8a1.5 1.5 0 0 1-1.5-1.3L7 10z"/>
    <path ${STROKE} d="M12 10V5"/>
    <path ${STROKE} d="M12 7c-.2-2-1.8-3-4-3 .3 2.2 1.7 3.4 4 3z"/>`,
};

export function iconMarkup(name) {
  return `<svg viewBox="0 0 24 24">${GLYPHS[name] || GLYPHS.leafYellow}</svg>`;
}

export function iconBadge(name, { size } = {}) {
  const span = document.createElement('span');
  span.className = `icon-badge icon-${GLYPHS[name] ? name : 'leafYellow'}`;
  if (size) span.style.setProperty('--icon-size', `${size}px`);
  span.innerHTML = iconMarkup(name);
  return span;
}

// Per-diagnosis icon + rough severity, used on the result screen. Kept in code (not the
// Sheet) since it drives visual styling rather than editorial content.
export const RESULT_META = {
  post_bloom_yellowing: { icon: 'flowerFade', severity: 'mild' },
  nutrient_deficiency: { icon: 'sprout', severity: 'mild' },
  root_rot: { icon: 'drop', severity: 'severe' },
  phosphorus_toxicity: { icon: 'flask', severity: 'severe' },
  low_light: { icon: 'cloud', severity: 'mild' },
  leaf_spot: { icon: 'leafSpot', severity: 'moderate' },
  black_leaf_dieback: { icon: 'branchDark', severity: 'severe' },
  armillaria_root_rot: { icon: 'mushroom', severity: 'severe' },
  pests: { icon: 'cotton', severity: 'moderate' },
  spider_mites: { icon: 'web', severity: 'moderate' },
  caterpillars: { icon: 'worm', severity: 'moderate' },
  sooty_mold: { icon: 'soot', severity: 'mild' },
  leaf_scorch: { icon: 'leafBurn', severity: 'moderate' },
  stem_borer: { icon: 'hole', severity: 'severe' },
  transplant_shock: { icon: 'pot', severity: 'moderate' },
};

export const SEVERITY_LABEL = {
  severe: { text: 'ควรรีบดูแล', icon: 'warningTriangle', className: 'severity-severe' },
  moderate: { text: 'ดูแลอย่าปล่อยไว้นาน', icon: 'alertInfo', className: 'severity-moderate' },
  mild: { text: 'ไม่ร้ายแรง ดูแลตามปกติ', icon: 'checkCircle', className: 'severity-mild' },
};
