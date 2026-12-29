/** Teacher-controlled content: published/unpublished topics, custom lessons, classroom activities. */
import { store } from './store.js';

const get = () => store.get('content', { hidden: [], custom: [], activities: [] });
const save = (c) => store.set('content', c);

export const getContentState = get;
export const getCustomLessons = () => get().custom;
export const isPublished = (id) => !get().hidden.includes(id);

export function setPublished(id, published) {
  const c = get();
  c.hidden = published ? c.hidden.filter((x) => x !== id) : [...new Set([...c.hidden, id])];
  save(c);
}
export function addCustomLesson(lesson) {
  const c = get();
  c.custom = [lesson, ...c.custom.filter((l) => l.id !== lesson.id)];
  c.hidden = c.hidden.filter((x) => x !== lesson.id);
  save(c);
}
export function removeCustomLesson(id) {
  const c = get();
  c.custom = c.custom.filter((l) => l.id !== id);
  c.activities = c.activities.filter((a) => a.topicId !== id);
  save(c);
}
/** Assign a topic as today's classroom activity for a class (replaces previous for that class). */
export function setActivity({ topicId, grade, note, by }) {
  const c = get();
  c.activities = [{ topicId, grade, note, by, ts: Date.now() }, ...c.activities.filter((a) => a.grade !== grade)];
  save(c);
}
export function clearActivity(grade) {
  const c = get();
  c.activities = c.activities.filter((a) => a.grade !== grade);
  save(c);
}
