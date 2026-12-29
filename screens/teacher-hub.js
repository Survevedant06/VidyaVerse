import { GRADE_OPTIONS, WEAK_SPOTS, getGradeLabel } from '../data/curriculum.js';
import { SUBJECTS, buildSyllabus } from '../data/syllabus.js';
import { escapeHtml, OfflinePill, ProgressRing, TactileCard } from '../design-system/components.js';
import { overallMastery } from '../core/progress.js';
import { tr } from '../design-system/widgets.js';

const TABS = ['overview', 'content', 'progress', 'classroom'];

function csvCell(value) {
  return `"${String(value ?? '').replaceAll('"', '""')}"`;
}

function downloadCsv(rows, topics) {
  const header = ['Student ID', 'Name', 'Roll No', 'Class', ...topics.map((x) => `${x.title.en} (%)`), 'Average (%)', 'Quiz attempts'];
  const lines = rows.map(({ s, p }) => {
    const ms = topics.map((x) => p.mastery[x.id] ?? 0);
    const attempts = Object.values(p.attempts).reduce((a, b) => a + b.length, 0);
    return [s.id, csvCell(s.name), s.roll, s.grade, ...ms, overallMastery(p, topics.map((x) => x.id)), attempts].join(',');
  });
  const blob = new Blob([[header.map(csvCell).join(','), ...lines].join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'VidyaVerse_Class_Mastery_Report.csv';
  document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
}

const ago = (ts, t) => {
  if (!ts) return '—';
  const m = Math.round((Date.now() - ts) / 60000);
  if (m < 1) return t.justNow;
  if (m < 60) return `${m} ${t.minAgo}`;
  const h = Math.round(m / 60);
  return h < 24 ? `${h} ${t.hrAgo}` : `${Math.round(h / 24)} ${t.dayAgo}`;
};

export function renderTeacherHub(container, ctx) {
  const { t, lang, user, allTopics, students, getProgress, content, actions, params } = ctx;
  const tab = TABS.includes(params.tab) ? params.tab : 'overview';
  const myClasses = user.classes || [];
  const myStudents = students.filter((s) => myClasses.includes(s.grade));
  const publishedTopics = allTopics.filter((x) => !content.hidden.includes(x.id));
  const rows = myStudents.map((s) => ({ s, p: getProgress(s.id) }));
  const clsParam = ctx.query?.get('cls');
  const classFilter = clsParam ? Number(clsParam) : null;
  const filteredRows = Number.isInteger(classFilter) && classFilter > 0 ? rows.filter((x) => x.s.grade === classFilter) : rows;
  const ids = publishedTopics.map((x) => x.id);
  const classAvg = (grade) => {
    const r = rows.filter((x) => x.s.grade === grade);
    return r.length ? Math.round(r.reduce((a, x) => a + overallMastery(x.p, ids), 0) / r.length) : 0;
  };
  const topicAvg = (id, list = rows) => (list.length ? Math.round(list.reduce((a, x) => a + (x.p.mastery[id] ?? 0), 0) / list.length) : 0);
  const topicName = (id) => { const x = allTopics.find((y) => y.id === id); return x ? tr(x.title, lang) : id; };
  const classLbl = (g) => getGradeLabel(g, lang);
  const go = (tabName) => actions.navigate(`/teacher/${tabName}`);

  /* ---------------- Overview ---------------- */
  const overview = () => `
    <div class="stat-grid">
      <div class="stat"><b>${myClasses.length}</b><span>🏫 ${escapeHtml(t.tClasses)}</span></div>
      <div class="stat"><b>${myStudents.length}</b><span>🎒 ${escapeHtml(t.tStudents)}</span></div>
      <div class="stat"><b>${publishedTopics.length}/${allTopics.length}</b><span>📚 ${escapeHtml(t.tPublished)}</span></div>
      <div class="stat"><b>${rows.length ? Math.round(rows.reduce((a, x) => a + overallMastery(x.p, ids), 0) / rows.length) : 0}%</b><span>📈 ${escapeHtml(t.tAvgMastery)}</span></div>
    </div>
    <h2 class="section-title font-heading">${escapeHtml(t.tYourClasses)}</h2>
    <div class="modules">
      ${myClasses.map((g) => {
        const act = content.activities.find((a) => a.grade === g);
        const n = rows.filter((x) => x.s.grade === g).length;
        return `<div class="tactile-card stack">
          <div class="row" style="justify-content:space-between;"><h3 class="font-heading" style="font-size:1.25rem;font-weight:800;">🏫 ${escapeHtml(classLbl(g))}</h3>${ProgressRing({ percent: classAvg(g), size: 56, stroke: 6 })}</div>
          <p style="margin:0;color:var(--ink-secondary);">${n} ${escapeHtml(t.tStudents)} · ${escapeHtml(t.tActivity)}: <strong>${act ? escapeHtml(topicName(act.topicId)) : '—'}</strong></p>
          <div class="row"><button class="btn-tactile btn-tactile--neutral" style="min-height:52px;" data-tab="progress">📈 ${escapeHtml(t.tabProgress)}</button><button class="btn-tactile btn-tactile--primary" style="min-height:52px;" data-tab="classroom">📡 ${escapeHtml(t.tabClassroom)}</button></div>
        </div>`;
      }).join('')}
    </div>
    <h2 class="section-title font-heading">${escapeHtml(t.tQuick)}</h2>
    <div class="row">
      <button class="btn-tactile btn-tactile--primary" data-tab="content">📚 ${escapeHtml(t.tabContent)}</button>
      <button class="btn-tactile btn-tactile--emerald" data-tab="progress">📈 ${escapeHtml(t.tabProgress)}</button>
      <button class="btn-tactile btn-tactile--neutral" data-tab="classroom">📡 ${escapeHtml(t.tabClassroom)}</button>
    </div>`;

  /* ---------------- Syllabus & content ---------------- */
  const contentTab = () => {
    const subject = SUBJECTS[0];
    const tree = buildSyllabus(subject.id, allTopics);
    const topicRow = (x) => {
      const published = !content.hidden.includes(x.id);
      const isCustom = x.id.startsWith('custom-');
      const act = content.activities.filter((a) => a.topicId === x.id).map((a) => a.grade);
      return `<tr>
        <td><strong>${escapeHtml(tr(x.title, lang))}</strong><div class="muted" style="font-size:.82rem;">${x.hotspots.length} ${escapeHtml(t.tHotspots)} · ${x.quiz.length} ${escapeHtml(t.tQuestions)} · ⏱ ${x.durationMin} ${escapeHtml(t.minShort)}</div>
          ${act.length ? `<span class="pill-badge pill-badge--emerald">📣 ${escapeHtml(t.tActivity)}: ${act.map(classLbl).join(', ')}</span>` : ''}</td>
        <td><label class="switch"><input type="checkbox" data-publish="${escapeHtml(x.id)}" ${published ? 'checked' : ''}/><span class="switch__track"></span><span>${escapeHtml(published ? t.tVisible : t.tHidden)}</span></label></td>
        <td><div class="row">
          <select class="select-tactile" style="min-height:52px;width:auto;padding:6px 40px 6px 12px;" data-assign-class="${escapeHtml(x.id)}" aria-label="${escapeHtml(t.tAssignTo)}">${myClasses.filter((g) => g === x.grade || true).map((g) => `<option value="${g}" ${g === x.grade ? 'selected' : ''}>${escapeHtml(classLbl(g))}</option>`).join('')}</select>
          <button class="btn-tactile btn-tactile--emerald" style="min-height:52px;padding:6px 14px;font-size:.9rem;" data-assign="${escapeHtml(x.id)}">📣 ${escapeHtml(t.tAssign)}</button>
          ${isCustom ? `<button class="btn-tactile btn-tactile--coral" style="min-height:52px;padding:6px 14px;font-size:.9rem;" data-remove="${escapeHtml(x.id)}">🗑</button>` : ''}
        </div></td></tr>`;
    };
    const generated = ctx.generatedLesson;
    return `
      <div class="tactile-card tactile-card--warm" style="margin-bottom:20px;"><strong>${subject.icon} ${escapeHtml(tr(subject.title, lang))}</strong>
        <p style="margin:4px 0 0;color:var(--ink-secondary);">${escapeHtml(t.tContentHelp)}</p></div>
      ${tree.map((cls) => `
        <div class="tactile-card" style="margin-bottom:18px;overflow-x:auto;">
          <h3 class="font-heading" style="font-size:1.2rem;font-weight:800;margin-bottom:6px;">🎓 ${escapeHtml(classLbl(cls.grade))}</h3>
          ${cls.chapters.map((ch) => `<h4 class="chapter-title font-heading">${escapeHtml(t.chapterWord)}: ${escapeHtml(tr(ch.title, lang))}</h4>
            <table class="data-table"><tbody>${ch.topics.map(topicRow).join('')}</tbody></table>`).join('')}
        </div>`).join('')}

      <div class="tactile-card">
        <h3 class="font-heading" style="font-size:1.15rem;font-weight:800;margin-bottom:6px;">🪄 ${escapeHtml(t.tGenTitle)}</h3>
        <p class="warn" style="margin:0 0 14px;">⚠ ${escapeHtml(t.tGenWarn)}</p>
        <form id="gen-form" class="stack">
          <div><label for="gen-topic" style="display:block;font-weight:700;margin-bottom:4px;">${escapeHtml(t.tGenTopic)}</label>
            <input id="gen-topic" class="input-tactile" required value="Photosynthesis in Green Leaves"/></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div><label for="gen-grade" style="display:block;font-weight:700;margin-bottom:4px;">${escapeHtml(t.gradeLabel)}</label>
              <select id="gen-grade" class="select-tactile">${GRADE_OPTIONS.map((g) => `<option value="${g}" ${g === 8 ? 'selected' : ''}>${escapeHtml(classLbl(g))}</option>`).join('')}</select></div>
            <div><label for="gen-subject" style="display:block;font-weight:700;margin-bottom:4px;">${escapeHtml(t.tSubject)}</label>
              <select id="gen-subject" class="select-tactile"><option>Biology</option><option>Physics</option><option>Chemistry</option></select></div>
          </div>
          <button type="submit" class="btn-tactile btn-tactile--primary btn-tactile--block">✨ ${escapeHtml(t.tGenBtn)}</button>
        </form>
        ${generated ? `<div style="margin-top:16px;">${TactileCard({
          title: `✨ ${tr(generated.title, lang)}`,
          subtitle: `${classLbl(generated.grade)} · ${generated.subject.en}`,
          badgeHtml: OfflinePill({ label: t.tDraft, variant: 'emerald' }), warm: true,
          bodyHtml: `<div class="row">${generated.hotspots.map((h) => `<span class="pill-badge pill-badge--neutral">📍 ${escapeHtml(h.label.en)}</span>`).join('')}</div>`,
          footerHtml: `<button type="button" id="publish-lesson" class="btn-tactile btn-tactile--emerald btn-tactile--block">📡 ${escapeHtml(t.tPublishToStudents)}</button>`,
        })}</div>` : ''}
      </div>`;
  };

  /* ---------------- Student progress ---------------- */
  const progressTab = () => {
    const filter = Number.isInteger(classFilter) && classFilter > 0 ? classFilter : null;
    const list = filteredRows;
    const overall = list.length ? Math.round(list.reduce((a, x) => a + overallMastery(x.p, ids), 0) / list.length) : 0;
    const quizRows = publishedTopics.map((x) => {
      const attempts = list.flatMap((r) => (r.p.attempts[x.id] || []));
      const avg = attempts.length ? Math.round(attempts.reduce((a, b) => a + b.pct, 0) / attempts.length) : null;
      const pass = attempts.length ? Math.round((attempts.filter((a) => a.pct >= 60).length / attempts.length) * 100) : null;
      return { x, avg, pass, n: attempts.length };
    });
    const weak = WEAK_SPOTS.map((w) => TactileCard({
      title: w.concept, subtitle: `${w.chapter} · ${w.studentsStruggling} ${t.tNeedReview}`,
      badgeHtml: `<span class="pill-badge pill-badge--coral">${w.accuracy}%</span>`,
      bodyHtml: `<p style="margin:0;font-size:.92rem;color:var(--ink-secondary);">💡 <strong>${escapeHtml(t.tTip)}:</strong> ${escapeHtml(w.tip)}</p>`,
    })).join('');
    return `
      <div class="tactile-card tactile-card--warm row" style="justify-content:space-between;margin-bottom:20px;">
        <div class="row" style="gap:16px;">${ProgressRing({ percent: overall, size: 72, stroke: 8 })}
          <div><h2 class="font-heading" style="font-size:1.25rem;font-weight:800;">${escapeHtml(t.tProgressTitle)}</h2>
          <p style="margin:2px 0 0;color:var(--ink-secondary);">${list.length} ${escapeHtml(t.tStudents)}</p></div></div>
        <div class="row no-print">
          <div class="segmented-control" role="group">
            <button class="segmented-control__btn segmented-control__btn--accent ${!filter ? 'is-active' : ''}" data-cls="">${escapeHtml(t.allGrades)}</button>
            ${myClasses.map((g) => `<button class="segmented-control__btn segmented-control__btn--accent ${filter === g ? 'is-active' : ''}" data-cls="${g}">${escapeHtml(classLbl(g))}</button>`).join('')}
          </div>
          <button class="btn-tactile btn-tactile--emerald" id="csv-btn">⬇ ${escapeHtml(t.tCsv)}</button>
          <button class="btn-tactile btn-tactile--neutral" id="print-btn">🖨 ${escapeHtml(t.tPrint)}</button>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:20px;margin-bottom:20px;">
        <div class="tactile-card"><h3 class="font-heading" style="font-size:1.1rem;font-weight:800;margin-bottom:14px;">📊 ${escapeHtml(t.tTopicMastery)}</h3>
          <div class="stack">${publishedTopics.map((x) => `<div><div class="row" style="justify-content:space-between;font-weight:700;margin-bottom:6px;"><span>${escapeHtml(tr(x.title, lang).split('–')[0].trim())}</span><span>${topicAvg(x.id, list)}%</span></div><div class="bar"><i style="width:${topicAvg(x.id, list)}%;background:${x.accentColor || '#15803D'}"></i></div></div>`).join('')}</div></div>
        <div class="tactile-card" style="overflow-x:auto;"><h3 class="font-heading" style="font-size:1.1rem;font-weight:800;margin-bottom:10px;">📝 ${escapeHtml(t.tQuizPerf)}</h3>
          <table class="data-table"><thead><tr><th>${escapeHtml(t.tTopic)}</th><th>${escapeHtml(t.tAttempts)}</th><th>${escapeHtml(t.tAvgScore)}</th><th>${escapeHtml(t.tPassRate)}</th></tr></thead><tbody>
          ${quizRows.map((q) => `<tr><td>${escapeHtml(tr(q.x.title, lang).split('–')[0].trim())}</td><td>${q.n}</td><td>${q.avg ?? '—'}${q.avg != null ? '%' : ''}</td><td>${q.pass ?? '—'}${q.pass != null ? '%' : ''}</td></tr>`).join('')}</tbody></table>
          <p class="muted" style="font-size:.8rem;margin:8px 0 0;">${escapeHtml(t.tAttemptsNote)}</p></div>
      </div>

      <div class="tactile-card" style="overflow-x:auto;margin-bottom:20px;"><h3 class="font-heading" style="font-size:1.1rem;font-weight:800;margin-bottom:10px;">📋 ${escapeHtml(t.tStudentScores)}</h3>
        <table class="data-table"><thead><tr><th>${escapeHtml(t.tName)}</th><th>${escapeHtml(t.rollLabel)}</th><th>${escapeHtml(t.tClass)}</th>${publishedTopics.map((x) => `<th>${escapeHtml(tr(x.title, lang).split('–')[0].trim())}</th>`).join('')}<th>${escapeHtml(t.tOverall)}</th><th>${escapeHtml(t.tLastActive)}</th></tr></thead><tbody>
        ${list.map(({ s, p }) => { const o = overallMastery(p, ids); return `<tr><td><strong>${escapeHtml(s.name)}</strong></td><td>#${s.roll}</td><td>${escapeHtml(classLbl(s.grade))}</td>${publishedTopics.map((x) => `<td>${p.mastery[x.id] ?? 0}%</td>`).join('')}<td><span class="pill-badge ${o >= 75 ? 'pill-badge--emerald' : 'pill-badge--amber'}">${o}%</span></td><td>${escapeHtml(ago(p.lastActive, t))}</td></tr>`; }).join('')}</tbody></table>
        <p class="muted" style="font-size:.8rem;margin:8px 0 0;">${escapeHtml(t.tSeedNote)}</p></div>
      <h3 class="font-heading section-title">💡 ${escapeHtml(t.tInsights)} <span class="pill-badge pill-badge--neutral">${escapeHtml(t.tSample)}</span></h3>
      <div class="stack">${weak}</div>`;
  };

  /* ---------------- Classroom ---------------- */
  const classroomTab = () => `
    <div class="tactile-card tactile-card--warm" style="margin-bottom:20px;">
      <div class="row" style="justify-content:space-between;">
        <div>${OfflinePill({ label: t.tDemoSync, variant: 'amber' })}
          <h2 class="font-heading" style="font-size:1.3rem;font-weight:800;margin-top:10px;">${escapeHtml(t.tSync)}</h2>
          <p id="sync-status" style="margin:4px 0 0;color:var(--ink-secondary);font-weight:600;">${escapeHtml(ctx.broadcastStatus || t.tSyncReady)}</p></div>
        <div class="row">
          <select id="push-topic" class="select-tactile" style="width:auto;min-height:60px;" aria-label="${escapeHtml(t.tTopic)}">${publishedTopics.map((x) => `<option value="${escapeHtml(x.id)}">${escapeHtml(tr(x.title, lang).split('–')[0].trim())} (${x.sizeMb})</option>`).join('')}</select>
          <button class="btn-tactile btn-tactile--primary" id="push-btn">📡 ${escapeHtml(t.tPush)}</button>
          <button class="btn-tactile btn-tactile--neutral" id="focus-btn">🔒 ${escapeHtml(t.tFocus)}</button>
        </div></div></div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:20px;">
      <div class="tactile-card"><h3 class="font-heading" style="font-size:1.1rem;font-weight:800;margin-bottom:10px;">📣 ${escapeHtml(t.tActivities)}</h3>
        ${content.activities.length ? content.activities.map((a) => `<div class="banner" style="margin-bottom:10px;"><div><strong>${escapeHtml(classLbl(a.grade))}</strong><div>${escapeHtml(topicName(a.topicId))}</div></div><button class="btn-tactile btn-tactile--neutral" style="min-height:52px;" data-clear="${a.grade}">✕ ${escapeHtml(t.tClear)}</button></div>`).join('') : `<p class="muted">${escapeHtml(t.tNoActivity)}</p>`}
        <p class="muted" style="font-size:.85rem;">${escapeHtml(t.tActivityHelp)}</p></div>
      <div class="tactile-card" style="overflow-x:auto;"><h3 class="font-heading" style="font-size:1.1rem;font-weight:800;margin-bottom:10px;">📱 ${escapeHtml(t.tRoster)}</h3>
        <table class="data-table"><thead><tr><th>${escapeHtml(t.tName)}</th><th>${escapeHtml(t.tClass)}</th><th>${escapeHtml(t.tDevice)}</th><th>${escapeHtml(t.tCurrent)}</th><th>${escapeHtml(t.tLastActive)}</th></tr></thead><tbody>
        ${rows.map(({ s, p }) => `<tr><td><strong>${escapeHtml(s.name)}</strong> <span class="muted">#${s.roll}</span></td><td>${escapeHtml(classLbl(s.grade))}</td><td>${escapeHtml(p.device)}</td><td>${p.activeTopicId ? escapeHtml(topicName(p.activeTopicId).split('–')[0].trim()) : '—'}</td><td>${escapeHtml(ago(p.lastActive, t))}</td></tr>`).join('')}</tbody></table></div>
    </div>`;

  const labels = { overview: t.tabOverview, content: t.tabContent, progress: t.tabProgress, classroom: t.tabClassroom };
  const icons = { overview: '🏠', content: '📚', progress: '📈', classroom: '📡' };
  container.innerHTML = `
    <section class="container-app page-enter">
      <div class="row" style="justify-content:space-between;margin-bottom:16px;">
        <div><h1 class="font-heading" style="font-size:clamp(1.5rem,3vw,2.1rem);font-weight:800;">📋 ${escapeHtml(t.teacherTitle)}</h1>
          <p style="margin:2px 0 0;color:var(--ink-secondary);">${escapeHtml(t.dashWelcome)}, ${escapeHtml(user.name)} · ${escapeHtml(user.title || '')}</p></div>
      </div>
      <div class="tabs no-print" role="tablist">${TABS.map((x) => `<button class="tab-btn ${x === tab ? 'is-active' : ''}" role="tab" aria-selected="${x === tab}" data-tab="${x}">${icons[x]} ${escapeHtml(labels[x])}</button>`).join('')}</div>
      ${tab === 'overview' ? overview() : tab === 'content' ? contentTab() : tab === 'progress' ? progressTab() : classroomTab()}
    </section>`;

  /* ---------------- events ---------------- */
  container.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => go(b.dataset.tab)));
  container.querySelectorAll('[data-cls]').forEach((b) => b.addEventListener('click', () => actions.navigate(`/teacher/progress${b.dataset.cls ? `?cls=${b.dataset.cls}` : ''}`)));
  container.querySelectorAll('[data-publish]').forEach((i) => i.addEventListener('change', () => actions.setPublished(i.dataset.publish, i.checked)));
  container.querySelectorAll('[data-assign]').forEach((b) => b.addEventListener('click', () => {
    const grade = Number(container.querySelector(`[data-assign-class="${b.dataset.assign}"]`).value);
    actions.assignActivity(b.dataset.assign, grade);
  }));
  container.querySelectorAll('[data-clear]').forEach((b) => b.addEventListener('click', () => actions.clearActivity(Number(b.dataset.clear))));
  container.querySelectorAll('[data-remove]').forEach((b) => b.addEventListener('click', () => actions.removeLesson(b.dataset.remove)));
  container.querySelector('#csv-btn')?.addEventListener('click', () => downloadCsv(filteredRows, publishedTopics));
  container.querySelector('#print-btn')?.addEventListener('click', () => window.print());
  container.querySelector('#push-btn')?.addEventListener('click', () => {
    const id = container.querySelector('#push-topic').value;
    actions.setBroadcast(`✅ ${t.tPushedDemo.replace('{topic}', topicName(id)).replace('{n}', myStudents.length)}`);
  });
  container.querySelector('#focus-btn')?.addEventListener('click', () => actions.setBroadcast(`🔒 ${t.tFocusedDemo.replace('{n}', myStudents.length)}`));
  container.querySelector('#gen-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    actions.generateLesson(container.querySelector('#gen-topic').value.trim() || 'Photosynthesis', Number(container.querySelector('#gen-grade').value), container.querySelector('#gen-subject').value);
  });
  container.querySelector('#publish-lesson')?.addEventListener('click', () => actions.publishGenerated());
}
