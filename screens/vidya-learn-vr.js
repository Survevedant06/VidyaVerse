import { UI_TEXT } from '../data/curriculum.js';
import { escapeHtml } from '../design-system/components.js';

function getSceneSvg(chapterId, panX, panY) {
  const tx = panX * 0.6;
  const ty = panY * 0.4;

  if (chapterId === 'human-heart') {
    return `
      <svg viewBox="0 0 400 300" style="width:100%; height:100%; transform: translate(${tx}px, ${ty}px); transition: transform 0.08s ease-out;">
        <defs>
          <radialGradient id="heartGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FCA5A5" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#292524" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="200" cy="150" r="125" fill="url(#heartGlow)"/>
        <!-- Aorta & Vena Cava -->
        <path d="M185 75 C185 35, 235 35, 235 78" fill="none" stroke="#DC2626" stroke-width="18" stroke-linecap="round"/>
        <path d="M150 65 L150 115" fill="none" stroke="#78716C" stroke-width="16" stroke-linecap="round"/>
        <!-- Main Heart Body (Pulsing) -->
        <g style="transform-origin: 200px 160px; animation: heartBeat 1.2s ease-in-out infinite;">
          <path d="M200 250 C140 212, 118 166, 126 122 C133 88, 175 82, 200 112 C225 82, 267 88, 274 122 C282 166, 260 212, 200 250 Z"
            fill="#DC2626" stroke="#FAF7F2" stroke-width="4"/>
          <!-- Septum Dividing Wall -->
          <path d="M200 118 L200 238" stroke="#FEE2E2" stroke-width="6" stroke-linecap="round" stroke-dasharray="6 4"/>
          <!-- Chambers Hints -->
          <ellipse cx="164" cy="145" rx="22" ry="18" fill="#991B1B" opacity="0.65"/>
          <ellipse cx="236" cy="145" rx="22" ry="18" fill="#EF4444" opacity="0.65"/>
          <ellipse cx="168" cy="192" rx="20" ry="26" fill="#7F1D1D" opacity="0.65"/>
          <ellipse cx="234" cy="192" rx="22" ry="28" fill="#B91C1C" opacity="0.8"/>
        </g>
      </svg>
    `;
  }

  if (chapterId === 'solar-system') {
    return `
      <svg viewBox="0 0 400 300" style="width:100%; height:100%; transform: translate(${tx}px, ${ty}px); transition: transform 0.08s ease-out;">
        <!-- Orbits -->
        <ellipse cx="200" cy="150" rx="70" ry="34" fill="none" stroke="#D6D3D1" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.6"/>
        <ellipse cx="200" cy="150" rx="115" ry="56" fill="none" stroke="#D6D3D1" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.55"/>
        <ellipse cx="200" cy="150" rx="160" ry="78" fill="none" stroke="#EAB308" stroke-width="1.5" stroke-dasharray="6 4" opacity="0.6"/>
        <!-- Sun -->
        <circle cx="200" cy="150" r="30" fill="#F97316" stroke="#FEF08A" stroke-width="5"/>
        <circle cx="200" cy="150" r="42" fill="#F97316" opacity="0.2"/>
        <!-- Earth -->
        <g style="transform-origin:200px 150px; animation: orbitSlow 16s linear infinite;">
          <circle cx="130" cy="150" r="12" fill="#16A34A" stroke="#FAF7F2" stroke-width="2.5"/>
        </g>
        <!-- Mars -->
        <circle cx="272" cy="112" r="10" fill="#DC2626" stroke="#FAF7F2" stroke-width="2"/>
        <!-- Saturn with Rings -->
        <g transform="translate(314, 198)">
          <ellipse cx="0" cy="0" rx="26" ry="8" transform="rotate(-18)" fill="none" stroke="#FDE047" stroke-width="4"/>
          <circle cx="0" cy="0" r="14" fill="#D97706" stroke="#FAF7F2" stroke-width="2"/>
        </g>
      </svg>
    `;
  }

  // Electric Circuits
  return `
    <svg viewBox="0 0 400 300" style="width:100%; height:100%; transform: translate(${tx}px, ${ty}px); transition: transform 0.08s ease-out;">
      <!-- Copper Wire Loop -->
      <rect x="92" y="72" width="216" height="156" rx="22" fill="none" stroke="#F97316" stroke-width="8"/>
      <!-- Animated Electron Flow -->
      <rect x="92" y="72" width="216" height="156" rx="22" fill="none" stroke="#FEF08A" stroke-width="4" stroke-dasharray="10 18" style="animation: dashFlow 2.2s linear infinite;"/>
      <!-- Dry Cell Battery (Left) -->
      <g transform="translate(72, 118)">
        <rect x="0" y="0" width="40" height="64" rx="8" fill="#FAF7F2" stroke="#1C1917" stroke-width="3"/>
        <rect x="10" y="-8" width="20" height="8" rx="3" fill="#EAB308" stroke="#1C1917" stroke-width="2"/>
        <text x="20" y="28" text-anchor="middle" font-size="14" font-weight="800" fill="#DC2626">+</text>
        <text x="20" y="50" text-anchor="middle" font-size="13" font-weight="800" fill="#1C1917">1.5V</text>
      </g>
      <!-- Switch (Top) -->
      <g transform="translate(174, 52)">
        <rect x="0" y="0" width="52" height="36" rx="10" fill="#FAF7F2" stroke="#15803D" stroke-width="3"/>
        <line x1="12" y1="20" x2="40" y2="16" stroke="#15803D" stroke-width="5" stroke-linecap="round"/>
      </g>
      <!-- Glowing Bulb (Right) -->
      <g transform="translate(278, 120)">
        <circle cx="30" cy="30" r="34" fill="#FEF08A" opacity="0.35"/>
        <circle cx="30" cy="28" r="22" fill="#EAB308" stroke="#FAF7F2" stroke-width="3"/>
        <path d="M22 32 Q30 16 38 32" fill="none" stroke="#1C1917" stroke-width="3"/>
        <rect x="20" y="48" width="20" height="14" rx="4" fill="#78716C" stroke="#1C1917" stroke-width="2"/>
      </g>
    </svg>
  `;
}

export function renderVidyaLearnVR(container, state, actions) {
  const t = UI_TEXT[state.lang] || UI_TEXT.en;
  const lang = state.lang;
  const chapter = state.chapters.find((c) => c.id === state.activeChapterId) || state.chapters[0];

  let stereoMode = state.stereoMode ?? true;
  let panX = 0;
  let panY = 0;
  let activeHotspot = chapter.hotspots[0];
  let quizMode = false;
  let quizIndex = 0;
  let quizScore = 0;
  let quizFinished = false;
  let lastAnswerState = null; // { selectedIdx, isCorrect }
  let gazeTimer = null;
  let gazeStart = 0;
  let gazeTargetEl = null;

  const clearGaze = () => {
    if (gazeTimer) {
      cancelAnimationFrame(gazeTimer);
      gazeTimer = null;
    }
    gazeTargetEl = null;
    const ring = container.querySelector('#gaze-ring-progress');
    if (ring) ring.style.strokeDashoffset = '113.1';
  };

  const startGaze = (el, onTrigger) => {
    clearGaze();
    gazeTargetEl = el;
    gazeStart = performance.now();
    const duration = 2000; // 2-second hands-free gaze reticle

    const tick = (now) => {
      if (gazeTargetEl !== el) return;
      const elapsed = now - gazeStart;
      const progress = Math.min(1, elapsed / duration);
      const ring = container.querySelector('#gaze-ring-progress');
      if (ring) {
        ring.style.strokeDashoffset = String(113.1 * (1 - progress));
      }
      if (progress >= 1) {
        clearGaze();
        onTrigger();
      } else {
        gazeTimer = requestAnimationFrame(tick);
      }
    };
    gazeTimer = requestAnimationFrame(tick);
  };

  const renderEyeViewport = (eyeLabel) => {
    const hotspotPinsHtml = !quizMode
      ? chapter.hotspots
          .map((hp) => {
            const isActive = activeHotspot?.id === hp.id;
            const hpLabel = hp.label[lang] || hp.label.en;
            return `
              <button type="button"
                class="vr-gaze-target vr-hotspot-pin"
                data-hotspot-id="${hp.id}"
                style="
                  position:absolute;
                  left:${hp.x}%;
                  top:${hp.y}%;
                  transform:translate(-50%, -50%);
                  padding:6px 12px;
                  border-radius:999px;
                  border:2px solid ${isActive ? '#F97316' : '#FAF7F2'};
                  background:${isActive ? '#F97316' : 'rgba(28,25,23,0.78)'};
                  color:#FAF7F2;
                  font-weight:700;
                  font-size:0.78rem;
                  cursor:pointer;
                  white-space:nowrap;
                  box-shadow:0 3px 10px rgba(0,0,0,0.35);
                ">
                ● ${escapeHtml(hpLabel)}
              </button>
            `;
          })
          .join('')
      : '';

    let hudCardHtml = '';
    if (!quizMode) {
      const hpTitle = activeHotspot.label[lang] || activeHotspot.label.en;
      const hpFact = activeHotspot.fact[lang] || activeHotspot.fact.en;
      hudCardHtml = `
        <div style="
          position:absolute;
          left:14px; right:14px; bottom:14px;
          background:var(--vr-hud-bg);
          border:2px solid var(--vr-hud-border);
          border-radius:16px;
          padding:12px 14px;
          color:var(--ink-primary);
          box-shadow:0 6px 20px rgba(0,0,0,0.28);
        ">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">
            <strong class="font-heading" style="font-size:0.98rem; color:var(--accent-primary-hover);">
              📍 ${escapeHtml(hpTitle)}
            </strong>
            <button type="button" class="vr-gaze-target vr-start-quiz-btn"
              style="padding:6px 12px; border-radius:10px; border:2px solid #C2410C; background:#F97316; color:#fff; font-weight:800; font-size:0.8rem; cursor:pointer;">
              🎯 ${escapeHtml(t.startQuizBtn)}
            </button>
          </div>
          <p style="margin:0; font-size:0.86rem; line-height:1.45; color:var(--ink-secondary);">
            ${escapeHtml(hpFact)}
          </p>
        </div>
      `;
    } else if (!quizFinished) {
      const q = chapter.quiz[quizIndex];
      const qText = q.question[lang] || q.question.en;
      const opts = q.options[lang] || q.options.en;
      hudCardHtml = `
        <div style="
          position:absolute;
          inset:14px;
          background:var(--vr-hud-bg);
          border:2px solid var(--vr-hud-border);
          border-radius:18px;
          padding:14px;
          display:flex;
          flex-direction:column;
          justify-content:space-between;
          color:var(--ink-primary);
        ">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <span class="pill-badge pill-badge--amber">${escapeHtml(t.questionWord)} ${quizIndex + 1} / ${chapter.quiz.length}</span>
              <span class="pill-badge pill-badge--emerald">Score: ${quizScore}</span>
            </div>
            <h4 class="font-heading" style="font-size:1rem; font-weight:800; line-height:1.35;">
              ${escapeHtml(qText)}
            </h4>
          </div>
          <div style="display:grid; gap:8px; margin-top:8px;">
            ${opts
              .map((opt, idx) => {
                let bg = '#FFFFFF';
                let border = '#D6D3D1';
                let color = '#1C1917';
                if (lastAnswerState) {
                  if (idx === q.correctIndex) {
                    bg = '#DCFCE7';
                    border = '#15803D';
                    color = '#15803D';
                  } else if (idx === lastAnswerState.selectedIdx && !lastAnswerState.isCorrect) {
                    bg = '#FEE2E2';
                    border = '#DC2626';
                    color = '#DC2626';
                  }
                }
                return `
                  <button type="button" class="vr-gaze-target vr-quiz-opt" data-opt-idx="${idx}"
                    style="
                      text-align:left;
                      padding:10px 12px;
                      border-radius:12px;
                      border:2px solid ${border};
                      background:${bg};
                      color:${color};
                      font-weight:700;
                      font-size:0.88rem;
                      cursor:pointer;
                    ">
                    ${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      `;
    } else {
      const pct = Math.round((quizScore / chapter.quiz.length) * 100);
      hudCardHtml = `
        <div style="
          position:absolute;
          inset:18px;
          background:var(--vr-hud-bg);
          border:2px solid #15803D;
          border-radius:20px;
          padding:18px;
          display:grid;
          place-items:center;
          text-align:center;
        ">
          <div>
            <div style="font-size:2.2rem;">🏆</div>
            <h3 class="font-heading" style="font-size:1.2rem; font-weight:800; color:#15803D;">
              ${escapeHtml(t.quizCompleteTitle)}
            </h3>
            <p style="margin:6px 0 12px; font-weight:700; color:var(--ink-primary);">
              ${quizScore} / ${chapter.quiz.length} (${pct}%) · +${chapter.xpReward} XP
            </p>
            <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
              <button type="button" class="vr-gaze-target vr-retry-quiz-btn"
                style="padding:10px 14px; border-radius:12px; border:2px solid #C2410C; background:#F97316; color:#fff; font-weight:800; cursor:pointer;">
                ↻ ${escapeHtml(t.retryQuizBtn)}
              </button>
              <button type="button" class="vr-gaze-target vr-exit-btn"
                style="padding:10px 14px; border-radius:12px; border:2px solid #D6D3D1; background:#fff; color:#1C1917; font-weight:800; cursor:pointer;">
                ← ${escapeHtml(t.backToLibrary)}
              </button>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="vr-eye-pane" style="
        position:relative;
        height: 390px;
        overflow:hidden;
        background: radial-gradient(circle at 50% 35%, #44403C 0%, #292524 100%);
      ">
        <!-- Subtle Warm Floor Perspective Grid -->
        <div aria-hidden="true" style="
          position:absolute; left:-20%; right:-20%; bottom:-30px; height:140px;
          background-image: linear-gradient(to right, rgba(250,247,242,0.09) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(250,247,242,0.09) 1px, transparent 1px);
          background-size: 28px 20px;
          transform: perspective(220px) rotateX(60deg);
          pointer-events:none;
        "></div>

        <span style="position:absolute; top:10px; left:12px; font-size:0.72rem; font-weight:700; color:#D6D3D1; letter-spacing:0.08em;">
          ${eyeLabel}
        </span>

        <!-- 3D Scene -->
        <div style="position:absolute; inset:0; pointer-events:none;">
          ${getSceneSvg(chapter.id, panX, panY)}
        </div>

        ${hotspotPinsHtml}
        ${hudCardHtml}
      </div>
    `;
  };

  const render = () => {
    const chapterTitle = chapter.title[lang] || chapter.title.en;

    container.innerHTML = `
      <style>
        @keyframes heartBeat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.055); }
        }
        @keyframes orbitSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes dashFlow {
          to { stroke-dashoffset: -56; }
        }
      </style>
      <section class="container-app" style="max-width: 1060px;">
        <!-- Top VR Control Bar -->
        <div class="tactile-card tactile-card--warm" style="padding:14px 18px; margin-bottom:14px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;">
          <div>
            <strong class="font-heading" style="font-size:1.05rem;">🥽 ${escapeHtml(chapterTitle)}</strong>
            <div style="font-size:0.85rem; color:var(--ink-secondary);">${escapeHtml(t.gazeHint)}</div>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
            <button type="button" id="toggle-stereo-btn" class="btn-tactile btn-tactile--neutral" style="min-height:48px; padding:8px 14px; font-size:0.9rem;">
              ${stereoMode ? '🖥️ Single-Screen Preview' : '🥽 Stereoscopic VR (2-Eye)'}
            </button>
            <button type="button" id="vr-exit-top-btn" class="btn-tactile btn-tactile--coral" style="min-height:48px; padding:8px 14px; font-size:0.9rem;">
              ✕ ${escapeHtml(t.exitVrBtn)}
            </button>
          </div>
        </div>

        <!-- VR Headset Viewport -->
        <div id="vr-stage-box" style="
          position:relative;
          display:grid;
          grid-template-columns: ${stereoMode ? '1fr 1fr' : '1fr'};
          gap: ${stereoMode ? '3px' : '0'};
          background: #1C1917;
          border: 4px solid #1C1917;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 8px 0 #D6D3D1;
          cursor: grab;
          user-select: none;
        ">
          ${stereoMode ? renderEyeViewport('LEFT EYE · 64mm') + renderEyeViewport('RIGHT EYE · 64mm') : renderEyeViewport('360° LAB PREVIEW')}

          <!-- Floating 2-Second Gaze Reticle (Follows Cursor inside VR Stage) -->
          <div id="gaze-reticle" aria-hidden="true" style="
            position:absolute;
            left:50%; top:50%;
            width:44px; height:44px;
            transform:translate(-50%, -50%);
            pointer-events:none;
            z-index:20;
          ">
            <svg width="44" height="44" viewBox="0 0 44 44">
              <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(250,247,242,0.45)" stroke-width="3"/>
              <circle id="gaze-ring-progress" cx="22" cy="22" r="18" fill="none" stroke="#F97316" stroke-width="4"
                stroke-dasharray="113.1" stroke-dashoffset="113.1" stroke-linecap="round"
                style="transform:rotate(-90deg); transform-origin:center;"/>
              <circle cx="22" cy="22" r="3.5" fill="#FAF7F2"/>
            </svg>
          </div>
        </div>

        <!-- Head-Look Controls for Desktop Accessibility -->
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:12px;">
          <span style="font-size:0.88rem; color:var(--ink-muted); font-weight:600;">
            💡 Tip: Drag inside the dome to look around 360°, or hover over any pin/button for 2s to gaze-select.
          </span>
          <div style="display:flex; gap:8px;">
            <button type="button" id="pan-left-btn" class="btn-tactile btn-tactile--neutral" style="min-height:44px; padding:6px 14px;">◀ Look Left</button>
            <button type="button" id="pan-reset-btn" class="btn-tactile btn-tactile--neutral" style="min-height:44px; padding:6px 14px;">⌖ Center</button>
            <button type="button" id="pan-right-btn" class="btn-tactile btn-tactile--neutral" style="min-height:44px; padding:6px 14px;">Look Right ▶</button>
          </div>
        </div>
      </section>
    `;

    bindEvents();
  };

  const triggerTarget = (target) => {
    if (target.classList.contains('vr-hotspot-pin')) {
      const id = target.dataset.hotspotId;
      activeHotspot = chapter.hotspots.find((h) => h.id === id) || activeHotspot;
      render();
      return;
    }
    if (target.classList.contains('vr-start-quiz-btn')) {
      quizMode = true;
      quizIndex = 0;
      quizScore = 0;
      quizFinished = false;
      lastAnswerState = null;
      render();
      return;
    }
    if (target.classList.contains('vr-quiz-opt') && !lastAnswerState) {
      const idx = Number(target.dataset.optIdx);
      const q = chapter.quiz[quizIndex];
      const isCorrect = idx === q.correctIndex;
      if (isCorrect) quizScore += 1;
      lastAnswerState = { selectedIdx: idx, isCorrect };
      render();

      setTimeout(() => {
        lastAnswerState = null;
        if (quizIndex + 1 < chapter.quiz.length) {
          quizIndex += 1;
        } else {
          quizFinished = true;
          const pct = Math.round((quizScore / chapter.quiz.length) * 100);
          actions.recordQuizResult(chapter.id, pct, chapter.xpReward);
        }
        render();
      }, 950);
      return;
    }
    if (target.classList.contains('vr-retry-quiz-btn')) {
      quizIndex = 0;
      quizScore = 0;
      quizFinished = false;
      lastAnswerState = null;
      render();
      return;
    }
    if (target.classList.contains('vr-exit-btn')) {
      actions.navigate('vidya-content');
    }
  };

  const bindEvents = () => {
    container.querySelector('#toggle-stereo-btn')?.addEventListener('click', () => {
      stereoMode = !stereoMode;
      actions.setStereoMode(stereoMode);
      render();
    });

    container.querySelector('#vr-exit-top-btn')?.addEventListener('click', () => {
      clearGaze();
      actions.navigate('vidya-content');
    });

    container.querySelector('#pan-left-btn')?.addEventListener('click', () => {
      panX = Math.max(-40, panX - 15);
      render();
    });
    container.querySelector('#pan-right-btn')?.addEventListener('click', () => {
      panX = Math.min(40, panX + 15);
      render();
    });
    container.querySelector('#pan-reset-btn')?.addEventListener('click', () => {
      panX = 0;
      panY = 0;
      render();
    });

    const stage = container.querySelector('#vr-stage-box');
    const reticle = container.querySelector('#gaze-reticle');
    let dragging = false;
    let startX = 0;
    let startY = 0;

    stage?.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.vr-gaze-target')) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      stage.style.cursor = 'grabbing';
    });

    stage?.addEventListener('pointermove', (e) => {
      const rect = stage.getBoundingClientRect();
      if (reticle) {
        reticle.style.left = `${e.clientX - rect.left}px`;
        reticle.style.top = `${e.clientY - rect.top}px`;
      }
      if (dragging) {
        panX = Math.max(-45, Math.min(45, panX + (e.clientX - startX) * 0.25));
        panY = Math.max(-25, Math.min(25, panY + (e.clientY - startY) * 0.25));
        startX = e.clientX;
        startY = e.clientY;
      }
    });

    window.addEventListener('pointerup', () => {
      if (dragging) {
        dragging = false;
        if (stage) stage.style.cursor = 'grab';
      }
    });

    container.querySelectorAll('.vr-gaze-target').forEach((el) => {
      el.addEventListener('mouseenter', () => startGaze(el, () => triggerTarget(el)));
      el.addEventListener('mouseleave', clearGaze);
      el.addEventListener('click', () => {
        clearGaze();
        triggerTarget(el);
      });
    });
  };

  render();
}
