"""
Builds VidyaVerse/REFERENCE.pdf from structured project status & architecture data.
Run after every completed task:
    python scripts/build_reference_pdf.py
"""
from pathlib import Path
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parent.parent
OUTPUT_PDF = ROOT / "REFERENCE.pdf"

EDGE_PATHS = [
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
]

HTML_CONTENT = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>VidyaVerse — AI Agent & Developer Reference</title>
<style>
  @page { size: A4; margin: 14mm 15mm; }
  * { box-sizing: border-box; }
  body {
    font-family: 'Segoe UI', 'Inter', 'Noto Sans Devanagari', Arial, sans-serif;
    color: #1C1917;
    background: #FFFFFF;
    margin: 0;
    line-height: 1.45;
    font-size: 10.2pt;
  }
  .banner {
    background: #FAF7F2;
    border: 2px solid #F97316;
    border-radius: 12px;
    padding: 14px 18px;
    margin-bottom: 14px;
  }
  .banner h1 {
    margin: 0 0 4px 0;
    font-size: 18pt;
    color: #1C1917;
  }
  .meta {
    font-size: 9pt;
    color: #57534E;
    font-weight: 600;
  }
  .pill {
    display: inline-block;
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 8.5pt;
    font-weight: 700;
    margin-right: 6px;
  }
  .pill-done { background: #DCFCE7; color: #15803D; border: 1px solid #86EFAC; }
  .pill-todo { background: #FEF3C7; color: #B45309; border: 1px solid #FCD34D; }
  .pill-rule { background: #FEE2E2; color: #DC2626; border: 1px solid #FCA5A5; }
  h2 {
    font-size: 12.5pt;
    color: #C2410C;
    border-bottom: 2px solid #E7E5E4;
    padding-bottom: 3px;
    margin: 14px 0 8px 0;
    page-break-after: avoid;
  }
  h3 {
    font-size: 10.5pt;
    color: #1C1917;
    margin: 10px 0 4px 0;
    page-break-after: avoid;
  }
  ul { margin: 4px 0 8px 18px; padding: 0; }
  li { margin-bottom: 3px; }
  table {
    width: 100%;
    border-collapse: collapse;
    margin: 6px 0 12px 0;
    font-size: 9.2pt;
  }
  th, td {
    border: 1px solid #D6D3D1;
    padding: 6px 8px;
    text-align: left;
    vertical-align: top;
  }
  th { background: #FAF7F2; font-weight: 700; }
  code {
    background: #F5EFE6;
    padding: 1px 4px;
    border-radius: 4px;
    font-family: Consolas, monospace;
    font-size: 9pt;
  }
  .callout {
    background: #FFF7ED;
    border-left: 4px solid #F97316;
    padding: 8px 12px;
    margin: 8px 0;
    font-size: 9.5pt;
  }
  .avoid-break { page-break-inside: avoid; }
</style>
</head>
<body>

  <div class="banner">
    <h1>VidyaVerse — Master Project &amp; AI Agent Reference</h1>
    <div class="meta">
      Last Updated: 2026-12-12 | Stack: Vanilla HTML/CSS/ES Modules (No Build Step) | Local Server: <code>http://localhost:8765</code> (via <code>start_vidyaverse.bat</code>)
    </div>
    <div style="margin-top:8px;">
      <span class="pill pill-rule">AI AGENT PROTOCOL</span>
      <strong>Read this PDF first</strong> to skip lengthy codebase discovery. <strong>Update this PDF</strong> via <code>python scripts/build_reference_pdf.py</code> after completing any task.
    </div>
  </div>

  <h2>1. Project Purpose &amp; Strict Design Constraints</h2>
  <p>
    <strong>VidyaVerse</strong> is an offline-first immersive smartphone VR science learning ecosystem for <strong>Class 5th–10th</strong> students in rural Indian government schools (aligned to Maharashtra State Board &amp; NCERT), paired with a teacher tablet hub.
  </p>
  <div class="callout">
    <strong>STRICT VISUAL &amp; UX RULES ("Tactile Science Lab &amp; Illustrated Field Guide"):</strong>
    <ul>
      <li><strong>FORBIDDEN:</strong> Dark navy (<code>#0f172a</code>), cyber blue (<code>#38bdf8</code>, <code>#3b82f6</code>), neon cyan, purple-blue gradients, or glowing sci-fi aesthetics.</li>
      <li><strong>2D Palette:</strong> Warm Ivory canvas (<code>#FAF7F2</code>), Chalk White cards (<code>#FFFFFF</code>), Marigold primary (<code>#F97316</code>), Botanical Emerald (<code>#15803D</code>), Sunny Amber (<code>#EAB308</code>), Terracotta Coral (<code>#DC2626</code>), Charcoal Ink (<code>#1C1917</code>).</li>
      <li><strong>In-VR Dome Only:</strong> Warm studio lighting (<code>#292524</code> to <code>#44403C</code>) with subtle floor grid and frosted-ivory HUD cards.</li>
      <li><strong>Tactile UI &amp; Touch:</strong> <code>2px solid #E7E5E4</code> borders, <code>0 4px 0</code> button shadows, <code>16px–24px</code> radius, all touch targets <code>&gt;= 60px</code> tall, full <code>Noto Sans Devanagari</code> support for Marathi (मराठी) and Hindi (हिंदी).</li>
    </ul>
  </div>

  <h2>2. Current File Map (What Exists &amp; Where)</h2>
  <table>
    <thead>
      <tr><th style="width:28%;">File Path</th><th>Responsibility &amp; Key Exports</th></tr>
    </thead>
    <tbody>
      <tr><td><code>index.html</code></td><td>Main app shell, sticky header with Mode Switcher (Student App / Teacher Tablet), Language Bar (EN / मराठी / हिंदी), and central reactive <code>state</code> + <code>actions</code>.</td></tr>
      <tr><td><code>design-system/tokens.css</code></td><td>All CSS variables, tactile button/card/input/select styles (custom SVG chevron on <code>.select-tactile</code>), <code>&gt;= 60px</code> touch targets, print stylesheet.</td></tr>
      <tr><td><code>design-system/components.js</code></td><td>Reusable UI helpers: <code>escapeHtml</code>, <code>TactileCard</code>, <code>OfflinePill</code>, <code>ProgressRing</code>, <code>QuizModal</code>.</td></tr>
      <tr><td><code>data/curriculum.js</code></td><td><code>GRADE_OPTIONS</code> (5–10), <code>GRADE_LABELS</code> &amp; <code>getGradeLabel()</code> (EN/MR/HI), <code>UI_TEXT</code>, <code>INITIAL_CHAPTERS</code> (Human Heart, Solar System, Electric Circuits with 3D hotspots &amp; 5-Q quizzes), <code>CLASSROOM_STUDENTS</code>, <code>WEAK_SPOTS</code>.</td></tr>
      <tr><td><code>screens/student-onboarding.js</code></td><td>Role quick-switch, Name/Roll No inputs, localized Class 5th–10th tactile dropdown (default Class 8th), and 1-tap Demo login.</td></tr>
      <tr><td><code>screens/vidya-content.js</code></td><td>Student profile &amp; XP banner (<code>Name • Class X</code>), grade filter pills (all pre-loaded chapters remain visible by default), offline-ready chapter cards with mastery rings.</td></tr>
      <tr><td><code>screens/vidya-view.js</code></td><td>Landscape split-screen VR alignment guide with interactive IPD lens spacing slider (<code>56mm–72mm</code>) and cardboard readiness checklist.</td></tr>
      <tr><td><code>screens/vidya-learn-vr.js</code></td><td>Warm 3D Science Lab dome, Stereoscopic 2-Eye / Single-Screen toggle, 360° pan/drag, animated SVG models, <strong>2-sec hands-free gaze reticle</strong>, and <strong>5-question gaze quiz</strong> that updates XP &amp; mastery.</td></tr>
      <tr><td><code>screens/teacher-hub.js</code></td><td><strong>VidyaTeacher:</strong> Hotspot device roster, broadcast controls, AI Syllabus Lesson Generator (Class 5th–10th, publishes to student library). <strong>VidyaInsights:</strong> Mastery bars, weak-spot breakdown, live student table, CSV download &amp; Print/PDF export.</td></tr>
      <tr><td><code>start_vidyaverse.bat</code></td><td>1-click Windows launcher: checks port <code>8765</code>, starts <code>python -m http.server 8765</code>, opens <code>http://localhost:8765</code>.</td></tr>
      <tr><td><code>scripts/build_reference_pdf.py</code></td><td>Generates this <code>REFERENCE.pdf</code>. Update and re-run after every completed task.</td></tr>
    </tbody>
  </table>

  <h2>3. Work Completed So Far (Verified)</h2>
  <ul>
    <li><span class="pill pill-done">DONE</span> <strong>Design System &amp; Tactile Components:</strong> Warm ivory/marigold/emerald tokens, 60px+ touch targets, Devanagari typography, reusable card/pill/ring/modal components.</li>
    <li><span class="pill pill-done">DONE</span> <strong>Multilingual Curriculum (EN / मराठी / हिंदी):</strong> Full UI translations + 3 interactive chapters (Human Heart, Solar System, Electric Circuits) with hotspots and 5-question quizzes.</li>
    <li><span class="pill pill-done">DONE</span> <strong>5 Connected Frontend Modules:</strong> Student Onboarding, VidyaContent, VidyaView (IPD calibration), VidyaLearn VR (2-sec gaze reticle + 5-Q quiz), and VidyaTeacher + VidyaInsights (CSV/PDF export).</li>
    <li><span class="pill pill-done">DONE</span> <strong>One-Click Launcher:</strong> <code>start_vidyaverse.bat</code> + <code>README.md</code> Quick Start.</li>
    <li><span class="pill pill-done">DONE</span> <strong>Class 5th–10th Localized Dropdown:</strong> Replaced Grade 7/8 buttons with tactile localized dropdown across Onboarding, Content header, Teacher roster, and AI Lesson Generator (default Class 8th).</li>
  </ul>

  <h2>4. Remaining Work &amp; Recommended Next Tasks</h2>
  <p>Future teammates and AI agents should pick from these prioritized next steps:</p>
  <table>
    <thead>
      <tr><th style="width:12%;">Priority</th><th style="width:28%;">Workstream</th><th>Exact Scope &amp; Files to Touch</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><span class="pill pill-todo">P1</span></td>
        <td><strong>True Offline PWA &amp; Local Persistence</strong></td>
        <td>Add <code>sw.js</code> (Service Worker) + <code>manifest.json</code> and persist <code>state</code> (student profile, XP, mastery, AI-generated chapters) in <code>localStorage</code> / <code>IndexedDB</code> via <code>index.html</code> so reloads and offline phone launches retain progress.</td>
      </tr>
      <tr>
        <td><span class="pill pill-todo">P1</span></td>
        <td><strong>Mobile Gyroscope / WebXR Head-Tracking</strong></td>
        <td>Enhance <code>screens/vidya-learn-vr.js</code> to read <code>DeviceOrientationEvent</code> (beta/gamma) with permission prompt on mobile Chrome so Cardboard VR head movement pans the 360° dome naturally alongside mouse/touch drag.</td>
      </tr>
      <tr>
        <td><span class="pill pill-todo">P2</span></td>
        <td><strong>Multilingual Voice / TTS Narration</strong></td>
        <td>Add Web Speech API (<code>speechSynthesis</code> for <code>en-IN</code>, <code>mr-IN</code>, <code>hi-IN</code>) or pre-bundled audio clips in <code>screens/vidya-learn-vr.js</code> so 2-second gaze on a hotspot reads the fact aloud in the student's selected language.</td>
      </tr>
      <tr>
        <td><span class="pill pill-todo">P2</span></td>
        <td><strong>Class 5th, 6th, 9th &amp; 10th Chapters</strong></td>
        <td>Expand <code>INITIAL_CHAPTERS</code> in <code>data/curriculum.js</code> and add matching SVG/3D scenes in <code>screens/vidya-learn-vr.js</code> (e.g., Class 5th Water Cycle, Class 6th Plant Cell, Class 9th Atom Structure, Class 10th Human Eye).</td>
      </tr>
      <tr>
        <td><span class="pill pill-todo">P3</span></td>
        <td><strong>Local Hotspot Sync &amp; AI Backend</strong></td>
        <td>Replace simulated hotspot broadcast and template AI generator in <code>screens/teacher-hub.js</code> with a lightweight local Node/Python WebSocket server on the teacher's laptop/tablet for real multi-device classroom sync.</td>
      </tr>
    </tbody>
  </table>

  <h2>5. Maintenance Checklist for AI Agents</h2>
  <ul>
    <li>Keep the app <strong>zero-build</strong> (vanilla ES modules) so <code>start_vidyaverse.bat</code> continues to work out of the box.</li>
    <li>Run <code>node --check</code> on all modified <code>.js</code> files and verify HTTP 200 serving on <code>http://localhost:8765</code>.</li>
    <li><strong>Mandatory:</strong> After finishing any task, update Sections 2, 3, and 4 in <code>scripts/build_reference_pdf.py</code> and run <code>python scripts/build_reference_pdf.py</code> to keep <code>REFERENCE.pdf</code> current.</li>
  </ul>

</body>
</html>
"""

def build_pdf():
    edge_exe = next((p for p in EDGE_PATHS if Path(p).exists()), None)
    if not edge_exe:
        print("ERROR: Microsoft Edge or Chrome not found for HTML->PDF rendering.", file=sys.stderr)
        sys.exit(1)

    with tempfile.NamedTemporaryFile("w", suffix=".html", encoding="utf-8", delete=False) as tmp:
        tmp.write(HTML_CONTENT)
        tmp_path = Path(tmp.name)

    try:
        cmd = [
            edge_exe,
            "--headless",
            "--disable-gpu",
            "--no-pdf-header-footer",
            f"--print-to-pdf={OUTPUT_PDF}",
            tmp_path.as_uri(),
        ]
        res = subprocess.run(cmd, capture_output=True, text=True, check=False)
        if res.returncode != 0 or not OUTPUT_PDF.exists():
            print("PDF generation failed:", res.stderr, file=sys.stderr)
            sys.exit(1)
        print(f"Generated {OUTPUT_PDF} ({OUTPUT_PDF.stat().st_size} bytes)")
    finally:
        tmp_path.unlink(missing_ok=True)

if __name__ == "__main__":
    build_pdf()
