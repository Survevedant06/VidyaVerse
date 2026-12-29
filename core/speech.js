/** Audio narration: bundled clip if provided, else the device's offline Web Speech voices. */
const LOCALES = { en: 'en-IN', mr: 'mr-IN', hi: 'hi-IN' };
let audioEl = null;

export const speechSupported = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

function pickVoice(lang) {
  const voices = window.speechSynthesis.getVoices() || [];
  const loc = LOCALES[lang] || 'en-IN';
  return voices.find((v) => v.lang === loc)
    || voices.find((v) => v.lang.toLowerCase().startsWith(lang))
    || null;
}

export function stopNarration() {
  try { window.speechSynthesis?.cancel(); } catch (_) { /* ignore */ }
  if (audioEl) { audioEl.pause(); audioEl = null; }
}

/**
 * @returns {'audio'|'speech'|'no-voice'|'unsupported'} how it was (or wasn't) played
 */
export function narrate({ text, lang = 'en', audioUrl = null, onEnd }) {
  stopNarration();
  if (audioUrl) {
    audioEl = new Audio(audioUrl);
    audioEl.onended = () => onEnd?.();
    audioEl.play().catch(() => onEnd?.());
    return 'audio';
  }
  if (!speechSupported()) return 'unsupported';
  const voice = pickVoice(lang);
  // Never read Marathi/Hindi text with an English voice — it would be unintelligible.
  if (!voice && lang !== 'en') return 'no-voice';
  const u = new SpeechSynthesisUtterance(text);
  u.lang = LOCALES[lang] || 'en-IN';
  if (voice) u.voice = voice;
  u.rate = 0.92;
  u.onend = () => onEnd?.();
  u.onerror = () => onEnd?.();
  window.speechSynthesis.speak(u);
  return 'speech';
}
