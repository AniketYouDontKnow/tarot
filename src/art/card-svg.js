/**
 * Procedural bespoke SVG artwork generator for all 78 Tarot cards
 * and the ornate celestial card back.
 */

const SUIT_PALETTE = Object.freeze({
  major: { bg1: '#171329', bg2: '#0c0a18', stroke: '#e2bd74', accent: '#f3d79b', glow: 'rgba(226,189,116,0.22)' },
  wands: { bg1: '#231317', bg2: '#110a0d', stroke: '#e6a06e', accent: '#f5c79e', glow: 'rgba(230,160,110,0.22)' },
  cups: { bg1: '#101d2b', bg2: '#09101a', stroke: '#89c2e6', accent: '#c9e4f7', glow: 'rgba(137,194,230,0.22)' },
  swords: { bg1: '#161b29', bg2: '#0b0e17', stroke: '#b8c7e0', accent: '#e2eaf7', glow: 'rgba(184,199,224,0.22)' },
  pentacles: { bg1: '#12211a', bg2: '#09120e', stroke: '#b9cc82', accent: '#e0ecb6', glow: 'rgba(185,204,130,0.22)' },
});

function escapeXml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function starPath(cx, cy, outerR, innerR, points = 8) {
  const coords = [];
  for (let i = 0; i < points * 2; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / points) * i - Math.PI / 2;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    coords.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return `M${coords.join(' L')} Z`;
}

function renderSuitEmblem(suit, cx, cy, scale, stroke, accent) {
  const s = scale;
  switch (suit) {
    case 'wands':
      return `
        <g transform="translate(${cx},${cy}) scale(${s})">
          <line x1="0" y1="22" x2="0" y2="-18" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M0,-24 C6,-17 5,-10 0,-7 C-5,-10 -6,-17 0,-24 Z" fill="${accent}" opacity="0.9"/>
          <path d="M-4,-6 L4,-2 M-3,4 L3,8" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round"/>
          <circle cx="0" cy="-16" r="2.2" fill="${stroke}"/>
        </g>`;
    case 'cups':
      return `
        <g transform="translate(${cx},${cy}) scale(${s})">
          <path d="M-13,-14 L13,-14 C12,0 7,6 0,7 C-7,6 -12,0 -13,-14 Z" fill="none" stroke="${stroke}" stroke-width="2"/>
          <line x1="0" y1="7" x2="0" y2="18" stroke="${stroke}" stroke-width="2"/>
          <path d="M-9,18 L9,18" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M-7,-8 Q0,-3 7,-8" fill="none" stroke="${accent}" stroke-width="1.2" opacity="0.8"/>
        </g>`;
    case 'swords':
      return `
        <g transform="translate(${cx},${cy}) scale(${s})">
          <path d="M0,-23 L3.5,-14 L2.2,9 L-2.2,9 L-3.5,-14 Z" fill="${accent}" fill-opacity="0.22" stroke="${stroke}" stroke-width="1.6"/>
          <line x1="0" y1="-20" x2="0" y2="9" stroke="${accent}" stroke-width="0.9"/>
          <path d="M-11,9 Q0,13 11,9" fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="0" y1="10" x2="0" y2="20" stroke="${stroke}" stroke-width="2.2"/>
          <circle cx="0" cy="21" r="2.6" fill="${stroke}"/>
        </g>`;
    case 'pentacles':
    default:
      return `
        <g transform="translate(${cx},${cy}) scale(${s})">
          <circle cx="0" cy="0" r="15" fill="${accent}" fill-opacity="0.12" stroke="${stroke}" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="12" fill="none" stroke="${stroke}" stroke-width="0.8" opacity="0.7"/>
          <polygon points="0,-11 6.5,9 -10.5,-3.4 10.5,-3.4 -6.5,9" fill="none" stroke="${accent}" stroke-width="1.35" stroke-linejoin="round"/>
        </g>`;
  }
}

const PIP_LAYOUTS = {
  1: [[100, 148, 1.85]],
  2: [[100, 108, 1.15], [100, 188, 1.15]],
  3: [[100, 96, 1.0], [72, 182, 1.0], [128, 182, 1.0]],
  4: [[72, 108, 0.95], [128, 108, 0.95], [72, 186, 0.95], [128, 186, 0.95]],
  5: [[70, 102, 0.85], [130, 102, 0.85], [100, 148, 0.92], [70, 194, 0.85], [130, 194, 0.85]],
  6: [[72, 96, 0.82], [128, 96, 0.82], [72, 148, 0.82], [128, 148, 0.82], [72, 200, 0.82], [128, 200, 0.82]],
  7: [[72, 94, 0.76], [128, 94, 0.76], [100, 126, 0.76], [72, 158, 0.76], [128, 158, 0.76], [72, 202, 0.76], [128, 202, 0.76]],
  8: [[72, 90, 0.72], [128, 90, 0.72], [72, 128, 0.72], [128, 128, 0.72], [72, 168, 0.72], [128, 168, 0.72], [72, 206, 0.72], [128, 206, 0.72]],
  9: [[68, 90, 0.68], [132, 90, 0.68], [68, 130, 0.68], [132, 130, 0.68], [100, 148, 0.72], [68, 170, 0.68], [132, 170, 0.68], [68, 208, 0.68], [132, 208, 0.68]],
  10: [[68, 86, 0.64], [132, 86, 0.64], [100, 112, 0.64], [68, 138, 0.64], [132, 138, 0.64], [68, 174, 0.64], [132, 174, 0.64], [100, 198, 0.64], [68, 214, 0.64], [132, 214, 0.64]],
};

function renderCourtCrest(card, palette) {
  const { stroke, accent } = palette;
  const crownByRank = {
    11: `<path d="M84,96 Q100,76 116,96" fill="none" stroke="${accent}" stroke-width="1.8"/><circle cx="100" cy="84" r="3" fill="${accent}"/>`,
    12: `<path d="M78,96 L100,76 L122,96 M84,104 L100,90 L116,104" fill="none" stroke="${accent}" stroke-width="1.8"/>`,
    13: `<path d="M76,98 C84,82 94,82 100,92 C106,82 116,82 124,98 Z" fill="none" stroke="${accent}" stroke-width="1.8"/><circle cx="100" cy="79" r="3.2" fill="${accent}"/>`,
    14: `<path d="M72,98 L78,76 L92,88 L100,70 L108,88 L122,76 L128,98 Z" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="1.8"/>`,
  };
  return `
    <circle cx="100" cy="154" r="46" fill="none" stroke="${stroke}" stroke-width="1.1" stroke-dasharray="3 4" opacity="0.7"/>
    <circle cx="100" cy="154" r="36" fill="${accent}" fill-opacity="0.06" stroke="${stroke}" stroke-width="1.4"/>
    ${crownByRank[card.number] || ''}
    ${renderSuitEmblem(card.suit, 100, 156, 1.4, stroke, accent)}
  `;
}

function renderMajorArtwork(symbol, palette) {
  const { stroke, accent } = palette;
  const artMap = {
    fool: `
      <circle cx="136" cy="96" r="14" fill="${accent}" fill-opacity="0.22" stroke="${accent}" stroke-width="1.6"/>
      <path d="M44,214 L96,178 L112,188 L118,214" fill="none" stroke="${stroke}" stroke-width="1.6"/>
      <path d="M76,172 L100,116 L122,148" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="100" cy="108" r="8" fill="none" stroke="${accent}" stroke-width="1.8"/>
      <path d="${starPath(70, 94, 9, 3, 6)}" fill="${accent}" opacity="0.8"/>`,
    magician: `
      <path d="M76,92 C76,82 94,82 100,92 C106,102 124,102 124,92 C124,82 106,82 100,92 C94,102 76,102 76,92 Z" fill="none" stroke="${accent}" stroke-width="2"/>
      <line x1="100" y1="112" x2="100" y2="196" stroke="${stroke}" stroke-width="2"/>
      <polygon points="100,122 128,174 72,174" fill="none" stroke="${accent}" stroke-width="1.5"/>
      <circle cx="72" cy="196" r="6" fill="none" stroke="${stroke}" stroke-width="1.4"/>
      <circle cx="128" cy="196" r="6" fill="none" stroke="${stroke}" stroke-width="1.4"/>`,
    'high-priestess': `
      <rect x="52" y="96" width="16" height="114" fill="none" stroke="${stroke}" stroke-width="1.6"/>
      <rect x="132" y="96" width="16" height="114" fill="none" stroke="${stroke}" stroke-width="1.6"/>
      <text x="60" y="156" text-anchor="middle" fill="${accent}" font-size="11" font-family="serif">B</text>
      <text x="140" y="156" text-anchor="middle" fill="${accent}" font-size="11" font-family="serif">J</text>
      <circle cx="100" cy="136" r="18" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="1.8"/>
      <path d="M80,188 A24,24 0 0,0 120,188 A18,18 0 0,1 80,188 Z" fill="${accent}" opacity="0.85"/>`,
    empress: `
      <circle cx="100" cy="134" r="24" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="2"/>
      <line x1="100" y1="158" x2="100" y2="202" stroke="${accent}" stroke-width="2"/>
      <line x1="82" y1="180" x2="118" y2="180" stroke="${accent}" stroke-width="2"/>
      <path d="${starPath(72, 92, 6, 2.2, 6)}" fill="${accent}"/>
      <path d="${starPath(100, 82, 8, 3, 6)}" fill="${accent}"/>
      <path d="${starPath(128, 92, 6, 2.2, 6)}" fill="${accent}"/>`,
    emperor: `
      <path d="M62,196 L62,114 L100,88 L138,114 L138,196 Z" fill="none" stroke="${stroke}" stroke-width="1.7"/>
      <circle cx="100" cy="144" r="18" fill="none" stroke="${accent}" stroke-width="1.8"/>
      <line x1="100" y1="112" x2="100" y2="182" stroke="${accent}" stroke-width="1.8"/>
      <line x1="82" y1="162" x2="118" y2="162" stroke="${accent}" stroke-width="1.8"/>`,
    hierophant: `
      <line x1="100" y1="86" x2="100" y2="206" stroke="${accent}" stroke-width="2"/>
      <line x1="82" y1="104" x2="118" y2="104" stroke="${accent}" stroke-width="1.8"/>
      <line x1="74" y1="122" x2="126" y2="122" stroke="${accent}" stroke-width="1.8"/>
      <line x1="66" y1="140" x2="134" y2="140" stroke="${accent}" stroke-width="1.8"/>
      <circle cx="80" cy="186" r="10" fill="none" stroke="${stroke}" stroke-width="1.5"/>
      <circle cx="120" cy="186" r="10" fill="none" stroke="${stroke}" stroke-width="1.5"/>`,
    lovers: `
      <circle cx="100" cy="96" r="14" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="1.6"/>
      <circle cx="82" cy="158" r="24" fill="none" stroke="${stroke}" stroke-width="1.8"/>
      <circle cx="118" cy="158" r="24" fill="none" stroke="${accent}" stroke-width="1.8"/>
      <path d="${starPath(100, 158, 9, 3.5, 4)}" fill="${accent}"/>`,
    chariot: `
      <path d="M60,104 L140,104 L132,188 L68,188 Z" fill="none" stroke="${stroke}" stroke-width="1.7"/>
      <circle cx="56" cy="176" r="14" fill="none" stroke="${accent}" stroke-width="1.6"/>
      <circle cx="144" cy="176" r="14" fill="none" stroke="${accent}" stroke-width="1.6"/>
      <path d="${starPath(100, 144, 18, 6, 8)}" fill="none" stroke="${accent}" stroke-width="1.6"/>`,
    strength: `
      <path d="M78,94 C78,84 94,84 100,94 C106,104 122,104 122,94 C122,84 106,84 100,94 C94,104 78,104 78,94 Z" fill="none" stroke="${accent}" stroke-width="1.9"/>
      <circle cx="100" cy="156" r="32" fill="${accent}" fill-opacity="0.1" stroke="${stroke}" stroke-width="1.8"/>
      <path d="${starPath(100, 156, 26, 13, 12)}" fill="none" stroke="${accent}" stroke-width="1.3"/>`,
    hermit: `
      <polygon points="100,88 136,202 64,202" fill="none" stroke="${stroke}" stroke-width="1.6"/>
      <path d="${starPath(100, 144, 20, 9, 6)}" fill="${accent}" fill-opacity="0.22" stroke="${accent}" stroke-width="1.7"/>
      <circle cx="100" cy="144" r="4.5" fill="${accent}"/>`,
    wheel: `
      <circle cx="100" cy="148" r="44" fill="none" stroke="${accent}" stroke-width="2"/>
      <circle cx="100" cy="148" r="28" fill="none" stroke="${stroke}" stroke-width="1.3"/>
      <circle cx="100" cy="148" r="8" fill="${accent}"/>
      <line x1="100" y1="104" x2="100" y2="192" stroke="${stroke}" stroke-width="1.3"/>
      <line x1="56" y1="148" x2="144" y2="148" stroke="${stroke}" stroke-width="1.3"/>
      <line x1="69" y1="117" x2="131" y2="179" stroke="${stroke}" stroke-width="1.3"/>
      <line x1="131" y1="117" x2="69" y2="179" stroke="${stroke}" stroke-width="1.3"/>`,
    justice: `
      <line x1="100" y1="88" x2="100" y2="206" stroke="${accent}" stroke-width="2"/>
      <line x1="58" y1="126" x2="142" y2="126" stroke="${accent}" stroke-width="2"/>
      <path d="M58,126 L46,164 L70,164 Z" fill="none" stroke="${stroke}" stroke-width="1.5"/>
      <path d="M142,126 L130,164 L154,164 Z" fill="none" stroke="${stroke}" stroke-width="1.5"/>`,
    'hanged-man': `
      <line x1="56" y1="98" x2="144" y2="98" stroke="${stroke}" stroke-width="2"/>
      <line x1="100" y1="98" x2="100" y2="162" stroke="${stroke}" stroke-width="1.8"/>
      <polygon points="74,126 126,126 100,176" fill="none" stroke="${accent}" stroke-width="1.7"/>
      <circle cx="100" cy="188" r="14" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="1.8" stroke-dasharray="3 3"/>`,
    death: `
      <circle cx="100" cy="186" r="24" fill="${accent}" fill-opacity="0.15" stroke="${accent}" stroke-width="1.6"/>
      <line x1="48" y1="186" x2="152" y2="186" stroke="${stroke}" stroke-width="1.5"/>
      <path d="${starPath(100, 126, 22, 11, 5)}" fill="none" stroke="${accent}" stroke-width="1.7"/>
      <circle cx="100" cy="126" r="6" fill="${accent}"/>`,
    temperance: `
      <polygon points="100,98 136,162 64,162" fill="none" stroke="${accent}" stroke-width="1.6"/>
      <polygon points="100,196 136,132 64,132" fill="none" stroke="${stroke}" stroke-width="1.6"/>
      <path d="M74,148 Q100,130 126,148 Q100,166 74,148 Z" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="1.4"/>`,
    devil: `
      <circle cx="100" cy="148" r="42" fill="none" stroke="${stroke}" stroke-width="1.5"/>
      <polygon points="100,186 76,116 136,158 64,158 124,116" fill="none" stroke="${accent}" stroke-width="1.7"/>`,
    tower: `
      <rect x="82" y="114" width="36" height="92" fill="none" stroke="${stroke}" stroke-width="1.8"/>
      <path d="M78,114 L88,96 L100,108 L112,96 L122,114" fill="none" stroke="${accent}" stroke-width="1.8"/>
      <path d="M142,84 L108,118 L122,120 L88,154" fill="none" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"/>`,
    star: `
      <path d="${starPath(100, 138, 32, 10, 8)}" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="1.8"/>
      <path d="${starPath(62, 102, 8, 3, 6)}" fill="${accent}"/>
      <path d="${starPath(138, 102, 8, 3, 6)}" fill="${accent}"/>
      <path d="${starPath(60, 178, 7, 2.5, 6)}" fill="${stroke}"/>
      <path d="${starPath(140, 178, 7, 2.5, 6)}" fill="${stroke}"/>
      <path d="M56,200 Q78,192 100,200 T144,200" fill="none" stroke="${stroke}" stroke-width="1.5"/>`,
    moon: `
      <path d="M112,96 A34,34 0 1,0 112,164 A25,25 0 1,1 112,96 Z" fill="${accent}" fill-opacity="0.26" stroke="${accent}" stroke-width="1.8"/>
      <rect x="52" y="164" width="16" height="42" fill="none" stroke="${stroke}" stroke-width="1.5"/>
      <rect x="132" y="164" width="16" height="42" fill="none" stroke="${stroke}" stroke-width="1.5"/>
      <path d="M76,206 Q100,182 124,206" fill="none" stroke="${stroke}" stroke-width="1.4"/>`,
    sun: `
      <circle cx="100" cy="148" r="24" fill="${accent}" fill-opacity="0.28" stroke="${accent}" stroke-width="2"/>
      <path d="${starPath(100, 148, 46, 26, 16)}" fill="none" stroke="${accent}" stroke-width="1.4"/>`,
    judgement: `
      <path d="M56,144 Q100,98 144,144" fill="none" stroke="${accent}" stroke-width="2"/>
      <path d="M66,158 Q100,120 134,158" fill="none" stroke="${stroke}" stroke-width="1.5"/>
      <line x1="100" y1="92" x2="100" y2="196" stroke="${accent}" stroke-width="1.8"/>
      <line x1="80" y1="176" x2="120" y2="176" stroke="${accent}" stroke-width="1.8"/>`,
    world: `
      <ellipse cx="100" cy="148" rx="34" ry="50" fill="none" stroke="${accent}" stroke-width="2" stroke-dasharray="6 3"/>
      <ellipse cx="100" cy="148" rx="26" ry="42" fill="${accent}" fill-opacity="0.08" stroke="${stroke}" stroke-width="1.2"/>
      <path d="${starPath(100, 148, 16, 6, 8)}" fill="${accent}" fill-opacity="0.7"/>
      <circle cx="58" cy="96" r="4" fill="${accent}"/>
      <circle cx="142" cy="96" r="4" fill="${accent}"/>
      <circle cx="58" cy="200" r="4" fill="${accent}"/>
      <circle cx="142" cy="200" r="4" fill="${accent}"/>`,
  };
  return artMap[symbol] || `<path d="${starPath(100, 148, 34, 12, 8)}" fill="none" stroke="${accent}" stroke-width="1.8"/>`;
}

function renderCardCenter(card, palette) {
  if (card.arcana === 'major') {
    return renderMajorArtwork(card.symbol, palette);
  }
  if (card.number >= 11) {
    return renderCourtCrest(card, palette);
  }
  const pips = PIP_LAYOUTS[card.number] || PIP_LAYOUTS[1];
  return pips
    .map(([x, y, scale]) => renderSuitEmblem(card.suit, x, y, scale, palette.stroke, palette.accent))
    .join('');
}

/**
 * Generates a self-contained SVG string for a Tarot card face.
 */
export function renderCardFaceSvg(card) {
  const paletteKey = card.arcana === 'major' ? 'major' : card.suit;
  const palette = SUIT_PALETTE[paletteKey] || SUIT_PALETTE.major;
  const gradId = `bg-${card.id}`;
  const safeName = escapeXml(card.name.toUpperCase());
  const safeRoman = escapeXml(card.roman);
  const safeElement = escapeXml(card.element.toUpperCase());

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 320" class="tarot-svg" role="img" aria-label="${escapeXml(card.name)}">
    <defs>
      <radialGradient id="${gradId}" cx="50%" cy="42%" r="65%">
        <stop offset="0%" stop-color="${palette.bg1}"/>
        <stop offset="100%" stop-color="${palette.bg2}"/>
      </radialGradient>
    </defs>
    <rect x="2" y="2" width="196" height="316" rx="14" fill="url(#${gradId})" stroke="${palette.stroke}" stroke-width="2"/>
    <rect x="10" y="10" width="180" height="300" rx="9" fill="none" stroke="${palette.stroke}" stroke-width="0.9" opacity="0.65"/>
    <rect x="15" y="15" width="170" height="290" rx="6" fill="none" stroke="${palette.stroke}" stroke-width="0.5" opacity="0.35"/>

    <path d="${starPath(24, 24, 5, 1.8, 4)}" fill="${palette.accent}" opacity="0.75"/>
    <path d="${starPath(176, 24, 5, 1.8, 4)}" fill="${palette.accent}" opacity="0.75"/>
    <path d="${starPath(24, 296, 5, 1.8, 4)}" fill="${palette.accent}" opacity="0.75"/>
    <path d="${starPath(176, 296, 5, 1.8, 4)}" fill="${palette.accent}" opacity="0.75"/>

    <text x="100" y="42" text-anchor="middle" fill="${palette.accent}" font-size="14" font-family="Cinzel, Georgia, serif" letter-spacing="2">${safeRoman}</text>
    <line x1="62" y1="50" x2="138" y2="50" stroke="${palette.stroke}" stroke-width="0.7" opacity="0.5"/>

    <circle cx="100" cy="148" r="58" fill="${palette.glow}" opacity="0.35"/>
    ${renderCardCenter(card, palette)}

    <line x1="42" y1="254" x2="158" y2="254" stroke="${palette.stroke}" stroke-width="0.7" opacity="0.5"/>
    <text x="100" y="274" text-anchor="middle" fill="${palette.accent}" font-size="11.2" font-family="Cinzel, Georgia, serif" letter-spacing="1.2">${safeName}</text>
    <text x="100" y="290" text-anchor="middle" fill="${palette.stroke}" font-size="7.5" font-family="Inter, sans-serif" letter-spacing="2.2" opacity="0.75">${safeElement}</text>
  </svg>`;
}

/**
 * Generates an ornate celestial SVG for the back of all Tarot cards.
 */
export function renderCardBackSvg() {
  const stroke = '#d8b26e';
  const accent = '#f3d79b';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 320" class="tarot-svg" aria-hidden="true">
    <defs>
      <radialGradient id="tarot-back-grad" cx="50%" cy="50%" r="65%">
        <stop offset="0%" stop-color="#1e1738"/>
        <stop offset="100%" stop-color="#0a0815"/>
      </radialGradient>
    </defs>
    <rect x="2" y="2" width="196" height="316" rx="14" fill="url(#tarot-back-grad)" stroke="${stroke}" stroke-width="2"/>
    <rect x="10" y="10" width="180" height="300" rx="9" fill="none" stroke="${stroke}" stroke-width="1" opacity="0.75"/>
    <rect x="17" y="17" width="166" height="286" rx="5" fill="none" stroke="${stroke}" stroke-width="0.6" stroke-dasharray="3 3" opacity="0.55"/>

    <path d="M100,32 L166,160 L100,288 L34,160 Z" fill="none" stroke="${stroke}" stroke-width="1" opacity="0.55"/>
    <circle cx="100" cy="160" r="54" fill="none" stroke="${stroke}" stroke-width="1.2" opacity="0.7"/>
    <circle cx="100" cy="160" r="38" fill="none" stroke="${accent}" stroke-width="0.9" stroke-dasharray="2 4" opacity="0.7"/>
    <path d="${starPath(100, 160, 34, 10, 8)}" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="1.3"/>
    <circle cx="100" cy="160" r="6" fill="${accent}"/>

    <path d="M88,68 A15,15 0 0,0 112,68 A11,11 0 0,1 88,68 Z" fill="${accent}" opacity="0.85"/>
    <path d="M88,252 A15,15 0 0,1 112,252 A11,11 0 0,0 88,252 Z" fill="${accent}" opacity="0.85"/>

    <path d="${starPath(32, 32, 6, 2, 4)}" fill="${accent}" opacity="0.7"/>
    <path d="${starPath(168, 32, 6, 2, 4)}" fill="${accent}" opacity="0.7"/>
    <path d="${starPath(32, 288, 6, 2, 4)}" fill="${accent}" opacity="0.7"/>
    <path d="${starPath(168, 288, 6, 2, 4)}" fill="${accent}" opacity="0.7"/>
  </svg>`;
}
