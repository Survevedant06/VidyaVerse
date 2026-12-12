import { UI_TEXT, getGradeLabel } from '../data/curriculum.js';
import { escapeHtml, OfflinePill, ProgressRing, TactileCard } from '../design-system/components.js';

function getChapterIllustration(chapterId, accentColor) {
  if (chapterId === 'human-heart') {
    return `
      <svg width="58" height="58" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="18" fill="#FEE2E2"/>
        <path d="M32 50s-16-9.5-16-22c0-5.5 4.2-10 9.5-10 3.2 0 5.5 1.6 6.5 3.6 1-2 3.3-3.6 6.5-3.6 5.3 0 9.5 4.5 9.5 10 0 12.5-16 22-16 22z" fill="${accentColor}" stroke="#1C1917" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M23 29h5l2.5-5 3.5 10 2.5-5h4.5" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
  }
  if (chapterId === 'solar-system') {
    return `
      <svg width="58" height="58" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="18" fill="#FEF3C7"/>
        <ellipse cx="32" cy="32" rx="22" ry="12" transform="rotate(-18 32 32)" stroke="#B45309" stroke-width="2.2" stroke-dasharray="4 3"/>
        <circle cx="32" cy="32" r="10" fill="#F97316" stroke="#1C1917" stroke-width="2.4"/>
        <circle cx="49" cy="24" r="4.5" fill="#15803D" stroke="#1C1917" stroke-width="2"/>
        <circle cx="15" cy="38" r="3.5" fill="#DC2626" stroke="#1C1917" stroke-width="2"/>
      </svg>
    `;
  }
  return `
    <svg width="58" height="58" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="18" fill="#DCFCE7"/>
      <rect x="14" y="20" width="36" height="24" rx="6" stroke="#15803D" stroke-width="2.8" fill="#FFFFFF"/>
      <circle cx="32" cy="20" r="6" fill="#EAB308" stroke="#1C1917" stroke-width="2.2"/>
      <path d="M30 20l2-3v6l2-3" stroke="#1C1917" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M22 44h20" stroke="#F97316" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `;
}

export function renderVidyaContent(container, state, actions) {
  const t = UI_TEXT[state.lang] || UI_TEXT.en;
  const lang = state.lang;
  const filterGrade = state.gradeFilter || 'all';

  const visibleChapters = state.chapters.filter((ch) =>
    filterGrade === 'all' ? true : ch.grade === Number(filterGrade)
  );

  const cardsHtml = visibleChapters
    .map((ch) => {
      const title = ch.title[lang] || ch.title.en;
      const subtitle = ch.subtitle[lang] || ch.subtitle.en;
      const subject = ch.subject[lang] || ch.subject.en;
      const mastery = state.chapterMastery[ch.id] ?? ch.mastery;

      const bodyHtml = `
        <div style="display:flex; align-items:center; gap:14px; margin-bottom:14px;">
          ${getChapterIllustration(ch.id, ch.accentColor)}
          <div style="flex:1;">
            <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:6px;">
              <span class="pill-badge pill-badge--${ch.badgeType}">${escapeHtml(subject)} · ${ch.grade}th</span>
              ${OfflinePill({ label: t.offlineReady, sizeMb: ch.sizeMb, variant: 'emerald' })}
            </div>
            <p style="margin:0; font-size:0.9rem; color:var(--ink-secondary);">
              ⏱ ${ch.durationMin} min · ⭐ +${ch.xpReward} XP
            </p>
          </div>
        </div>
        <div style="display:flex; align-items:center; justify-content:space-between; background:var(--bg-surface-warm); padding:10px 14px; border-radius:14px; border:1.5px solid var(--border-tactile);">
          <span style="font-size:0.9rem; font-weight:700; color:var(--ink-secondary);">Mastery</span>
          ${ProgressRing({ percent: mastery, size: 48, stroke: 5, color: ch.accentColor })}
        </div>
      `;

      const footerHtml = `
        <div style="display:grid; gap:10px;">
          <button type="button" class="btn-tactile btn-tactile--primary btn-tactile--block start-vr-btn" data-chapter="${ch.id}">
            <span>🥽</span>
            <span>${escapeHtml(t.startVrBtn)}</span>
          </button>
        </div>
      `;

      return TactileCard({
        title,
        subtitle,
        bodyHtml,
        footerHtml,
        interactive: true,
      });
    })
    .join('');

  container.innerHTML = `
    <section class="container-app">
      <!-- Student Status & XP Header -->
      <div class="tactile-card tactile-card--warm" style="margin-bottom:22px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px;">
        <div style="display:flex; align-items:center; gap:14px;">
          <div style="width:54px; height:54px; border-radius:16px; background:var(--accent-primary); color:#fff; display:grid; place-items:center; font-family:var(--font-heading); font-weight:800; font-size:1.35rem; border:2px solid var(--accent-primary-shadow);">
            ${escapeHtml((state.student.name || 'A')[0].toUpperCase())}
          </div>
          <div>
            <h2 class="font-heading" style="font-size:1.25rem; font-weight:800;">
              ${escapeHtml(state.student.name || 'Aarav Patil')} • ${escapeHtml(getGradeLabel(state.student.grade, lang))}
            </h2>
            <p style="margin:2px 0 0; color:var(--ink-secondary); font-size:0.95rem;">
              Roll #${escapeHtml(state.student.roll || '14')} · 📡 Hotspot Synced
            </p>
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
          <span class="pill-badge pill-badge--amber" style="font-size:0.95rem; padding:8px 14px;">
            ⭐ ${state.student.xp} XP
          </span>
          <button type="button" id="edit-profile-btn" class="btn-tactile btn-tactile--neutral" style="min-height:48px; padding:8px 14px;">
            ✎ Edit Profile
          </button>
        </div>
      </div>

      <!-- Library Header + Grade Filter -->
      <div style="display:flex; flex-wrap:wrap; align-items:flex-end; justify-content:space-between; gap:14px; margin-bottom:18px;">
        <div>
          <h1 class="font-heading" style="font-size: clamp(1.5rem, 3vw, 2rem); font-weight:800;">
            ${escapeHtml(t.libraryTitle)}
          </h1>
          <p style="margin:4px 0 0; color:var(--ink-secondary);">${escapeHtml(t.librarySub)}</p>
        </div>
        <div class="segmented-control" role="group" aria-label="Filter by grade">
          <button type="button" class="segmented-control__btn grade-filter-btn ${filterGrade === 'all' ? 'is-active' : ''}" data-filter="all">${escapeHtml(t.allGrades)}</button>
          <button type="button" class="segmented-control__btn grade-filter-btn ${filterGrade === '7' ? 'is-active' : ''}" data-filter="7">7th</button>
          <button type="button" class="segmented-control__btn grade-filter-btn ${filterGrade === '8' ? 'is-active' : ''}" data-filter="8">8th</button>
        </div>
      </div>

      <!-- Chapters Grid -->
      <div class="grid-cards">
        ${cardsHtml}
      </div>
    </section>
  `;

  container.querySelector('#edit-profile-btn')?.addEventListener('click', () => {
    actions.navigate('onboarding');
  });

  container.querySelectorAll('.grade-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      actions.setGradeFilter(btn.dataset.filter);
    });
  });

  container.querySelectorAll('.start-vr-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      actions.selectChapter(btn.dataset.chapter, 'vidya-view');
    });
  });
}
