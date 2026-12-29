/**
 * Template lesson builder used by Teacher → Content. It is a TEMPLATE (not real AI):
 * quiz questions are generic placeholders the teacher must review/replace before publishing.
 * Swap this function for a call to a real generator/back-end when available.
 */
export function buildTemplateLesson(topic, grade, subject) {
  const s = { en: subject, mr: subject, hi: subject };
  return {
    id: `custom-${Date.now()}`,
    grade, subject: s, sizeMb: '9 MB', durationMin: 6,
    accentColor: '#15803D', badgeType: 'emerald', offlineReady: true, mastery: 0, xpReward: 100,
    title: { en: topic, mr: topic, hi: topic },
    subtitle: {
      en: `Teacher-added lesson on ${topic} for Class ${grade}.`,
      mr: `इयत्ता ${grade} वी साठी ${topic} वर आधारित धडा.`,
      hi: `कक्षा ${grade} के लिए ${topic} पर आधारित पाठ।`,
    },
    hotspots: [
      { id: 'hp-1', x: 35, y: 45, label: { en: `${topic} Core`, mr: `${topic} मुख्य भाग`, hi: `${topic} मुख्य भाग` },
        fact: { en: `Key structure and process inside ${topic}.`, mr: `${topic} मधील मुख्य रचना आणि प्रक्रिया.`, hi: `${topic} की मुख्य संरचना और प्रक्रिया।` } },
      { id: 'hp-2', x: 65, y: 55, label: { en: 'Energy Exchange', mr: 'ऊर्जा देवाणघेवाण', hi: 'ऊर्जा विनिमय' },
        fact: { en: 'Observe how matter and energy transform in this system.', mr: 'या प्रणालीमध्ये ऊर्जा कशी रूपांतरित होते ते पहा.', hi: 'देखें कि इस प्रणाली में ऊर्जा कैसे रूपांतरित होती है।' } },
    ],
    quiz: [
      ['Which factor is essential for', 'Sunlight & Matter', 'Plastic', 'Vacuum'],
      ['What is the main outcome of', 'Useful energy/product', 'No change', 'Freezing'],
      ['Where does this primarily occur:', 'Active cells/system', 'Empty space', 'Stone'],
      ['Why is this important in science:', 'Explains natural balance', 'Only for decoration', 'Not used in nature'],
      ['How can we observe this safely:', 'Interactive 3D Lab', 'Guessing blindly', 'Skipping steps'],
    ].map(([q, a, b, c]) => ({
      concept: topic,
      question: { en: `${q} ${topic}?`, mr: `${q} ${topic}?`, hi: `${q} ${topic}?` },
      options: { en: [a, b, c], mr: [a, b, c], hi: [a, b, c] },
      correctIndex: 0,
    })),
  };
}
