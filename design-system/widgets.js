import { escapeHtml } from './components.js';

/** Student journey stepper: VidyaContent → VidyaView → VidyaLearn VR */
export function journeyStepper(current, t) {
  const steps = [t.stepContent, t.stepView, t.stepVr];
  return `<ol class="stepper" aria-label="${escapeHtml(t.journeyAria)}">${steps.map((label, i) => {
    const n = i + 1;
    const cls = n < current ? 'is-done' : n === current ? 'is-now' : '';
    return `<li class="${cls}" ${n === current ? 'aria-current="step"' : ''}><b>${n < current ? '✓' : n}</b>${escapeHtml(label)}</li>`;
  }).join('')}</ol>`;
}

export const tr = (obj, lang) => (obj && (obj[lang] || obj.en)) || '';

/** Illustrated student (exploring science) — flat, thick-outline "tactile" style. */
export const STUDENT_ART = `
<svg viewBox="0 0 240 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Student exploring science">
  <g stroke="#1C1917" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
    <circle cx="188" cy="46" r="22" fill="#15803D"/>
    <ellipse cx="188" cy="46" rx="36" ry="9" transform="rotate(-18 188 46)" fill="none" stroke="#EAB308"/>
    <circle cx="188" cy="46" r="22" fill="#15803D" stroke-width="2.5"/>
    <path d="M176 40 q8 -6 18 -2" fill="none" stroke="#FAF7F2" stroke-width="2.5"/>
    <!-- beaker -->
    <path d="M30 118 h26 l-4 -26 h-18 z" fill="#FFFFFF"/><path d="M33 110 h20 l-1.5 8 h-17z" fill="#F97316" stroke-width="0"/>
    <path d="M34 92 h18" />
    <!-- legs -->
    <path d="M104 128 v28 M126 128 v28" fill="none" stroke-width="9"/>
    <path d="M98 158 h14 M120 158 h14" fill="none" stroke-width="6"/>
    <!-- body -->
    <rect x="90" y="78" width="50" height="54" rx="16" fill="#F97316"/>
    <rect x="82" y="86" width="14" height="40" rx="7" fill="#15803D"/>
    <!-- arm with magnifier -->
    <path d="M138 90 L168 80" fill="none" stroke="#F97316" stroke-width="12"/>
    <path d="M138 90 L168 80" fill="none" stroke="#1C1917" stroke-width="2.5" opacity="0"/>
    <circle cx="176" cy="76" r="14" fill="#FEF9C3" fill-opacity=".7"/>
    <path d="M166 86 L156 96" fill="none" stroke-width="5"/>
    <!-- head -->
    <circle cx="115" cy="52" r="26" fill="#F2C7A0"/>
    <path d="M90 50 C90 26, 140 24, 140 48 C130 40, 108 38, 90 50 Z" fill="#1C1917"/>
    <circle cx="106" cy="56" r="2.6" fill="#1C1917" stroke="none"/><circle cx="124" cy="56" r="2.6" fill="#1C1917" stroke="none"/>
    <path d="M108 66 q7 6 14 0" fill="none"/>
  </g>
  <g fill="#EAB308" stroke="#1C1917" stroke-width="1.8"><path d="M22 40 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z"/><path d="M60 22 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z"/></g>
</svg>`;

/** Illustrated teacher guiding a class at a board. */
export const TEACHER_ART = `
<svg viewBox="0 0 240 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Teacher guiding a classroom">
  <g stroke="#1C1917" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
    <!-- board -->
    <rect x="14" y="18" width="116" height="84" rx="8" fill="#FFFFFF" stroke="#15803D" stroke-width="4"/>
    <path d="M72 80 C48 66 42 52 50 44 C57 38 67 41 72 48 C77 41 87 38 94 44 C102 52 96 66 72 80 Z" fill="#DC2626"/>
    <path d="M24 90 h30 M24 28 h24" fill="none" stroke="#A8A29E" stroke-width="2.5"/>
    <circle cx="108" cy="36" r="9" fill="none" stroke="#F97316"/><circle cx="108" cy="36" r="2.5" fill="#F97316" stroke="none"/>
    <!-- desks -->
    <rect x="22" y="128" width="46" height="8" rx="3" fill="#E7B66B"/><path d="M30 136 v20 M60 136 v20" fill="none"/>
    <circle cx="44" cy="118" r="9" fill="#F2C7A0"/><path d="M35 116 q9 -12 18 0" fill="#1C1917"/>
    <rect x="82" y="128" width="46" height="8" rx="3" fill="#E7B66B"/><path d="M90 136 v20 M120 136 v20" fill="none"/>
    <circle cx="104" cy="118" r="9" fill="#E3B38A"/><path d="M95 116 q9 -12 18 0" fill="#1C1917"/>
    <!-- teacher -->
    <path d="M178 130 v28 M200 130 v28" fill="none" stroke-width="9"/>
    <rect x="164" y="82" width="50" height="56" rx="16" fill="#15803D"/>
    <path d="M164 106 L214 106" stroke="#EAB308" stroke-width="4" fill="none"/>
    <path d="M166 94 L140 76" fill="none" stroke="#15803D" stroke-width="12"/>
    <path d="M140 76 L122 58" fill="none" stroke="#B45309" stroke-width="4"/>
    <circle cx="190" cy="56" r="26" fill="#EBBE97"/>
    <path d="M164 54 C164 26, 216 26, 216 52 C206 42, 182 40, 164 54 Z" fill="#1C1917"/>
    <circle cx="190" cy="26" r="8" fill="#1C1917"/>
    <circle cx="181" cy="60" r="2.6" fill="#1C1917" stroke="none"/><circle cx="199" cy="60" r="2.6" fill="#1C1917" stroke="none"/>
    <path d="M182 70 q8 7 16 0" fill="none"/>
  </g>
</svg>`;

/** Subtle science doodles for the login background. */
export const LOGIN_BG = `
<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g fill="none" stroke="#C9B79A" stroke-width="2" opacity=".5" stroke-linecap="round">
    <g class="float"><ellipse cx="120" cy="130" rx="54" ry="20"/><ellipse cx="120" cy="130" rx="54" ry="20" transform="rotate(60 120 130)"/><ellipse cx="120" cy="130" rx="54" ry="20" transform="rotate(-60 120 130)"/><circle cx="120" cy="130" r="6" fill="#C9B79A"/></g>
    <g class="float"><circle cx="1090" cy="120" r="34"/><ellipse cx="1090" cy="120" rx="58" ry="12" transform="rotate(-20 1090 120)"/></g>
    <g class="float"><path d="M1010 600 h46 l-12 -44 v-30 h-22 v30 z"/><path d="M1020 590 h26"/></g>
    <g class="float"><path d="M90 640 c40 -50 90 -50 120 0 c-30 40 -90 40 -120 0z"/><path d="M90 640 q60 -10 120 0"/></g>
    <g class="float"><circle cx="600" cy="740" r="26"/><circle cx="600" cy="740" r="58"/><circle cx="600" cy="740" r="94"/></g>
    <g class="float"><path d="M330 70 l12 24 26 4 -19 18 5 26 -24 -13 -24 13 5 -26 -19 -18 26 -4z"/></g>
    <g class="float"><path d="M880 700 l-20 36 h40 z"/><path d="M880 700 v-18"/></g>
  </g>
  <g font-family="Outfit, sans-serif" font-weight="800" fill="#C9B79A" opacity=".45" font-size="34">
    <text class="float" x="250" y="720">H₂O</text><text class="float" x="940" y="380">F = ma</text>
    <text class="float" x="70" y="400">CO₂</text><text class="float" x="1060" y="760">V = IR</text>
  </g>
</svg>`;
