import { escapeHtml } from '../design-system/components.js';
import { STUDENT_ART, TEACHER_ART, LOGIN_BG } from '../design-system/widgets.js';
import { CONFIG } from '../core/config.js';

export async function renderLogin(container, ctx) {
  const { t, actions } = ctx;
  let demo = [];
  if (CONFIG.DEMO_MODE) {
    try { demo = (await import('../data/demo-credentials.js')).DEMO_CREDENTIALS; } catch (_) { demo = []; }
  }

  const card = (role, art) => `
    <article class="login-card login-card--${role}">
      <div class="login-card__art">${art}</div>
      <h2 class="font-heading">${escapeHtml(role === 'student' ? t.studentLogin : t.teacherLogin)}</h2>
      <p class="sub">${escapeHtml(role === 'student' ? t.studentLoginSub : t.teacherLoginSub)}</p>
      <form id="form-${role}" novalidate autocomplete="on">
        <div class="form-error" id="err-${role}" role="alert" hidden></div>
        <div class="field">
          <label for="${role}-id">${escapeHtml(role === 'student' ? t.studentIdLabel : t.teacherIdLabel)}</label>
          <input id="${role}-id" class="input-tactile" name="username" type="text" autocomplete="username" autocapitalize="none" spellcheck="false"
            placeholder="${escapeHtml(role === 'student' ? t.studentIdPh : t.teacherIdPh)}" />
        </div>
        <div class="field">
          <label for="${role}-pw">${escapeHtml(t.passwordLabel)}</label>
          <div class="pw-wrap">
            <input id="${role}-pw" class="input-tactile" name="password" type="password" autocomplete="current-password" placeholder="${escapeHtml(t.passwordPh)}" />
            <button type="button" class="pw-toggle" data-for="${role}-pw" aria-label="${escapeHtml(t.showPassword)}">👁</button>
          </div>
        </div>
        <button type="submit" class="btn-tactile ${role === 'student' ? 'btn-tactile--primary' : 'btn-tactile--emerald'} btn-tactile--block">
          <span>${role === 'student' ? '🎒' : '📋'}</span><span class="btn-label">${escapeHtml(t.loginBtn)}</span>
        </button>
      </form>
    </article>`;

  container.innerHTML = `
    <div class="login-page">
      <div class="login-bg">${LOGIN_BG}</div>
      <div class="login-inner">
        <header class="login-hero">
          <div class="login-logo" aria-hidden="true">🔭</div>
          <h1 class="login-title font-heading">Vidya<span>Verse</span></h1>
          <p class="login-tag">${escapeHtml(t.loginTagline)}</p>
          <span class="pill-badge pill-badge--emerald">✔ ${escapeHtml(t.offlineBanner)}</span>
        </header>
        <div class="login-cards">
          ${card('student', STUDENT_ART)}
          ${card('teacher', TEACHER_ART)}
        </div>
        ${demo.length ? `
        <details class="demo-box">
          <summary>🧪 ${escapeHtml(t.demoTitle)}</summary>
          <div class="demo-grid">
            ${demo.map((d) => `
              <div class="demo-item">
                <span><strong>${escapeHtml(d.name)}</strong><br/>${d.role === 'student' ? '🎒' : '📋'} <code>${escapeHtml(d.username)}</code> · <code>${escapeHtml(d.password)}</code></span>
                <button type="button" data-fill="${d.role}" data-u="${escapeHtml(d.username)}" data-p="${escapeHtml(d.password)}">${escapeHtml(t.demoUse)}</button>
              </div>`).join('')}
          </div>
          <p class="demo-note">${escapeHtml(t.demoNote)}</p>
        </details>` : ''}
      </div>
    </div>`;

  const errText = (res) => {
    if (res.code === 'empty') return t.errEmpty;
    if (res.code === 'locked') return t.errLocked.replace('{s}', res.retryInSec);
    if (res.code === 'wrong-role') return res.actualRole === 'teacher' ? t.errWrongRoleTeacher : t.errWrongRoleStudent;
    return t.errInvalid;
  };

  ['student', 'teacher'].forEach((role) => {
    const form = container.querySelector(`#form-${role}`);
    const err = container.querySelector(`#err-${role}`);
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      err.hidden = true;
      const btn = form.querySelector('button[type=submit]');
      const label = btn.querySelector('.btn-label');
      const identifier = form.username.value;
      const password = form.password.value;
      btn.disabled = true;
      label.textContent = t.signingIn;
      const res = await actions.login(role, identifier, password);
      if (res && res.ok === false) {
        btn.disabled = false;
        label.textContent = t.loginBtn;
        err.textContent = errText(res);
        err.hidden = false;
        // re-trigger shake
        err.style.animation = 'none'; void err.offsetWidth; err.style.animation = '';
        form.password.value = '';
        form.password.focus();
      }
    });
  });

  container.querySelectorAll('.pw-toggle').forEach((b) => b.addEventListener('click', () => {
    const input = container.querySelector(`#${b.dataset.for}`);
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    b.textContent = show ? '🙈' : '👁';
  }));

  container.querySelectorAll('[data-fill]').forEach((b) => b.addEventListener('click', () => {
    const role = b.dataset.fill;
    container.querySelector(`#${role}-id`).value = b.dataset.u;
    container.querySelector(`#${role}-pw`).value = b.dataset.p;
    container.querySelector(`#form-${role}`).scrollIntoView({ behavior: 'smooth', block: 'center' });
    container.querySelector(`#form-${role} button[type=submit]`).focus();
  }));
}
