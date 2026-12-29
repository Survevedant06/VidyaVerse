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
    "/usr/bin/google-chrome", "/usr/bin/chromium", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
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
      Last Updated: 2026-12-27 | Stack: Vanilla HTML/CSS/ES Modules (No Build Step) | Local Server: <code>http://localhost:8765</code> (via <code>start_vidyaverse.bat</code>)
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
      <tr><td><code>index.html + app.js</code></td><td>Slim shell (header: Back/Home, language, user chip, Logout) and <code>app.js</code>: session check, <strong>role-guarded hash router</strong>, shared <code>ctx</code> passed to every screen, all <code>actions</code>, toasts, service-worker registration.</td></tr>
      <tr><td><code>core/auth.js, crypto.js</code></td><td><strong>Only place that verifies users</strong> (swap for a backend here). PBKDF2-HMAC-SHA256 (10k iter, per-user salt; WebCrypto with identical pure-JS fallback for plain-http LAN), constant-time compare, 5-fail/30 s lockout, 12 h session.</td></tr>
      <tr><td><code>core/store.js, progress.js, content-state.js</code></td><td>localStorage wrapper (memory fallback). Per-student record: mastery, XP (improvement-only), quiz attempts, explored hotspots, <strong>activeTopicId</strong>. Teacher state: hidden topics, custom lessons, class activities.</td></tr>
      <tr><td><code>core/router.js, speech.js</code></td><td>Hash parse/match helpers. Narration: bundled clip (<code>hotspot.audio[lang]</code>) else Web Speech (en-IN/mr-IN/hi-IN); never reads mr/hi with an English voice.</td></tr>
      <tr><td><code>data/accounts.js, demo-credentials.js</code></td><td>Hashed demo accounts (6 students, 2 teachers) generated by <code>node scripts/make-accounts.mjs</code>. <code>demo-credentials.js</code> = plaintext helper for the login page: <strong>delete + set DEMO_MODE=false before real use</strong>.</td></tr>
      <tr><td><code>data/curriculum.js, syllabus.js, i18n.js</code></td><td>Topics (hotspots, quizzes) · Subject→Class→Chapter→Topic structure + trilingual titles/intros + <code>assets{poster,vrVideo,model}</code> slots · merged UI strings (English fallback for missing keys).</td></tr>
      <tr><td><code>design-system/tokens.css, app.css</code></td><td>Tokens + all app styles; fonts bundled in <code>assets/fonts</code> (no CDN).</td></tr>
      <tr><td><code>design-system/components.js, widgets.js, scenes.js</code></td><td>Cards/pills/rings · stepper + login art · <code>stageScene</code> (interactive light SVG, thumbnails), <code>mountStage</code> (heart rate / orbit pause+planets / circuit switch), <code>vrScene</code> (dark dome).</td></tr>
      <tr><td><code>screens/login.js</code></td><td>Two illustrated cards (Student / Teacher), per-role error messages, wrong-role detection, demo-account helper.</td></tr>
      <tr><td><code>screens/student-dashboard.js</code></td><td>Welcome, profile/class, XP, 3 module cards (VidyaContent / VidyaView / VidyaLearn VR), progress ring + per-topic bars, teacher-assigned activity banner.</td></tr>
      <tr><td><code>screens/vidya-content.js</code></td><td>Subject picker → Science → Class → Chapter → topic cards (thumbnail, intro, class, time). <strong>Select = save ACTIVE TOPIC + open VidyaView.</strong></td></tr>
      <tr><td><code>screens/vidya-view.js</code></td><td>Active topic's large interactive illustration (or <code>&lt;video&gt;</code> when <code>assets.vrVideo</code> set), click → VR, intro, Continue / headset buttons, collapsible Cardboard IPD calibration.</td></tr>
      <tr><td><code>screens/vidya-learn-vr.js</code></td><td>Dome with hotspot pins, parts list, narration (Listen / Auto-read), stereo toggle, drag/gaze (2 s), 5-Q quiz → mastery/XP. Returns a cleanup function (no leaked listeners/timers).</td></tr>
      <tr><td><code>screens/teacher-hub.js</code></td><td>4 tabs: Overview · Syllabus &amp; Content (publish/hide, assign activity, draft-lesson builder) · Student Progress (mastery, quiz performance, CSV, print) · Classroom (simulated hotspot sync, activities, roster).</td></tr>
      <tr><td><code>sw.js, manifest.webmanifest</code></td><td>Network-first service worker with cache fallback → works offline after first load (bump <code>CACHE</code> when shipping).</td></tr>
    </tbody>
  </table>

  <h2>3. Work Completed So Far (Verified)</h2>
  <ul>
    <li><span class="pill pill-done">DONE</span> Login + role-based auth: individual hashed credentials, student/teacher separation, route guards, lockout, sessions, Back/Home/Logout.</li>
    <li><span class="pill pill-done">DONE</span> Connected student journey: Dashboard → VidyaContent → Science → chapters/topics → ACTIVE TOPIC → VidyaView → VR → quiz (persisted across reloads).</li>
    <li><span class="pill pill-done">DONE</span> Topic-specific interactive illustrations (clearly labelled as illustrations, not 3D) with asset slots for real models / VR video.</li>
    <li><span class="pill pill-done">DONE</span> VR: narration, parts list, XP-farming fix, leak fixes, placeholder dome for teacher lessons, mobile-friendly info card.</li>
    <li><span class="pill pill-done">DONE</span> Teacher Dashboard (4 tabs) wired to real student progress, publish/hide topics, class activities.</li>
    <li><span class="pill pill-done">DONE</span> Offline: bundled fonts + service worker + manifest. Verified with a 69-check Playwright run (both journeys, guards, mr/hi, 360 px).</li>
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
      <tr><td>P0</td><td>Real backend auth</td><td>Replace <code>core/auth.js</code> (+ progress/content-state) with API calls; server-side hashing, tokens, per-endpoint role checks. Delete demo-credentials.</td></tr>
      <tr><td>P1</td><td>Real 3D / VR assets</td><td>Fill <code>TOPIC_META[...].assets</code> in <code>data/syllabus.js</code> (poster, vrVideo, model); add a model viewer for <code>assets.model</code> in <code>vidya-view.js</code>.</td></tr>
      <tr><td>P1</td><td>Bundled narration audio</td><td>Add <code>audio:{en,mr,hi}</code> clips to hotspots (offline devices often lack mr-IN voices).</td></tr>
      <tr><td>P1</td><td>Gyroscope / WebXR</td><td>DeviceOrientation head-tracking in <code>vidya-learn-vr.js</code>.</td></tr>
      <tr><td>P2</td><td>More subjects / classes</td><td>Add topics to <code>INITIAL_CHAPTERS</code> + <code>TOPIC_META</code> + SUBJECTS entry; scene art in <code>scenes.js</code>.</td></tr>
      <tr><td>P2</td><td>Real classroom sync + lesson generator</td><td>Local WebSocket server for the simulated hotspot sync; replace <code>data/lesson-template.js</code>.</td></tr>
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
            "--headless", "--no-sandbox",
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
