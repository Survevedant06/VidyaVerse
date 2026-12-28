/* VidyaVerse offline cache: network-first (fresh when online), cache fallback (works offline). */
const CACHE = 'vidyaverse-v1';
const CORE = [
  './', './index.html', './app.js', './manifest.webmanifest',
  './design-system/tokens.css', './design-system/app.css', './design-system/components.js', './design-system/widgets.js', './design-system/scenes.js',
  './core/config.js', './core/store.js', './core/crypto.js', './core/auth.js', './core/progress.js', './core/content-state.js', './core/speech.js', './core/router.js',
  './data/curriculum.js', './data/syllabus.js', './data/i18n.js', './data/accounts.js', './data/demo-credentials.js', './data/lesson-template.js',
  './screens/login.js', './screens/student-dashboard.js', './screens/vidya-content.js', './screens/vidya-view.js', './screens/vidya-learn-vr.js', './screens/teacher-hub.js',
  './assets/fonts/outfit-latin-700-normal.woff2', './assets/fonts/outfit-latin-800-normal.woff2',
  './assets/fonts/inter-latin-500-normal.woff2', './assets/fonts/inter-latin-600-normal.woff2', './assets/fonts/inter-latin-700-normal.woff2',
  './assets/fonts/noto-sans-devanagari-devanagari-500-normal.woff2', './assets/fonts/noto-sans-devanagari-devanagari-700-normal.woff2', './assets/fonts/noto-sans-devanagari-devanagari-800-normal.woff2',
];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; })
      .catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
  );
});
