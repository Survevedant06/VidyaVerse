/**
 * Syllabus structure: Subject → Class → Chapter → Topic.
 * Topics themselves (hotspots, quizzes) live in data/curriculum.js (INITIAL_CHAPTERS).
 * To add a subject/chapter/topic: add a topic object to INITIAL_CHAPTERS, then a TOPIC_META
 * entry here (chapterId + trilingual title/intro). Nothing else needs to change.
 *
 * Real assets: set topic.assets = { poster, vrVideo, model } to local files
 * (e.g. './assets/heart/tour.mp4'). VidyaView prefers them over the illustration.
 */
import { INITIAL_CHAPTERS } from './curriculum.js';

export const SUBJECTS = [
  {
    id: 'science',
    icon: '🔬',
    title: { en: 'Science – Explore Your World', mr: 'विज्ञान – तुमचे जग शोधा', hi: 'विज्ञान – अपनी दुनिया को खोजें' },
    sub: {
      en: 'Biology, Physics and Space — learn by exploring.',
      mr: 'जीवशास्त्र, भौतिकशास्त्र आणि अंतराळ — शोधत शिका.',
      hi: 'जीव विज्ञान, भौतिकी और अंतरिक्ष — खोज कर सीखें।',
    },
  },
];

export const CHAPTERS = {
  'ch-circulation': { grade: 7, title: { en: 'Circulation in the Human Body', mr: 'मानवी शरीरातील रक्ताभिसरण', hi: 'मानव शरीर में परिसंचरण' } },
  'ch-electricity': { grade: 7, title: { en: 'Electric Current and Circuits', mr: 'विद्युत प्रवाह आणि परिपथ', hi: 'विद्युत धारा और परिपथ' } },
  'ch-space': { grade: 8, title: { en: 'Stars and the Solar System', mr: 'तारे आणि सूर्यमाला', hi: 'तारे और सौर मंडल' } },
};
export const CUSTOM_CHAPTER = {
  id: 'ch-teacher',
  title: { en: "Teacher's Added Lessons", mr: 'शिक्षकांनी जोडलेले धडे', hi: 'शिक्षक द्वारा जोड़े गए पाठ' },
};

export const TOPIC_META = {
  'human-heart': {
    subjectId: 'science',
    chapterId: 'ch-circulation',
    title: { en: 'Human Heart – Structure and Function', mr: 'मानवी हृदय – रचना आणि कार्य', hi: 'मानव हृदय – संरचना और कार्य' },
    intro: {
      en: 'Your heart beats about 100,000 times every day! Discover its four chambers and how it pumps blood around your body.',
      mr: 'तुमचे हृदय दररोज सुमारे १,००,००० वेळा धडधडते! त्याचे चार कप्पे आणि ते शरीरभर रक्त कसे पोहोचवते ते जाणून घ्या.',
      hi: 'आपका हृदय हर दिन लगभग 1,00,000 बार धड़कता है! इसके चार कक्षों और पूरे शरीर में रक्त पंप करने का तरीका जानें।',
    },
    assets: { poster: null, vrVideo: null, model: null },
  },
  'solar-system': {
    subjectId: 'science',
    chapterId: 'ch-space',
    title: { en: 'Solar System – Planets and Their Orbits', mr: 'सूर्यमाला – ग्रह आणि त्यांच्या कक्षा', hi: 'सौर मंडल – ग्रह और उनकी कक्षाएँ' },
    intro: {
      en: 'Eight planets travel around the Sun on their own paths. Find out which are rocky, which are giants, and why they never fly away.',
      mr: 'आठ ग्रह सूर्याभोवती आपापल्या मार्गाने फिरतात. कोणते खडकाळ, कोणते महाकाय आणि ते दूर का उडून जात नाहीत ते शोधा.',
      hi: 'आठ ग्रह सूर्य के चारों ओर अपने-अपने मार्ग पर घूमते हैं। जानें कौन-से चट्टानी हैं, कौन-से विशाल हैं और वे दूर क्यों नहीं उड़ जाते।',
    },
    assets: { poster: null, vrVideo: null, model: null },
  },
  'electric-circuits': {
    subjectId: 'science',
    chapterId: 'ch-electricity',
    title: { en: 'Electric Circuits – Components and Working', mr: 'विद्युत परिपथ – घटक आणि कार्य', hi: 'विद्युत परिपथ – घटक और कार्यप्रणाली' },
    intro: {
      en: 'Make a bulb glow! Meet the cell, switch, wires and bulb, and see why the loop must be closed for current to flow.',
      mr: 'बल्ब पेटवा! विद्युत घट, कळ, तारा आणि बल्ब यांना भेटा आणि प्रवाहासाठी परिपथ पूर्ण का हवा ते पहा.',
      hi: 'बल्ब जलाइए! सेल, स्विच, तार और बल्ब को जानें और देखें कि धारा के लिए परिपथ बंद क्यों होना चाहिए।',
    },
    assets: { poster: null, vrVideo: null, model: null },
  },
};

/** Merge base chapter data + syllabus metadata. Teacher-made lessons pass through unchanged. */
export function enrichTopic(base) {
  const meta = TOPIC_META[base.id];
  if (!meta) {
    return { subjectId: 'science', chapterId: CUSTOM_CHAPTER.id, assets: { poster: null, vrVideo: null, model: null },
      intro: base.subtitle, ...base };
  }
  return { ...base, ...meta };
}

export function getAllTopics(customLessons = []) {
  return [...INITIAL_CHAPTERS, ...customLessons].map(enrichTopic);
}

/** Subject → classes → chapters → topics (only topics passed in). */
export function buildSyllabus(subjectId, topics) {
  const list = topics.filter((t) => t.subjectId === subjectId);
  const byGrade = new Map();
  for (const t of list) {
    if (!byGrade.has(t.grade)) byGrade.set(t.grade, new Map());
    const chapters = byGrade.get(t.grade);
    if (!chapters.has(t.chapterId)) chapters.set(t.chapterId, []);
    chapters.get(t.chapterId).push(t);
  }
  return [...byGrade.keys()].sort((a, b) => a - b).map((grade) => ({
    grade,
    chapters: [...byGrade.get(grade).entries()].map(([chapterId, ts]) => ({
      id: chapterId,
      title: (CHAPTERS[chapterId] || CUSTOM_CHAPTER).title,
      topics: ts,
    })),
  }));
}
