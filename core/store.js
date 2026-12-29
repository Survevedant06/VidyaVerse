/** Namespaced localStorage with in-memory fallback (private mode / blocked storage). */
import { CONFIG } from './config.js';

const mem = new Map();
let ls = null;
try {
  const k = '__vv_probe';
  window.localStorage.setItem(k, '1');
  window.localStorage.removeItem(k);
  ls = window.localStorage;
} catch (_) { ls = null; }

export const store = {
  get(key, fallback = null) {
    try {
      const raw = ls ? ls.getItem(CONFIG.NS + key) : mem.get(key);
      return raw == null ? fallback : JSON.parse(raw);
    } catch (_) { return fallback; }
  },
  set(key, value) {
    const raw = JSON.stringify(value);
    try { if (ls) ls.setItem(CONFIG.NS + key, raw); else mem.set(key, raw); } catch (_) { mem.set(key, raw); }
  },
  remove(key) {
    try { if (ls) ls.removeItem(CONFIG.NS + key); } catch (_) { /* ignore */ }
    mem.delete(key);
  },
};
