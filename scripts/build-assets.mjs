import { mkdirSync, writeFileSync } from 'node:fs';

const ROOT = new URL('../', import.meta.url);
const imgDir = new URL('public/img/', ROOT);
const renderDir = new URL('public/renders/', ROOT);
mkdirSync(imgDir, { recursive: true });
mkdirSync(renderDir, { recursive: true });

/* -------------------------------------------------------------------------- */
/*  Extra icons                                                               */
/* -------------------------------------------------------------------------- */

const icons = {
  'php.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="4" y="14" width="56" height="36" rx="18" fill="#777BB4"/><text x="32" y="39" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-style="italic" font-size="22" fill="#fff">php</text></svg>`,
  'kotlin.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="k" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7F52FF"/><stop offset=".55" stop-color="#C711E1"/><stop offset="1" stop-color="#E44857"/></linearGradient></defs><rect x="8" y="8" width="48" height="48" rx="8" fill="url(#k)"/><path d="M20 17h11l-9 11h10L20 47h13l11-13v13H31l-1 0" fill="none"/><path d="M20 17h10L20 46h10l9-10v11H20Z" fill="#fff" opacity=".92"/></svg>`,
  'react-native.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#61DAFB" stroke-width="3"><ellipse cx="32" cy="32" rx="26" ry="10"/><ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(120 32 32)"/></g><circle cx="32" cy="32" r="5" fill="#61DAFB"/></svg>`,
  'android.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#3DDC84" stroke-width="3" stroke-linecap="round"><path d="M19 18 14 9M45 18l5-9"/></g><path d="M13 25a19 19 0 0 1 38 0v20a6 6 0 0 1-6 6H19a6 6 0 0 1-6-6Z" fill="#3DDC84"/><circle cx="24" cy="27" r="3" fill="#07101a"/><circle cx="40" cy="27" r="3" fill="#07101a"/><g fill="#3DDC84"><rect x="4" y="30" width="6" height="18" rx="3"/><rect x="54" y="30" width="6" height="18" rx="3"/></g></svg>`,
  'node.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M32 5 56 19v26L32 59 8 45V19Z" fill="#5FA04E"/><path d="M32 10.5 51.5 22v20L32 53.5 12.5 42V22Z" fill="none" stroke="#9be08c" stroke-width="1.5" opacity=".55"/><text x="32" y="37" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="17" fill="#fff">JS</text></svg>`,
  'laravel.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#FF2D20" stroke-width="3.4" stroke-linejoin="round"><path d="M8 16 22 8l14 8v20l16-9 8 5v18L36 56 22 48V28"/><path d="M22 28l14 8 16-9M36 36v20M29 21l15 8"/></g></svg>`,
  'azure.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="az" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#39B3FF"/><stop offset=".55" stop-color="#1B7FE0"/><stop offset="1" stop-color="#0B4A9C"/></linearGradient></defs><path d="M27 6 6 51h14l7-16 13 16h18L36 6Z" fill="url(#az)"/><path d="M27 18 14 46h9Z" fill="#8AD8FF" opacity=".55"/></svg>`,
  'git.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="17" y="17" width="30" height="30" rx="4" transform="rotate(45 32 32)" fill="#F05032"/><g fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><path d="M32 43V24M32 34l8-6"/></g><circle cx="32" cy="22" r="3.4" fill="#fff"/><circle cx="41" cy="27" r="3.4" fill="#fff"/><circle cx="32" cy="44" r="3.4" fill="#fff"/></svg>`,
  'github.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#F2F6FA" d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.12-.31-.54-1.53.12-3.19 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.19.77.84 1.24 1.92 1.24 3.23 0 4.62-2.81 5.64-5.49 5.94.43.37.82 1.1.82 2.22v3.29c0 .32.21.7.83.58A12 12 0 0 0 12 .5Z"/></svg>`,
  'tauri.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="8" y="10" width="30" height="30" rx="9" fill="#FFC131"/><rect x="26" y="24" width="30" height="30" rx="9" fill="#24C8DB"/><circle cx="41" cy="39" r="7" fill="#07101a" opacity=".82"/><circle cx="41" cy="39" r="3" fill="#c8fbff"/></svg>`,
  'api.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#6FE8FF" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M25 11c-8 0-8 5-8 10s-2 6-7 6c5 0 7 2 7 7s0 9 8 9"/><path d="M39 11c8 0 8 5 8 10s2 6 7 6c-5 0-7 2-7 7s0 9-8 9"/></g><circle cx="32" cy="27" r="3.4" fill="#6FE8FF"/><circle cx="32" cy="38" r="3.4" fill="#3D8BFF"/></svg>`,
  'drive.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M23 8h18l17 29H40Z" fill="#FFCF63"/><path d="M23 8 6 37l9 15 17-29Z" fill="#11A861"/><path d="M15 52h34l9-15H24Z" fill="#4688F4"/></svg>`,
};

for (const [name, content] of Object.entries(icons)) {
  writeFileSync(new URL(name, imgDir), content);
}

/* -------------------------------------------------------------------------- */
/*  Render helpers                                                            */
/* -------------------------------------------------------------------------- */

function seeded(seed) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

const sharedDefs = `
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#09131f"/><stop offset=".5" stop-color="#05090f"/><stop offset="1" stop-color="#070d16"/>
  </linearGradient>
  <radialGradient id="ambient" cx="50%" cy="46%" r="62%">
    <stop offset="0" stop-color="#1b76d8" stop-opacity=".4"/><stop offset=".45" stop-color="#0d2c58" stop-opacity=".2"/><stop offset="1" stop-color="#05090f" stop-opacity="0"/>
  </radialGradient>
  <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse">
    <path d="M64 0H0V64" fill="none" stroke="#6fe8ff" stroke-opacity=".075" stroke-width="1"/>
  </pattern>
  <radialGradient id="floorGlow" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#58ceff" stop-opacity=".42"/><stop offset=".55" stop-color="#2b7fff" stop-opacity=".14"/><stop offset="1" stop-color="#2b7fff" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="softGlow" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#8feeff" stop-opacity=".55"/><stop offset="1" stop-color="#8feeff" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#1e3348"/><stop offset=".4" stop-color="#0d1a28"/><stop offset="1" stop-color="#060c13"/>
  </linearGradient>
  <linearGradient id="metalEdge" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#c3e6ff" stop-opacity=".9"/><stop offset=".35" stop-color="#3a5873" stop-opacity=".7"/><stop offset="1" stop-color="#0c1723" stop-opacity=".9"/>
  </linearGradient>
  <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#0d2033"/><stop offset="1" stop-color="#050b12"/>
  </linearGradient>
  <linearGradient id="cyanGrad" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#d5faff"/><stop offset=".38" stop-color="#79eaff"/><stop offset="1" stop-color="#2f8dff"/>
  </linearGradient>
  <linearGradient id="cyanBtn" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#9bf2ff"/><stop offset=".5" stop-color="#5dd2ff"/><stop offset="1" stop-color="#2b91ef"/>
  </linearGradient>
  <filter id="glow" x="-70%" y="-70%" width="240%" height="240%">
    <feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <filter id="glowSmall" x="-60%" y="-60%" width="220%" height="220%">
    <feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <filter id="blur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="20"/></filter>
  <filter id="soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="7"/></filter>
  <filter id="shadow" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="0" dy="18" stdDeviation="16" flood-color="#000" flood-opacity=".6"/></filter>
`;

function stars(seed, count = 46) {
  const rand = seeded(seed);
  let out = '';
  for (let i = 0; i < count; i += 1) {
    const x = Math.round(rand() * 1184);
    const y = Math.round(rand() * 760);
    const r = rand() > 0.85 ? 2 : 1.2;
    const o = (0.22 + rand() * 0.5).toFixed(2);
    const color = rand() > 0.8 ? '#ffd7bd' : '#b8e9ff';
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${o}"/>`;
  }
  return out;
}

function wrapScene({ fig, title, tag, defs = '', art, seed = 1 }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1184 880" width="1184" height="880" role="img">
<defs>${sharedDefs}${defs}</defs>
<rect width="1184" height="880" fill="#060b12"/>
<rect width="1184" height="880" fill="url(#bg)"/>
<rect width="1184" height="880" fill="url(#ambient)"/>
<rect width="1184" height="880" fill="url(#grid)"/>
${stars(seed)}
<g opacity=".16" stroke="#6fe8ff" fill="none">
  <path d="M0 742H1184M0 794H1184M0 838H1184"/>
  <path d="M100 742 40 880M340 742 300 880M590 742 590 880M840 742 880 880M1084 742 1152 880"/>
</g>
${art}
<g fill="none" stroke="#6fe8ff" stroke-opacity=".6" stroke-width="1.2">
  <path d="M34 64V34H64"/><path d="M1120 34H1150V64"/>
  <path d="M34 372V416"/><path d="M1150 372V416"/>
</g>
<g font-family="'Courier New', monospace" letter-spacing="2.4">
  <text x="64" y="62" font-size="15" font-weight="700" fill="#79eaff">FIG. ${fig} / ${title}</text>
  <text x="64" y="84" font-size="11.5" fill="#93a9bd">${tag}</text>
  <text x="1120" y="62" font-size="12.5" fill="#93a9bd" text-anchor="end">RENDER 3D / 2026</text>
  <text x="1120" y="84" font-size="11.5" fill="#5d7388" text-anchor="end">LOXEWYX / BLUEPRINT SERIES</text>
</g>
</svg>`;
}

const bar = (x, y, w, h, fill, opacity = 1) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" opacity="${opacity}"/>`;
/* -------------------------------------------------------------------------- */
/*  Render helpers                                                            */
/* -------------------------------------------------------------------------- */

const mono = (x, y, text, o = {}) => {
  const {
    size = 11,
    fill = '#8feeff',
    anchor = 'start',
    weight = 400,
    spacing = 1.6,
    opacity = 1,
  } = o;
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="'Courier New', monospace" font-size="${size}" font-weight="${weight}" letter-spacing="${spacing}" fill="${fill}" opacity="${opacity}">${text}</text>`;
};

const sans = (x, y, text, o = {}) => {
  const { size = 26, fill = '#f2f6fa', anchor = 'start', weight = 700, spacing = 0 } = o;
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Arial, sans-serif" font-size="${size}" font-weight="${weight}" letter-spacing="${spacing}" fill="${fill}">${text}</text>`;
};

const chip = (x, y, w, text, o = {}) => {
  const { h = 28, size = 11, fill = '#07131f', stroke = '#6fe8ff', color = '#9bf2ff' } = o;
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}" stroke="${stroke}" stroke-opacity=".38"/>
    ${mono(x + w / 2, y + h / 2 + size * 0.36, text, { size, fill: color, anchor: 'middle', spacing: 1.2 })}
  </g>`;
};

const card = (x, y, w, h, o = {}) => {
  const { rx = 12, fill = '#07121d', opacity = 0.94, stroke = '#6fe8ff', strokeOpacity = 0.28 } = o;
  return `<g filter="url(#shadow)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" fill-opacity="${opacity}" stroke="${stroke}" stroke-opacity="${strokeOpacity}"/></g>`;
};

const panelHead = (x, y, w, title, right = '') => `
  <line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="#6fe8ff" stroke-opacity=".18"/>
  ${mono(x + 18, y - 12, title, { size: 11, fill: '#6fe8ff', spacing: 2 })}
  ${right ? mono(x + w - 18, y - 12, right, { size: 10, fill: '#5d7388', anchor: 'end', spacing: 1.6 }) : ''}
`;

function phone({ x, y, w = 310, h = 640, id, screen }) {
  const sx = x + 14;
  const sy = y + 26;
  const sw = w - 28;
  const sh = h - 64;
  return `
    <g filter="url(#shadow)">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * 0.13}" fill="url(#metal)" stroke="url(#metalEdge)" stroke-width="2"/>
    </g>
    <rect x="${sx - 2}" y="${sy - 2}" width="${sw + 4}" height="${sh + 4}" rx="${w * 0.085}" fill="#04080d" stroke="#6fe8ff" stroke-opacity=".22"/>
    <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" fill="#060d16"/>
    <g clip-path="url(#${id})">${screen}</g>
    <rect x="${x + w / 2 - 34}" y="${y + 30}" width="68" height="14" rx="7" fill="#05090f" stroke="#6fe8ff" stroke-opacity=".22"/>
    <rect x="${x + 24}" y="${y + 18}" width="3" height="44" rx="1.5" fill="#6fe8ff" opacity=".35"/>
    <rect x="${x + w - 27}" y="${y + 18}" width="3" height="30" rx="1.5" fill="#6fe8ff" opacity=".25"/>
  `;
}

const phoneClip = (id, x, y, w = 310, h = 640) =>
  `<clipPath id="${id}"><rect x="${x + 14}" y="${y + 26}" width="${w - 28}" height="${h - 64}" rx="${w * 0.075}"/></clipPath>`;

const barcodeBars = (x, y, maxH, seed) => {
  const rand = seeded(seed);
  let out = '';
  let cursor = x;
  while (cursor < x + 150) {
    const bw = 1.5 + Math.floor(rand() * 3) * 1.5;
    const gap = 1.5 + Math.floor(rand() * 2) * 1.5;
    const h = rand() > 0.78 ? maxH - 8 : maxH;
    out += `<rect x="${cursor.toFixed(1)}" y="${y}" width="${bw}" height="${h}" fill="#04121c"/>`;
    cursor += bw + gap;
  }
  return out;
};

/* -------------------------------------------------------------------------- */
/*  01 — Foodlens                                                             */
/* -------------------------------------------------------------------------- */

const foodlens = wrapScene({
  fig: '07',
  title: 'FOODLENS',
  tag: 'ANDROID / KOTLIN / ESCÁNER DE CÓDIGOS DE BARRAS',
  seed: 77,
  defs: `
    ${phoneClip('flScreen', 150, 120)}
    <linearGradient id="flCam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d2a44"/><stop offset=".55" stop-color="#07131f"/><stop offset="1" stop-color="#050b12"/></linearGradient>
    <linearGradient id="flBeam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6fe8ff" stop-opacity="0"/><stop offset=".5" stop-color="#9bf2ff" stop-opacity=".9"/><stop offset="1" stop-color="#6fe8ff" stop-opacity="0"/></linearGradient>
    <radialGradient id="flA" cx="38%" cy="32%" r="72%"><stop offset="0" stop-color="#b9ffd6"/><stop offset=".5" stop-color="#3fbf7f"/><stop offset="1" stop-color="#0b4a33"/></radialGradient>
  `,
  art: `
    <ellipse cx="592" cy="740" rx="470" ry="64" fill="url(#floorGlow)" filter="url(#blur)"/>
    <ellipse cx="420" cy="440" rx="380" ry="300" fill="none" stroke="#6fe8ff" stroke-opacity=".12" stroke-dasharray="4 10"/>
    <ellipse cx="592" cy="440" rx="470" ry="124" transform="rotate(-14 592 440)" fill="none" stroke="#6fe8ff" stroke-opacity=".16"/>

    ${phone({
      x: 150,
      y: 120,
      id: 'flScreen',
      screen: `
        <rect x="164" y="146" width="282" height="576" fill="#060d16"/>
        <rect x="164" y="146" width="282" height="306" fill="url(#flCam)"/>
        <g opacity=".18" stroke="#6fe8ff">
          ${Array.from({ length: 7 }, (_, i) => `<path d="M164 ${196 + i * 40}H446"/>`).join('')}
          ${Array.from({ length: 7 }, (_, i) => `<path d="M${184 + i * 40} 146V452"/>`).join('')}
        </g>

        <!-- scan frame -->
        <g fill="none" stroke="#8feeff" stroke-width="3" stroke-linecap="round">
          <path d="M214 296V264H246"/><path d="M366 264H398V296"/>
          <path d="M398 356V390H366"/><path d="M246 390H214V356"/>
        </g>
        <rect x="230" y="286" width="138" height="82" rx="6" fill="#e8fbff" opacity=".95"/>
        ${barcodeBars(242, 294, 66, 31)}
        <text x="299" y="357" text-anchor="middle" font-family="'Courier New', monospace" font-size="9" letter-spacing="2.4" fill="#04121c">8410123456789</text>
        <rect x="214" y="324" width="170" height="2.5" fill="url(#flBeam)" filter="url(#glowSmall)"/>

        <rect x="164" y="452" width="282" height="30" fill="#07131f" stroke="#6fe8ff" stroke-opacity=".14"/>
        ${mono(184, 472, 'CÁMARA ACTIVA', { size: 10, fill: '#6fe8ff', spacing: 2 })}
        <circle cx="420" cy="467" r="5" fill="#78ffb8"/>

        <!-- product card -->
        <rect x="178" y="496" width="254" height="182" rx="12" fill="#08141f" stroke="#6fe8ff" stroke-opacity=".22"/>
        ${sans(192, 528, 'Yogur natural', { size: 21 })}
        ${mono(192, 548, 'Open Food Facts · 250 g', { size: 10, fill: '#7f99af', spacing: 1 })}
        <circle cx="398" cy="528" r="21" fill="url(#flA)" stroke="#d6ffe8" stroke-opacity=".65"/>
        ${sans(398, 536, 'A', { size: 22, anchor: 'middle', fill: '#04241a' })}

        ${[
          ['ENERGÍA', 0.46, '60 kcal'],
          ['PROTEÍNAS', 0.35, '4,1 g'],
          ['CARBOHIDRATOS', 0.62, '5,8 g'],
          ['GRASAS', 0.22, '1,9 g'],
        ]
          .map(([label, ratio, value], i) => {
            const y = 576 + i * 24;
            return `${mono(192, y, label, { size: 9.5, fill: '#8fa9bf', spacing: 1 })}
              ${bar(292, y - 8, 92, 5, '#16324a')}
              ${bar(292, y - 8, Math.round(92 * ratio), 5, '#6fe8ff', 0.9)}
              ${mono(426, y, value, { size: 9.5, fill: '#b9f5ff', anchor: 'end', spacing: 0.6 })}`;
          })
          .join('')}

        <!-- tabs -->
        <line x1="164" y1="690" x2="446" y2="690" stroke="#6fe8ff" stroke-opacity=".14"/>
        ${mono(226, 712, 'Escanear', { size: 10.5, fill: '#9bf2ff', anchor: 'middle', spacing: 0.8 })}
        ${mono(306, 712, 'Recientes', { size: 10.5, fill: '#5d7388', anchor: 'middle', spacing: 0.8 })}
        ${mono(386, 712, 'Favoritos', { size: 10.5, fill: '#5d7388', anchor: 'middle', spacing: 0.8 })}
        <rect x="196" y="722" width="60" height="2" rx="1" fill="#6fe8ff"/>
      `,
    })}

    <!-- connector -->
    <path d="M476 330H544" stroke="#6fe8ff" stroke-opacity=".4" stroke-dasharray="4 6"/>
    <circle cx="544" cy="330" r="4" fill="#6fe8ff"/>

    <!-- product HUD -->
    ${card(560, 180, 540, 380)}
    ${panelHead(560, 222, 540, 'PRODUCTO / OPEN FOOD FACTS', 'API v2')}
    ${sans(584, 280, 'Yogur natural', { size: 36 })}
    ${mono(584, 306, 'CÓDIGO 8410123456789 · CATEGORÍA LÁCTEOS', { size: 10.5, fill: '#7f99af', spacing: 1 })}
    <circle cx="1026" cy="282" r="34" fill="url(#flA)" stroke="#d6ffe8" stroke-opacity=".6"/>
    ${sans(1026, 295, 'A', { size: 36, anchor: 'middle', fill: '#04241a' })}
    ${mono(1034, 344, 'NUTRISCORE', { size: 9.5, fill: '#5d7388', anchor: 'end', spacing: 1.6 })}

    ${[
      ['ENERGÍA', '60 kcal', 0.46],
      ['PROTEÍNAS', '4,1 g', 0.35],
      ['CARBOHIDRATOS', '5,8 g', 0.62],
      ['GRASAS', '1,9 g', 0.22],
      ['SAL', '0,12 g', 0.14],
    ]
      .map(([label, value, ratio], i) => {
        const y = 378 + i * 34;
        return `${mono(584, y, label, { size: 11, fill: '#9bb5c9', spacing: 1.4 })}
          ${bar(724, y - 9, 220, 7, '#12293d')}
          ${bar(724, y - 9, Math.round(220 * ratio), 7, i === 0 ? '#ffb38e' : '#6fe8ff', 0.9)}
          ${mono(1096, y, value, { size: 11, fill: '#e6f8ff', anchor: 'end', spacing: 0.8 })}`;
      })
      .join('')}

    ${chip(584, 500, 118, 'LÁCTEOS')}
    ${chip(712, 500, 124, 'SIN GLUTEN')}
    ${chip(846, 500, 132, 'FAVORITO')}

    <!-- scan info -->
    ${card(560, 590, 540, 128)}
    ${panelHead(560, 630, 540, 'ESCANEO', '1.1.1')}
    ${mono(584, 660, 'Kotlin · Jetpack Compose · CameraX', { size: 11.5, fill: '#b9f5ff', spacing: 0.8 })}
    ${mono(584, 684, 'Consulta Open Food Facts por código de barras', { size: 11, fill: '#7f99af', spacing: 0.6 })}
    ${mono(584, 704, 'Favoritos y recientes guardados en el dispositivo', { size: 11, fill: '#7f99af', spacing: 0.6 })}

    <!-- floating markers -->
    <g fill="#9bf2ff">
      <circle cx="118" cy="220" r="3" opacity=".7"/><circle cx="520" cy="196" r="2.4" opacity=".6"/>
      <circle cx="530" cy="690" r="2.6" opacity=".65" fill="#ffb38e"/><circle cx="1120" cy="560" r="2.6" opacity=".6"/>
    </g>
  `,
});

/* -------------------------------------------------------------------------- */
/*  02 — Norvelang Tables                                                     */
/* -------------------------------------------------------------------------- */

const chair = (cx, cy, angle = 0) =>
  `<g transform="rotate(${angle} ${cx} ${cy})">
    <rect x="${cx - 15}" y="${cy - 12}" width="30" height="24" rx="8" fill="#0d2133" stroke="#6fe8ff" stroke-opacity=".55" stroke-width="1.4"/>
    <path d="M${cx - 10} ${cy - 12}v24M${cx + 10} ${cy - 12}v24" stroke="#6fe8ff" stroke-opacity=".2"/>
  </g>`;

const tables = wrapScene({
  fig: '03',
  title: 'TABLES',
  tag: 'ANDROID / PREACT + CAPACITOR / MESAS Y SALAS',
  seed: 42,
  defs: `
    <linearGradient id="tbFloor" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b1a29"/><stop offset="1" stop-color="#060d16"/></linearGradient>
    <radialGradient id="tbTable" cx="38%" cy="30%" r="75%"><stop offset="0" stop-color="#23405a"/><stop offset=".55" stop-color="#102336"/><stop offset="1" stop-color="#07121d"/></radialGradient>
  `,
  art: `
    <ellipse cx="490" cy="760" rx="430" ry="56" fill="url(#floorGlow)" filter="url(#blur)"/>

    <!-- floor plan board -->
    <g filter="url(#shadow)"><rect x="104" y="150" width="744" height="570" rx="14" fill="#07111b" stroke="#6fe8ff" stroke-opacity=".3"/></g>
    <rect x="104" y="150" width="744" height="570" rx="14" fill="url(#tbFloor)" stroke="#6fe8ff" stroke-opacity=".25"/>
    <rect x="122" y="196" width="708" height="506" rx="6" fill="url(#grid)" stroke="#6fe8ff" stroke-opacity=".2"/>

    <!-- top bar -->
    <line x1="104" y1="196" x2="848" y2="196" stroke="#6fe8ff" stroke-opacity=".22"/>
    <circle cx="132" cy="173" r="5" fill="#ff8a5c"/><circle cx="150" cy="173" r="5" fill="#ffd166"/><circle cx="168" cy="173" r="5" fill="#78ffb8"/>
    ${mono(196, 178, 'SALA PRINCIPAL', { size: 12, fill: '#9bf2ff', spacing: 2 })}
    ${chip(636, 160, 86, '100%', { h: 26, size: 10 })}
    ${chip(732, 160, 98, 'MESAS 03', { h: 26, size: 10 })}

    <!-- walls -->
    <path d="M142 216H810V664H520V686H370V664H142Z" fill="none" stroke="#9bf2ff" stroke-opacity=".6" stroke-width="5" stroke-linejoin="round"/>
    <path d="M370 664A150 150 0 0 1 520 664" fill="none" stroke="#6fe8ff" stroke-opacity=".45" stroke-dasharray="5 6"/>
    ${mono(158, 240, 'W-01 / 12.4 m', { size: 9, fill: '#5d7388', spacing: 1.2 })}
    ${mono(794, 648, 'W-04', { size: 9, fill: '#5d7388', spacing: 1.2, anchor: 'end' })}

    <!-- round table M01 -->
    <ellipse cx="300" cy="404" rx="66" ry="64" fill="#000" opacity=".45" filter="url(#blur)"/>
    <circle cx="300" cy="396" r="62" fill="url(#tbTable)" stroke="#9bf2ff" stroke-opacity=".75" stroke-width="2"/>
    <circle cx="300" cy="396" r="46" fill="none" stroke="#6fe8ff" stroke-opacity=".25" stroke-dasharray="4 6"/>
    ${chair(300, 320, 0)}${chair(300, 472, 180)}${chair(224, 396, -90)}${chair(376, 396, 90)}
    ${sans(300, 392, 'M01', { size: 19, anchor: 'middle' })}
    ${mono(300, 412, '4 PAX', { size: 9, fill: '#6fe8ff', anchor: 'middle', spacing: 2 })}

    <!-- square table M02 -->
    <ellipse cx="560" cy="380" rx="74" ry="70" fill="#000" opacity=".45" filter="url(#blur)"/>
    <rect x="504" y="320" width="112" height="112" rx="14" fill="url(#tbTable)" stroke="#9bf2ff" stroke-opacity=".75" stroke-width="2"/>
    <rect x="520" y="336" width="80" height="80" rx="8" fill="none" stroke="#6fe8ff" stroke-opacity=".25" stroke-dasharray="4 6"/>
    ${chair(478, 348, -90)}${chair(478, 404, -90)}${chair(642, 348, 90)}${chair(642, 404, 90)}
    ${sans(560, 374, 'M02', { size: 19, anchor: 'middle' })}
    ${mono(560, 394, '4 PAX', { size: 9, fill: '#6fe8ff', anchor: 'middle', spacing: 2 })}

    <!-- long table M03 -->
    <ellipse cx="400" cy="590" rx="130" ry="54" fill="#000" opacity=".45" filter="url(#blur)"/>
    <rect x="300" y="556" width="200" height="66" rx="12" fill="url(#tbTable)" stroke="#9bf2ff" stroke-opacity=".75" stroke-width="2"/>
    <rect x="318" y="572" width="164" height="34" rx="6" fill="none" stroke="#6fe8ff" stroke-opacity=".25" stroke-dasharray="4 6"/>
    ${chair(348, 524, 0)}${chair(400, 524, 0)}${chair(452, 524, 0)}
    ${chair(348, 652, 180)}${chair(400, 652, 180)}${chair(452, 652, 180)}
    ${sans(400, 586, 'M03', { size: 19, anchor: 'middle', fill: '#ffb38e' })}
    ${mono(400, 604, '6 PAX · RESERVADA', { size: 8.5, fill: '#ffb38e', anchor: 'middle', spacing: 1.6 })}

    ${mono(730, 606, 'BARRA', { size: 11, fill: '#5d7388', spacing: 2.4 })}
    <rect x="690" y="560" width="100" height="70" rx="8" fill="none" stroke="#6fe8ff" stroke-opacity=".2" stroke-dasharray="5 6"/>

    <!-- guests panel -->
    ${card(886, 180, 236, 470)}
    ${panelHead(886, 222, 236, 'INVITADOS', '12 / 14')}
    ${['Marta', 'Joan', 'Laia', 'Pere', 'Aina', 'Nil', 'Clara', 'Biel']
      .map((name, i) => {
        const y = 254 + i * 40;
        return `<circle cx="906" cy="${y}" r="4" fill="${i === 7 ? '#78ffb8' : '#6fe8ff'}" opacity="${i === 7 ? 1 : 0.7}"/>
          ${sans(922, y + 4, name, { size: 14, weight: 600 })}
          ${mono(1100, y + 4, i < 4 ? 'M01 · 1' : i < 6 ? 'M02 · 1' : 'M03 · 1', { size: 9, fill: '#7f99af', anchor: 'end', spacing: 0.8 })}`;
      })
      .join('')}
    <rect x="902" y="590" width="204" height="40" rx="7" fill="#6fe8ff" fill-opacity=".14" stroke="#6fe8ff" stroke-opacity=".5"/>
    ${mono(1004, 615, '+ AÑADIR INVITADO', { size: 10, fill: '#9bf2ff', anchor: 'middle', spacing: 1.4 })}

    ${card(886, 670, 236, 50)}
    ${mono(904, 700, 'GUARDAR / EXPORTAR', { size: 10.5, fill: '#9bf2ff', spacing: 1.6 })}
    <path d="M1090 694l8 0-5 8-6-8Z" fill="none" stroke="#6fe8ff" stroke-opacity=".6"/>

    <!-- ambient marks -->
    <circle cx="70" cy="220" r="3" fill="#9bf2ff" opacity=".6"/>
    <circle cx="864" cy="128" r="2.4" fill="#9bf2ff" opacity=".55"/>
    <circle cx="560" cy="746" r="2.6" fill="#ffb38e" opacity=".6"/>
  `,
});

/* -------------------------------------------------------------------------- */
/*  04 — Norvelang                                                            */
/* -------------------------------------------------------------------------- */

const norvelang = wrapScene({
  fig: '04',
  title: 'NORVELANG',
  tag: 'PYTHON / LENGUAJE DE DATOS / CSV · JSON · XML · SQLITE · EXCEL',
  seed: 51,
  defs: `
    <linearGradient id="nvCard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1a2a"/><stop offset="1" stop-color="#07121d"/></linearGradient>
    <linearGradient id="nvFlow" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4f9dff" stop-opacity=".2"/><stop offset="1" stop-color="#9bf2ff" stop-opacity=".9"/></linearGradient>
  `,
  art: `
    <ellipse cx="592" cy="740" rx="470" ry="60" fill="url(#floorGlow)" filter="url(#blur)"/>
    <ellipse cx="592" cy="440" rx="490" ry="150" transform="rotate(-12 592 440)" fill="none" stroke="#6fe8ff" stroke-opacity=".12"/>

    <!-- query bar -->
    <g filter="url(#shadow)"><rect x="104" y="140" width="976" height="98" rx="14" fill="url(#nvCard)" stroke="#6fe8ff" stroke-opacity=".32"/></g>
    ${mono(132, 174, 'CONSULTA / NORVELANG', { size: 10.5, fill: '#6fe8ff', spacing: 2 })}
    ${mono(1054, 174, 'CLI · REPL · PYTHON API', { size: 9.5, fill: '#5d7388', anchor: 'end', spacing: 1.4 })}
    <text x="132" y="214" font-family="'Courier New', monospace" font-size="21" xml:space="preserve"><tspan fill="#e9fbff">ventas.csv</tspan><tspan fill="#3d5a73"> | </tspan><tspan fill="#6fe8ff">use</tspan><tspan fill="#b9c9d9"> nombre, total</tspan><tspan fill="#3d5a73"> | </tspan><tspan fill="#6fe8ff">where</tspan><tspan fill="#b9c9d9"> total &gt; 30</tspan><tspan fill="#3d5a73"> | </tspan><tspan fill="#6fe8ff">limit</tspan><tspan fill="#b9c9d9"> 10</tspan></text>

    <!-- sources -->
    ${[
      ['CSV', 'ventas.csv'],
      ['JSON', 'clientes.json'],
      ['XML', 'stock.xml'],
      ['SQLITE', 'pedidos.db'],
      ['EXCEL', 'precios.xlsx'],
    ]
      .map(([format, file], i) => {
        const y = 280 + i * 68;
        const cy = y + 29;
        return `<g>
          <path d="M304 ${cy} C 342 ${cy} 338 450 372 450" fill="none" stroke="#6fe8ff" stroke-opacity=".28" stroke-width="1.4"/>
          <rect x="104" y="${y}" width="200" height="58" rx="10" fill="#08141f" stroke="#6fe8ff" stroke-opacity=".24"/>
          <rect x="118" y="${y + 14}" width="${format.length > 4 ? 62 : 48}" height="30" rx="6" fill="rgba(111,232,255,0.1)" stroke="#6fe8ff" stroke-opacity=".45"/>
          ${mono(118 + (format.length > 4 ? 31 : 24), y + 34, format, { size: 9.5, fill: '#9bf2ff', anchor: 'middle', spacing: 1 })}
          ${sans(118 + (format.length > 4 ? 74 : 60), y + 35, file, { size: 14, weight: 600, fill: '#dbeaf7' })}
        </g>`;
      })
      .join('')}
    <circle cx="372" cy="450" r="5" fill="#9bf2ff"/>

    <!-- pipeline -->
    <g filter="url(#shadow)"><rect x="372" y="280" width="300" height="330" rx="14" fill="url(#nvCard)" stroke="#6fe8ff" stroke-opacity=".32"/></g>
    ${panelHead(372, 322, 300, 'PIPELINE', '4 PASOS')}
    ${[
      ['01', 'use', 'selecciona columnas'],
      ['02', 'where', 'filtra filas'],
      ['03', 'join', 'une fuentes'],
      ['04', 'limit', 'corta el resultado'],
    ]
      .map(([num, stage, desc], i) => {
        const y = 342 + i * 58;
        return `<g>
          <rect x="392" y="${y}" width="260" height="46" rx="8" fill="#0a1a2a" stroke="#6fe8ff" stroke-opacity=".22"/>
          ${mono(408, y + 28, num, { size: 10, fill: '#3d5a73', spacing: 0.6 })}
          ${mono(440, y + 28, stage, { size: 14, fill: '#9bf2ff', spacing: 0.8 })}
          ${mono(636, y + 28, desc, { size: 9.5, fill: '#7f99af', anchor: 'end', spacing: 0.4 })}
        </g>`;
      })
      .join('')}
    ${chip(392, 574, 122, 'GRAMÁTICA LARK', { h: 24, size: 8.5 })}
    ${chip(524, 574, 128, 'JOIN AUTOMÁTICO', { h: 24, size: 8.5 })}

    <!-- output -->
    <path d="M676 450H714" stroke="url(#nvFlow)" stroke-width="4" stroke-linecap="round"/>
    <path d="M708 438L728 450L708 462Z" fill="#9bf2ff"/>
    <g filter="url(#shadow)"><rect x="724" y="280" width="356" height="330" rx="14" fill="url(#nvCard)" stroke="#6fe8ff" stroke-opacity=".32"/></g>
    ${panelHead(724, 322, 356, 'RESULTADO', 'DATAFRAME · PANDAS')}
    ${mono(748, 356, 'NOMBRE', { size: 9.5, fill: '#5d7388', spacing: 1.8 })}
    ${mono(1056, 356, 'TOTAL', { size: 9.5, fill: '#5d7388', anchor: 'end', spacing: 1.8 })}
    <line x1="744" y1="368" x2="1060" y2="368" stroke="#6fe8ff" stroke-opacity=".22"/>
    ${[
      ['Ana', 42, 0.9],
      ['Luis', 38, 0.82],
      ['Marta', 35, 0.76],
      ['Joan', 33, 0.72],
      ['Laia', 31, 0.68],
    ]
      .map(([name, total, ratio], i) => {
        const y = 398 + i * 40;
        return `<g>
          ${sans(748, y, name, { size: 15, weight: 600, fill: '#dbeaf7' })}
          ${bar(808, y - 10, 150, 7, '#12293d')}
          ${bar(808, y - 10, Math.round(150 * ratio), 7, '#6fe8ff', 0.9)}
          ${mono(1056, y, String(total), { size: 13, fill: '#e9fbff', anchor: 'end', spacing: 0.4 })}
          <line x1="744" y1="${y + 16}" x2="1060" y2="${y + 16}" stroke="#6fe8ff" stroke-opacity=".08"/>
        </g>`;
      })
      .join('')}
    ${mono(748, 598, '5 filas · columnas desambiguadas', { size: 10, fill: '#7f99af', spacing: 0.6 })}

    <!-- python api -->
    <g filter="url(#shadow)"><rect x="104" y="650" width="976" height="86" rx="14" fill="url(#nvCard)" stroke="#6fe8ff" stroke-opacity=".32"/></g>
    <text x="132" y="700" font-family="'Courier New', monospace" font-size="17" xml:space="preserve"><tspan fill="#e9fbff">df = norve.</tspan><tspan fill="#6fe8ff">execute_query</tspan><tspan fill="#b9c9d9">(</tspan><tspan fill="#ffb38e">"data.csv | use name, age | limit 10"</tspan><tspan fill="#b9c9d9">)</tspan></text>
    ${chip(862, 674, 92, 'PYPI: NORVE', { h: 28, size: 9.5 })}
    ${chip(964, 674, 92, 'LICENCIA MIT', { h: 28, size: 9.5 })}

    <g fill="#9bf2ff">
      <circle cx="80" cy="300" r="3" opacity=".6"/><circle cx="1120" cy="250" r="2.4" opacity=".55"/>
      <circle cx="640" cy="760" r="2.6" opacity=".6" fill="#ffb38e"/><circle cx="1134" cy="620" r="2.6" opacity=".55"/>
    </g>
  `,
});

/* -------------------------------------------------------------------------- */
/*  05 — Léxica                                                               */
/* -------------------------------------------------------------------------- */

const lexica = wrapScene({
  fig: '05',
  title: 'LÉXICA',
  tag: 'WEB / PREACT + VITE / APRENDER PALABRAS',
  seed: 63,
  defs: `
    <linearGradient id="lxCard" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#11283d"/><stop offset=".55" stop-color="#0a1725"/><stop offset="1" stop-color="#060e17"/></linearGradient>
    <radialGradient id="lxGlow" cx="50%" cy="30%" r="70%"><stop offset="0" stop-color="#3d8bff" stop-opacity=".22"/><stop offset="1" stop-color="#3d8bff" stop-opacity="0"/></radialGradient>
  `,
  art: `
    <ellipse cx="420" cy="440" rx="380" ry="300" fill="url(#lxGlow)"/>
    <ellipse cx="592" cy="440" rx="500" ry="150" transform="rotate(-12 592 440)" fill="none" stroke="#6fe8ff" stroke-opacity=".14"/>
    <ellipse cx="592" cy="440" rx="430" ry="300" transform="rotate(22 592 440)" fill="none" stroke="#4f9dff" stroke-opacity=".12" stroke-dasharray="5 10"/>

    <!-- stacked cards -->
    <g transform="rotate(-7 420 440)" filter="url(#shadow)">
      <rect x="214" y="216" width="400" height="452" rx="20" fill="#08131f" stroke="#6fe8ff" stroke-opacity=".22"/>
    </g>
    <g transform="rotate(5 420 440)" filter="url(#shadow)">
      <rect x="224" y="200" width="400" height="452" rx="20" fill="#091624" stroke="#6fe8ff" stroke-opacity=".3"/>
    </g>

    <!-- top card -->
    <g filter="url(#shadow)">
      <rect x="212" y="180" width="416" height="468" rx="20" fill="url(#lxCard)" stroke="#9bf2ff" stroke-opacity=".65" stroke-width="1.6"/>
    </g>
    <path d="M212 206Q212 180 238 180H602Q628 180 628 206" fill="none" stroke="#9bf2ff" stroke-opacity=".5"/>
    ${chip(240, 208, 172, 'VOCABULARIO · NIVEL 2', { h: 28, size: 10 })}
    ${mono(600, 227, '12 / 20', { size: 11, fill: '#5d7388', anchor: 'end', spacing: 1.4 })}

    ${sans(420, 298, '¿Qué significa', { size: 25, anchor: 'middle', weight: 600, fill: '#b9c9d9' })}
    ${sans(420, 344, '«efímero»?', { size: 42, anchor: 'middle' })}
    <path d="M300 364H540" stroke="#6fe8ff" stroke-opacity=".25"/>

    ${[
      ['A', 'Que dura poco tiempo.', true],
      ['B', 'Que brilla mucho.', false],
      ['C', 'Que pesa muy poco.', false],
      ['D', 'Que ocurre de noche.', false],
    ]
      .map(([letter, text, correct], i) => {
        const y = 392 + i * 60;
        return `<g>
          <rect x="244" y="${y}" width="352" height="48" rx="10" fill="${correct ? 'rgba(111,232,255,0.12)' : '#08131f'}" stroke="${correct ? '#6fe8ff' : '#6fe8ff'}" stroke-opacity="${correct ? '.9' : '.2'}" stroke-width="${correct ? 2 : 1.2}"/>
          ${mono(266, y + 30, letter, { size: 13, fill: correct ? '#9bf2ff' : '#5d7388', spacing: 0 })}
          ${sans(294, y + 30, text, { size: 16, weight: correct ? 700 : 500, fill: correct ? '#f2f6fa' : '#9bb5c9' })}
        </g>`;
      })
      .join('')}

    <line x1="244" y1="636" x2="596" y2="636" stroke="#6fe8ff" stroke-opacity=".15"/>
    ${bar(244, 648, 300, 6, '#12293d')}
    ${bar(244, 648, 180, 6, '#6fe8ff', 0.9)}
    ${mono(596, 662, 'SESIÓN · 20 PREGUNTAS', { size: 9.5, fill: '#5d7388', anchor: 'end', spacing: 1.4 })}

    <!-- connector -->
    <path d="M640 330H710" stroke="#6fe8ff" stroke-opacity=".4" stroke-dasharray="4 6"/>
    <circle cx="710" cy="330" r="4" fill="#6fe8ff"/>

    <!-- session HUD -->
    ${card(722, 180, 382, 470)}
    ${panelHead(722, 222, 382, 'SESIÓN ACTUAL', 'PREACT 11')}
    <circle cx="818" cy="338" r="58" fill="none" stroke="#132b40" stroke-width="12"/>
    <circle cx="818" cy="338" r="58" fill="none" stroke="#6fe8ff" stroke-width="12" stroke-dasharray="219 365" stroke-linecap="round" transform="rotate(-90 818 338)"/>
    ${sans(818, 342, '12', { size: 34, anchor: 'middle' })}
    ${mono(818, 362, 'DE 20', { size: 9, fill: '#6fe8ff', anchor: 'middle', spacing: 2 })}

    ${[
      ['ACIERTOS', '12'],
      ['FALLOS', '03'],
      ['RACHA', '7 días'],
    ]
      .map(([label, value], i) => {
        const y = 292 + i * 44;
        return `${mono(914, y, label, { size: 10, fill: '#7f99af', spacing: 1.6 })}
          ${sans(1064, y + 1, value, { size: 20, anchor: 'end' })}`;
      })
      .join('')}

    <line x1="744" y1="432" x2="1082" y2="432" stroke="#6fe8ff" stroke-opacity=".15"/>
    ${mono(744, 462, 'UNIVERSO LÉXICO', { size: 10, fill: '#6fe8ff', spacing: 1.8 })}
    ${['7 familias', '4 niveles', '10 · 20 · 30'].map((t, i) => chip(744 + i * 116, 478, 108, t, { h: 28, size: 10 })).join('')}
    ${mono(744, 544, 'SELECCIÓN ALEATORIA INDEXADA', { size: 10, fill: '#7f99af', spacing: 1.2 })}
    ${mono(744, 566, 'Búsqueda por prefijo · 100 resultados', { size: 10, fill: '#7f99af', spacing: 0.8 })}
    ${mono(744, 604, 'SIN BACKEND', { size: 10.5, fill: '#9bf2ff', spacing: 1.6 })}
    ${mono(744, 626, 'Diccionario offline en IndexedDB', { size: 10.5, fill: '#b9f5ff', spacing: 0.6 })}

    <!-- note -->
    ${card(722, 672, 382, 54)}
    ${mono(744, 704, 'JUGAR SIN CONEXIÓN · 64 BLOQUES', { size: 10.5, fill: '#9bf2ff', spacing: 1.4 })}

    <g fill="#9bf2ff">
      <circle cx="120" cy="200" r="3" opacity=".6"/><circle cx="676" cy="150" r="2.4" opacity=".55"/>
      <circle cx="150" cy="660" r="2.6" opacity=".6" fill="#ffb38e"/><circle cx="1134" cy="470" r="2.6" opacity=".55"/>
    </g>
  `,
});

/* -------------------------------------------------------------------------- */
/*  04 — Wikinox                                                              */
/* -------------------------------------------------------------------------- */

const wikinox = wrapScene({
  fig: '06',
  title: 'WIKINOX',
  tag: 'WEB / PREACT + TYPESCRIPT / WIKI DE MATEMÁTICAS',
  seed: 24,
  defs: `
    <linearGradient id="wkPage" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1624"/><stop offset="1" stop-color="#060d16"/></linearGradient>
    <linearGradient id="wkCurve" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4f9dff"/><stop offset=".55" stop-color="#79eaff"/><stop offset="1" stop-color="#d5faff"/></linearGradient>
  `,
  art: `
    <ellipse cx="592" cy="470" rx="480" ry="290" fill="url(#floorGlow)" opacity=".55" filter="url(#blur)"/>

    <!-- wiki window -->
    <g filter="url(#shadow)"><rect x="104" y="160" width="976" height="560" rx="14" fill="url(#wkPage)" stroke="#6fe8ff" stroke-opacity=".32"/></g>
    <rect x="104" y="160" width="976" height="560" rx="14" fill="none" stroke="#6fe8ff" stroke-opacity=".28"/>
    <line x1="104" y1="204" x2="1080" y2="204" stroke="#6fe8ff" stroke-opacity=".2"/>
    <circle cx="132" cy="182" r="5" fill="#ff8a5c"/><circle cx="150" cy="182" r="5" fill="#ffd166"/><circle cx="168" cy="182" r="5" fill="#78ffb8"/>
    <rect x="330" y="169" width="520" height="26" rx="13" fill="#08131f" stroke="#6fe8ff" stroke-opacity=".18"/>
    ${mono(352, 186, 'loxewyx.github.io/Wikinox/', { size: 10.5, fill: '#7f99af', spacing: 0.8 })}
    ${mono(1058, 186, 'ES / EN', { size: 10, fill: '#6fe8ff', anchor: 'end', spacing: 1.6 })}

    <!-- sidebar -->
    <rect x="105" y="205" width="214" height="514" fill="#07121d" opacity=".72"/>
    <line x1="319" y1="205" x2="319" y2="719" stroke="#6fe8ff" stroke-opacity=".18"/>
    ${mono(128, 242, 'MATEMÁTICAS', { size: 10.5, fill: '#6fe8ff', spacing: 2.2 })}
    ${[
      ['Álgebra', false],
      ['Cálculo', true],
      ['Geometría', false],
      ['Probabilidad', false],
      ['Estadística', false],
      ['Álgebra lineal', false],
    ]
      .map(([name, active], i) => {
        const y = 282 + i * 42;
        return `<g>
          <rect x="120" y="${y - 24}" width="184" height="34" rx="7" fill="${active ? 'rgba(111,232,255,0.12)' : 'transparent'}" stroke="${active ? '#6fe8ff' : 'transparent'}" stroke-opacity=".4"/>
          ${active ? `<rect x="120" y="${y - 24}" width="3" height="34" rx="1.5" fill="#6fe8ff"/>` : ''}
          ${sans(138, y, name, { size: 14.5, weight: active ? 700 : 500, fill: active ? '#f2f6fa' : '#8fa9bf' })}
        </g>`;
      })
      .join('')}
    <line x1="128" y1="556" x2="296" y2="556" stroke="#6fe8ff" stroke-opacity=".14"/>
    ${mono(128, 584, 'DIFICULTAD', { size: 9.5, fill: '#5d7388', spacing: 1.8 })}
    ${['Básico', 'Medio', 'Avanzado'].map((t, i) => chip(128 + i * 58, 598, 54, t, { h: 25, size: 8.5, fill: i === 1 ? 'rgba(111,232,255,0.16)' : '#07131f' })).join('')}

    <!-- article -->
    ${mono(352, 246, 'CÁLCULO / TEMA 03', { size: 10, fill: '#6fe8ff', spacing: 2 })}
    ${sans(352, 290, 'Derivada', { size: 40 })}
    ${bar(352, 310, 330, 6, '#12293d')}
    ${bar(352, 326, 250, 6, '#12293d')}

    <!-- formula block -->
    <rect x="352" y="352" width="344" height="112" rx="10" fill="#08131f" stroke="#6fe8ff" stroke-opacity=".22"/>
    <text x="378" y="410" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="30" fill="#e9fbff">f′(x) = lim</text>
    <text x="500" y="420" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="15" fill="#9bf2ff">h→0</text>
    <text x="576" y="400" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="23" fill="#e9fbff">f(x + h) − f(x)</text>
    <line x1="530" y1="410" x2="662" y2="410" stroke="#9bf2ff" stroke-opacity=".8" stroke-width="1.6"/>
    <text x="596" y="438" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="24" fill="#e9fbff">h</text>

    <!-- body lines -->
    ${bar(352, 496, 340, 7, '#16324a')}
    ${bar(352, 514, 310, 7, '#16324a')}
    ${bar(352, 532, 262, 7, '#16324a')}
    ${bar(352, 566, 300, 7, '#16324a')}
    ${bar(352, 584, 210, 7, '#16324a')}

    ${chip(352, 624, 92, 'LÍMITES')}
    ${chip(454, 624, 104, 'FUNCIONES')}
    ${chip(568, 624, 112, 'GRÁFICAS')}

    <!-- plot card -->
    ${card(724, 228, 330, 300, { rx: 12 })}
    ${panelHead(724, 268, 330, 'GRÁFICA INTERACTIVA', 'KATEX')}
    <!-- axes grid -->
    <g opacity=".2" stroke="#6fe8ff">
      ${Array.from({ length: 7 }, (_, i) => `<path d="M${756 + i * 44} 296V490"/>`).join('')}
      ${Array.from({ length: 5 }, (_, i) => `<path d="M756 ${296 + i * 48.5}H1020"/>`).join('')}
    </g>
    <path d="M756 490H1020M756 490V296" stroke="#9bb5c9" stroke-opacity=".55" stroke-width="1.5"/>
    <path d="M756 392H1020" stroke="#6fe8ff" stroke-opacity=".2" stroke-dasharray="4 5"/>
    <!-- curve f(x) = x^2 -->
    <path d="M762 488 C 810 484 842 462 868 420 C 892 382 910 338 924 298" fill="none" stroke="url(#wkCurve)" stroke-width="3.4" filter="url(#glowSmall)"/>
    <circle cx="888" cy="380" r="6" fill="#d5faff" stroke="#07131f" stroke-width="2"/>
    <path d="M866 458 L950 330" stroke="#ffb38e" stroke-opacity=".75" stroke-width="1.8" stroke-dasharray="6 5"/>
    ${mono(776, 318, 'f(x) = x²', { size: 12, fill: '#9bf2ff', spacing: 1 })}
    ${mono(1008, 512, 'x', { size: 11, fill: '#7f99af', anchor: 'end', spacing: 1 })}
    ${mono(744, 500, 'y', { size: 11, fill: '#7f99af', anchor: 'start', spacing: 1 })}
    ${mono(724 + 18, 500, 'TANGENTE EN x₁', { size: 9, fill: '#ffb38e', spacing: 1.4 })}

    <!-- footer note -->
    ${card(724, 550, 330, 134)}
    ${mono(746, 582, 'OPEN SOURCE · WIKI', { size: 10.5, fill: '#9bf2ff', spacing: 1.8 })}
    ${mono(746, 610, 'Temas, categorías y niveles', { size: 11, fill: '#b9f5ff', spacing: 0.5 })}
    ${mono(746, 632, 'Fórmulas con KaTeX y remark-math', { size: 11, fill: '#8fa9bf', spacing: 0.5 })}
    ${mono(746, 654, 'Gráficas con function-plot', { size: 11, fill: '#8fa9bf', spacing: 0.5 })}
    ${chip(938, 570, 98, 'PREACT', { h: 26, size: 9.5 })}

    <g fill="#9bf2ff">
      <circle cx="86" cy="300" r="3" opacity=".6"/><circle cx="1096" cy="250" r="2.4" opacity=".55"/>
      <circle cx="640" cy="752" r="2.6" opacity=".6" fill="#ffb38e"/><circle cx="1120" cy="650" r="2.6" opacity=".55"/>
    </g>
  `,
});

/* -------------------------------------------------------------------------- */
/*  05 — ProFit                                                               */
/* -------------------------------------------------------------------------- */

const profit = wrapScene({
  fig: '02',
  title: 'PROFIT',
  tag: 'ANDROID / PREACT + CAPACITOR / RUTINAS Y ENTRENOS',
  seed: 35,
  defs: `
    ${phoneClip('pfScreen', 140, 120)}
    <linearGradient id="pfBtn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7feaff"/><stop offset="1" stop-color="#4db8ff"/></linearGradient>
    <linearGradient id="pfBar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9bf2ff"/><stop offset="1" stop-color="#2f8dff"/></linearGradient>
  `,
  art: `
    <ellipse cx="420" cy="740" rx="360" ry="54" fill="url(#floorGlow)" filter="url(#blur)"/>
    <ellipse cx="592" cy="440" rx="480" ry="150" transform="rotate(-14 592 440)" fill="none" stroke="#6fe8ff" stroke-opacity=".14"/>

    ${phone({
      x: 140,
      y: 120,
      id: 'pfScreen',
      screen: `
        <rect x="154" y="146" width="282" height="576" fill="#060d16"/>
        <rect x="154" y="146" width="282" height="150" fill="#0c2338"/>
        <rect x="154" y="146" width="282" height="150" fill="url(#ambient)"/>
        ${mono(176, 196, 'ENTRENO DE HOY', { size: 10, spacing: 2 })}
        ${sans(176, 232, 'Torso · Fuerza', { size: 26 })}
        ${mono(176, 256, '4 ejercicios · 68 min', { size: 10.5, fill: '#8fa9bf', spacing: 0.6 })}
        ${chip(342, 214, 78, 'SEMANA 3', { h: 26, size: 9.5 })}

        ${[
          ['Press banca', '4 × 8 · 60 kg', '12:40'],
          ['Dominadas', '4 × 6 · +10 kg', '10:15'],
          ['Remo con barra', '3 × 10 · 45 kg', '09:30'],
          ['Press militar', '3 × 10 · 32 kg', '08:05'],
        ]
          .map(([name, detail, time], i) => {
            const y = 324 + i * 76;
            return `<g>
              <rect x="170" y="${y - 26}" width="250" height="62" rx="10" fill="#08141f" stroke="#6fe8ff" stroke-opacity=".2"/>
              <circle cx="194" cy="${y + 5}" r="11" fill="${i < 2 ? '#6fe8ff' : 'none'}" fill-opacity=".16" stroke="#6fe8ff" stroke-opacity=".65"/>
              ${i < 2 ? `<path d="M188 ${y + 5}l4 4 8-8" fill="none" stroke="#9bf2ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
              ${sans(218, y, name, { size: 16, weight: 600 })}
              ${mono(218, y + 19, detail, { size: 9.5, fill: '#7f99af', spacing: 0.8 })}
              ${mono(406, y, time, { size: 9.5, fill: '#5d7388', anchor: 'end', spacing: 0.6 })}
            </g>`;
          })
          .join('')}

        <rect x="170" y="642" width="250" height="46" rx="10" fill="url(#pfBtn)"/>
        ${mono(295, 670, 'INICIAR ENTRENO', { size: 11.5, fill: '#03111a', anchor: 'middle', weight: 700, spacing: 1.8 })}

        <line x1="154" y1="704" x2="436" y2="704" stroke="#6fe8ff" stroke-opacity=".14"/>
        ${mono(206, 717, 'Rutinas', { size: 9.5, fill: '#6fe8ff', anchor: 'middle', spacing: 0.6 })}
        ${mono(274, 717, 'Entrenos', { size: 9.5, fill: '#5d7388', anchor: 'middle', spacing: 0.6 })}
        ${mono(342, 717, 'Progreso', { size: 9.5, fill: '#5d7388', anchor: 'middle', spacing: 0.6 })}
        ${mono(404, 717, 'Ajustes', { size: 9.5, fill: '#5d7388', anchor: 'middle', spacing: 0.6 })}
      `,
    })}

    <path d="M466 330H544" stroke="#6fe8ff" stroke-opacity=".4" stroke-dasharray="4 6"/>
    <circle cx="544" cy="330" r="4" fill="#6fe8ff"/>

    <!-- weekly progress -->
    ${card(560, 180, 540, 250)}
    ${panelHead(560, 222, 540, 'PROGRESO SEMANAL', 'SEMANA 47')}
    <line x1="600" y1="386" x2="1060" y2="386" stroke="#6fe8ff" stroke-opacity=".22"/>
    ${[
      ['L', 0.48],
      ['M', 0.7],
      ['X', 0.36],
      ['J', 0.82],
      ['V', 0.62],
      ['S', 0.9],
      ['D', 0.24],
    ]
      .map(([day, ratio], i) => {
        const x = 616 + i * 64;
        const h = Math.round(132 * ratio);
        return `<rect x="${x}" y="${386 - h}" width="34" height="${h}" rx="6" fill="url(#pfBar)" opacity="${day === 'D' ? '.35' : '.9'}"/>
          ${mono(x + 17, 410, day, { size: 11, fill: day === 'S' ? '#9bf2ff' : '#7f99af', anchor: 'middle', spacing: 0 })}
          ${mono(x + 17, 386 - h - 8, `${Math.round(ratio * 10)}k`, { size: 9, fill: '#5d7388', anchor: 'middle', spacing: 0 })}`;
      })
      .join('')}

    <!-- stats -->
    ${card(560, 452, 260, 140)}
    ${mono(584, 486, 'VOLUMEN', { size: 10, fill: '#6fe8ff', spacing: 1.8 })}
    ${sans(584, 524, '12.480 kg', { size: 30 })}
    ${mono(584, 550, 'SESIONES', { size: 10, fill: '#7f99af', spacing: 1.8 })}
    ${sans(584, 574, '4 / 5', { size: 18 })}
    ${bar(750, 560, 46, 6, '#12293d')}
    ${bar(750, 560, 37, 6, '#6fe8ff', 0.9)}

    ${card(840, 452, 260, 140)}
    ${mono(864, 486, 'RACHA', { size: 10, fill: '#6fe8ff', spacing: 1.8 })}
    ${sans(864, 524, '6 días', { size: 30 })}
    ${mono(864, 550, 'BIBLIOTECA', { size: 10, fill: '#7f99af', spacing: 1.8 })}
    ${sans(864, 574, '441 ejercicios', { size: 18 })}

    <!-- reminder -->
    ${card(560, 614, 540, 104)}
    <circle cx="596" cy="666" r="18" fill="none" stroke="#6fe8ff" stroke-opacity=".7" stroke-width="2"/>
    <path d="M596 656v10l7 4" fill="none" stroke="#9bf2ff" stroke-width="2" stroke-linecap="round"/>
    ${mono(632, 652, 'RECORDATORIO · 18:30', { size: 11, fill: '#6fe8ff', spacing: 1.8 })}
    ${sans(632, 684, 'Torso · Fuerza', { size: 20 })}
    ${mono(1076, 682, 'L M X J V', { size: 10, fill: '#7f99af', anchor: 'end', spacing: 1.6 })}

    <!-- dumbbell -->
    <g transform="translate(986 738) rotate(-14)" fill="none" stroke="#6fe8ff" stroke-opacity=".5" stroke-width="2.4" stroke-linecap="round">
      <path d="M-60 0H60"/>
      <rect x="-78" y="-18" width="16" height="36" rx="4" fill="#07131f"/>
      <rect x="-94" y="-12" width="12" height="24" rx="3" fill="#07131f"/>
      <rect x="62" y="-18" width="16" height="36" rx="4" fill="#07131f"/>
      <rect x="82" y="-12" width="12" height="24" rx="3" fill="#07131f"/>
    </g>

    <g fill="#9bf2ff">
      <circle cx="104" cy="230" r="3" opacity=".6"/><circle cx="530" cy="170" r="2.4" opacity=".55"/>
      <circle cx="1130" cy="330" r="2.6" opacity=".6" fill="#ffb38e"/><circle cx="80" cy="640" r="2.6" opacity=".55"/>
    </g>
  `,
});

/* -------------------------------------------------------------------------- */
/*  06 — Protea                                                               */
/* -------------------------------------------------------------------------- */

const protea = wrapScene({
  fig: '01',
  title: 'PROTEA',
  tag: 'PYTHON + RUST (PYO3) / COMPILADOR / NASM · INTEL x86_64',
  seed: 58,
  defs: `
    <linearGradient id="ptCode" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1725"/><stop offset="1" stop-color="#060d16"/></linearGradient>
    <linearGradient id="ptArrow" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4f9dff"/><stop offset="1" stop-color="#9bf2ff"/></linearGradient>
  `,
  art: `
    <ellipse cx="592" cy="470" rx="480" ry="260" fill="url(#floorGlow)" opacity=".5" filter="url(#blur)"/>

    <!-- top chips -->
    ${chip(104, 140, 148, 'PROTEA 0.0.1', { h: 30, size: 11 })}
    ${chip(264, 140, 126, 'RUST + PYO3', { h: 30, size: 10 })}
    ${chip(384, 140, 178, 'BORROW CHECKER', { h: 30, size: 10 })}
    ${chip(574, 140, 196, 'NASM · INTEL x86_64', { h: 30, size: 10 })}
    ${mono(1080, 160, '0.0.1 / 2026', { size: 10.5, fill: '#5d7388', anchor: 'end', spacing: 1.6 })}

    <!-- source panel -->
    <g filter="url(#shadow)"><rect x="90" y="204" width="474" height="470" rx="14" fill="url(#ptCode)" stroke="#6fe8ff" stroke-opacity=".32"/></g>
    <rect x="90" y="204" width="474" height="470" rx="14" fill="none" stroke="#6fe8ff" stroke-opacity=".26"/>
    <rect x="90" y="204" width="474" height="46" rx="14" fill="#0b1a29"/>
    <line x1="90" y1="250" x2="564" y2="250" stroke="#6fe8ff" stroke-opacity=".2"/>
    <circle cx="118" cy="227" r="5" fill="#ff8a5c"/><circle cx="136" cy="227" r="5" fill="#ffd166"/><circle cx="154" cy="227" r="5" fill="#78ffb8"/>
    ${mono(182, 232, 'suma.p', { size: 12, fill: '#9bf2ff', spacing: 1.4 })}
    ${mono(542, 232, 'FUENTE / PROTEA', { size: 9.5, fill: '#5d7388', anchor: 'end', spacing: 1.4 })}

    ${[
      [1, [['fn', '#6fe8ff'], [' suma', '#e9fbff'], ['(a', '#9bb5c9'], [': i64', '#ffb38e'], [', b', '#9bb5c9'], [': i64', '#ffb38e'], [') -> ', '#6fe8ff'], ['i64', '#ffb38e'], [' {', '#6fe8ff']]],
      [2, [['    let', '#6fe8ff'], [' total ', '#e9fbff'], ['=', '#6fe8ff'], [' a ', '#9bb5c9'], ['+', '#6fe8ff'], [' b;', '#9bb5c9']]],
      [3, [['    total', '#e9fbff']]],
      [4, [['}', '#6fe8ff']]],
      [5, [['']]],
      [6, [['// compila a ensamblador x86_64', '#5d7388']]],
    ]
      .map(([line, spans]) => {
        const y = 314 + (line - 1) * 42;
        const content = spans
          .map(([text, fill]) => `<tspan fill="${fill}">${text.replace(/</g, '&lt;')}</tspan>`)
          .join('');
        return mono(116, y, String(line), { size: 12, fill: '#3d5a73', spacing: 0 }) +
          `<text x="158" y="${y}" font-family="'Courier New', monospace" font-size="20" xml:space="preserve">${content}</text>`;
      })
      .join('')}

    <line x1="116" y1="562" x2="538" y2="562" stroke="#6fe8ff" stroke-opacity=".15"/>
    ${mono(116, 592, 'TIPADO ESTÁTICO', { size: 10.5, fill: '#6fe8ff', spacing: 1.6 })}
    ${mono(116, 616, 'Arrays fijos, referencias y punteros', { size: 11, fill: '#8fa9bf', spacing: 0.5 })}
    ${mono(116, 638, 'Compilador en Python + Rust (PyO3)', { size: 11, fill: '#8fa9bf', spacing: 0.5 })}

    <!-- asm panel -->
    <g filter="url(#shadow)"><rect x="620" y="204" width="474" height="470" rx="14" fill="url(#ptCode)" stroke="#6fe8ff" stroke-opacity=".32"/></g>
    <rect x="620" y="204" width="474" height="470" rx="14" fill="none" stroke="#6fe8ff" stroke-opacity=".26"/>
    <rect x="620" y="204" width="474" height="46" rx="14" fill="#0b1a29"/>
    <line x1="620" y1="250" x2="1094" y2="250" stroke="#6fe8ff" stroke-opacity=".2"/>
    <circle cx="648" cy="227" r="5" fill="#ff8a5c"/><circle cx="666" cy="227" r="5" fill="#ffd166"/><circle cx="684" cy="227" r="5" fill="#78ffb8"/>
    ${mono(712, 232, 'suma.asm', { size: 12, fill: '#9bf2ff', spacing: 1.4 })}
    ${mono(1072, 232, 'SALIDA / NASM', { size: 9.5, fill: '#5d7388', anchor: 'end', spacing: 1.4 })}

    ${[
      [1, [['suma:', '#9bf2ff']]],
      [2, [['    ', ''], ['push', '#6fe8ff'], [' rbp', '#e9fbff']]],
      [3, [['    ', ''], ['mov', '#6fe8ff'], [' rbp, rsp', '#e9fbff']]],
      [4, [['    ', ''], ['add', '#6fe8ff'], [' rdi, rsi', '#e9fbff']]],
      [5, [['    ', ''], ['mov', '#6fe8ff'], [' rax, rdi', '#e9fbff']]],
      [6, [['    ', ''], ['pop', '#6fe8ff'], [' rbp', '#e9fbff']]],
      [7, [['    ', ''], ['ret', '#6fe8ff']]],
    ]
      .map(([line, spans]) => {
        const y = 314 + (line - 1) * 42;
        const content = spans
          .map(([text, fill]) => `<tspan fill="${fill}">${text.replace(/</g, '&lt;')}</tspan>`)
          .join('');
        return mono(646, y, String(line), { size: 12, fill: '#3d5a73', spacing: 0 }) +
          `<text x="688" y="${y}" font-family="'Courier New', monospace" font-size="20" xml:space="preserve">${content}</text>`;
      })
      .join('')}

    <line x1="646" y1="562" x2="1068" y2="562" stroke="#6fe8ff" stroke-opacity=".15"/>
    <circle cx="654" cy="592" r="5" fill="#78ffb8"/>
    ${mono(670, 596, 'COMPILACIÓN CORRECTA', { size: 10.5, fill: '#78ffb8', spacing: 1.6 })}
    ${mono(646, 624, 'Intel x86_64 · Linux · NASM', { size: 11, fill: '#8fa9bf', spacing: 0.5 })}
    ${mono(646, 646, 'En desarrollo: más arquitecturas', { size: 11, fill: '#7f99af', spacing: 0.5 })}

    <!-- compile arrow -->
    <rect x="564" y="380" width="56" height="18" fill="#060d16" opacity=".92"/>
    ${mono(592, 393, 'proteac.py', { size: 8.5, fill: '#9bf2ff', anchor: 'middle', spacing: 0.4 })}
    <path d="M578 420H614" stroke="url(#ptArrow)" stroke-width="4" stroke-linecap="round"/>
    <path d="M608 407L630 420L608 433Z" fill="#9bf2ff"/>
    <rect x="576" y="444" width="32" height="16" fill="#060d16" opacity=".92"/>
    ${mono(592, 456, 'ASM', { size: 8.5, fill: '#7f99af', anchor: 'middle', spacing: 1.2 })}

    <!-- bottom note -->
    ${card(90, 700, 1004, 56)}
    ${mono(118, 734, 'PROTEA', { size: 13, fill: '#9bf2ff', spacing: 2.4 })}
    ${sans(208, 736, 'Lenguaje de sistemas tipo Rust, asistido por IA, que transpila a ensamblador', { size: 15, weight: 500, fill: '#b9c9d9' })}
    ${mono(1066, 734, 'MIT', { size: 11, fill: '#5d7388', anchor: 'end', spacing: 1.8 })}

    <g fill="#9bf2ff">
      <circle cx="70" cy="300" r="3" opacity=".6"/><circle cx="1120" cy="360" r="2.4" opacity=".55"/>
      <circle cx="590" cy="690" r="2.6" opacity=".6" fill="#ffb38e"/><circle cx="1134" cy="620" r="2.6" opacity=".55"/>
    </g>
  `,
});

const renders = {
  'protea.svg': protea,
  'profit.svg': profit,
  'tables.svg': tables,
  'norvelang.svg': norvelang,
  'lexica.svg': lexica,
  'wikinox.svg': wikinox,
  'foodlens.svg': foodlens,
};

for (const [name, content] of Object.entries(renders)) {
  writeFileSync(new URL(name, renderDir), content);
}

console.log(`Generated ${Object.keys(icons).length} icons and ${Object.keys(renders).length} renders.`);
