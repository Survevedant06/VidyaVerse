/** Per-student learning record: mastery, XP, quiz attempts, explored hotspots, ACTIVE TOPIC. */
import { store } from './store.js';
import { CLASSROOM_STUDENTS } from '../data/curriculum.js';

const key = (id) => `progress.${id}`;

function seedFor(studentId) {
  const s = CLASSROOM_STUDENTS.find((x) => x.id === studentId);
  const mastery = s
    ? { 'human-heart': s.heart, 'solar-system': s.solar, 'electric-circuits': s.circuit }
    : {};
  const vals = Object.values(mastery);
  const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
  return {
    seeded: !!s, // demo starter data so the teacher dashboard isn't empty
    xp: studentId === 'S01' ? 240 : Math.round(avg * 3),
    mastery,
    attempts: {},
    explored: {},
    activeTopicId: null,
    lastActive: null,
    device: s ? s.device : '—',
  };
}

export function getProgress(studentId) {
  const rec = store.get(key(studentId));
  if (rec) return rec;
  const fresh = seedFor(studentId);
  store.set(key(studentId), fresh);
  return fresh;
}

function update(studentId, fn) {
  const rec = getProgress(studentId);
  fn(rec);
  rec.lastActive = Date.now();
  store.set(key(studentId), rec);
  return rec;
}

export const setActiveTopic = (studentId, topicId) => update(studentId, (r) => { r.activeTopicId = topicId; });
export const touch = (studentId) => update(studentId, () => {});

export function recordExplored(studentId, topicId, hotspotId) {
  update(studentId, (r) => {
    const set = new Set(r.explored[topicId] || []);
    set.add(hotspotId);
    r.explored[topicId] = [...set];
  });
}

/** XP is only awarded for IMPROVEMENT over the previous best → retries can't farm XP. */
export function recordQuiz(studentId, topic, score, total) {
  const pct = Math.round((score / total) * 100);
  let xpGained = 0;
  update(studentId, (r) => {
    const prev = r.mastery[topic.id] ?? 0;
    const prevXp = Math.round((topic.xpReward * prev) / 100);
    const newXp = Math.round((topic.xpReward * pct) / 100);
    xpGained = Math.max(0, newXp - prevXp);
    r.mastery[topic.id] = Math.max(prev, pct);
    r.xp += xpGained;
    (r.attempts[topic.id] = r.attempts[topic.id] || []).push({ pct, score, total, ts: Date.now() });
  });
  return { pct, xpGained };
}

export function overallMastery(rec, topicIds) {
  if (!topicIds.length) return 0;
  const sum = topicIds.reduce((a, id) => a + (rec.mastery[id] ?? 0), 0);
  return Math.round(sum / topicIds.length);
}
