/**
 * VidyaVerse Multilingual Curriculum & Classroom Data
 * Languages: English (en), Marathi (mr), Hindi (hi)
 * Grades: 7th & 8th (Maharashtra State Board & NCERT aligned)
 */

export const GRADE_OPTIONS = [5, 6, 7, 8, 9, 10];

export const GRADE_LABELS = {
  en: {
    5: 'Class 5th',
    6: 'Class 6th',
    7: 'Class 7th',
    8: 'Class 8th',
    9: 'Class 9th',
    10: 'Class 10th',
  },
  mr: {
    5: 'इयत्ता ५ वी',
    6: 'इयत्ता ६ वी',
    7: 'इयत्ता ७ वी',
    8: 'इयत्ता ८ वी',
    9: 'इयत्ता ९ वी',
    10: 'इयत्ता १० वी',
  },
  hi: {
    5: 'कक्षा ५ वीं',
    6: 'कक्षा ६ वीं',
    7: 'कक्षा ७ वीं',
    8: 'कक्षा ८ वीं',
    9: 'कक्षा ९ वीं',
    10: 'कक्षा १० वीं',
  },
};

export function getGradeLabel(grade, lang = 'en') {
  const dict = GRADE_LABELS[lang] || GRADE_LABELS.en;
  return dict[Number(grade)] || `Class ${grade}th`;
}

export const UI_TEXT = {
  en: {
    appTagline: 'Offline VR Science Lab',
    studentMode: 'Student App',
    teacherMode: 'Teacher Tablet',
    offlineBanner: 'Offline Mode Active · Saved on Phone',
    welcomeTitle: 'Welcome to VidyaVerse!',
    welcomeSub: 'Pick your role or enter your class details to explore 3D science lessons—no internet needed.',
    studentNameLabel: 'Student Name',
    studentNamePlaceholder: 'e.g. Aarav Patil',
    rollNoLabel: 'Roll Number',
    rollNoPlaceholder: 'e.g. 14',
    gradeLabel: 'Select Class',
    grade7: 'Grade 7 (७ वी)',
    grade8: 'Grade 8 (८ वी)',
    enterLabBtn: 'Open Science Library',
    quickDemoBtn: 'Quick Demo: Aarav (Grade 7)',
    libraryTitle: '3D Science Chapters',
    librarySub: 'Tap a chapter to align your cardboard VR viewer and explore in 3D.',
    allGrades: 'All Classes',
    startVrBtn: 'Calibrate & Start VR',
    offlineReady: 'Offline Ready',
    alignTitle: 'VidyaView · VR Lens Calibration',
    alignSub: 'Place your phone horizontally inside the cardboard headset. Adjust the slider until the two circles merge into ONE clear circle.',
    ipdLabel: 'Lens Spacing (IPD)',
    enterVrStageBtn: 'I See One Circle · Enter 3D Lab',
    backToLibrary: 'Back to Chapters',
    gazeHint: 'Look at any glowing pin for 2 seconds to inspect — or start the 5-Question Gaze Quiz!',
    startQuizBtn: 'Start 5-Q Gaze Quiz',
    exitVrBtn: 'Exit VR Headset',
    questionWord: 'Question',
    quizCompleteTitle: 'Great Job, Explorer!',
    retryQuizBtn: 'Try Quiz Again',
    teacherTitle: 'VidyaTeacher · Classroom Hotspot Hub',
    insightsTab: 'VidyaInsights · Mastery & Reports',
    hotspotTab: 'Hotspot Control & AI Generator',
  },
  mr: {
    appTagline: 'ऑफलाइन VR विज्ञान प्रयोगशाळा',
    studentMode: 'विद्यार्थी अ‍ॅप',
    teacherMode: 'शिक्षक टॅबलेट',
    offlineBanner: 'ऑफलाइन मोड सुरू · फोनवर सेव्ह केलेले',
    welcomeTitle: 'विद्याव्हर्समध्ये स्वागत आहे!',
    welcomeSub: 'इंटरनेटशिवाय ३डी विज्ञान प्रयोग पाहण्यासाठी तुमची माहिती भरा.',
    studentNameLabel: 'विद्यार्थ्याचे नाव',
    studentNamePlaceholder: 'उदा. आरव पाटील',
    rollNoLabel: 'हजेरी क्रमांक',
    rollNoPlaceholder: 'उदा. १४',
    gradeLabel: 'इयत्ता निवडा',
    grade7: 'इयत्ता ७ वी',
    grade8: 'इयत्ता ८ वी',
    enterLabBtn: 'विज्ञान दालन उघडा',
    quickDemoBtn: 'त्वरित डेमो: आरव (७ वी)',
    libraryTitle: '३डी विज्ञान धडे',
    librarySub: 'कार्डबोर्ड VR हेडसेट सेट करण्यासाठी आणि ३डी धडा पाहण्यासाठी धडा निवडा.',
    allGrades: 'सर्व इयत्ता',
    startVrBtn: 'लेन्स सेट करा आणि VR सुरू करा',
    offlineReady: 'ऑफलाइन तयार',
    alignTitle: 'विद्याव्ह्यू · VR लेन्स जुळवणी',
    alignSub: 'फोन कार्डबोर्ड हेडसेटमध्ये आडवा ठेवा. दोन्ही वर्तुळे एकच स्पष्ट वर्तुळ दिसेपर्यंत स्लायडर सरकवा.',
    ipdLabel: 'लेन्स अंतर (IPD)',
    enterVrStageBtn: 'एक वर्तुळ दिसले · ३डी लॅबमध्ये जा',
    backToLibrary: 'धड्यांकडे परत जा',
    gazeHint: 'कोणत्याही बिंदूकडे २ सेकंद पहा किंवा ५ प्रश्नांची गेझ चाचणी सुरू करा!',
    startQuizBtn: '५ प्रश्नांची चाचणी सुरू करा',
    exitVrBtn: 'VR बाहेर पडा',
    questionWord: 'प्रश्न',
    quizCompleteTitle: 'शाब्बास, विज्ञान शोधक!',
    retryQuizBtn: 'पुन्हा चाचणी द्या',
    teacherTitle: 'विद्याटीचर · वर्ग हॉटस्पॉट नियंत्रण',
    insightsTab: 'विद्याइनसाइट्स · प्रगती अहवाल',
    hotspotTab: 'हॉटस्पॉट आणि AI धडा निर्मिती',
  },
  hi: {
    appTagline: 'ऑफ़लाइन VR विज्ञान प्रयोगशाला',
    studentMode: 'छात्र ऐप',
    teacherMode: 'शिक्षक टैबलेट',
    offlineBanner: 'ऑफ़लाइन मोड चालू · फ़ोन में सेव',
    welcomeTitle: 'विद्यावर्स में आपका स्वागत है!',
    welcomeSub: 'बिना इंटरनेट के 3D विज्ञान पाठ देखने के लिए अपना विवरण दर्ज करें।',
    studentNameLabel: 'छात्र का नाम',
    studentNamePlaceholder: 'जैसे: आरव पाटिल',
    rollNoLabel: 'रोल नंबर',
    rollNoPlaceholder: 'जैसे: 14',
    gradeLabel: 'कक्षा चुनें',
    grade7: 'कक्षा 7',
    grade8: 'कक्षा 8',
    enterLabBtn: 'विज्ञान पुस्तकालय खोलें',
    quickDemoBtn: 'त्वरित डेमो: आरव (कक्षा 7)',
    libraryTitle: '3D विज्ञान अध्याय',
    librarySub: 'कार्डबोर्ड VR सेट करने और 3D प्रयोग देखने के लिए कोई अध्याय चुनें।',
    allGrades: 'सभी कक्षाएँ',
    startVrBtn: 'लेंस सेट करें और VR शुरू करें',
    offlineReady: 'ऑफ़लाइन तैयार',
    alignTitle: 'विद्याव्यू · VR लेंस संरेखण',
    alignSub: 'फ़ोन को कार्डबोर्ड हेडसेट में क्षैतिज रखें। स्लाइडर को तब तक खिसकाएँ जब तक दोनों गोले एक न दिखें।',
    ipdLabel: 'लेंस की दूरी (IPD)',
    enterVrStageBtn: 'एक गोला दिखा · 3D लैब में जाएँ',
    backToLibrary: 'अध्यायों पर वापस जाएँ',
    gazeHint: 'किसी भी चमकते बिंदु को 2 सेकंड तक देखें या 5 प्रश्नों की गेज़ क्विज़ शुरू करें!',
    startQuizBtn: '5-प्रश्नों की क्विज़ शुरू करें',
    exitVrBtn: 'VR से बाहर निकलें',
    questionWord: 'प्रश्न',
    quizCompleteTitle: 'शाबाश, वैज्ञानिक!',
    retryQuizBtn: 'क्विज़ फिर से दें',
    teacherTitle: 'विद्याटीचर · क्लासरूम हॉटस्पॉट हब',
    insightsTab: 'विद्याइनसाइट्स · प्रगति और रिपोर्ट',
    hotspotTab: 'हॉटस्पॉट नियंत्रण व AI पाठ जनरेटर',
  },
};

export const INITIAL_CHAPTERS = [
  {
    id: 'human-heart',
    grade: 7,
    subject: { en: 'Biology', mr: 'जीवशास्त्र', hi: 'जीव विज्ञान' },
    sizeMb: '14 MB',
    durationMin: 8,
    accentColor: '#DC2626',
    badgeType: 'coral',
    offlineReady: true,
    mastery: 82,
    xpReward: 120,
    title: {
      en: 'Human Heart & Blood Circulation',
      mr: 'मानवी हृदय आणि रक्ताभिसरण',
      hi: 'मानव हृदय और रक्त परिसंचरण',
    },
    subtitle: {
      en: 'Explore all 4 chambers, valves, and oxygen-rich blood flow in 3D.',
      mr: 'हृदयाचे ४ कप्पे, झडपा आणि शुद्ध रक्ताचा प्रवाह ३डी मध्ये पहा.',
      hi: 'हृदय के 4 कक्ष, वाल्व और ऑक्सीजन युक्त रक्त प्रवाह को 3D में समझें।',
    },
    hotspots: [
      {
        id: 'left-ventricle',
        x: 60,
        y: 62,
        label: { en: 'Left Ventricle', mr: 'डावे निलय (Left Ventricle)', hi: 'बायाँ निलय (Left Ventricle)' },
        fact: {
          en: 'Thickest muscular wall! It pumps oxygen-rich blood through the aorta to your entire body.',
          mr: 'सर्वात जाड स्नायूंची भिंत! हे शुद्ध रक्त महाधमनीद्वारे संपूर्ण शरीरात पंप करते.',
          hi: 'सबसे मोटी मांसपेशी दीवार! यह महाधमनी से पूरे शरीर में शुद्ध रक्त पंप करता है।',
        },
      },
      {
        id: 'right-atrium',
        x: 37,
        y: 36,
        label: { en: 'Right Atrium', mr: 'उजवे अलिंद (Right Atrium)', hi: 'दायाँ अलिंद (Right Atrium)' },
        fact: {
          en: 'Receives deoxygenated (CO₂-rich) blood returning from the body via the vena cava.',
          mr: 'शरीरातून परत येणारे अशुद्ध (CO₂ युक्त) रक्त महाशिरेद्वारे येथे जमा होते.',
          hi: 'यह शरीर से लौटने वाले अशुद्ध (CO₂ युक्त) रक्त को महाशिरा से प्राप्त करता है।',
        },
      },
      {
        id: 'aorta',
        x: 52,
        y: 18,
        label: { en: 'Aorta (Main Artery)', mr: 'महाधमनी (Aorta)', hi: 'महाधमनी (Aorta)' },
        fact: {
          en: 'The largest artery in the human body, carrying oxygenated blood away from the heart.',
          mr: 'मानवी शरीरातील सर्वात मोठी रक्तवाहिनी, जी शुद्ध रक्त शरीराकडे नेते.',
          hi: 'मानव शरीर की सबसे बड़ी धमनी, जो हृदय से शुद्ध रक्त बाहर ले जाती है।',
        },
      },
      {
        id: 'septum',
        x: 49,
        y: 55,
        label: { en: 'Muscular Septum', mr: 'हृदय पटल (Septum)', hi: 'सेप्टम (विभाजक दीवार)' },
        fact: {
          en: 'A strong wall that separates the left and right sides so pure and impure blood never mix.',
          mr: 'मजबूत भिंत जी डावा आणि उजवा भाग वेगळा ठेवते, ज्यामुळे शुद्ध-अशुद्ध रक्त मिसळत नाही.',
          hi: 'एक मजबूत दीवार जो बाएँ और दाएँ हिस्से को अलग रखती है ताकि शुद्ध और अशुद्ध रक्त न मिलें।',
        },
      },
    ],
    quiz: [
      {
        concept: 'Heart Chambers',
        question: {
          en: 'How many chambers does a human heart have?',
          mr: 'मानवी हृदयाला एकूण किती कप्पे असतात?',
          hi: 'मानव हृदय में कुल कितने कक्ष होते हैं?',
        },
        options: {
          en: ['2 chambers', '4 chambers', '6 chambers'],
          mr: ['२ कप्पे', '४ कप्पे', '६ कप्पे'],
          hi: ['2 कक्ष', '4 कक्ष', '6 कक्ष'],
        },
        correctIndex: 1,
      },
      {
        concept: 'Left Ventricle',
        question: {
          en: 'Which chamber has the thickest muscular wall to pump blood to the whole body?',
          mr: 'संपूर्ण शरीरात रक्त पंप करण्यासाठी कोणत्या कप्प्याची भिंत सर्वात जाड असते?',
          hi: 'पूरे शरीर में रक्त पंप करने के लिए किस कक्ष की दीवार सबसे मोटी होती है?',
        },
        options: {
          en: ['Right Atrium', 'Left Ventricle', 'Right Ventricle'],
          mr: ['उजवे अलिंद', 'डावे निलय', 'उजवे निलय'],
          hi: ['दायाँ अलिंद', 'बायाँ निलय', 'दायाँ निलय'],
        },
        correctIndex: 1,
      },
      {
        concept: 'Aorta & Arteries',
        question: {
          en: 'Which is the largest artery carrying oxygen-rich blood out of the heart?',
          mr: 'हृदयातून शुद्ध रक्त बाहेर नेणारी सर्वात मोठी धमनी कोणती?',
          hi: 'हृदय से ऑक्सीजन युक्त रक्त बाहर ले जाने वाली सबसे बड़ी धमनी कौन-सी है?',
        },
        options: {
          en: ['Aorta', 'Vena Cava', 'Pulmonary Vein'],
          mr: ['महाधमनी (Aorta)', 'महाशिरा', 'फुफ्फुस शिरा'],
          hi: ['महाधमनी (Aorta)', 'महाशिरा', 'फुफ्फुस शिरा'],
        },
        correctIndex: 0,
      },
      {
        concept: 'Septum Function',
        question: {
          en: 'What prevents oxygen-rich and CO₂-rich blood from mixing inside the heart?',
          mr: 'हृदयातील शुद्ध आणि अशुद्ध रक्त एकमेकांत मिसळण्यापासून कोण थांबवते?',
          hi: 'हृदय के अंदर शुद्ध और अशुद्ध रक्त को मिलने से कौन रोकता है?',
        },
        options: {
          en: ['Septum wall', 'Rib cage', 'Trachea'],
          mr: ['हृदय पटल (Septum)', 'बरगड्या', 'श्वसननलिका'],
          hi: ['सेप्टम दीवार', 'पसलियाँ', 'श्वासनली'],
        },
        correctIndex: 0,
      },
      {
        concept: 'Heartbeat Rate',
        question: {
          en: 'What is the normal resting heartbeat of a healthy person per minute?',
          mr: 'निरोगी व्यक्तीच्या हृदयाचे ठोके एका मिनिटात साधारण किती वेळा पडतात?',
          hi: 'एक स्वस्थ व्यक्ति का हृदय एक मिनट में सामान्यतः कितनी बार धड़कता है?',
        },
        options: {
          en: ['30–40 beats', '70–72 beats', '140–150 beats'],
          mr: ['३०–४० ठोके', '७०–७२ ठोके', '१४०–१५० ठोके'],
          hi: ['30–40 बार', '70–72 बार', '140–150 बार'],
        },
        correctIndex: 1,
      },
    ],
  },

  {
    id: 'solar-system',
    grade: 8,
    subject: { en: 'Space Science', mr: 'अंतराळ विज्ञान', hi: 'अंतरिक्ष विज्ञान' },
    sizeMb: '18 MB',
    durationMin: 10,
    accentColor: '#B45309',
    badgeType: 'ochre',
    offlineReady: true,
    mastery: 74,
    xpReward: 150,
    title: {
      en: 'The Solar System & Planetary Orbits',
      mr: 'सूर्यमाला आणि ग्रहांच्या कक्षा',
      hi: 'सौर मंडल और ग्रहों की कक्षाएँ',
    },
    subtitle: {
      en: 'Stand inside a 3D miniature solar system and compare rocky vs. gas giant planets.',
      mr: '३डी सूर्यमालेत उभे राहून खडकाळ आणि वायुरूप ग्रहांची तुलना करा.',
      hi: '3D सौर मंडल में खड़े होकर चट्टानी और गैसीय ग्रहों की तुलना करें।',
    },
    hotspots: [
      {
        id: 'sun-core',
        x: 50,
        y: 50,
        label: { en: 'The Sun (Star)', mr: 'सूर्य (तारा)', hi: 'सूर्य (तारा)' },
        fact: {
          en: 'Contains 99.8% of the Solar System’s mass! Its gravity keeps all 8 planets in orbit.',
          mr: 'सूर्यमालेतील ९९.८% वस्तुमान सूर्यात आहे! त्याच्या गुरुत्वाकर्षणामुळे सर्व ८ ग्रह फिरतात.',
          hi: 'सौर मंडल का 99.8% द्रव्यमान सूर्य में है! इसका गुरुत्वाकर्षण सभी 8 ग्रहों को कक्षा में रखता है।',
        },
      },
      {
        id: 'earth-orbit',
        x: 34,
        y: 48,
        label: { en: 'Earth (3rd Planet)', mr: 'पृथ्वी (तिसरा ग्रह)', hi: 'पृथ्वी (तीसरा ग्रह)' },
        fact: {
          en: 'Located in the habitable "Goldilocks Zone" with liquid water and an oxygen-rich atmosphere.',
          mr: 'पाणी द्रव रूपात राहू शकणाऱ्या सुरक्षित पट्ट्यात असलेला आणि सजीवसृष्टी असलेला एकमेव ग्रह.',
          hi: 'जीवन के अनुकूल क्षेत्र में स्थित, जहाँ तरल जल और ऑक्सीजन युक्त वायुमंडल मौजूद है।',
        },
      },
      {
        id: 'mars-red',
        x: 68,
        y: 38,
        label: { en: 'Mars (Red Planet)', mr: 'मंगळ (तांबडा ग्रह)', hi: 'मंगल (लाल ग्रह)' },
        fact: {
          en: 'Appears reddish because its soil is rich in iron oxide (rust). India’s Mangalyaan orbited Mars!',
          mr: 'मातीतील लोह ऑक्साईडमुळे तांबडा दिसतो. भारताच्या मंगळयान मोहिमेने मंगळाचा अभ्यास केला!',
          hi: 'आयरन ऑक्साइड के कारण लाल दिखता है। भारत के मंगलयान ने इसकी परिक्रमा की थी!',
        },
      },
      {
        id: 'saturn-rings',
        x: 78,
        y: 66,
        label: { en: 'Saturn & Rings', mr: 'शनी आणि कडी', hi: 'शनि और वलय' },
        fact: {
          en: 'A gas giant famous for bright rings made of billions of ice and rock particles.',
          mr: 'बर्फ आणि खडकांच्या अब्जावधी कणांपासून बनलेल्या तेजस्वी कड्यांसाठी प्रसिद्ध वायुरूप ग्रह.',
          hi: 'बर्फ और चट्टानों के अरबों कणों से बने चमकीले वलयों के लिए प्रसिद्ध गैसीय ग्रह।',
        },
      },
    ],
    quiz: [
      {
        concept: 'Solar Gravity',
        question: {
          en: 'What force keeps all planets moving in curved orbits around the Sun?',
          mr: 'सर्व ग्रह सूर्याभोवती विशिष्ट कक्षेत कोणत्या बलामुळे फिरत राहतात?',
          hi: 'सभी ग्रह सूर्य के चारों ओर अपनी कक्षा में किस बल के कारण घूमते रहते हैं?',
        },
        options: {
          en: ['Magnetic force', 'Gravitational force', 'Friction'],
          mr: ['चुंबकीय बल', 'गुरुत्वाकर्षण बल', 'घर्षण बल'],
          hi: ['चुंबकीय बल', 'गुरुत्वाकर्षण बल', 'घर्षण बल'],
        },
        correctIndex: 1,
      },
      {
        concept: 'Inner vs Outer Planets',
        question: {
          en: 'Which of these is a rocky inner planet?',
          mr: 'यापैकी कोणता खडकाळ अंतर्गत ग्रह आहे?',
          hi: 'इनमें से कौन-सा एक चट्टानी आंतरिक ग्रह है?',
        },
        options: {
          en: ['Jupiter', 'Mars', 'Neptune'],
          mr: ['गुरू', 'मंगळ', 'नेपच्यून'],
          hi: ['बृहस्पति', 'मंगल', 'नेपच्यून'],
        },
        correctIndex: 1,
      },
      {
        concept: 'Saturn Rings',
        question: {
          en: 'What are Saturn’s famous rings mainly made of?',
          mr: 'शनी ग्रहाभोवतीची कडी प्रामुख्याने कशापासून बनलेली आहेत?',
          hi: 'शनि ग्रह के प्रसिद्ध वलय मुख्य रूप से किससे बने हैं?',
        },
        options: {
          en: ['Ice and rock chunks', 'Liquid lava', 'Greenhouse gas'],
          mr: ['बर्फ आणि खडकांचे तुकडे', 'लाव्हा रस', 'हरितगृह वायू'],
          hi: ['बर्फ और चट्टानों के टुकड़े', 'पिघला लावा', 'गैस के बादल'],
        },
        correctIndex: 0,
      },
      {
        concept: 'Earth Habitable Zone',
        question: {
          en: 'Which position is Earth from the Sun?',
          mr: 'सूर्यापासून पृथ्वीचा क्रमांक कितवा आहे?',
          hi: 'सूर्य से दूरी के क्रम में पृथ्वी का स्थान कौन-सा है?',
        },
        options: {
          en: ['2nd planet', '3rd planet', '5th planet'],
          mr: ['दुसरा ग्रह', 'तिसरा ग्रह', 'पाचवा ग्रह'],
          hi: ['दूसरा ग्रह', 'तीसरा ग्रह', 'पाँचवाँ ग्रह'],
        },
        correctIndex: 1,
      },
      {
        concept: 'Largest Planet',
        question: {
          en: 'Which is the largest planet in our Solar System?',
          mr: 'आपल्या सूर्यमालेतील सर्वात मोठा ग्रह कोणता?',
          hi: 'हमारे सौर मंडल का सबसे बड़ा ग्रह कौन-सा है?',
        },
        options: {
          en: ['Earth', 'Saturn', 'Jupiter'],
          mr: ['पृथ्वी', 'शनी', 'गुरू (Jupiter)'],
          hi: ['पृथ्वी', 'शनि', 'बृहस्पति'],
        },
        correctIndex: 2,
      },
    ],
  },

  {
    id: 'electric-circuits',
    grade: 7,
    subject: { en: 'Physics', mr: 'भौतिकशास्त्र', hi: 'भौतिक विज्ञान' },
    sizeMb: '11 MB',
    durationMin: 7,
    accentColor: '#15803D',
    badgeType: 'emerald',
    offlineReady: true,
    mastery: 65,
    xpReward: 110,
    title: {
      en: 'Electric Circuits & Current Flow',
      mr: 'विद्युत परिपथ आणि विद्युत प्रवाह',
      hi: 'विद्युत परिपथ और धारा प्रवाह',
    },
    subtitle: {
      en: 'See invisible electrons move through cells, switches, and bulbs in a closed loop.',
      mr: 'बॅटरी, कळ आणि बल्बमधून वाहणारे इलेक्ट्रॉन ३डी मध्ये प्रत्यक्ष पहा.',
      hi: 'बैटरी, स्विच और बल्ब के बंद परिपथ में प्रवाहित होने वाले इलेक्ट्रॉनों को देखें।',
    },
    hotspots: [
      {
        id: 'dry-cell',
        x: 24,
        y: 52,
        label: { en: 'Electric Cell (1.5V)', mr: 'विद्युत घट (बॅटरी)', hi: 'विद्युत सेल (बैटरी)' },
        fact: {
          en: 'Converts chemical energy into electrical energy, pushing electrons from (-) to (+) terminal.',
          mr: 'रासायनिक ऊर्जेचे विद्युत ऊर्जेत रूपांतर करते आणि इलेक्ट्रॉनचा प्रवाह सुरू ठेवते.',
          hi: 'रासायनिक ऊर्जा को विद्युत ऊर्जा में बदलती है और परिपथ में धारा प्रवाहित करती है।',
        },
      },
      {
        id: 'switch-key',
        x: 50,
        y: 24,
        label: { en: 'Closed Switch (Key)', mr: 'बंद कळ (Switch)', hi: 'बंद स्विच (कुंजी)' },
        fact: {
          en: 'A closed switch completes the conducting path so electric current can flow without a break.',
          mr: 'कळ बंद (ON) केल्यावर परिपथ पूर्ण होतो आणि विद्युत प्रवाह अखंड वाहू लागतो.',
          hi: 'स्विच बंद (ON) होने पर परिपथ पूरा हो जाता है और विद्युत धारा बहने लगती है।',
        },
      },
      {
        id: 'filament-bulb',
        x: 76,
        y: 52,
        label: { en: 'Tungsten Bulb', mr: 'बल्ब आणि तंतू', hi: 'बल्ब और तंतु' },
        fact: {
          en: 'Electric current heats the thin tungsten filament until it glows brightly with warm light.',
          mr: 'विद्युत प्रवाहामुळे पातळ टंगस्टन तंतू तापतो आणि प्रकाश देतो.',
          hi: 'विद्युत धारा से पतला टंगस्टन तंतु गर्म होकर चमकने लगता है और प्रकाश देता है।',
        },
      },
      {
        id: 'copper-wire',
        x: 50,
        y: 78,
        label: { en: 'Copper Conductor', mr: 'तांब्याची तार (सुवाहक)', hi: 'ताँबे का तार (सुचालक)' },
        fact: {
          en: 'Copper is a good conductor with low resistance, letting electrons travel easily.',
          mr: 'तांबे हा उत्तम सुवाहक आहे, ज्यातून विद्युत प्रवाह सहज वाहतो.',
          hi: 'ताँबा एक अच्छा सुचालक है, जिससे होकर विद्युत धारा आसानी से प्रवाहित होती है।',
        },
      },
    ],
    quiz: [
      {
        concept: 'Closed Circuit',
        question: {
          en: 'When does an electric bulb glow in a circuit?',
          mr: 'विद्युत परिपथातील बल्ब केव्हा प्रकाशतो?',
          hi: 'किसी परिपथ में विद्युत बल्ब कब जलता है?',
        },
        options: {
          en: ['When the circuit is open', 'When the circuit is closed', 'When wires are plastic'],
          mr: ['परिपथ खुला असताना', 'परिपथ पूर्ण (बंद) असताना', 'प्लास्टिकची तार वापरल्यास'],
          hi: ['जब परिपथ खुला हो', 'जब परिपथ पूरा (बंद) हो', 'जब तार प्लास्टिक का हो'],
        },
        correctIndex: 1,
      },
      {
        concept: 'Energy Conversion',
        question: {
          en: 'What energy conversion happens inside a dry electric cell?',
          mr: 'विद्युत घटामध्ये (बॅटरी) कोणते ऊर्जा रूपांतरण होते?',
          hi: 'शुष्क सेल (बैटरी) के अंदर कौन-सा ऊर्जा रूपांतरण होता है?',
        },
        options: {
          en: ['Chemical to Electrical', 'Sound to Light', 'Wind to Heat'],
          mr: ['रासायनिक ते विद्युत ऊर्जा', 'ध्वनी ते प्रकाश', 'वारा ते उष्णता'],
          hi: ['रासायनिक से विद्युत ऊर्जा', 'ध्वनि से प्रकाश', 'पवन से ऊष्मा'],
        },
        correctIndex: 0,
      },
      {
        concept: 'Conductors',
        question: {
          en: 'Which material is a good conductor of electricity?',
          mr: 'खालीलपैकी कोणता पदार्थ विजेचा उत्तम सुवाहक आहे?',
          hi: 'निम्नलिखित में से कौन-सा पदार्थ विद्युत का अच्छा सुचालक है?',
        },
        options: {
          en: ['Rubber', 'Dry Wood', 'Copper'],
          mr: ['रबर', 'कोरडे लाकूड', 'तांबे (Copper)'],
          hi: ['रबर', 'सूखी लकड़ी', 'ताँबा (Copper)'],
        },
        correctIndex: 2,
      },
      {
        concept: 'Bulb Filament',
        question: {
          en: 'Which metal is commonly used for the glowing filament inside a bulb?',
          mr: 'बल्बमधील प्रकाशणाऱ्या तंतूसाठी कोणता धातू वापरतात?',
          hi: 'बल्ब के चमकने वाले तंतु के लिए कौन-सी धातु उपयोग की जाती है?',
        },
        options: {
          en: ['Tungsten', 'Sodium', 'Lead'],
          mr: ['टंगस्टन', 'सोडियम', 'शिसे'],
          hi: ['टंगस्टन', 'सोडियम', 'सीसा'],
        },
        correctIndex: 0,
      },
      {
        concept: 'Safety & Switches',
        question: {
          en: 'What is the main role of a switch in a circuit?',
          mr: 'विद्युत परिपथात कळ (Switch) चे मुख्य काम काय आहे?',
          hi: 'विद्युत परिपथ में स्विच का मुख्य कार्य क्या है?',
        },
        options: {
          en: ['To increase voltage', 'To open or close the circuit', 'To store charge'],
          mr: ['व्होल्टेज वाढवणे', 'परिपथ जोडणे किंवा तोडणे', 'विद्युतभार साठवणे'],
          hi: ['वोल्टेज बढ़ाना', 'परिपथ को जोड़ना या तोड़ना', 'आवेश जमा करना'],
        },
        correctIndex: 1,
      },
    ],
  },
];

export const CLASSROOM_STUDENTS = [
  { id: 'S01', name: 'Aarav Patil', roll: 14, grade: 7, status: 'In VR · Heart', heart: 88, solar: 76, circuit: 72, device: 'Redmi 9A' },
  { id: 'S02', name: 'Ananya Deshmukh', roll: 3, grade: 7, status: 'Quiz · 4/5', heart: 95, solar: 84, circuit: 80, device: 'Realme C11' },
  { id: 'S03', name: 'Rohan Shinde', roll: 19, grade: 7, status: 'In VR · Circuits', heart: 64, solar: 70, circuit: 58, device: 'Samsung M01' },
  { id: 'S04', name: 'Priya Kulkarni', roll: 11, grade: 8, status: 'Completed', heart: 92, solar: 90, circuit: 86, device: 'Moto E7' },
  { id: 'S05', name: 'Omkar Jadhav', roll: 7, grade: 8, status: 'In VR · Solar', heart: 78, solar: 62, circuit: 68, device: 'Redmi 10A' },
  { id: 'S06', name: 'Sneha More', roll: 22, grade: 7, status: 'Synced · Idle', heart: 70, solar: 75, circuit: 60, device: 'Poco C31' },
];

export const WEAK_SPOTS = [
  {
    concept: 'Series vs. Parallel Resistance & Open Circuits',
    chapter: 'Electric Circuits',
    accuracy: 58,
    studentsStruggling: 11,
    tip: 'Use the 3D electron flow toggle to show why an open switch stops all bulbs in series.',
  },
  {
    concept: 'Left Ventricle vs. Right Ventricle Wall Thickness',
    chapter: 'Human Heart',
    accuracy: 66,
    studentsStruggling: 8,
    tip: 'Have students gaze at the Left Ventricle pin for 2 seconds and compare muscle thickness.',
  },
  {
    concept: 'Inner Rocky Planets vs. Outer Gas Giants',
    chapter: 'Solar System',
    accuracy: 71,
    studentsStruggling: 7,
    tip: 'Switch to Marathi/Hindi audio labels when comparing Mars and Saturn.',
  },
];
