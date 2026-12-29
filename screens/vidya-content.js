import { getGradeLabel } from '../data/curriculum.js';
import { SUBJECTS, buildSyllabus } from '../data/syllabus.js';
import { escapeHtml, ProgressRing } from '../design-system/components.js';
import { stageScene } from '../design-system/scenes.js';
import { journeyStepper, tr } from '../design-system/widgets.js';

export function renderVidyaContent(container, ctx) {
  const { params } = ctx;
  if (params.subject) return renderSubject(container, ctx);
  return renderSubjects(container, ctx);
}

/* Step 1 — pick a subject */
function renderSubjects(container, ctx) {
  const { t, lang, topics, actions } = ctx;
  container.innerHTML = `
    <section class="container-app page-enter">
      ${journeyStepper(1, t)}
      <h1 class="font-heading" style="font-size:clamp(1.6rem,3.4vw,2.2rem);font-weight:800;">📚 ${escapeHtml(t.libraryTitle)}</h1>
      <p style="margin:6px 0 20px;color:var(--ink-secondary);">${escapeHtml(t.chooseSubject)}</p>
      <div class="stack">
        ${SUBJECTS.map((s) => `
          <button type="button" class="subject-card" data-subject="${s.id}">
            <span class="subject-card__body">
              <span class="pill-badge pill-badge--emerald">${topics.filter((x) => x.subjectId === s.id).length} ${escapeHtml(t.topicsWord)}</span>
              <h2 class="font-heading" style="margin-top:10px;">${s.icon} ${escapeHtml(tr(s.title, lang))}</h2>
              <p style="margin:8px 0 14px;color:var(--ink-secondary);">${escapeHtml(tr(s.sub, lang))}</p>
              <span class="btn-tactile btn-tactile--primary" style="pointer-events:none;">${escapeHtml(t.openSubject)} →</span>
            </span>
            <span class="subject-card__art" aria-hidden="true">🧬🪐⚡</span>
          </button>`).join('')}
      </div>
      <p class="soon-note">✨ ${escapeHtml(t.moreSoon)}</p>
    </section>`;
  container.querySelectorAll('[data-subject]').forEach((b) => b.addEventListener('click', () => actions.navigate(`/student/content/${b.dataset.subject}`)));
}

/* Step 2 — chapters & topics for the subject */
function renderSubject(container, ctx) {
  const { t, lang, topics, user, progress, activeTopic, actions, params } = ctx;
  const subject = SUBJECTS.find((s) => s.id === params.subject);
  if (!subject) { actions.navigate('/student/content', { replace: true }); return; }

  const syllabus = buildSyllabus(subject.id, topics);
  const filter = ctx.query.get('class') || 'all';
  const visible = filter === 'all' ? syllabus : syllabus.filter((c) => String(c.grade) === filter);

  const topicCard = (x) => {
    const m = progress.mastery[x.id] ?? 0;
    const isActive = activeTopic?.id === x.id;
    return `
      <article class="topic-card ${isActive ? 'is-active' : ''}">
        <div class="topic-card__thumb">
          ${stageScene(x, lang, t, { thumb: true })}
          ${isActive ? `<span class="pill-badge pill-badge--emerald topic-card__flag">✓ ${escapeHtml(t.currentTopic)}</span>` : ''}
        </div>
        <div class="topic-card__body">
          <div class="topic-card__meta">
            <span class="pill-badge pill-badge--amber">🎓 ${escapeHtml(getGradeLabel(x.grade, lang))}</span>
            <span class="pill-badge pill-badge--neutral">⏱ ≈ ${x.durationMin} ${escapeHtml(t.minShort)}</span>
            ${m > 0 ? `<span class="pill-badge pill-badge--emerald">★ ${m}%</span>` : ''}
          </div>
          <h3 class="font-heading">${escapeHtml(tr(x.title, lang))}</h3>
          <p>${escapeHtml(tr(x.intro, lang))}</p>
          <button type="button" class="btn-tactile btn-tactile--primary btn-tactile--block" data-pick="${escapeHtml(x.id)}">
            <span>${isActive ? '▶' : '✔'}</span><span>${escapeHtml(isActive ? t.continueTopic : t.selectTopic)}</span>
          </button>
        </div>
      </article>`;
  };

  container.innerHTML = `
    <section class="container-app page-enter">
      ${journeyStepper(1, t)}
      <nav class="crumbs" aria-label="breadcrumb">
        <button type="button" data-go="/student">${escapeHtml(t.home)}</button> › <button type="button" data-go="/student/content">VidyaContent</button> › <span>${escapeHtml(tr(subject.title, lang).split('–')[0].trim())}</span>
      </nav>
      <div class="row" style="justify-content:space-between;align-items:flex-end;margin-bottom:18px;">
        <div>
          <h1 class="font-heading" style="font-size:clamp(1.6rem,3.4vw,2.3rem);font-weight:800;">${subject.icon} ${escapeHtml(tr(subject.title, lang))}</h1>
          <p style="margin:4px 0 0;color:var(--ink-secondary);">${escapeHtml(t.librarySub)}</p>
        </div>
        <div class="segmented-control" role="group" aria-label="${escapeHtml(t.filterClass)}">
          <button type="button" class="segmented-control__btn segmented-control__btn--accent ${filter === 'all' ? 'is-active' : ''}" data-filter="all">${escapeHtml(t.allGrades)}</button>
          ${syllabus.map((c) => `<button type="button" class="segmented-control__btn segmented-control__btn--accent ${filter === String(c.grade) ? 'is-active' : ''}" data-filter="${c.grade}">${escapeHtml(getGradeLabel(c.grade, lang))}</button>`).join('')}
        </div>
      </div>
      ${visible.map((cls) => `
        <div class="class-block">
          <h2 class="class-title font-heading">🎓 ${escapeHtml(getGradeLabel(cls.grade, lang))}
            ${cls.grade === user.grade ? `<span class="pill-badge pill-badge--emerald">${escapeHtml(t.yourClass)}</span>` : ''}</h2>
          <div class="chapters">${cls.chapters.map((ch) => `
            <div class="chapter">
              <h3 class="chapter-title font-heading">${escapeHtml(t.chapterWord)}: ${escapeHtml(tr(ch.title, lang))}</h3>
              <div class="topic-grid">${ch.topics.map(topicCard).join('')}</div>
            </div>`).join('')}</div>
        </div>`).join('') || `<p>${escapeHtml(t.noTopics)}</p>`}
    </section>`;

  container.querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('click', () => actions.selectTopic(b.dataset.pick)));
  container.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => actions.navigate(b.dataset.go)));
  container.querySelectorAll('[data-filter]').forEach((b) => b.addEventListener('click', () => {
    actions.navigate(`/student/content/${subject.id}${b.dataset.filter === 'all' ? '' : `?class=${b.dataset.filter}`}`);
  }));
}
