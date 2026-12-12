import { GRADE_OPTIONS, UI_TEXT, getGradeLabel } from '../data/curriculum.js';
import { escapeHtml, OfflinePill } from '../design-system/components.js';

export function renderStudentOnboarding(container, state, actions) {
  const t = UI_TEXT[state.lang] || UI_TEXT.en;
  const student = state.student;

  container.innerHTML = `
    <section class="container-app" style="max-width: 820px;">
      <div class="tactile-card" style="padding: 28px; background: linear-gradient(135deg, #FFFFFF 0%, #FFF7ED 100%);">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:16px; margin-bottom:20px;">
          <div>
            ${OfflinePill({ label: t.offlineBanner, variant: 'emerald' })}
            <h1 class="font-heading" style="font-size: clamp(1.6rem, 3.2vw, 2.2rem); font-weight:800; margin-top:12px;">
              ${escapeHtml(t.welcomeTitle)}
            </h1>
            <p style="margin:8px 0 0; color:var(--ink-secondary); font-size:1.05rem; max-width:520px;">
              ${escapeHtml(t.welcomeSub)}
            </p>
          </div>
          <!-- Warm Illustrated Science Badge -->
          <div aria-hidden="true" style="width:96px; height:96px; border-radius:24px; background:var(--accent-amber-bg); border:2px solid #FDE047; display:grid; place-items:center; box-shadow:0 4px 0 #FACC15;">
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="32" r="24" fill="#FFF7ED" stroke="#F97316" stroke-width="3"/>
              <path d="M24 44h16M32 44V34" stroke="#1C1917" stroke-width="3" stroke-linecap="round"/>
              <path d="M26 16l10 10-6 6-10-10z" fill="#F97316" stroke="#1C1917" stroke-width="2.5" stroke-linejoin="round"/>
              <circle cx="42" cy="22" r="5" fill="#16A34A" stroke="#1C1917" stroke-width="2.5"/>
            </svg>
          </div>
        </div>

        <!-- Role Quick Switch -->
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:12px; margin-bottom:24px;">
          <button type="button" id="role-student-btn" class="btn-tactile btn-tactile--primary" style="justify-content:flex-start;">
            <span style="font-size:1.35rem;">🎒</span>
            <span>${escapeHtml(t.studentMode)}</span>
          </button>
          <button type="button" id="role-teacher-btn" class="btn-tactile btn-tactile--neutral" style="justify-content:flex-start;">
            <span style="font-size:1.35rem;">📋</span>
            <span>${escapeHtml(t.teacherMode)}</span>
          </button>
        </div>

        <!-- Student Quick Entry Form -->
        <form id="onboarding-form" style="display:grid; gap:18px;">
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:16px;">
            <div>
              <label for="student-name" style="display:block; font-weight:700; margin-bottom:6px; font-size:0.95rem;">
                ${escapeHtml(t.studentNameLabel)}
              </label>
              <input id="student-name" class="input-tactile" type="text" required
                value="${escapeHtml(student.name)}"
                placeholder="${escapeHtml(t.studentNamePlaceholder)}" />
            </div>
            <div>
              <label for="student-roll" style="display:block; font-weight:700; margin-bottom:6px; font-size:0.95rem;">
                ${escapeHtml(t.rollNoLabel)}
              </label>
              <input id="student-roll" class="input-tactile" type="number" min="1" max="120" required
                value="${escapeHtml(student.roll)}"
                placeholder="${escapeHtml(t.rollNoPlaceholder)}" />
            </div>
          </div>

          <div>
            <label for="student-grade" style="display:block; font-weight:700; margin-bottom:8px; font-size:0.95rem;">
              ${escapeHtml(t.gradeLabel)}
            </label>
            <select id="student-grade" class="select-tactile">
              ${GRADE_OPTIONS.map((g) => `
                <option value="${g}" ${Number(student.grade) === g ? 'selected' : ''}>
                  ${escapeHtml(getGradeLabel(g, state.lang))}
                </option>
              `).join('')}
            </select>
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top:6px;">
            <button type="submit" class="btn-tactile btn-tactile--primary" style="flex: 2 1 240px;">
              <span>${escapeHtml(t.enterLabBtn)}</span>
              <span aria-hidden="true">→</span>
            </button>
            <button type="button" id="quick-demo-btn" class="btn-tactile btn-tactile--neutral" style="flex: 1 1 200px;">
              ⚡ ${escapeHtml(t.quickDemoBtn)}
            </button>
          </div>
        </form>
      </div>
    </section>
  `;

  let selectedGrade = Number(student.grade) || 8;

  container.querySelector('#student-grade')?.addEventListener('change', (e) => {
    selectedGrade = Number(e.target.value);
    actions.updateStudent({ grade: selectedGrade });
  });

  container.querySelector('#role-teacher-btn')?.addEventListener('click', () => {
    actions.setMode('teacher');
  });

  container.querySelector('#quick-demo-btn')?.addEventListener('click', () => {
    actions.updateStudent({ name: 'Aarav Patil', roll: '14', grade: selectedGrade }, true);
  });

  container.querySelector('#onboarding-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = container.querySelector('#student-name').value.trim() || 'Aarav Patil';
    const roll = container.querySelector('#student-roll').value.trim() || '14';
    const gradeVal = Number(container.querySelector('#student-grade').value) || selectedGrade;
    actions.updateStudent({ name, roll, grade: gradeVal }, true);
  });
}
