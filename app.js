/**
 * VidyaVerse app shell: session, role-guarded hash routing, shared context for screens.
 */
import { getText } from './data/i18n.js';
import { getAllTopics } from './data/syllabus.js';
import { buildTemplateLesson } from './data/lesson-template.js';
import { getSession, login as authLogin, logout as authLogout, listStudents } from './core/auth.js';
import { getProgress, setActiveTopic, recordQuiz as saveQuiz, touch } from './core/progress.js';
import * as contentState from './core/content-state.js';
import { stopNarration } from './core/speech.js';
import { store } from './core/store.js';
import { go, matchRoute, parseHash } from './core/router.js';

import { renderLogin } from './screens/login.js';
import { renderStudentDashboard } from './screens/student-dashboard.js';
import { renderVidyaContent } from './screens/vidya-content.js';
import { renderVidyaView } from './screens/vidya-view.js';
import { renderVidyaLearnVR } from './screens/vidya-learn-vr.js';
import { renderTeacherHub } from './screens/teacher-hub.js';

const ROUTES = [
  { path: '/login', public: true, render: renderLogin },
  { path: '/student', role: 'student', render: renderStudentDashboard },
  { path: '/student/content', role: 'student', render: renderVidyaContent },
  { path: '/student/content/:subject', role: 'student', render: renderVidyaContent },
  { path: '/student/view', role: 'student', needsTopic: true, render: renderVidyaView },
  { path: '/student/vr', role: 'student', needsTopic: true, render: renderVidyaLearnVR },
  { path: '/teacher', role: 'teacher', render: renderTeacherHub },
  { path: '/teacher/:tab', role: 'teacher', render: renderTeacherHub },
];

const BACK = {
  '/student/content/science': '/student/content',
  '/student/content': '/student',
  '/student/view': '/student/content/science',
  '/student/vr': '/student/view',
};
const homeOf = (role) => (role === 'teacher' ? '/teacher' : '/student');

const state = {
  lang: store.get('lang', 'en'),
  generatedLesson: null,
  broadcastStatus: '',
  flash: null,
  hadSession: false,
};

const root = document.getElementById('app-root');
let cleanup = null;
let renderToken = 0;

/* ---------------- helpers ---------------- */
function toast(msg) {
  const host = document.getElementById('toast-host');
  host.innerHTML = `<div class="toast" role="status">${msg.replace(/</g, '&lt;')}</div>`;
  clearTimeout(toast.t);
  toast.t = setTimeout(() => { host.innerHTML = ''; }, 3200);
}

function visibleTopics() {
  const custom = contentState.getCustomLessons();
  const hidden = contentState.getContentState().hidden;
  return getAllTopics(custom).filter((x) => !hidden.includes(x.id));
}

/* ---------------- actions (used by screens) ---------------- */
const actions = {
  navigate(path, opts) { go(path, opts); },
  async login(role, identifier, password) {
    const res = await authLogin({ identifier, password, role });
    if (res.ok) go(homeOf(res.user.role), { replace: true });
    return res;
  },
  logout() {
    authLogout();
    stopNarration();
    state.flash = 'flashSignedOut';
    state.hadSession = false;
    go('/login', { replace: true });
    route();
  },
  setLang(lang) {
    state.lang = lang;
    store.set('lang', lang);
    route();
  },
  selectTopic(topicId) {
    const s = getSession();
    if (!s || s.role !== 'student') return;
    if (!visibleTopics().some((x) => x.id === topicId)) { state.flash = 'flashHiddenTopic'; route(); return; }
    setActiveTopic(s.user.id, topicId);
    go('/student/view');
  },
  recordQuiz(topic, score, total) {
    const s = getSession();
    return saveQuiz(s.user.id, topic, score, total);
  },
  /* ----- teacher ----- */
  setPublished(id, published) { contentState.setPublished(id, published); route(); toast(getText(state.lang).toastPublished); },
  assignActivity(topicId, grade) {
    contentState.setActivity({ topicId, grade, by: getSession().user.id });
    route(); toast(getText(state.lang).toastAssigned);
  },
  clearActivity(grade) { contentState.clearActivity(grade); route(); },
  removeLesson(id) { contentState.removeCustomLesson(id); route(); },
  generateLesson(topic, grade, subject) {
    state.generatedLesson = buildTemplateLesson(topic, grade, subject);
    route(); toast(getText(state.lang).toastDraft);
  },
  publishGenerated() {
    if (!state.generatedLesson) return;
    contentState.addCustomLesson(state.generatedLesson);
    state.generatedLesson = null;
    route(); toast(getText(state.lang).toastLessonPublished);
  },
  setBroadcast(msg) { state.broadcastStatus = msg; route(); },
};

/* ---------------- shell ---------------- */
function syncShell(session) {
  const t = getText(state.lang);
  document.documentElement.setAttribute('data-lang', state.lang);
  document.documentElement.lang = state.lang;
  document.getElementById('shell-tagline').textContent = t.appTagline;
  document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.lang === state.lang));
  document.querySelectorAll('[data-i]').forEach((el) => { el.textContent = t[el.dataset.i] || el.textContent; });

  const chip = document.getElementById('user-chip');
  const logoutBtn = document.getElementById('nav-logout');
  const nav = document.getElementById('top-nav');
  chip.hidden = logoutBtn.hidden = nav.hidden = !session;
  if (session) {
    chip.classList.toggle('user-chip--teacher', session.role === 'teacher');
    document.getElementById('user-avatar').textContent = session.user.name[0].toUpperCase();
    document.getElementById('user-name').textContent = session.user.name;
    document.getElementById('user-role').textContent = session.role === 'teacher' ? t.roleTeacher : `${t.roleStudent} · ${session.user.id}`;
    const { path } = parseHash();
    const atHome = path === homeOf(session.role);
    document.getElementById('nav-back').hidden = atHome;
    document.getElementById('nav-home').hidden = atHome;
  }
}

/* ---------------- router ---------------- */
async function route() {
  const token = ++renderToken;
  if (typeof cleanup === 'function') { try { cleanup(); } catch (_) { /* ignore */ } }
  cleanup = null;

  const session = getSession();
  if (state.hadSession && !session && !state.flash) state.flash = 'flashExpired';
  state.hadSession = !!session;

  const { path, query } = parseHash();
  const matched = matchRoute(ROUTES, path);

  const redirect = (to, flash) => { if (flash) state.flash = flash; go(to, { replace: true }); };

  if (!matched) return redirect(session ? homeOf(session.role) : '/login');
  const { route: r, params } = matched;
  if (!r.public && !session) return redirect('/login');
  if (r.public && session) return redirect(homeOf(session.role));
  if (r.role && session && r.role !== session.role) {
    return redirect(homeOf(session.role), r.role === 'teacher' ? 'flashTeacherOnly' : 'flashStudentOnly');
  }

  const t = getText(state.lang);
  const ctx = {
    t, lang: state.lang, params, query, actions,
    user: session?.user || null,
    allTopics: [], topics: [], activeTopic: null, progress: null,
  };

  if (session) {
    const custom = contentState.getCustomLessons();
    ctx.allTopics = getAllTopics(custom);
    ctx.content = contentState.getContentState();
    ctx.topics = ctx.allTopics.filter((x) => !ctx.content.hidden.includes(x.id));
    ctx.activities = ctx.content.activities;
    if (session.role === 'student') {
      ctx.progress = getProgress(session.user.id);
      ctx.activeTopic = ctx.topics.find((x) => x.id === ctx.progress.activeTopicId) || null;
      if (r.needsTopic && !ctx.activeTopic) {
        return redirect('/student/content', ctx.progress.activeTopicId ? 'flashHiddenTopic' : 'flashPickTopic');
      }
      touch(session.user.id);
    } else {
      ctx.students = listStudents();
      ctx.getProgress = getProgress;
      ctx.generatedLesson = state.generatedLesson;
      ctx.broadcastStatus = state.broadcastStatus;
    }
  }

  syncShell(session);
  root.innerHTML = '';
  const result = await r.render(root, ctx);
  if (token !== renderToken) { if (typeof result === 'function') result(); return; }
  if (typeof result === 'function') cleanup = result;
  window.scrollTo({ top: 0 });
  if (state.flash) { toast(t[state.flash] || state.flash); state.flash = null; }
}

/* ---------------- wiring ---------------- */
window.addEventListener('hashchange', route);
document.querySelectorAll('.lang-btn').forEach((b) => b.addEventListener('click', () => actions.setLang(b.dataset.lang)));
document.getElementById('nav-logout').addEventListener('click', () => actions.logout());
const goHome = () => { const s = getSession(); go(s ? homeOf(s.role) : '/login'); };
document.getElementById('nav-home').addEventListener('click', goHome);
document.getElementById('brand-home').addEventListener('click', goHome);
document.getElementById('brand-home').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goHome(); } });
document.getElementById('nav-back').addEventListener('click', () => {
  const { path } = parseHash();
  const s = getSession();
  go(BACK[path] || (s ? homeOf(s.role) : '/login'));
});
// Catch sessions that expire while the app is open.
setInterval(() => { if (state.hadSession && !getSession()) route(); }, 60000);

if (!window.location.hash) go('/login', { replace: true });
route();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => { /* offline cache is optional */ });
}
