import { UI_TEXT } from '../data/curriculum.js';
import { escapeHtml, OfflinePill } from '../design-system/components.js';

export function renderVidyaView(container, state, actions) {
  const t = UI_TEXT[state.lang] || UI_TEXT.en;
  const chapter = state.chapters.find((c) => c.id === state.activeChapterId) || state.chapters[0];
  const chapterTitle = chapter.title[state.lang] || chapter.title.en;
  const ipd = state.ipdMm || 64;

  // Map 56-72mm IPD to horizontal pixel offset from eye center
  const offsetPx = (ipd - 64) * 2.2;

  container.innerHTML = `
    <section class="container-app" style="max-width: 920px;">
      <div class="tactile-card" style="padding: 24px;">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; margin-bottom:16px;">
          <div>
            ${OfflinePill({ label: `${chapterTitle} · ${chapter.sizeMb}`, variant: 'emerald' })}
            <h1 class="font-heading" style="font-size: clamp(1.4rem, 2.8vw, 1.9rem); font-weight:800; margin-top:10px;">
              ${escapeHtml(t.alignTitle)}
            </h1>
            <p style="margin:6px 0 0; color:var(--ink-secondary); max-width:650px;">
              ${escapeHtml(t.alignSub)}
            </p>
          </div>
          <button type="button" id="back-to-lib-btn" class="btn-tactile btn-tactile--neutral" style="min-height:48px; padding:10px 16px;">
            ← ${escapeHtml(t.backToLibrary)}
          </button>
        </div>

        <!-- Split-Screen VR Lens Calibration Stage -->
        <div style="
          position: relative;
          display: grid;
          grid-template-columns: 1fr 1fr;
          height: 260px;
          border-radius: 20px;
          overflow: hidden;
          border: 3px solid #1C1917;
          background: radial-gradient(circle at center, var(--vr-dome-bottom) 0%, var(--vr-dome-top) 100%);
          box-shadow: inset 0 0 32px rgba(0,0,0,0.45);
          margin-bottom: 20px;
        ">
          <!-- Center Alignment Divider -->
          <div style="position:absolute; left:50%; top:0; bottom:0; width:3px; transform:translateX(-50%); background:repeating-linear-gradient(to bottom, #FAF7F2 0 10px, transparent 10px 18px); opacity:0.85; z-index:2;"></div>

          <!-- Left Eye Target -->
          <div style="display:grid; place-items:center; position:relative;">
            <div id="left-eye-ring" style="transform: translateX(${-offsetPx}px); transition: transform 0.08s ease; text-align:center;">
              <div style="width:116px; height:116px; border-radius:50%; border:4px solid #F97316; background:rgba(250,247,242,0.1); display:grid; place-items:center; box-shadow:0 0 0 6px rgba(249,115,22,0.2);">
                <div style="width:22px; height:22px; border-radius:50%; background:#FAF7F2; border:3px solid #16A34A;"></div>
              </div>
              <span style="display:inline-block; margin-top:8px; color:#FAF7F2; font-size:0.8rem; font-weight:700; letter-spacing:0.06em;">LEFT LENS</span>
            </div>
          </div>

          <!-- Right Eye Target -->
          <div style="display:grid; place-items:center; position:relative;">
            <div id="right-eye-ring" style="transform: translateX(${offsetPx}px); transition: transform 0.08s ease; text-align:center;">
              <div style="width:116px; height:116px; border-radius:50%; border:4px solid #F97316; background:rgba(250,247,242,0.1); display:grid; place-items:center; box-shadow:0 0 0 6px rgba(249,115,22,0.2);">
                <div style="width:22px; height:22px; border-radius:50%; background:#FAF7F2; border:3px solid #16A34A;"></div>
              </div>
              <span style="display:inline-block; margin-top:8px; color:#FAF7F2; font-size:0.8rem; font-weight:700; letter-spacing:0.06em;">RIGHT LENS</span>
            </div>
          </div>
        </div>

        <!-- IPD Lens Spacing Slider -->
        <div class="tactile-card tactile-card--warm" style="margin-bottom:20px; padding:18px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <label for="ipd-slider" class="font-heading" style="font-weight:800; font-size:1.05rem;">
              👓 ${escapeHtml(t.ipdLabel)}
            </label>
            <span id="ipd-value-pill" class="pill-badge pill-badge--amber">${ipd} mm</span>
          </div>
          <input id="ipd-slider" type="range" min="56" max="72" step="1" value="${ipd}"
            style="width:100%; height:40px; accent-color:var(--accent-primary); cursor:pointer;" />
          <div style="display:flex; justify-content:space-between; font-size:0.82rem; color:var(--ink-muted); font-weight:600;">
            <span>56 mm (Narrow)</span>
            <span>64 mm (Standard)</span>
            <span>72 mm (Wide)</span>
          </div>
        </div>

        <!-- Quick Cardboard Readiness Checklist -->
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:12px; margin-bottom:22px;">
          <div class="pill-badge pill-badge--emerald" style="padding:12px 14px; justify-content:center;">☀️ Warm Lab Brightness Ready</div>
          <div class="pill-badge pill-badge--emerald" style="padding:12px 14px; justify-content:center;">📱 Landscape Cardboard Fit</div>
          <div class="pill-badge pill-badge--emerald" style="padding:12px 14px; justify-content:center;">🎯 2-Sec Gaze Control Active</div>
        </div>

        <!-- Enter 3D VR Lab -->
        <button type="button" id="enter-vr-btn" class="btn-tactile btn-tactile--primary btn-tactile--block" style="font-size:1.15rem;">
          <span>🚀</span>
          <span>${escapeHtml(t.enterVrStageBtn)}</span>
        </button>
      </div>
    </section>
  `;

  container.querySelector('#back-to-lib-btn')?.addEventListener('click', () => {
    actions.navigate('vidya-content');
  });

  const slider = container.querySelector('#ipd-slider');
  const leftRing = container.querySelector('#left-eye-ring');
  const rightRing = container.querySelector('#right-eye-ring');
  const pill = container.querySelector('#ipd-value-pill');

  slider?.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    const px = (val - 64) * 2.2;
    leftRing.style.transform = `translateX(${-px}px)`;
    rightRing.style.transform = `translateX(${px}px)`;
    pill.textContent = `${val} mm`;
    actions.setIpd(val);
  });

  container.querySelector('#enter-vr-btn')?.addEventListener('click', () => {
    actions.navigate('vidya-learn');
  });
}
