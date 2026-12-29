/**
 * Authentication + session handling.
 *
 * This file is the ONLY place that knows how users are verified. To move to a
 * real backend, re-implement login()/getSession()/logout()/listStudents() with
 * fetch() calls (POST /login → session cookie / JWT) and keep the same shapes.
 *
 * Prototype caveat: client-side checks cannot stop a determined user who edits
 * the page's storage. Server-side verification + role checks on every API call
 * are required for real security.
 */
import { ACCOUNTS } from '../data/accounts.js';
import { hashPassword, safeEqual } from './crypto.js';
import { store } from './store.js';
import { CONFIG } from './config.js';

const SESSION_KEY = 'session';
const DUMMY_SALT = '00112233445566778899aabbccddeeff';

const publicUser = ({ salt, hash, iterations, ...rest }) => rest;

function findAccount(identifier) {
  const id = String(identifier || '').trim().toLowerCase();
  if (!id) return null;
  return ACCOUNTS.find((a) => a.username.toLowerCase() === id || a.id.toLowerCase() === id) || null;
}

function lockState(key) {
  const s = store.get(`lock.${key}`, { count: 0, until: 0 });
  return s;
}

/**
 * @returns {Promise<{ok:true,user:object}|{ok:false,code:'invalid'|'wrong-role'|'locked'|'empty',retryInSec?:number}>}
 */
export async function login({ identifier, password, role }) {
  if (!String(identifier || '').trim() || !password) return { ok: false, code: 'empty' };
  const key = String(identifier).trim().toLowerCase();

  const lock = lockState(key);
  if (lock.until > Date.now()) {
    return { ok: false, code: 'locked', retryInSec: Math.ceil((lock.until - Date.now()) / 1000) };
  }

  const acc = findAccount(identifier);
  // Always do the hash work (even for unknown users) so timing doesn't reveal which IDs exist.
  const computed = await hashPassword(password, acc ? acc.salt : DUMMY_SALT, acc ? acc.iterations : undefined);
  const valid = !!acc && safeEqual(computed, acc.hash);

  if (!valid) {
    const count = (lock.until && lock.until <= Date.now() ? 0 : lock.count) + 1;
    const locked = count >= CONFIG.MAX_FAILED_LOGINS;
    store.set(`lock.${key}`, { count: locked ? 0 : count, until: locked ? Date.now() + CONFIG.LOCKOUT_MS : 0 });
    return locked
      ? { ok: false, code: 'locked', retryInSec: Math.ceil(CONFIG.LOCKOUT_MS / 1000) }
      : { ok: false, code: 'invalid' };
  }

  store.remove(`lock.${key}`);
  // Credentials are right but belong to the other role → tell them where to go (no session issued).
  if (acc.role !== role) return { ok: false, code: 'wrong-role', actualRole: acc.role };

  store.set(SESSION_KEY, { userId: acc.id, role: acc.role, expires: Date.now() + CONFIG.SESSION_TTL_MS });
  return { ok: true, user: publicUser(acc) };
}

export function getSession() {
  const s = store.get(SESSION_KEY);
  if (!s) return null;
  if (!s.expires || s.expires < Date.now()) { store.remove(SESSION_KEY); return null; }
  const acc = ACCOUNTS.find((a) => a.id === s.userId && a.role === s.role);
  if (!acc) { store.remove(SESSION_KEY); return null; }
  return { user: publicUser(acc), role: acc.role, expires: s.expires };
}

export function logout() {
  store.remove(SESSION_KEY);
}

/** Teacher-only roster access. */
export function listStudents() {
  const s = getSession();
  if (!s || s.role !== 'teacher') return [];
  return ACCOUNTS.filter((a) => a.role === 'student').map(publicUser);
}
