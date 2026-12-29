import { getGradeLabel } from '../data/curriculum.js';
import { CHAPTERS, CUSTOM_CHAPTER } from '../data/syllabus.js';
import { escapeHtml, OfflinePill } from '../design-system/components.js';
import { stageScene, stageControls, mountStage } from '../design-system/scenes.js';
import { journeyStepper, tr } from '../design-system/widgets.js';
import { store } from '../core/store.js';

export function renderVidyaView(container, ctx) {
  const { t, lang, activeTopic: topic, actions } = ctx;
  const ipd = store.get('ipd', 64);
  const assets = topic.assets || {};
  const hasVideo = !!assets.vrVideo;
  const hasPoster = !!assets.poster;
  const chapter = CHAPTERS[topic.chapterId] || CUSTOM_CHAPTER;
  const offset = (v) => (v - 64) * 2.2;

  const stageHtml = hasVideo
    ? `<video class="stage-video" src="${escapeHtml(assets.vrVideo)}" ${hasPoster ? `poster="${escapeHtml(assets.poster)}"` : ''} controls playsinline preload="metadata"></video>`
    : `<button type="button" class="stage-open" id="stage-open" aria-label="${escapeHtml(t.stageOpenAria)}">
         ${hasPoster ? `<img src="${escapeHtml(assets.poster)}" alt="${escapeHtml(tr(topic.title, lang))}" style="width:100%;height:100%;object-fit:cover"/>` : stageScene(topic, lang, t)}
         <span class="stage-open__cta">🥽 ${escapeHtml(t.stageTap)}</span>
       </button>`;

  container.innerHTML = `
    <section class="container-app page-enter" style="max-width:1080px;">
      ${journeyStepper(2, t)}
      <div class="row" style="justify-content:space-between;align-items:flex-start;margin-bottom:16px;">
        <div style="max-width:720px;">
          <span class="pill-badge pill-badge--emerald">${escapeHtml(t.yourTopic)}</span>
          <h1 class="font-heading" style="font-size:clamp(1.5rem,3.4vw,2.3rem);font-weight:800;margin-top:8px;">${escapeHtml(tr(topic.title, lang))}</h1>
          <div class="row" style="margin-top:8px;">
            <span class="pill-badge pill-badge--amber">🎓 ${escapeHtml(getGradeLabel(topic.grade, lang))}</span>
            <span class="pill-badge pill-badge--neutral">${escapeHtml(tr(chapter.title, lang))}</span>
            <span class="pill-badge pill-badge--neutral">⏱ ≈ ${topic.durationMin} ${escapeHtml(t.minShort)}</span>
          </div>
        </div>
        <button type="button" class="btn-tactile btn-tactile--neutral nav-btn" id="change-topic">↺ ${escapeHtml(t.changeTopic)}</button>
      </div>

      <div class="view-grid">
        <div>
          <div class="stage-wrap">
            <span class="stage-badge pill-badge ${hasVideo ? 'pill-badge--emerald' : 'pill-badge--amber'}">${escapeHtml(hasVideo ? t.badgeVideo : t.badgeIllustration)}</span>
            ${stageHtml}
          </div>
          ${stageControls(topic, lang, t)}
        </div>

        <aside class="stack">
          <div class="tactile-card">
            <h2 class="font-heading" style="font-size:1.15rem;font-weight:800;margin-bottom:8px;">${escapeHtml(t.aboutTopic)}</h2>
            <p style="margin:0;color:var(--ink-secondary);font-size:1.02rem;line-height:1.65;">${escapeHtml(tr(topic.intro, lang))}</p>
            <h3 class="font-heading" style="font-size:.98rem;font-weight:800;margin:16px 0 0;">${escapeHtml(t.partsToExplore)}</h3>
            <div class="parts">${topic.hotspots.map((h) => `<span class="pill-badge pill-badge--neutral">📍 ${escapeHtml(tr(h.label, lang))}</span>`).join('')}</div>
            <p class="muted" style="font-size:.82rem;margin:14px 0 0;">${escapeHtml(hasVideo || assets.model ? t.assetReal : t.assetNote)}</p>
          </div>
          <div class="stack">
            <button type="button" class="btn-tactile btn-tactile--primary btn-tactile--block" id="continue-btn" style="font-size:1.15rem;">
              <span>▶</span><span>${escapeHtml(t.continueLearning)}</span>
            </button>
            <button type="button" class="btn-tactile btn-tactile--emerald btn-tactile--block" id="headset-btn">
              <span>🥽</span><span>${escapeHtml(t.exploreHeadset)}</span>
            </button>
          </div>
        </aside>
      </div>

      <details class="tactile-card tactile-card--warm" style="margin-top:22px;" id="calib">
        <summary class="font-heading" style="font-weight:800;cursor:pointer;min-height:48px;display:flex;align-items:center;">👓 ${escapeHtml(t.calibTitle)}</summary>
        <p style="color:var(--ink-secondary);">${escapeHtml(t.alignSub)}</p>
        <div style="position:relative;display:grid;grid-template-columns:1fr 1fr;height:200px;border-radius:20px;overflow:hidden;border:3px solid #1C1917;background:radial-gradient(circle at center,var(--vr-dome-bottom) 0%,var(--vr-dome-top) 100%);margin-bottom:16px;">
          <div style="position:absolute;left:50%;top:0;bottom:0;width:3px;transform:translateX(-50%);background:repeating-linear-gradient(to bottom,#FAF7F2 0 10px,transparent 10px 18px);opacity:.85;z-index:2;"></div>
          ${['left', 'right'].map((side) => `
            <div style="display:grid;place-items:center;">
              <div id="${side}-ring" style="transform:translateX(${side === 'left' ? -offset(ipd) : offset(ipd)}px);transition:transform .08s ease;text-align:center;">
                <div style="width:96px;height:96px;border-radius:50%;border:4px solid #F97316;background:rgba(250,247,242,.1);display:grid;place-items:center;box-shadow:0 0 0 6px rgba(249,115,22,.2);">
                  <div style="width:20px;height:20px;border-radius:50%;background:#FAF7F2;border:3px solid #16A34A;"></div>
                </div>
              </div>
            </div>`).join('')}
        </div>
        <div class="row" style="justify-content:space-between;">
          <label for="ipd-slider" class="font-heading" style="font-weight:800;">${escapeHtml(t.ipdLabel)}</label>
          <span id="ipd-pill" class="pill-badge pill-badge--amber">${ipd} mm</span>
        </div>
        <input id="ipd-slider" type="range" min="56" max="72" step="1" value="${ipd}" style="width:100%;height:44px;accent-color:var(--accent-primary);" />
        <div class="row" style="margin-top:8px;">${OfflinePill({ label: t.chkBrightness })}${OfflinePill({ label: t.chkLandscape })}${OfflinePill({ label: t.chkGaze })}</div>
      </details>
    </section>`;

  mountStage(container, topic, lang, t);

  container.querySelector('#stage-open')?.addEventListener('click', () => actions.navigate('/student/vr'));
  container.querySelector('#continue-btn').addEventListener('click', () => actions.navigate('/student/vr'));
  container.querySelector('#headset-btn').addEventListener('click', () => actions.navigate('/student/vr?mode=stereo'));
  container.querySelector('#change-topic').addEventListener('click', () => actions.navigate('/student/content/science'));

  const slider = container.querySelector('#ipd-slider');
  slider.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    container.querySelector('#left-ring').style.transform = `translateX(${-offset(v)}px)`;
    container.querySelector('#right-ring').style.transform = `translateX(${offset(v)}px)`;
    container.querySelector('#ipd-pill').textContent = `${v} mm`;
    store.set('ipd', v);
  });
}
