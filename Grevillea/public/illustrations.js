// Larger, multi-colour diagnostic illustrations — one per resultKey — shown on the result
// card when the Sheet has no real photo yet (see README "รูปตัวอย่างจริง": real photos are
// deferred because licensed stock/internet photos of a *diseased* Grevillea specifically
// aren't available). Unlike icons.js's small single-tone badge glyphs, these are flat-colour
// schematic diagrams meant to actually convey the diagnostic pattern (spot placement, colour
// gradient, damage shape) well enough for a user to compare against their own plant. Inline
// SVG only — no external image files, same self-contained approach as the rest of the app.
// A real photo in the `image` column always wins over this (see public/app.js).

const BG = '<rect width="160" height="120" rx="16" fill="#eef5ee"/>';

const ILLUSTRATIONS = {
  post_bloom_yellowing: BG + `
    <path d="M80 100V45" stroke="#4a7c4a" stroke-width="3" stroke-linecap="round"/>
    <g stroke="#c65b2e" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.85">
      <path d="M80 45c-10-8-14-18-10-26M80 45c-3-11-1-21 6-27M80 45c8-6 15-15 14-24M80 45c4-10 12-17 20-19"/>
    </g>
    <ellipse cx="62" cy="70" rx="16" ry="9" fill="#dba52f" transform="rotate(-18 62 70)"/>
    <ellipse cx="98" cy="78" rx="16" ry="9" fill="#e8c65a" transform="rotate(15 98 78)"/>
    <ellipse cx="80" cy="98" rx="15" ry="8.5" fill="#dba52f" transform="rotate(2 80 98)"/>`,

  nutrient_deficiency: BG + `
    <path d="M80 100V60" stroke="#a9a25a" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="80" cy="58" rx="13" ry="17" fill="#e9dd8e" transform="rotate(-8 80 58)"/>
    <ellipse cx="60" cy="72" rx="12" ry="16" fill="#eee3a0" transform="rotate(-25 60 72)"/>
    <ellipse cx="100" cy="74" rx="12" ry="16" fill="#eee3a0" transform="rotate(22 100 74)"/>`,

  root_rot: BG + `
    <path d="M28 78h104l-8 30H36z" fill="#b98a55"/>
    <path d="M28 78h104" stroke="#8a6338" stroke-width="2"/>
    <path d="M64 90c-4 8-2 14 4 18M96 92c5 7 4 14-2 19M80 94v20" stroke="#3b2b1a" stroke-width="3" stroke-linecap="round" fill="none"/>
    <ellipse cx="64" cy="99" rx="5" ry="4" fill="#2b2118"/>
    <ellipse cx="96" cy="103" rx="5" ry="4" fill="#2b2118"/>
    <path d="M80 78V50" stroke="#7a9a6a" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="80" cy="46" rx="13" ry="17" fill="#c9a83a" transform="rotate(6 80 46)"/>
    <g stroke="#8a8a72" stroke-width="1.4" opacity="0.6">
      <path d="M18 60q4 4 0 8M22 66q4 4 0 8"/>
    </g>`,

  phosphorus_toxicity: BG + `
    <rect x="22" y="30" width="26" height="34" rx="3" fill="#c65b2e"/>
    <rect x="22" y="30" width="26" height="10" rx="3" fill="#a8451f"/>
    <text x="35" y="52" font-size="13" font-weight="700" fill="#fff" text-anchor="middle">P</text>
    <path d="M52 47h14" stroke="#a3291d" stroke-width="3" stroke-linecap="round"/>
    <path d="M62 41l10 12M72 41l-10 12" stroke="#a3291d" stroke-width="3" stroke-linecap="round"/>
    <path d="M110 40V32" stroke="#4a7c4a" stroke-width="3" stroke-linecap="round"/>
    <path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z" fill="#2b1810" transform="translate(98,38) scale(1.9)"/>
    <path d="M6 5.5c1 4 .8 9 2 13" stroke="#5a9463" stroke-width="1.4" stroke-linecap="round" fill="none" opacity="0.85" transform="translate(98,38) scale(1.9)"/>`,

  low_light: BG + `
    <circle cx="132" cy="26" r="10" fill="#e8d9a0"/>
    <path d="M46 108C56 70 78 52 118 40" stroke="#7a9a6a" stroke-width="4" stroke-linecap="round" fill="none"/>
    <ellipse cx="66" cy="88" rx="10" ry="6" fill="#d7dfa0" transform="rotate(-30 66 88)"/>
    <ellipse cx="88" cy="66" rx="9" ry="5.5" fill="#d7dfa0" transform="rotate(-25 88 66)"/>
    <ellipse cx="110" cy="48" rx="9" ry="5.5" fill="#e0e6b0" transform="rotate(-15 110 48)"/>`,

  leaf_spot: BG + `
    <path d="M80 106V60" stroke="#4a7c4a" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="80" cy="55" rx="26" ry="34" fill="#5a9463"/>
    <path d="M80 55V25" stroke="#3f7a4a" stroke-width="1.6"/>
    <circle cx="70" cy="42" r="4" fill="#7a5230" opacity="0.85"/>
    <circle cx="90" cy="50" r="5.5" fill="#5c3a1a" opacity="0.85"/>
    <circle cx="72" cy="64" r="3.5" fill="#7a5230" opacity="0.85"/>
    <circle cx="92" cy="70" r="4.5" fill="#2b2118" opacity="0.75"/>
    <circle cx="80" cy="34" r="3" fill="#7a5230" opacity="0.7"/>`,

  black_leaf_dieback: BG + `
    <path d="M30 100L110 40" stroke="#4a5a4a" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    <path d="M110 40l14-16" stroke="#2b2b2b" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M62 82c-3-8-11-11-18-8 1 8 8 14 18 8z" fill="#2b2b2b" transform="rotate(20 62 82)"/>
    <path d="M82 64c-3-8-11-11-18-8 1 8 8 14 18 8z" fill="#3a3a3a" transform="rotate(15 82 64)"/>
    <path d="M100 48c-3-7-10-10-16-7 1 7 7 12 16 7z" fill="#5a9463" opacity="0.85" transform="rotate(10 100 48)"/>`,

  armillaria_root_rot: BG + `
    <path d="M70 108V50c0-6 4-10 10-10s10 4 10 10v58z" fill="#8b5a2b"/>
    <path d="M70 88c-14 4-18-4-16-12 8-2 16 2 16 12z" fill="#c9a24a"/>
    <path d="M90 92c14 2 20-6 18-14-9-1-17 4-18 14z" fill="#c9a24a"/>
    <ellipse cx="55" cy="106" rx="9" ry="4" fill="#e0b45a"/>
    <path d="M55 106V96" stroke="#b98a3a" stroke-width="2.5"/>
    <ellipse cx="70" cy="110" rx="10" ry="4.5" fill="#d9a84e"/>
    <path d="M70 110V98" stroke="#b98a3a" stroke-width="2.5"/>
    <ellipse cx="88" cy="109" rx="8" ry="4" fill="#e0b45a"/>
    <path d="M88 109V100" stroke="#b98a3a" stroke-width="2.5"/>
    <ellipse cx="80" cy="40" rx="12" ry="16" fill="#c9a83a"/>`,

  pests: BG + `
    <path d="M40 105C40 70 55 45 80 40" stroke="#4a7c4a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="90" cy="35" rx="20" ry="12" fill="#5a9463" transform="rotate(-10 90 35)"/>
    <g fill="#f5f5f0" stroke="#d8d8cf" stroke-width="1">
      <ellipse cx="55" cy="70" rx="7" ry="5"/>
      <ellipse cx="63" cy="80" rx="6" ry="4.5"/>
      <ellipse cx="50" cy="85" rx="5.5" ry="4"/>
      <ellipse cx="82" cy="42" rx="6" ry="4.5"/>
    </g>
    <circle cx="58" cy="96" r="2.2" fill="#d9c26a"/>
    <circle cx="66" cy="100" r="1.8" fill="#d9c26a"/>`,

  spider_mites: BG + `
    <path d="M80 106V64" stroke="#4a7c4a" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="80" cy="58" rx="24" ry="30" fill="#8bab6a"/>
    <g fill="#e8dc7a">
      <circle cx="70" cy="46" r="1.6"/><circle cx="88" cy="50" r="1.6"/><circle cx="76" cy="58" r="1.6"/>
      <circle cx="92" cy="64" r="1.6"/><circle cx="68" cy="66" r="1.6"/><circle cx="82" cy="72" r="1.6"/>
      <circle cx="74" cy="36" r="1.4"/><circle cx="90" cy="78" r="1.4"/>
    </g>
    <g stroke="#c9c9c0" stroke-width="0.9" opacity="0.85" fill="none">
      <path d="M60 78h14M60 78l14-14M60 78l10 16M74 64h10M74 64l10-8"/>
    </g>`,

  caterpillars: BG + `
    <path d="M80 106V60" stroke="#4a7c4a" stroke-width="3" stroke-linecap="round"/>
    <path d="M80 58c-16-2-26 8-26 24 2 12 14 18 26 18s24-6 26-18c0-16-10-26-26-24z
      M64 66c3 4 3 10-2 14M96 68c-3 5-2 11 3 14M70 88c2 5 6 8 10 8" fill="#5a9463"/>
    <g fill="#3f8a5c">
      <circle cx="56" cy="76" r="7"/><circle cx="64" cy="88" r="6.5"/><circle cx="76" cy="94" r="6"/>
      <circle cx="88" cy="90" r="6"/><circle cx="98" cy="80" r="5.5"/>
    </g>
    <circle cx="50" cy="72" r="4" fill="#2f6b45"/>
    <path d="M46 68l-4-3M48 66l-2-4" stroke="#2f6b45" stroke-width="1.4" stroke-linecap="round"/>`,

  sooty_mold: BG + `
    <path d="M80 106V64" stroke="#4a7c4a" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="80" cy="58" rx="25" ry="32" fill="#2b2b2b"/>
    <path d="M80 58c-8-16-2-26 3-30" stroke="#5a9463" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.9"/>
    <ellipse cx="80" cy="30" rx="7" ry="10" fill="#5a9463"/>`,

  leaf_scorch: BG + `
    <circle cx="128" cy="24" r="8" fill="#e8c65a"/>
    <path d="M128 10v4M128 34v4M114 24h4M138 24h4M118.5 14.5l3 3M133.5 30.5l3 3M137.5 14.5l-3 3M122.5 30.5l-3 3" stroke="#d9b23a" stroke-width="2" stroke-linecap="round"/>
    <path d="M80 106V62" stroke="#4a7c4a" stroke-width="3" stroke-linecap="round"/>
    <path d="M80 58c-17 0-27 14-25 30 1 9 11 16 25 16s24-7 25-16c2-16-8-30-25-30z" fill="#5a9463"/>
    <path d="M64 68c-6 8-8 18-4 28 4-3 6-9 7-16 1-5 0-9-3-12zM96 68c6 8 8 18 4 28-4-3-6-9-7-16-1-5 0-9 3-12zM80 60c-3 10-3 22 0 32 3-10 3-22 0-32z" fill="#8b4a2b" opacity="0.9"/>`,

  stem_borer: BG + `
    <rect x="70" y="18" width="20" height="90" rx="6" fill="#8b5a2b"/>
    <circle cx="78" cy="45" r="4" fill="#2b2118"/>
    <circle cx="86" cy="68" r="4" fill="#2b2118"/>
    <circle cx="80" cy="90" r="4" fill="#2b2118"/>
    <path d="M60 50q10 4 12 0M56 72q12 4 14-1M62 94q10 4 12 0" stroke="#d9c99a" stroke-width="3" stroke-linecap="round" fill="none"/>`,

  transplant_shock: BG + `
    <path d="M50 84h60l-7 24H57z" fill="#b98a55"/>
    <path d="M50 84h60" stroke="#8a6338" stroke-width="2"/>
    <path d="M65 84c-3 10-2 18 3 22M95 84c3 10 2 18-3 22" stroke="#5c3a1a" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    <path d="M80 84C78 68 90 60 84 46" stroke="#6a8a5a" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    <path d="M80 70c-10 0-15 7-13 14 7 1 13-5 13-14z" fill="#8bab6a" opacity="0.9"/>
    <path d="M84 46c-2-8 2-14 8-16-1 8-4 14-8 16z" fill="#8bab6a" opacity="0.9" transform="rotate(30 84 46)"/>`,
};

export function illustrationMarkup(resultKey) {
  const body = ILLUSTRATIONS[resultKey];
  if (!body) return null;
  return `<svg viewBox="0 0 160 120" role="img" aria-label="ภาพประกอบอาการ">${body}</svg>`;
}
