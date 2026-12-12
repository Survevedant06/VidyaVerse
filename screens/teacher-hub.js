import { CLASSROOM_STUDENTS, GRADE_OPTIONS, UI_TEXT, WEAK_SPOTS, getGradeLabel } from '../data/curriculum.js';
import { escapeHtml, OfflinePill, ProgressRing, TactileCard } from '../design-system/components.js';

function downloadCsv(students) {
  const header = ['Student ID', 'Name', 'Roll No', 'Grade', 'Device', 'Heart (%)', 'Solar System (%)', 'Electric Circuits (%)', 'Average (%)'];
  const rows = students.map((s) => {
    const avg = Math.round((s.heart + s.solar + s.circuit) / 3);
    return [s.id, `"${s.name}"`, s.roll, s.grade, `"${s.device}"`, s.heart, s.solar, s.circuit, avg].join(',');
  });
  const csv = [header.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'VidyaVerse_Class_Mastery_Report.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function renderTeacherHub(container, state, actions) {
  const t = UI_TEXT[state.lang] || UI_TEXT.en;
  let activeTab = state.teacherTab || 'hotspot'; // 'hotspot' | 'insights'
  let broadcastStatus = state.broadcastStatus || 'Hotspot Active · Ready to Sync';
  let generatedLesson = state.generatedLesson || null;

  // Merge live student quiz scores into the first student row if Aarav/current student took a quiz
  const students = CLASSROOM_STUDENTS.map((s, idx) => {
    if (idx === 0) {
      return {
        ...s,
        name: state.student.name || s.name,
        roll: state.student.roll || s.roll,
        grade: state.student.grade || s.grade,
        heart: state.chapterMastery['human-heart'] ?? s.heart,
        solar: state.chapterMastery['solar-system'] ?? s.solar,
        circuit: state.chapterMastery['electric-circuits'] ?? s.circuit,
      };
    }
    return s;
  });

  const renderHotspotTab = () => {
    const deviceRows = students
      .map(
        (s) => `
      <tr style="border-bottom:1.5px solid var(--border-tactile);">
        <td style="padding:12px 10px; font-weight:700;">${escapeHtml(s.name)} <span style="color:var(--ink-muted); font-weight:500;">(#${s.roll})</span></td>
        <td style="padding:12px 10px;">${escapeHtml(getGradeLabel(s.grade, state.lang))}</td>
        <td style="padding:12px 10px; color:var(--ink-secondary);">${escapeHtml(s.device)}</td>
        <td style="padding:12px 10px;">
          <span class="pill-badge ${s.status.includes('Completed') ? 'pill-badge--emerald' : 'pill-badge--amber'}">${escapeHtml(s.status)}</span>
        </td>
      </tr>
    `
      )
      .join('');

    const generatedHtml = generatedLesson
      ? TactileCard({
          title: `✨ ${generatedLesson.title[state.lang] || generatedLesson.title.en}`,
          subtitle: `Grade ${generatedLesson.grade} · ${generatedLesson.subject.en} · Offline Pack (${generatedLesson.sizeMb})`,
          badgeHtml: OfflinePill({ label: 'Generated Offline', variant: 'emerald' }),
          warm: true,
          bodyHtml: `
            <p style="margin:0 0 10px; color:var(--ink-secondary);">${escapeHtml(generatedLesson.subtitle[state.lang] || generatedLesson.subtitle.en)}</p>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              ${generatedLesson.hotspots
                .map((h) => `<span class="pill-badge pill-badge--neutral">📍 ${escapeHtml(h.label.en)}</span>`)
                .join('')}
            </div>
          `,
          footerHtml: `
            <button type="button" id="publish-lesson-btn" class="btn-tactile btn-tactile--emerald btn-tactile--block">
              📡 Push to Student Library over Hotspot
            </button>
          `,
        })
      : '';

    return `
      <!-- Hotspot Control Card -->
      <div class="tactile-card tactile-card--warm" style="margin-bottom:20px;">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:14px;">
          <div>
            ${OfflinePill({ label: 'Wi-Fi Direct Hotspot: VIDYAVERSE_7B · 24/28 Connected', variant: 'emerald' })}
            <h2 class="font-heading" style="font-size:1.35rem; font-weight:800; margin-top:10px;">Classroom Device Sync</h2>
            <p id="broadcast-status-text" style="margin:4px 0 0; color:var(--ink-secondary); font-weight:600;">${escapeHtml(broadcastStatus)}</p>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:10px;">
            <button type="button" id="push-pack-btn" class="btn-tactile btn-tactile--primary">
              📡 Push Heart Chapter (14 MB)
            </button>
            <button type="button" id="lock-vr-btn" class="btn-tactile btn-tactile--neutral">
              🔒 Focus All Headsets
            </button>
          </div>
        </div>
      </div>

      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap:20px; align-items:start;">
        <!-- Connected Students Table -->
        <div class="tactile-card" style="overflow-x:auto;">
          <h3 class="font-heading" style="font-size:1.15rem; font-weight:800; margin-bottom:12px;">📱 Connected Student Phones</h3>
          <table style="width:100%; border-collapse:collapse; font-size:0.93rem;">
            <thead>
              <tr style="text-align:left; border-bottom:2px solid var(--border-strong); color:var(--ink-muted);">
                <th style="padding:8px 10px;">Student</th>
                <th style="padding:8px 10px;">Class</th>
                <th style="padding:8px 10px;">Device</th>
                <th style="padding:8px 10px;">Live State</th>
              </tr>
            </thead>
            <tbody>${deviceRows}</tbody>
          </table>
        </div>

        <!-- AI Syllabus Lesson Generator -->
        <div class="tactile-card">
          <h3 class="font-heading" style="font-size:1.15rem; font-weight:800; margin-bottom:6px;">🪄 AI Syllabus Lesson Generator</h3>
          <p style="margin:0 0 14px; color:var(--ink-secondary); font-size:0.92rem;">
            Create an offline-ready 3D VR lesson & 5-question gaze quiz aligned to Maharashtra State Board / NCERT.
          </p>
          <form id="ai-gen-form" style="display:grid; gap:12px;">
            <div>
              <label for="gen-topic" style="display:block; font-weight:700; font-size:0.9rem; margin-bottom:4px;">Science Topic</label>
              <input id="gen-topic" class="input-tactile" type="text" required value="Photosynthesis in Green Leaves" />
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
              <div>
                <label for="gen-grade" style="display:block; font-weight:700; font-size:0.9rem; margin-bottom:4px;">${escapeHtml(t.gradeLabel)}</label>
                <select id="gen-grade" class="select-tactile">
                  ${GRADE_OPTIONS.map((g) => `
                    <option value="${g}" ${g === 8 ? 'selected' : ''}>${escapeHtml(getGradeLabel(g, state.lang))}</option>
                  `).join('')}
                </select>
              </div>
              <div>
                <label for="gen-subject" style="display:block; font-weight:700; font-size:0.9rem; margin-bottom:4px;">Subject</label>
                <select id="gen-subject" class="select-tactile">
                  <option value="Biology">Biology</option>
                  <option value="Physics">Physics</option>
                  <option value="Chemistry">Chemistry</option>
                </select>
              </div>
            </div>
            <button type="submit" class="btn-tactile btn-tactile--primary btn-tactile--block">
              ✨ Generate 3D VR Lesson Pack
            </button>
          </form>
          ${generatedHtml ? `<div style="margin-top:16px;">${generatedHtml}</div>` : ''}
        </div>
      </div>
    `;
  };

  const renderInsightsTab = () => {
    const avgHeart = Math.round(students.reduce((a, s) => a + s.heart, 0) / students.length);
    const avgSolar = Math.round(students.reduce((a, s) => a + s.solar, 0) / students.length);
    const avgCircuit = Math.round(students.reduce((a, s) => a + s.circuit, 0) / students.length);
    const classAvg = Math.round((avgHeart + avgSolar + avgCircuit) / 3);

    const chartBars = [
      { label: 'Human Heart', val: avgHeart, color: '#DC2626' },
      { label: 'Solar System', val: avgSolar, color: '#D97706' },
      { label: 'Electric Circuits', val: avgCircuit, color: '#15803D' },
    ];

    const weakSpotCards = WEAK_SPOTS.map((w) =>
      TactileCard({
        title: w.concept,
        subtitle: `${w.chapter} · ${w.studentsStruggling} students need review`,
        badgeHtml: `<span class="pill-badge pill-badge--coral">${w.accuracy}% Accuracy</span>`,
        bodyHtml: `<p style="margin:0; font-size:0.92rem; color:var(--ink-secondary);">💡 <strong>Teacher Tip:</strong> ${escapeHtml(w.tip)}</p>`,
      })
    ).join('');

    const studentRows = students
      .map((s) => {
        const avg = Math.round((s.heart + s.solar + s.circuit) / 3);
        return `
          <tr style="border-bottom:1.5px solid var(--border-tactile);">
            <td style="padding:12px 10px; font-weight:700;">${escapeHtml(s.name)}</td>
            <td style="padding:12px 10px;">#${s.roll}</td>
            <td style="padding:12px 10px;">${s.heart}%</td>
            <td style="padding:12px 10px;">${s.solar}%</td>
            <td style="padding:12px 10px;">${s.circuit}%</td>
            <td style="padding:12px 10px;">
              <span class="pill-badge ${avg >= 75 ? 'pill-badge--emerald' : 'pill-badge--amber'}">${avg}%</span>
            </td>
          </tr>
        `;
      })
      .join('');

    return `
      <!-- Export & Summary Header -->
      <div class="tactile-card tactile-card--warm" style="margin-bottom:20px; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:14px;">
        <div style="display:flex; align-items:center; gap:16px;">
          ${ProgressRing({ percent: classAvg, size: 68, stroke: 7, color: 'var(--accent-emerald)' })}
          <div>
            <h2 class="font-heading" style="font-size:1.3rem; font-weight:800;">Class 7B & 8A Mastery Overview</h2>
            <p style="margin:2px 0 0; color:var(--ink-secondary);">Offline quiz data synced from ${students.length} active student headsets</p>
          </div>
        </div>
        <div class="no-print" style="display:flex; flex-wrap:wrap; gap:10px;">
          <button type="button" id="export-csv-btn" class="btn-tactile btn-tactile--emerald">
            ⬇ Export Offline CSV
          </button>
          <button type="button" id="export-pdf-btn" class="btn-tactile btn-tactile--neutral">
            🖨 Print / Save PDF
          </button>
        </div>
      </div>

      <!-- Mastery Bar Chart + Weak Spots -->
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(310px, 1fr)); gap:20px; margin-bottom:20px;">
        <div class="tactile-card">
          <h3 class="font-heading" style="font-size:1.15rem; font-weight:800; margin-bottom:14px;">📊 Chapter Mastery Breakdown</h3>
          <div style="display:grid; gap:16px;">
            ${chartBars
              .map(
                (b) => `
              <div>
                <div style="display:flex; justify-content:space-between; font-weight:700; margin-bottom:6px;">
                  <span>${escapeHtml(b.label)}</span>
                  <span>${b.val}%</span>
                </div>
                <div style="height:18px; background:var(--bg-surface-warm); border-radius:999px; border:1.5px solid var(--border-strong); overflow:hidden;">
                  <div style="width:${b.val}%; height:100%; background:${b.color}; border-radius:999px;"></div>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <div style="display:grid; gap:14px;">
          ${weakSpotCards}
        </div>
      </div>

      <!-- Student Roster Mastery Table -->
      <div class="tactile-card" style="overflow-x:auto;">
        <h3 class="font-heading" style="font-size:1.15rem; font-weight:800; margin-bottom:12px;">📋 Individual Student Scores</h3>
        <table style="width:100%; border-collapse:collapse; font-size:0.94rem;">
          <thead>
            <tr style="text-align:left; border-bottom:2px solid var(--border-strong); color:var(--ink-muted);">
              <th style="padding:8px 10px;">Student Name</th>
              <th style="padding:8px 10px;">Roll</th>
              <th style="padding:8px 10px;">Heart</th>
              <th style="padding:8px 10px;">Solar System</th>
              <th style="padding:8px 10px;">Circuits</th>
              <th style="padding:8px 10px;">Overall</th>
            </tr>
          </thead>
          <tbody>${studentRows}</tbody>
        </table>
      </div>
    `;
  };

  const render = () => {
    container.innerHTML = `
      <section class="container-app">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px; margin-bottom:20px;">
          <div>
            <h1 class="font-heading" style="font-size: clamp(1.5rem, 3vw, 2rem); font-weight:800;">
              ${escapeHtml(t.teacherTitle)}
            </h1>
          </div>
          <div class="segmented-control no-print" role="tablist">
            <button type="button" class="segmented-control__btn segmented-control__btn--accent teacher-tab-btn ${activeTab === 'hotspot' ? 'is-active' : ''}" data-tab="hotspot">
              📡 ${escapeHtml(t.hotspotTab)}
            </button>
            <button type="button" class="segmented-control__btn segmented-control__btn--accent teacher-tab-btn ${activeTab === 'insights' ? 'is-active' : ''}" data-tab="insights">
              📈 ${escapeHtml(t.insightsTab)}
            </button>
          </div>
        </div>

        ${activeTab === 'hotspot' ? renderHotspotTab() : renderInsightsTab()}
      </section>
    `;

    container.querySelectorAll('.teacher-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        actions.setTeacherTab(activeTab);
        render();
      });
    });

    container.querySelector('#push-pack-btn')?.addEventListener('click', () => {
      broadcastStatus = '✅ Broadcasted "Human Heart (14 MB)" to 24 student phones over local Wi-Fi!';
      actions.setBroadcastStatus(broadcastStatus);
      render();
    });

    container.querySelector('#lock-vr-btn')?.addEventListener('click', () => {
      broadcastStatus = '🔒 All 24 connected headsets focused on active 3D Science Lab.';
      actions.setBroadcastStatus(broadcastStatus);
      render();
    });

    container.querySelector('#ai-gen-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const topic = container.querySelector('#gen-topic').value.trim() || 'Photosynthesis';
      const grade = Number(container.querySelector('#gen-grade').value);
      const subject = container.querySelector('#gen-subject').value;

      generatedLesson = {
        id: `custom-${Date.now()}`,
        grade,
        subject: { en: subject, mr: subject, hi: subject },
        sizeMb: '9 MB',
        durationMin: 6,
        accentColor: '#15803D',
        badgeType: 'emerald',
        offlineReady: true,
        mastery: 0,
        xpReward: 100,
        title: { en: topic, mr: topic, hi: topic },
        subtitle: {
          en: `AI-generated 3D offline lesson on ${topic} for Grade ${grade}.`,
          mr: `इयत्ता ${grade} वी साठी ${topic} वर आधारित ३डी ऑफलाइन धडा.`,
          hi: `कक्षा ${grade} के लिए ${topic} पर आधारित 3D ऑफ़लाइन पाठ।`,
        },
        hotspots: [
          {
            id: 'hp-1',
            x: 35,
            y: 45,
            label: { en: `${topic} Core`, mr: `${topic} मुख्य भाग`, hi: `${topic} मुख्य भाग` },
            fact: {
              en: `Key structure and process inside ${topic}.`,
              mr: `${topic} मधील मुख्य रचना आणि प्रक्रिया.`,
              hi: `${topic} की मुख्य संरचना और प्रक्रिया।`,
            },
          },
          {
            id: 'hp-2',
            x: 65,
            y: 55,
            label: { en: 'Energy Exchange', mr: 'ऊर्जा देवाणघेवाण', hi: 'ऊर्जा विनिमय' },
            fact: {
              en: 'Observe how matter and energy transform in this system.',
              mr: 'या प्रणालीमध्ये ऊर्जा कशी रूपांतरित होते ते पहा.',
              hi: 'देखें कि इस प्रणाली में ऊर्जा कैसे रूपांतरित होती है।',
            },
          },
        ],
        quiz: [
          {
            concept: topic,
            question: { en: `Which factor is essential for ${topic}?`, mr: `${topic} साठी कोणता घटक आवश्यक आहे?`, hi: `${topic} के लिए कौन-सा घटक आवश्यक है?` },
            options: { en: ['Sunlight & Matter', 'Plastic', 'Vacuum'], mr: ['सूर्यप्रकाश आणि घटक', 'प्लास्टिक', 'पोकळी'], hi: ['सूर्य का प्रकाश और तत्व', 'प्लास्टिक', 'निर्वात'] },
            correctIndex: 0,
          },
          {
            concept: topic,
            question: { en: `What is the main outcome of ${topic}?`, mr: `${topic} चा मुख्य परिणाम काय आहे?`, hi: `${topic} का मुख्य परिणाम क्या है?` },
            options: { en: ['Useful energy/product', 'No change', 'Freezing'], mr: ['उपयुक्त ऊर्जा/उत्पादन', 'काहीच बदल नाही', 'गोठणे'], hi: ['उपयोगी ऊर्जा/उत्पाद', 'कोई बदलाव नहीं', 'जमना'] },
            correctIndex: 0,
          },
          {
            concept: topic,
            question: { en: `Where does ${topic} primarily occur?`, mr: `${topic} प्रामुख्याने कोठे घडते?`, hi: `${topic} मुख्य रूप से कहाँ होता है?` },
            options: { en: ['Active cells/system', 'Empty space', 'Stone'], mr: ['सक्रिय पेशी/प्रणाली', 'रिकामी जागा', 'दगड'], hi: ['सक्रिय कोशिका/प्रणाली', 'खाली स्थान', 'पत्थर'] },
            correctIndex: 0,
          },
          {
            concept: topic,
            question: { en: `Why is ${topic} important in Grade ${grade} Science?`, mr: `विज्ञानात ${topic} का महत्त्वाचे आहे?`, hi: `विज्ञान में ${topic} क्यों महत्वपूर्ण है?` },
            options: { en: ['Explains natural balance', 'Only for decoration', 'Not used in nature'], mr: ['निसर्गाचा समतोल समजतो', 'फक्त सजावटीसाठी', 'निसर्गात वापर नाही'], hi: ['प्रकृति का संतुलन समझाता है', 'केवल सजावट के लिए', 'प्रकृति में उपयोग नहीं'] },
            correctIndex: 0,
          },
          {
            concept: topic,
            question: { en: `How can we observe ${topic} safely?`, mr: `${topic} चा सुरक्षित अभ्यास कसा करावा?`, hi: `${topic} का सुरक्षित अवलोकन कैसे करें?` },
            options: { en: ['Interactive 3D Lab', 'Guessing blindly', 'Skipping steps'], mr: ['३डी विज्ञान लॅबद्वारे', 'अंदाजे', 'पायऱ्या सोडून'], hi: ['3D विज्ञान लैब द्वारा', 'बिना देखे अनुमान', 'चरण छोड़कर'] },
            correctIndex: 0,
          },
        ],
      };
      actions.setGeneratedLesson(generatedLesson);
      render();
    });

    container.querySelector('#publish-lesson-btn')?.addEventListener('click', () => {
      if (generatedLesson) {
        actions.publishGeneratedLesson(generatedLesson);
        broadcastStatus = `📡 Published "${generatedLesson.title.en}" to Student Library!`;
        generatedLesson = null;
        render();
      }
    });

    container.querySelector('#export-csv-btn')?.addEventListener('click', () => {
      downloadCsv(students);
    });

    container.querySelector('#export-pdf-btn')?.addEventListener('click', () => {
      window.print();
    });
  };

  render();
}
