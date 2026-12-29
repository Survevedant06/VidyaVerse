/** Tiny hash router with role guards. */
export function parseHash(hash = window.location.hash) {
  const raw = hash.replace(/^#/, '') || '/';
  const [path, query = ''] = raw.split('?');
  return { path: path.replace(/\/+$/, '') || '/', query: new URLSearchParams(query) };
}

export function matchRoute(routes, path) {
  for (const r of routes) {
    const names = [];
    const re = new RegExp('^' + r.path.replace(/:([a-z]+)/gi, (_, n) => { names.push(n); return '([^/]+)'; }) + '$');
    const m = path.match(re);
    if (m) return { route: r, params: Object.fromEntries(names.map((n, i) => [n, decodeURIComponent(m[i + 1])])) };
  }
  return null;
}

export const go = (path, { replace = false } = {}) => {
  if (replace) window.location.replace('#' + path);
  else window.location.hash = path;
};
