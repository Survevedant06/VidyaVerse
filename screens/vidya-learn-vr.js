import { escapeHtml } from '../design-system/components.js';
import { vrScene } from '../design-system/scenes.js';
import { journeyStepper, tr } from '../design-system/widgets.js';
import { narrate, stopNarration, speechSupported } from '../core/speech.js';
import { store } from '../core/store.js';
import { recordExplored } from '../core/progress.js';

/** Returns a cleanup function (router calls it when leaving the screen). */
export function renderVidyaLearnVR(container, ctx) {
  const { t, lang, user, activeTopic: topic, actions, query } = ctx;

  const narrationText = (h) => `${tr(h.label, lang)}. ${tr(h.fact, lang)}`;

  let disposed = false;
  let stereoMode = query.get('mode') === 'stereo' ? true : store.get('stereo', false);
  let autoNarrate = store.get('autoNarrate', false);
  let narrationNote = '';
  let panX = 0;
  let panY = 0;
  let activeHotspot = topic?.hotspots?.[0] || null;
  if (!activeHotspot) {
    container.innerHTML = `
      <section class="container-app" style="max-width:720px;">
        <div class="tactile-card tactile-card--warm" style="padding:24px;text-align:center;">
          <h2 class="font-heading" style="font-size:1.3rem;font-weight:800;margin-bottom:8px;">🥽 ${escapeHtml(tr(topic?.title, lang))}</h2>
          <p style="margin:0 0 16px;color:var(--ink-secondary);">${escapeHtml(t.noTopics)}</p>
          <button type="button" id="vr-empty-back-btn" class="btn-tactile btn-tactile--neutral">← ${escapeHtml(t.backToTopics)}</button>
        </div>
      </section>`;
    container.querySelector('#vr-empty-back-btn')?.addEventListener('click', () => actions.navigate('/student/content/science'));
    return () => {};
  }
  const seen = new Set([activeHotspot.id]);
  recordExplored(user.id, topic.id, activeHotspot.id);
  let quizMode = false;
  let quizIndex = 0;
  let quizScore = 0;
  let quizFinished = false;
  let quizResult = null;
  let lastAnswerState = null;
  let gazeRaf = null;
  let gazeTarget = null;
  let advanceTimer = null;

  const clearGaze = () => {
    if (gazeRaf) cancelAnimationFrame(gazeRaf);
    gazeRaf = null;
    gazeTarget = null;
    const ring = container.querySelector('#gaze-ring-progress');
    if (ring) ring.style.strokeDashoffset = '113.1';
  };

  const startGaze = (el, onTrigger) => {
    clearGaze();
    gazeTarget = el;
    const start = performance.now();
    const tick = (now) => {
      if (disposed || gazeTarget !== el) return;
      const p = Math.min(1, (now - start) / 2000); // 2-second hands-free gaze select
      const ring = container.querySelector('#gaze-ring-progress');
      if (ring) ring.style.strokeDashoffset = String(113.1 * (1 - p));
      if (p >= 1) { clearGaze(); onTrigger(); } else gazeRaf = requestAnimationFrame(tick);
    };
    gazeRaf = requestAnimationFrame(tick);
  };

  const speak = (h) => {
    const audioUrl = h.audio?.[lang] || null;
    const how = narrate({ text: narrationText(h), lang, audioUrl });
    narrationNote = how === 'no-voice' ? t.noVoice : how === 'unsupported' ? t.noSpeech : '';
  };

  const selectHotspot = (id) => {
    const h = topic.hotspots.find((x) => x.id === id);
    if (!h) return;
    activeHotspot = h;
    if (!seen.has(id)) { seen.add(id); recordExplored(user.id, topic.id, id); }
    narrationNote = '';
    if (autoNarrate) speak(h); else stopNarration();
    render();
  };

  const pinsHtml = () => topic.hotspots.map((hp) => {
    const on = activeHotspot.id === hp.id;
    return `<button type="button" class="vr-gaze-target vr-hotspot-pin" data-hotspot-id="${hp.id}"
      style="position:absolute;left:${hp.x}%;top:${hp.y}%;transform:translate(-50%,-50%);padding:6px 12px;border-radius:999px;border:2px solid ${on ? '#F97316' : '#FAF7F2'};background:${on ? '#F97316' : 'rgba(28,25,23,0.78)'};color:#FAF7F2;font-weight:700;font-size:.78rem;cursor:pointer;white-space:nowrap;box-shadow:0 3px 10px rgba(0,0,0,.35);min-height:34px;">
      ● ${escapeHtml(tr(hp.label, lang))}</button>`;
  }).join('');

  const hudBtn = (cls, label, style = '') => `<button type="button" class="vr-gaze-target ${cls}" style="padding:6px 12px;border-radius:10px;border:2px solid #C2410C;background:#F97316;color:#fff;font-weight:800;font-size:.8rem;cursor:pointer;min-height:36px;${style}">${label}</button>`;

  const hudHtml = (inline = false) => {
    if (!quizMode) {
      return `<div style="${inline ? 'margin-top:14px;' : 'position:absolute;left:14px;right:14px;bottom:14px;'}background:var(--vr-hud-bg);border:2px solid var(--vr-hud-border);border-radius:16px;padding:12px 14px;color:var(--ink-primary);box-shadow:0 6px 20px rgba(0,0,0,.28);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;flex-wrap:wrap;">
          <strong class="font-heading" style="font-size:.98rem;color:var(--accent-primary-hover);">📍 ${escapeHtml(tr(activeHotspot.label, lang))}</strong>
          <span style="display:flex;gap:6px;">
            ${hudBtn('vr-listen-btn', `🔊 ${escapeHtml(t.listen)}`, 'background:#15803D;border-color:#166534;')}
            ${hudBtn('vr-start-quiz-btn', `🎯 ${escapeHtml(t.startQuizBtn)}`)}
          </span>
        </div>
        <p style="margin:0;font-size:.86rem;line-height:1.45;color:var(--ink-secondary);">${escapeHtml(tr(activeHotspot.fact, lang))}</p>
        ${narrationNote ? `<p class="narration-note">${escapeHtml(narrationNote)}</p>` : ''}
      </div>`;
    }
    if (!quizFinished) {
      const q = topic.quiz[quizIndex];
      const opts = q.options[lang] || q.options.en;
      return `<div style="position:absolute;inset:14px;background:var(--vr-hud-bg);border:2px solid var(--vr-hud-border);border-radius:18px;padding:14px;display:flex;flex-direction:column;justify-content:space-between;color:var(--ink-primary);overflow:auto;">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span class="pill-badge pill-badge--amber">${escapeHtml(t.questionWord)} ${quizIndex + 1} / ${topic.quiz.length}</span>
            <span class="pill-badge pill-badge--emerald">${escapeHtml(t.scoreWord)}: ${quizScore}</span>
          </div>
          <h4 class="font-heading" style="font-size:1rem;font-weight:800;line-height:1.35;">${escapeHtml(tr(q.question, lang))}</h4>
        </div>
        <div style="display:grid;gap:8px;margin-top:8px;">
          ${opts.map((opt, idx) => {
            let bg = '#FFFFFF', border = '#D6D3D1', color = '#1C1917';
            if (lastAnswerState) {
              if (idx === q.correctIndex) { bg = '#DCFCE7'; border = '#15803D'; color = '#15803D'; }
              else if (idx === lastAnswerState.selectedIdx && !lastAnswerState.isCorrect) { bg = '#FEE2E2'; border = '#DC2626'; color = '#DC2626'; }
            }
            return `<button type="button" class="vr-gaze-target vr-quiz-opt" data-opt-idx="${idx}" style="text-align:left;padding:10px 12px;border-radius:12px;border:2px solid ${border};background:${bg};color:${color};font-weight:700;font-size:.88rem;cursor:pointer;min-height:44px;">${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}</button>`;
          }).join('')}
        </div>
      </div>`;
    }
    const pct = quizResult.pct;
    return `<div style="position:absolute;top:34px;right:18px;bottom:18px;left:18px;background:var(--bg-surface-warm);border:2px solid #15803D;border-radius:20px;padding:14px;display:grid;place-items:center;text-align:center;overflow:auto;">
      <div>
        <div style="font-size:2.2rem;">${pct >= 60 ? '🏆' : '💪'}</div>
        <h3 class="font-heading" style="font-size:1.2rem;font-weight:800;color:#15803D;">${escapeHtml(pct >= 60 ? t.quizCompleteTitle : t.quizKeepGoing)}</h3>
        <p style="margin:6px 0 12px;font-weight:700;">${quizScore} / ${topic.quiz.length} (${pct}%) · +${quizResult.xpGained} XP</p>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
          ${hudBtn('vr-retry-quiz-btn', `↻ ${escapeHtml(t.retryQuizBtn)}`, 'padding:10px 14px;')}
          ${hudBtn('vr-exit-btn', `← ${escapeHtml(t.backToTopics)}`, 'padding:10px 14px;background:#fff;color:#1C1917;border-color:#D6D3D1;')}
          ${hudBtn('vr-dash-btn', `🏠 ${escapeHtml(t.home)}`, 'padding:10px 14px;background:#fff;color:#1C1917;border-color:#D6D3D1;')}
        </div>
      </div>
    </div>`;
  };

  const eyePane = (label) => `
    <div class="vr-eye-pane" style="position:relative;height:${stereoMode ? 390 : 360}px;overflow:hidden;background:radial-gradient(circle at 50% 35%,#44403C 0%,#292524 100%);">
      <div aria-hidden="true" style="position:absolute;left:-20%;right:-20%;bottom:-30px;height:140px;background-image:linear-gradient(to right,rgba(250,247,242,.09) 1px,transparent 1px),linear-gradient(to bottom,rgba(250,247,242,.09) 1px,transparent 1px);background-size:28px 20px;transform:perspective(220px) rotateX(60deg);pointer-events:none;"></div>
      <span style="position:absolute;top:10px;left:12px;font-size:.72rem;font-weight:700;color:#D6D3D1;letter-spacing:.08em;">${label}</span>
      <div style="position:absolute;inset:0;pointer-events:none;">${vrScene(topic.id, panX, panY, t)}</div>
      ${quizMode ? '' : pinsHtml()}
      ${stereoMode || quizMode ? hudHtml() : ''}
    </div>`;

  const render = () => {
    if (disposed) return;
    container.innerHTML = `
      <section class="container-app" style="max-width:1060px;">
        ${journeyStepper(3, t)}
        <div class="tactile-card tactile-card--warm" style="padding:14px 18px;margin-bottom:14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <strong class="font-heading" style="font-size:1.05rem;">🥽 ${escapeHtml(tr(topic.title, lang))}</strong>
            <div style="font-size:.85rem;color:var(--ink-secondary);">${escapeHtml(t.gazeHint)}</div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
            <button type="button" id="auto-narrate-btn" class="btn-tactile btn-tactile--neutral" aria-pressed="${autoNarrate}" style="min-height:48px;padding:8px 14px;font-size:.9rem;">${autoNarrate ? '🔊' : '🔇'} ${escapeHtml(t.autoRead)}: ${escapeHtml(autoNarrate ? t.on : t.off)}</button>
            <button type="button" id="toggle-stereo-btn" class="btn-tactile btn-tactile--neutral" style="min-height:48px;padding:8px 14px;font-size:.9rem;">${stereoMode ? `🖥️ ${escapeHtml(t.singleScreen)}` : `🥽 ${escapeHtml(t.stereoVr)}`}</button>
            <button type="button" id="vr-exit-top-btn" class="btn-tactile btn-tactile--coral" style="min-height:48px;padding:8px 14px;font-size:.9rem;">✕ ${escapeHtml(t.exitVrBtn)}</button>
          </div>
        </div>

        <div id="vr-stage-box" style="position:relative;display:grid;grid-template-columns:${stereoMode ? '1fr 1fr' : '1fr'};gap:${stereoMode ? '3px' : '0'};background:#1C1917;border:4px solid #1C1917;border-radius:24px;overflow:hidden;box-shadow:0 8px 0 #D6D3D1;cursor:grab;user-select:none;touch-action:pan-y;">
          ${stereoMode ? eyePane('LEFT EYE · 64mm') + eyePane('RIGHT EYE · 64mm') : eyePane('360° LAB PREVIEW')}
          <div id="gaze-reticle" aria-hidden="true" style="position:absolute;left:50%;top:50%;width:44px;height:44px;transform:translate(-50%,-50%);pointer-events:none;z-index:20;">
            <svg width="44" height="44" viewBox="0 0 44 44">
              <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(250,247,242,.45)" stroke-width="3"/>
              <circle id="gaze-ring-progress" cx="22" cy="22" r="18" fill="none" stroke="#F97316" stroke-width="4" stroke-dasharray="113.1" stroke-dashoffset="113.1" stroke-linecap="round" style="transform:rotate(-90deg);transform-origin:center;"/>
              <circle cx="22" cy="22" r="3.5" fill="#FAF7F2"/>
            </svg>
          </div>
        </div>

        ${!stereoMode && !quizMode ? hudHtml(true) : ''}
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:12px;">
          <span style="font-size:.88rem;color:var(--ink-muted);font-weight:600;">💡 ${escapeHtml(t.vrTip)}</span>
          <div style="display:flex;gap:8px;">
            <button type="button" id="pan-left-btn" class="btn-tactile btn-tactile--neutral" style="min-height:48px;padding:6px 14px;">◀</button>
            <button type="button" id="pan-reset-btn" class="btn-tactile btn-tactile--neutral" style="min-height:48px;padding:6px 14px;">⌖ ${escapeHtml(t.center)}</button>
            <button type="button" id="pan-right-btn" class="btn-tactile btn-tactile--neutral" style="min-height:48px;padding:6px 14px;">▶</button>
          </div>
        </div>

        <h2 class="section-title font-heading" style="margin-top:22px;">${escapeHtml(t.partsTitle)} <span class="muted" style="font-size:.9rem;">(${seen.size}/${topic.hotspots.length} ${escapeHtml(t.explored)})</span></h2>
        <div class="vr-parts">
          ${topic.hotspots.map((h) => `<button type="button" class="vr-part ${h.id === activeHotspot.id ? 'is-active' : ''} ${seen.has(h.id) ? 'is-seen' : ''}" data-part="${h.id}">📍 ${escapeHtml(tr(h.label, lang))}</button>`).join('')}
        </div>
        ${!quizMode ? `<button type="button" class="btn-tactile btn-tactile--primary" id="quiz-below" style="margin-top:16px;">🎯 ${escapeHtml(t.startQuizBtn)}</button>` : ''}
      </section>`;
    bind();
  };

  const startQuiz = () => { quizMode = true; quizIndex = 0; quizScore = 0; quizFinished = false; lastAnswerState = null; quizResult = null; stopNarration(); render(); };

  const trigger = (el) => {
    const c = el.classList;
    if (c.contains('vr-hotspot-pin')) return selectHotspot(el.dataset.hotspotId);
    if (c.contains('vr-listen-btn')) { speak(activeHotspot); return render(); }
    if (c.contains('vr-start-quiz-btn') || c.contains('vr-retry-quiz-btn')) return startQuiz();
    if (c.contains('vr-quiz-opt') && !lastAnswerState) {
      const idx = Number(el.dataset.optIdx);
      const q = topic.quiz[quizIndex];
      const isCorrect = idx === q.correctIndex;
      if (isCorrect) quizScore += 1;
      lastAnswerState = { selectedIdx: idx, isCorrect };
      render();
      advanceTimer = setTimeout(() => {
        if (disposed) return;
        lastAnswerState = null;
        if (quizIndex + 1 < topic.quiz.length) quizIndex += 1;
        else { quizFinished = true; quizResult = actions.recordQuiz(topic, quizScore, topic.quiz.length); }
        render();
      }, 950);
      return;
    }
    if (c.contains('vr-exit-btn')) return actions.navigate('/student/content/science');
    if (c.contains('vr-dash-btn')) return actions.navigate('/student');
  };

  let dragging = false, sx = 0, sy = 0;
  const onPointerUp = () => { dragging = false; };
  window.addEventListener('pointerup', onPointerUp); // registered ONCE (old code leaked one per render)

  function bind() {
    const $ = (s) => container.querySelector(s);
    $('#toggle-stereo-btn').onclick = () => { stereoMode = !stereoMode; store.set('stereo', stereoMode); render(); };
    $('#auto-narrate-btn').onclick = () => { autoNarrate = !autoNarrate; store.set('autoNarrate', autoNarrate); if (autoNarrate) speak(activeHotspot); else stopNarration(); render(); };
    $('#vr-exit-top-btn').onclick = () => { clearGaze(); actions.navigate('/student/view'); };
    $('#pan-left-btn').onclick = () => { panX = Math.max(-40, panX - 15); render(); };
    $('#pan-right-btn').onclick = () => { panX = Math.min(40, panX + 15); render(); };
    $('#pan-reset-btn').onclick = () => { panX = 0; panY = 0; render(); };
    $('#quiz-below')?.addEventListener('click', startQuiz);
    container.querySelectorAll('[data-part]').forEach((b) => b.addEventListener('click', () => selectHotspot(b.dataset.part)));

    const stage = $('#vr-stage-box');
    const reticle = $('#gaze-reticle');
    stage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.vr-gaze-target')) return;
      dragging = true; sx = e.clientX; sy = e.clientY; stage.style.cursor = 'grabbing';
    });
    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      reticle.style.left = `${e.clientX - r.left}px`;
      reticle.style.top = `${e.clientY - r.top}px`;
      if (dragging) {
        panX = Math.max(-45, Math.min(45, panX + (e.clientX - sx) * 0.25));
        panY = Math.max(-25, Math.min(25, panY + (e.clientY - sy) * 0.25));
        sx = e.clientX; sy = e.clientY;
        container.querySelectorAll('.vr-eye-pane > div[style*="inset:0"] svg').forEach((svg) => {
          svg.style.transform = `translate(${panX * 0.6}px, ${panY * 0.4}px)`;
        });
      }
    });
    container.querySelectorAll('.vr-gaze-target').forEach((el) => {
      el.addEventListener('mouseenter', () => startGaze(el, () => trigger(el)));
      el.addEventListener('mouseleave', clearGaze);
      el.addEventListener('click', () => { clearGaze(); trigger(el); });
    });
  }

  render();

  return () => {
    disposed = true;
    clearGaze();
    clearTimeout(advanceTimer);
    stopNarration();
    window.removeEventListener('pointerup', onPointerUp);
  };
}
