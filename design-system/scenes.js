/**
 * VidyaVerse scene library.
 *
 *  - stageScene()   : light, illustrated, INTERACTIVE 2D scenes used in VidyaView and as topic thumbnails.
 *  - mountStage()   : wires the small per-topic interactions (heart rate, orbit play/pause, circuit switch).
 *  - vrScene()      : the warm dark "dome" scenes used inside VidyaLearn VR (hotspot coordinates are tuned to these).
 *
 * HONESTY NOTE: these are hand-drawn animated SVG illustrations, NOT real 3D models.
 * Real assets plug in through topic.assets = { model, vrVideo, poster } (see data/syllabus.js and
 * assets/README.md). When an asset is supplied, VidyaView renders it instead of the illustration.
 */
import { escapeHtml } from './components.js';

/* -------------------------------------------------------------------------- */
/* Planet data (trilingual)                                                    */
/* -------------------------------------------------------------------------- */
const TYPE = {
  rocky: { en: 'Rocky planet', mr: 'खडकाळ ग्रह', hi: 'चट्टानी ग्रह' },
  gas: { en: 'Gas giant', mr: 'वायुरूप महाकाय ग्रह', hi: 'गैसीय विशाल ग्रह' },
  ice: { en: 'Ice giant', mr: 'हिमरूप महाकाय ग्रह', hi: 'हिम विशाल ग्रह' },
};

export const PLANETS = [
  { id: 'mercury', r: 26, size: 3.2, color: '#A8A29E', t: 4, type: 'rocky',
    name: { en: 'Mercury', mr: 'बुध', hi: 'बुध' },
    period: { en: '88 days', mr: '८८ दिवस', hi: '88 दिन' } },
  { id: 'venus', r: 40, size: 5, color: '#EAB308', t: 7, type: 'rocky',
    name: { en: 'Venus', mr: 'शुक्र', hi: 'शुक्र' },
    period: { en: '225 days', mr: '२२५ दिवस', hi: '225 दिन' } },
  { id: 'earth', r: 54, size: 5.2, color: '#15803D', t: 10, type: 'rocky',
    name: { en: 'Earth', mr: 'पृथ्वी', hi: 'पृथ्वी' },
    period: { en: '365 days (1 year)', mr: '३६५ दिवस (१ वर्ष)', hi: '365 दिन (1 वर्ष)' } },
  { id: 'mars', r: 68, size: 4.2, color: '#DC2626', t: 15, type: 'rocky',
    name: { en: 'Mars', mr: 'मंगळ', hi: 'मंगल' },
    period: { en: '687 days', mr: '६८७ दिवस', hi: '687 दिन' } },
  { id: 'jupiter', r: 85, size: 9, color: '#D97706', t: 30, type: 'gas',
    name: { en: 'Jupiter', mr: 'गुरू', hi: 'बृहस्पति' },
    period: { en: 'about 12 years', mr: 'सुमारे १२ वर्षे', hi: 'लगभग 12 वर्ष' } },
  { id: 'saturn', r: 101, size: 7.5, color: '#CA8A04', t: 45, type: 'gas', ring: true,
    name: { en: 'Saturn', mr: 'शनी', hi: 'शनि' },
    period: { en: 'about 29 years', mr: 'सुमारे २९ वर्षे', hi: 'लगभग 29 वर्ष' } },
  { id: 'uranus', r: 114, size: 6, color: '#7FA9A6', t: 62, type: 'ice',
    name: { en: 'Uranus', mr: 'अरुण', hi: 'अरुण' },
    period: { en: 'about 84 years', mr: 'सुमारे ८४ वर्षे', hi: 'लगभग 84 वर्ष' } },
  { id: 'neptune', r: 126, size: 6, color: '#8E9AAF', t: 80, type: 'ice',
    name: { en: 'Neptune', mr: 'वरुण', hi: 'वरुण' },
    period: { en: 'about 165 years', mr: 'सुमारे १६५ वर्षे', hi: 'लगभग 165 वर्ष' } },
];

const pick = (obj, lang) => (obj && (obj[lang] || obj.en)) || '';
export const planetTypeLabel = (type, lang) => pick(TYPE[type], lang);

/* -------------------------------------------------------------------------- */
/* Light stage scenes                                                          */
/* -------------------------------------------------------------------------- */
function heartStage(tid, L, thumb) {
  return `
    <defs>
      <linearGradient id="${tid}-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#FFF1EC"/><stop offset="1" stop-color="#FEE2E2"/>
      </linearGradient>
      <radialGradient id="${tid}-glow" cx="50%" cy="52%" r="50%">
        <stop offset="0" stop-color="#FCA5A5" stop-opacity=".55"/><stop offset="1" stop-color="#FCA5A5" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="400" height="260" fill="url(#${tid}-bg)"/>
    <circle cx="200" cy="138" r="120" fill="url(#${tid}-glow)"/>
    <g transform="translate(200 140) scale(.9) translate(-200 -166)">
      <!-- vessels -->
      <path d="M185 78 C185 36, 238 36, 238 82" fill="none" stroke="#B91C1C" stroke-width="19" stroke-linecap="round"/>
      <path d="M150 62 L150 118" fill="none" stroke="#7F1D1D" stroke-width="17" stroke-linecap="round"/>
      <path class="flow" d="M185 78 C185 36, 238 36, 238 82" fill="none" stroke="#FEE2E2" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="3 14"/>
      <path class="flow" d="M150 62 L150 118" fill="none" stroke="#FCA5A5" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="3 14"/>
      <!-- beating heart -->
      <g class="heart-beat">
        <path d="M200 250 C140 212, 118 166, 126 122 C133 88, 175 82, 200 112 C225 82, 267 88, 274 122 C282 166, 260 212, 200 250 Z"
          fill="#DC2626" stroke="#1C1917" stroke-width="4" stroke-linejoin="round"/>
        <ellipse cx="164" cy="145" rx="22" ry="18" fill="#7F1D1D" opacity=".72"/>
        <ellipse cx="236" cy="145" rx="22" ry="18" fill="#EF4444" opacity=".85"/>
        <ellipse cx="168" cy="194" rx="20" ry="27" fill="#7F1D1D" opacity=".62"/>
        <ellipse cx="234" cy="194" rx="22" ry="29" fill="#F87171" opacity=".6"/>
        <path d="M200 120 L200 236" stroke="#FEE2E2" stroke-width="5" stroke-linecap="round" stroke-dasharray="6 5"/>
        <path d="M150 104 C140 124, 138 150, 146 176" stroke="#FEE2E2" stroke-width="4" stroke-linecap="round" fill="none" opacity=".55"/>
      </g>
    </g>
    ${thumb ? '' : `
    <g font-family="var(--font-body)" font-size="11" font-weight="700" fill="#44403C">
      <circle cx="18" cy="54" r="6" fill="#7F1D1D" stroke="#1C1917" stroke-width="1.5"/><text x="30" y="58">${escapeHtml(L.legendPoor)}</text>
      <circle cx="18" cy="34" r="6" fill="#EF4444" stroke="#1C1917" stroke-width="1.5"/><text x="30" y="38">${escapeHtml(L.legendRich)}</text>
    </g>`}
  `;
}

function solarStage(tid, L, thumb, lang) {
  const orbits = PLANETS.map((p) =>
    `<circle cx="200" cy="130" r="${p.r}" fill="none" stroke="#D6D3D1" stroke-width="1.2" stroke-dasharray="3 4"/>`).join('');
  const bodies = PLANETS.map((p) => `
    <g class="orbit" data-planet="${p.id}" style="--t:${p.t}s">
      <g transform="translate(${200 + p.r} 130)">
        <circle class="focus-ring" r="${p.size + 6}" fill="none" stroke="#F97316" stroke-width="2.5"/>
        ${p.ring ? `<ellipse rx="${p.size * 2}" ry="${p.size * 0.6}" transform="rotate(-20)" fill="none" stroke="#FDE047" stroke-width="2.2"/>` : ''}
        <circle r="${p.size}" fill="${p.color}" stroke="#1C1917" stroke-width="1.4"/>
        ${thumb ? '' : `<title>${escapeHtml(pick(p.name, lang))}</title>`}
      </g>
    </g>`).join('');
  return `
    <defs>
      <radialGradient id="${tid}-bg" cx="50%" cy="50%" r="70%">
        <stop offset="0" stop-color="#FFF7ED"/><stop offset="1" stop-color="#FDE9C9"/>
      </radialGradient>
      <radialGradient id="${tid}-sun" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#FDE047"/><stop offset="1" stop-color="#F97316"/>
      </radialGradient>
    </defs>
    <rect width="400" height="260" fill="url(#${tid}-bg)"/>
    ${orbits}
    <circle cx="200" cy="130" r="26" fill="#F97316" opacity=".16"/>
    <circle cx="200" cy="130" r="14" fill="url(#${tid}-sun)" stroke="#1C1917" stroke-width="2"/>
    ${bodies}
    ${thumb ? '' : `<text x="14" y="24" text-anchor="start" font-family="var(--font-body)" font-size="10" font-weight="700" fill="#78716C">${escapeHtml(L.notToScale)}</text>`}
  `;
}

function circuitStage(tid, L, thumb) {
  return `
    <defs>
      <linearGradient id="${tid}-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#F0FDF4"/><stop offset="1" stop-color="#FEF9C3"/>
      </linearGradient>
      <radialGradient id="${tid}-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#FDE047" stop-opacity=".9"/><stop offset="1" stop-color="#FDE047" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="400" height="260" fill="url(#${tid}-bg)"/>
    <!-- copper wire loop -->
    <rect x="78" y="62" width="244" height="142" rx="20" fill="none" stroke="#B45309" stroke-width="7"/>
    <rect class="electrons" x="78" y="62" width="244" height="142" rx="20" fill="none" stroke="#FEF08A" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="2 16"/>
    <!-- dry cell (left) -->
    <g>
      <rect x="56" y="104" width="44" height="58" rx="8" fill="#FFFFFF" stroke="#1C1917" stroke-width="3"/>
      <rect x="68" y="95" width="20" height="10" rx="3" fill="#EAB308" stroke="#1C1917" stroke-width="2.4"/>
      <rect x="56" y="140" width="44" height="22" rx="0" fill="#FEE2E2" stroke="#1C1917" stroke-width="0"/>
      <text x="78" y="128" text-anchor="middle" font-family="var(--font-heading)" font-size="15" font-weight="800" fill="#DC2626">+</text>
      <text x="78" y="154" text-anchor="middle" font-family="var(--font-heading)" font-size="12" font-weight="800" fill="#1C1917">1.5V</text>
    </g>
    <!-- switch (top) -->
    <g>
      <rect x="165" y="54" width="70" height="16" rx="8" fill="#FFFFFF" stroke="#15803D" stroke-width="2.6"/>
      <circle cx="172" cy="62" r="6" fill="#15803D" stroke="#1C1917" stroke-width="2"/>
      <circle cx="228" cy="62" r="6" fill="#15803D" stroke="#1C1917" stroke-width="2"/>
      <g class="switch-lever" style="transform-origin:172px 62px; transform-box: view-box;">
        <line x1="172" y1="62" x2="228" y2="62" stroke="#1C1917" stroke-width="5" stroke-linecap="round"/>
      </g>
    </g>
    <!-- bulb (right) -->
    <g>
      <circle class="bulb-glow" cx="322" cy="133" r="52" fill="url(#${tid}-glow)"/>
      <circle class="bulb-glass" cx="322" cy="128" r="25" fill="#FEF9C3" stroke="#1C1917" stroke-width="3"/>
      <path d="M311 150 L311 134 Q322 112 333 134 L333 150" fill="none" stroke="#1C1917" stroke-width="2.6" stroke-linejoin="round"/>
      <path class="filament" d="M313 134 Q317 124 322 134 Q327 124 331 134" fill="none" stroke="#78716C" stroke-width="2.6" stroke-linecap="round"/>
      <rect x="311" y="150" width="22" height="16" rx="4" fill="#A8A29E" stroke="#1C1917" stroke-width="2.4"/>
    </g>
    ${thumb ? '' : `
    <g font-family="var(--font-body)" font-size="11" font-weight="800" fill="#1C1917" text-anchor="middle">
      <text x="78" y="186">${escapeHtml(L.lblCell)}</text>
      <text x="200" y="40">${escapeHtml(L.lblSwitch)}</text>
      <text x="322" y="188">${escapeHtml(L.lblBulb)}</text>
      <text x="200" y="228">${escapeHtml(L.lblWire)}</text>
    </g>`}
  `;
}

function genericStage(tid, L, title) {
  return `
    <defs>
      <linearGradient id="${tid}-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#FFF7ED"/><stop offset="1" stop-color="#DCFCE7"/>
      </linearGradient>
    </defs>
    <rect width="400" height="260" fill="url(#${tid}-bg)"/>
    <g fill="none" stroke="#15803D" stroke-width="2" opacity=".55">
      <ellipse cx="200" cy="118" rx="78" ry="30"/>
      <ellipse cx="200" cy="118" rx="78" ry="30" transform="rotate(60 200 118)"/>
      <ellipse cx="200" cy="118" rx="78" ry="30" transform="rotate(-60 200 118)"/>
    </g>
    <circle cx="200" cy="118" r="13" fill="#F97316" stroke="#1C1917" stroke-width="2.5"/>
    <text x="200" y="205" text-anchor="middle" font-family="var(--font-heading)" font-size="15" font-weight="800" fill="#1C1917">${escapeHtml(title)}</text>
    <text x="200" y="226" text-anchor="middle" font-family="var(--font-body)" font-size="11" font-weight="700" fill="#78716C">${escapeHtml(L.comingSoon)}</text>
  `;
}

/**
 * Returns a complete <svg> string.
 * @param topic  topic object (id, title…)
 * @param lang   'en' | 'mr' | 'hi'
 * @param L      i18n text object (for in-scene labels)
 * @param opts   { thumb?: boolean }
 */
export function stageScene(topic, lang, L, { thumb = false } = {}) {
  const tid = `${thumb ? 'th' : 'st'}-${topic.id}`.replace(/[^a-z0-9-]/gi, '');
  const title = (topic.title && (topic.title[lang] || topic.title.en)) || '';
  let inner;
  if (topic.id === 'human-heart') inner = heartStage(tid, L, thumb);
  else if (topic.id === 'solar-system') inner = solarStage(tid, L, thumb, lang);
  else if (topic.id === 'electric-circuits') inner = circuitStage(tid, L, thumb);
  else inner = genericStage(tid, L, title);

  return `<svg class="stage-svg${thumb ? ' stage-svg--thumb' : ''}" data-topic="${escapeHtml(topic.id)}" viewBox="0 0 400 260"
    preserveAspectRatio="xMidYMid slice" role="img" aria-label="${escapeHtml(title)}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}

/* -------------------------------------------------------------------------- */
/* Stage interaction controls                                                  */
/* -------------------------------------------------------------------------- */
export function stageControls(topic, lang, L) {
  if (topic.id === 'human-heart') {
    return `
      <div class="chip-row" role="group" aria-label="${escapeHtml(L.ctrlHeartAria)}">
        <button type="button" class="chip is-active" data-act="rate" data-rate="rest">😴 ${escapeHtml(L.ctrlRest)}</button>
        <button type="button" class="chip" data-act="rate" data-rate="run">🏃 ${escapeHtml(L.ctrlRun)}</button>
      </div>
      <p class="stage-info" data-role="info" aria-live="polite">${escapeHtml(L.heartRest)}</p>`;
  }
  if (topic.id === 'solar-system') {
    return `
      <div class="chip-row" role="group" aria-label="${escapeHtml(L.ctrlPlanetAria)}">
        <button type="button" class="chip chip--ghost" data-act="pause" aria-pressed="false">⏸ ${escapeHtml(L.ctrlPause)}</button>
        ${PLANETS.map((p) => `<button type="button" class="chip" data-act="planet" data-planet="${p.id}"><span class="dot" style="background:${p.color}"></span>${escapeHtml(pick(p.name, lang))}</button>`).join('')}
      </div>
      <p class="stage-info" data-role="info" aria-live="polite">${escapeHtml(L.solarHint)}</p>`;
  }
  if (topic.id === 'electric-circuits') {
    return `
      <div class="chip-row" role="group" aria-label="${escapeHtml(L.ctrlSwitchAria)}">
        <button type="button" class="chip chip--wide is-active" data-act="switch" aria-pressed="true">💡 ${escapeHtml(L.ctrlSwitchOn)}</button>
      </div>
      <p class="stage-info" data-role="info" aria-live="polite">${escapeHtml(L.circuitClosed)}</p>`;
  }
  return '';
}

/** Wires up the controls rendered by stageControls(). Returns nothing; listeners die with the DOM. */
export function mountStage(root, topic, lang, L) {
  const svg = root.querySelector('.stage-svg');
  const info = root.querySelector('[data-role="info"]');
  if (!svg) return;
  const say = (msg) => { if (info) info.textContent = msg; };

  if (topic.id === 'human-heart') {
    root.querySelectorAll('[data-act="rate"]').forEach((btn) => btn.addEventListener('click', () => {
      const run = btn.dataset.rate === 'run';
      svg.style.setProperty('--beat', run ? '0.45s' : '0.9s');
      root.querySelectorAll('[data-act="rate"]').forEach((b) => b.classList.toggle('is-active', b === btn));
      say(run ? L.heartRun : L.heartRest);
    }));
    svg.style.setProperty('--beat', '0.9s');
  }

  if (topic.id === 'solar-system') {
    const pauseBtn = root.querySelector('[data-act="pause"]');
    pauseBtn?.addEventListener('click', () => {
      const paused = svg.classList.toggle('is-paused');
      pauseBtn.setAttribute('aria-pressed', String(paused));
      pauseBtn.textContent = paused ? `▶ ${L.ctrlPlay}` : `⏸ ${L.ctrlPause}`;
    });
    root.querySelectorAll('[data-act="planet"]').forEach((btn) => btn.addEventListener('click', () => {
      const id = btn.dataset.planet;
      const p = PLANETS.find((x) => x.id === id);
      svg.querySelectorAll('.orbit').forEach((o) => o.classList.toggle('is-focus', o.dataset.planet === id));
      root.querySelectorAll('[data-act="planet"]').forEach((b) => b.classList.toggle('is-active', b === btn));
      say(`${pick(p.name, lang)} · ${planetTypeLabel(p.type, lang)} · ${L.orbitTime}: ${pick(p.period, lang)}`);
    }));
  }

  if (topic.id === 'electric-circuits') {
    const btn = root.querySelector('[data-act="switch"]');
    btn?.addEventListener('click', () => {
      const closed = !svg.classList.contains('is-open'); // currently closed → open it
      svg.classList.toggle('is-open', closed);
      btn.setAttribute('aria-pressed', String(!closed));
      btn.classList.toggle('is-active', !closed);
      btn.textContent = closed ? `🌑 ${L.ctrlSwitchOff}` : `💡 ${L.ctrlSwitchOn}`;
      say(closed ? L.circuitOpen : L.circuitClosed);
    });
  }
}

/* -------------------------------------------------------------------------- */
/* VR dome scenes (dark warm studio — allowed "in-VR only" by the design rules)  */
/* -------------------------------------------------------------------------- */
export function vrScene(topicId, panX, panY, L = {}) {
  const tx = panX * 0.6;
  const ty = panY * 0.4;
  const style = `width:100%; height:100%; transform: translate(${tx}px, ${ty}px); transition: transform 0.08s ease-out;`;

  if (topicId === 'human-heart') {
    return `
      <svg viewBox="0 0 400 300" style="${style}">
        <defs>
          <radialGradient id="heartGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FCA5A5" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#292524" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="200" cy="150" r="125" fill="url(#heartGlow)"/>
        <path d="M185 75 C185 35, 235 35, 235 78" fill="none" stroke="#DC2626" stroke-width="18" stroke-linecap="round"/>
        <path d="M150 65 L150 115" fill="none" stroke="#78716C" stroke-width="16" stroke-linecap="round"/>
        <g style="transform-origin: 200px 160px; animation: heartBeat 1.2s ease-in-out infinite;">
          <path d="M200 250 C140 212, 118 166, 126 122 C133 88, 175 82, 200 112 C225 82, 267 88, 274 122 C282 166, 260 212, 200 250 Z"
            fill="#DC2626" stroke="#FAF7F2" stroke-width="4"/>
          <path d="M200 118 L200 238" stroke="#FEE2E2" stroke-width="6" stroke-linecap="round" stroke-dasharray="6 4"/>
          <ellipse cx="164" cy="145" rx="22" ry="18" fill="#991B1B" opacity="0.65"/>
          <ellipse cx="236" cy="145" rx="22" ry="18" fill="#EF4444" opacity="0.65"/>
          <ellipse cx="168" cy="192" rx="20" ry="26" fill="#7F1D1D" opacity="0.65"/>
          <ellipse cx="234" cy="192" rx="22" ry="28" fill="#B91C1C" opacity="0.8"/>
        </g>
      </svg>`;
  }

  if (topicId === 'solar-system') {
    return `
      <svg viewBox="0 0 400 300" style="${style}">
        <ellipse cx="200" cy="150" rx="70" ry="34" fill="none" stroke="#D6D3D1" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.6"/>
        <ellipse cx="200" cy="150" rx="115" ry="56" fill="none" stroke="#D6D3D1" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.55"/>
        <ellipse cx="200" cy="150" rx="160" ry="78" fill="none" stroke="#EAB308" stroke-width="1.5" stroke-dasharray="6 4" opacity="0.6"/>
        <circle cx="200" cy="150" r="30" fill="#F97316" stroke="#FEF08A" stroke-width="5"/>
        <circle cx="200" cy="150" r="42" fill="#F97316" opacity="0.2"/>
        <circle cx="136" cy="144" r="12" fill="#16A34A" stroke="#FAF7F2" stroke-width="2.5"/>
        <circle cx="272" cy="112" r="10" fill="#DC2626" stroke="#FAF7F2" stroke-width="2"/>
        <g transform="translate(314, 198)">
          <ellipse cx="0" cy="0" rx="26" ry="8" transform="rotate(-18)" fill="none" stroke="#FDE047" stroke-width="4"/>
          <circle cx="0" cy="0" r="14" fill="#D97706" stroke="#FAF7F2" stroke-width="2"/>
        </g>
      </svg>`;
  }

  if (topicId === 'electric-circuits') {
    return `
      <svg viewBox="0 0 400 300" style="${style}">
        <rect x="92" y="72" width="216" height="156" rx="22" fill="none" stroke="#F97316" stroke-width="8"/>
        <rect x="92" y="72" width="216" height="156" rx="22" fill="none" stroke="#FEF08A" stroke-width="4" stroke-dasharray="10 18" style="animation: dashFlow 2.2s linear infinite;"/>
        <g transform="translate(72, 118)">
          <rect x="0" y="0" width="40" height="64" rx="8" fill="#FAF7F2" stroke="#1C1917" stroke-width="3"/>
          <rect x="10" y="-8" width="20" height="8" rx="3" fill="#EAB308" stroke="#1C1917" stroke-width="2"/>
          <text x="20" y="28" text-anchor="middle" font-size="14" font-weight="800" fill="#DC2626">+</text>
          <text x="20" y="50" text-anchor="middle" font-size="13" font-weight="800" fill="#1C1917">1.5V</text>
        </g>
        <g transform="translate(174, 52)">
          <rect x="0" y="0" width="52" height="36" rx="10" fill="#FAF7F2" stroke="#15803D" stroke-width="3"/>
          <line x1="12" y1="20" x2="40" y2="16" stroke="#15803D" stroke-width="5" stroke-linecap="round"/>
        </g>
        <g transform="translate(278, 120)">
          <circle cx="30" cy="30" r="34" fill="#FEF08A" opacity="0.35"/>
          <circle cx="30" cy="28" r="22" fill="#EAB308" stroke="#FAF7F2" stroke-width="3"/>
          <path d="M22 32 Q30 16 38 32" fill="none" stroke="#1C1917" stroke-width="3"/>
          <rect x="20" y="48" width="20" height="14" rx="4" fill="#78716C" stroke="#1C1917" stroke-width="2"/>
        </g>
      </svg>`;
  }

  // Generic placeholder dome for teacher-added lessons (no bespoke art yet).
  return `
    <svg viewBox="0 0 400 300" style="${style}">
      <g fill="none" stroke="#FDE047" stroke-width="2" opacity=".6">
        <ellipse cx="200" cy="140" rx="96" ry="36"/>
        <ellipse cx="200" cy="140" rx="96" ry="36" transform="rotate(60 200 140)"/>
        <ellipse cx="200" cy="140" rx="96" ry="36" transform="rotate(-60 200 140)"/>
      </g>
      <circle cx="200" cy="140" r="16" fill="#F97316" stroke="#FAF7F2" stroke-width="3"/>
      <text x="200" y="250" text-anchor="middle" font-size="13" font-weight="700" fill="#D6D3D1">${escapeHtml(L.comingSoon || 'Placeholder model · real 3D asset to be added')}</text>
    </svg>`;
}
