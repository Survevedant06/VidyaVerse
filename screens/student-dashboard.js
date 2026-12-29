import { escapeHtml, ProgressRing } from '../design-system/components.js';
import { getGradeLabel } from '../data/curriculum.js';
import { tr } from '../design-system/widgets.js';
import { overallMastery } from '../core/progress.js';

const HERO_ART = `
<svg class="hero__art" viewBox="0 0 300 300" aria-hidden="true">
  <g fill="none" stroke="#E9C48C" stroke-width="2" stroke-dasharray="4 5"><circle cx="150" cy="150" r="52"/><circle cx="150" cy="150" r="88"/><circle cx="150" cy="150" r="126"/></g>
  <circle cx="150" cy="150" r="24" fill="#F97316" stroke="#1C1917" stroke-width="3"/>
  <g class="orbit" style="--t:14s"><circle cx="202" cy="150" r="8" fill="#15803D" stroke="#1C1917" stroke-width="2.5"/></g>
  <g class="orbit" style="--t:26s"><circle cx="238" cy="150" r="11" fill="#DC2626" stroke="#1C1917" stroke-width="2.5"/></g>
  <g class="orbit" style="--t:40s"><circle cx="276" cy="150" r="9" fill="#EAB308" stroke="#1C1917" stroke-width="2.5"/></g>
</svg>`;

export function renderStudentDashboard(container, ctx) {
  const { t, lang, user, topics, progress, activeTopic, activities, actions } = ctx;
  const first = user.name.split(' ')[0];
  const overall = overallMastery(progress, topics.map((x) => x.id));
  const activity = activities.find((a) => a.grade === user.grade);
  const actTopic = activity && topics.find((x) => x.id === activity.topicId);

  const module = (n, icon, bg, title, desc, now, cta, path) => `
    <button type="button" class="module" data-go="${path}">
      <span class="module__num" aria-hidden="true">${n}</span>
      <span class="module__icon" style="background:${bg}" aria-hidden="true">${icon}</span>
      <h3 class="font-heading">${escapeHtml(title)}</h3>
      <p>${escapeHtml(desc)}</p>
      ${now ? `<span class="module__now">● ${escapeHtml(now)}</span>` : ''}
      <span class="module__cta">${escapeHtml(cta)} →</span>
    </button>`;

  const activeName = activeTopic ? tr(activeTopic.title, lang) : '';

  container.innerHTML = `
    <section class="container-app page-enter">
      <div class="hero">
        ${HERO_ART}
        <div class="hero__body">
          <div class="row" style="margin-bottom:10px;">
            <div class="avatar-lg" aria-hidden="true">${escapeHtml(user.name[0].toUpperCase())}</div>
            <div>
              <div class="profile-row">
                <span class="pill-badge pill-badge--emerald">🎓 ${escapeHtml(getGradeLabel(user.grade, lang))} · ${escapeHtml(user.section)}</span>
                <span class="pill-badge pill-badge--neutral">${escapeHtml(t.rollLabel)} #${escapeHtml(user.roll)}</span>
                <span class="pill-badge pill-badge--amber">⭐ ${progress.xp} XP</span>
              </div>
            </div>
          </div>
          <h1 class="font-heading">${escapeHtml(t.dashWelcome)}, ${escapeHtml(first)}! 👋</h1>
          <p>${escapeHtml(t.dashSub)}</p>
          <button type="button" class="btn-tactile btn-tactile--primary" data-go="${activeTopic ? '/student/view' : '/student/content'}">
            <span>${activeTopic ? '▶' : '🚀'}</span><span>${escapeHtml(activeTopic ? `${t.continueLearning}: ${activeName}` : t.startExploring)}</span>
          </button>
        </div>
      </div>

      ${actTopic ? `
      <div class="banner">
        <div><strong>📣 ${escapeHtml(t.teacherAssigned)}</strong><div>${escapeHtml(tr(actTopic.title, lang))}${activity.note ? ` — ${escapeHtml(activity.note)}` : ''}</div></div>
        <button type="button" class="btn-tactile btn-tactile--emerald" data-pick="${actTopic.id}">${escapeHtml(t.openActivity)}</button>
      </div>` : ''}

      <h2 class="section-title font-heading">${escapeHtml(t.modulesTitle)}</h2>
      <div class="modules">
        ${module(1, '📚', '#FEF3C7', 'VidyaContent', t.modContentDesc, '', t.modContentCta, '/student/content')}
        ${module(2, '🖼️', '#DCFCE7', 'VidyaView', t.modViewDesc, activeTopic ? activeName : t.pickTopicFirst, activeTopic ? t.modViewCta : t.modPickCta, activeTopic ? '/student/view' : '/student/content')}
        ${module(3, '🥽', '#FEE2E2', 'VidyaLearn VR', t.modVrDesc, activeTopic ? activeName : t.pickTopicFirst, activeTopic ? t.modVrCta : t.modPickCta, activeTopic ? '/student/vr' : '/student/content')}
      </div>

      <h2 class="section-title font-heading">${escapeHtml(t.progressTitle)}</h2>
      <div class="tactile-card progress-card">
        ${ProgressRing({ percent: overall, size: 112, stroke: 11, color: 'var(--accent-emerald)' })}
        <div class="topic-progress">
          ${topics.map((x) => {
            const m = progress.mastery[x.id] ?? 0;
            return `<div class="topic-progress__row">
              <span>${escapeHtml(tr(x.title, lang).split('–')[0].trim())}</span>
              <div class="bar" role="progressbar" aria-valuenow="${m}" aria-valuemin="0" aria-valuemax="100"><i style="width:${m}%; background:${x.accentColor || 'var(--accent-emerald)'}"></i></div>
              <button type="button" class="btn-tactile btn-tactile--neutral" style="min-height:48px;padding:6px 14px;font-size:.9rem;" data-pick="${x.id}">${m}% · ${escapeHtml(t.open)}</button>
            </div>`;
          }).join('')}
        </div>
      </div>
    </section>`;

  container.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => actions.navigate(b.dataset.go)));
  container.querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('click', () => actions.selectTopic(b.dataset.pick)));
}
