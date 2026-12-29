# Grade-Based Subject Filter & Chalkboard View Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a linked Grade (5–10) → Subject filter and upgrade the 3D Science Chapters section in `screens/vidya-content.js` into a chalkboard-styled panel that preserves active filter selections and updates cleanly when switching between English (`en`), Marathi (`mr`), and Hindi (`hi`).

**Architecture:** Extract pure, DOM-free filtering and chalkboard view-model logic into `data/filter-helpers.js` keyed by canonical subject IDs (`ch.subject.en`) so switching languages never drops the active selection. Store Grades 5–10 planned subject metadata and localized chalkboard/empty-state copy in `data/curriculum.js`, style the warm chalkboard panel and subject pills in `design-system/tokens.css`, and wire the linked Grade selector and Subject pills in `screens/vidya-content.js` using the existing `(container, state, actions)` screen contract.

**Tech Stack:** Vanilla HTML/CSS/ES Modules (zero build step), Node.js built-in test runner (`node:test` + `node:assert/strict`, verified on Node `v26.7.0`).

**Spec:** Agreed during brainstorming in this conversation:
1. Upgrade the existing **3D Science Chapters** view in `screens/vidya-content.js` into a chalkboard-styled panel within the warm **Tactile Science Lab** palette.
2. Show a localized empty state for **Grades 5, 6, 9, and 10** (listing planned subjects) while keeping **Grades 7 & 8** populated with existing chapters.
3. Use two linked controls: **Grade 5–10 selector → Subject pills**, preserving the active selection when switching **EN / मराठी / हिंदी**.
4. Target the existing `(container, state, actions)` screen API; reconciling the missing `core/*` / `index.html` / `app.js` shell rewrite is explicitly out of scope (separate follow-up task).

## Global Constraints

- **Zero-build vanilla ES modules:** No bundlers, frameworks, or npm dependencies.
- **Warm Tactile Science Lab palette only:** Use existing CSS variables (`--bg-canvas`, `--bg-surface`, `--bg-surface-warm`, `--bg-surface-tint`, `--accent-primary`, `--accent-emerald`, `--accent-amber`, `--ink-primary`, `--ink-secondary`, `--border-strong`). Do **not** introduce dark navy (`#0f172a`), cyber blue (`#38bdf8`, `#3b82f6`), neon cyan, or purple-blue gradients.
- **Touch targets & Devanagari:** Interactive controls must remain comfortably tappable (`min-height: 48px`–`60px` matching existing segmented controls and tactile selects) and support `Noto Sans Devanagari` for `mr` and `hi`.
- **Canonical filter keys:** Active `subjectFilter` must be stored as a language-independent key (the canonical English subject string, e.g. `'Biology'`, `'Physics'`, `'Space Science'`, or `'all'`), never as a translated label.
- **Safe HTML rendering:** All dynamic text interpolated into HTML templates must pass through `escapeHtml()`.
- **Separate follow-up boundary:** Do **not** modify `index.html`, `app.js`, or `sw.js` in this plan.

## Review Focus

1. **Stale `subjectFilter` after switching grades** (e.g., user selects Grade 7 → `'Biology'`, then switches to Grade 8 which only has `'Space Science'`): must fall back to `'all'` instead of showing an empty mismatch screen when the grade actually has chapters.
2. **Language switch with an active grade + subject** (e.g., Grade 7 + `'Physics'` selected, user toggles EN → मराठी → हिंदी): must keep Grade 7 and `'Physics'` selected while translating the heading, grade label, subject pill label, and chapter cards.
3. **Unknown or missing `state.gradeFilter` / `state.subjectFilter` / `state.lang`**: must default safely to `'all'`, `'all'`, and `'en'` without throwing.
4. **Grades 5, 6, 9, and 10 empty state**: must render localized empty copy and planned subject badges instead of a blank grid or `undefined`.
5. **Backwards compatibility when `actions.setSubjectFilter` is omitted** by an older host shell: clicking a subject pill or changing grade must not throw a `TypeError`; `renderVidyaContent` should check `typeof actions.setSubjectFilter === 'function'` and re-render cleanly when called with a host that updates `state`.

---

## File Structure

- **Modify:** `data/curriculum.js` — Add `PLANNED_SUBJECTS_BY_GRADE` (Grades 5–10 localized subject metadata) and extend `UI_TEXT` (`en`, `mr`, `hi`) with filter, chalkboard, and empty-state strings.
- **Create:** `data/filter-helpers.js` — Pure helper functions: `getSubjectsForGrade`, `resolveSubjectFilter`, `filterChapters`, and `buildChalkboardState`.
- **Modify:** `design-system/tokens.css` — Add warm Tactile Science Lab chalkboard panel styles (`.chalkboard-panel`, `.chalkboard-header`, `.chalkboard-meta`, `.chalkboard-empty`, `.chalkboard-planned-list`, `.subject-pill`, `.subject-pill.is-active`).
- **Modify:** `screens/vidya-content.js` — Replace the 7th/8th-only segmented control with a linked Grade 5–10 selector + Subject pill bar and wrap the chapter grid / empty state in the chalkboard-styled panel.
- **Create:** `tests/filter-helpers.test.mjs` — Unit tests for pure filtering, key stability across languages, grade switching fallback, and empty states.
- **Create:** `tests/vidya-content.test.mjs` — Render and interaction tests for `screens/vidya-content.js` using a minimal DOM container stub.
- **Modify:** `scripts/build_reference_pdf.py` — Update project documentation sections after implementation (only if Python/Edge is available to regenerate `REFERENCE.pdf`).

---

### Task 1: Add Planned Subjects Metadata & Localized Chalkboard Copy

**Files:**
- Modify: `data/curriculum.js`
- Test: `tests/filter-helpers.test.mjs` (created in Task 2; Task 1 verifies syntax and exports via `node --input-type=module`)

**Interfaces:**
- Produces in `data/curriculum.js`:
  - `PLANNED_SUBJECTS_BY_GRADE`: object keyed by numeric grade (`5`, `6`, `7`, `8`, `9`, `10`), each value an array of `{ key: string, en: string, mr: string, hi: string }`.
  - Additional keys on `UI_TEXT.en`, `UI_TEXT.mr`, `UI_TEXT.hi`:
    - `allSubjects`
    - `gradeFilterLabel`
    - `subjectFilterLabel`
    - `chalkboardLabel`
    - `chaptersCountSuffix`
    - `emptyGradeTitle`
    - `emptyGradeSub`
    - `plannedSubjectsLabel`

- [ ] **Step 1: Add `PLANNED_SUBJECTS_BY_GRADE` to `data/curriculum.js`**

Add the exported constant right after `getGradeLabel()` covering Grades 5–10:
- Grade `5`: `Environmental Science`, `Living World`
- Grade `6`: `Biology`, `General Science`
- Grade `7`: `Biology`, `Physics`
- Grade `8`: `Space Science`, `Chemistry`
- Grade `9`: `Chemistry`, `Physics`
- Grade `10`: `Biology`, `Optics & Physics`

Each entry uses `{ key, en, mr, hi }` with accurate Marathi (`mr`) and Hindi (`hi`) translations.

- [ ] **Step 2: Extend `UI_TEXT` in `data/curriculum.js` for `en`, `mr`, and `hi`**

Add all 8 keys (`allSubjects`, `gradeFilterLabel`, `subjectFilterLabel`, `chalkboardLabel`, `chaptersCountSuffix`, `emptyGradeTitle`, `emptyGradeSub`, `plannedSubjectsLabel`) to each language dictionary (`en`, `mr`, `hi`).

- [ ] **Step 3: Verify module syntax and exports**

Run:
```bash
node --input-type=module -e "import { GRADE_OPTIONS, PLANNED_SUBJECTS_BY_GRADE, UI_TEXT } from './data/curriculum.js'; for (const g of GRADE_OPTIONS) { if (!PLANNED_SUBJECTS_BY_GRADE[g]?.length) throw new Error('missing ' + g); } for (const l of ['en','mr','hi']) { for (const k of ['allSubjects','gradeFilterLabel','subjectFilterLabel','chalkboardLabel','chaptersCountSuffix','emptyGradeTitle','emptyGradeSub','plannedSubjectsLabel']) { if (!UI_TEXT[l][k]) throw new Error(l + '.' + k); } } console.log('OK');"
```
Expected: `OK`

- [ ] **Step 4: Commit**

```bash
git add -- data/curriculum.js
git commit -m "feat(curriculum): add planned subjects for grades 5-10 and localized chalkboard labels"
```

---

### Task 2: Create Pure Filter & Chalkboard View-Model Helpers (`data/filter-helpers.js`)

**Files:**
- Create: `data/filter-helpers.js`
- Create: `tests/filter-helpers.test.mjs`

**Interfaces:**
- Consumes from `data/curriculum.js`: `PLANNED_SUBJECTS_BY_GRADE`, `UI_TEXT`, `getGradeLabel`.
- Produces in `data/filter-helpers.js`:
  - `getSubjectsForGrade(chapters, gradeFilter = 'all', lang = 'en')` → `Array<{ key: string, label: string, count: number, isPlanned: boolean }>`
    - When `gradeFilter === 'all'`: returns unique subjects across all `chapters` (count = matching chapters, `isPlanned: false`).
    - When `gradeFilter` is a specific grade (`5`–`10`): returns subjects from chapters in that grade (`isPlanned: false`). If that grade has no chapters, returns `PLANNED_SUBJECTS_BY_GRADE[grade]` entries with `count: 0, isPlanned: true`.
  - `resolveSubjectFilter(subjects, activeSubjectKey = 'all')` → `string`
    - Returns `'all'` if `activeSubjectKey` is empty, `'all'`, or not present in `subjects.map(s => s.key)`.
  - `filterChapters(chapters, gradeFilter = 'all', subjectFilter = 'all')` → `Array<Chapter>`
    - Filters by `Number(gradeFilter)` when `gradeFilter !== 'all'`, and by `ch.subject.en === subjectFilter` when `subjectFilter !== 'all'`.
  - `buildChalkboardState(chapters, gradeFilter = 'all', subjectFilter = 'all', lang = 'en')` → `{ lang, gradeFilter, subjectFilter, gradeLabel, subjectLabel, subjects, visibleChapters, plannedSubjects, isEmpty, totalForGrade, visibleCount }`

- [ ] **Step 1: Write the failing test suite in `tests/filter-helpers.test.mjs`**

Test with `node:test` and `node:assert/strict`:
- `getSubjectsForGrade` for `'all'` returns `Biology`, `Physics`, `Space Science` with counts `1, 1, 1`.
- `getSubjectsForGrade` for `7` returns `Biology` (1) and `Physics` (1) with localized Marathi labels when `lang === 'mr'`, while keeping canonical `key` values `'Biology'` and `'Physics'`.
- `getSubjectsForGrade` for `5` returns planned subjects with `count: 0` and `isPlanned: true`.
- `resolveSubjectFilter` falls back to `'all'` when `'Biology'` is carried from Grade 7 to Grade 8 (where only `'Space Science'` exists).
- `resolveSubjectFilter` preserves `'Physics'` when present in the new grade's subjects.
- `filterChapters` returns only `electric-circuits` for Grade 7 + `'Physics'`.
- `filterChapters` returns `[]` for Grade 10 + `'all'`.
- `buildChalkboardState` defaults safely when `gradeFilter`, `subjectFilter`, or `lang` are omitted/unknown (`'en'`, `'all'`, `'all'`).
- `buildChalkboardState` sets `isEmpty: true` and populates `plannedSubjects` for Grade 9 across `en`, `mr`, and `hi`.
- Switching `lang` between `en`, `mr`, `hi` with Grade 7 + `'Physics'` keeps `subjectFilter === 'Physics'` and `visibleCount === 1` while translating `gradeLabel` and `subjectLabel`.

- [ ] **Step 2: Run tests to verify they fail**

Run: `node --test tests/filter-helpers.test.mjs`
Expected: FAIL (`Cannot find module '../data/filter-helpers.js'`).

- [ ] **Step 3: Implement `data/filter-helpers.js`**

Implement the four exported pure functions matching the exact signatures above. Keep `gradeFilter` normalized so numeric `7` and string `'7'` behave identically, and `subjectFilter` falls back cleanly via `resolveSubjectFilter`.

- [ ] **Step 4: Run tests to verify they pass**

Run: `node --test tests/filter-helpers.test.mjs`
Expected: PASS (all assertions green).

- [ ] **Step 5: Commit**

```bash
git add -- data/filter-helpers.js tests/filter-helpers.test.mjs
git commit -m "feat(filter): add pure grade/subject filter and chalkboard state helpers"
```

---

### Task 3: Add Warm Tactile Chalkboard & Subject Pill Styles (`design-system/tokens.css`)

**Files:**
- Modify: `design-system/tokens.css`

**Interfaces:**
- Produces CSS classes consumed by `screens/vidya-content.js`:
  - `.chalkboard-panel` — warm sand/ivory framed board container (`background: var(--bg-surface-warm)`, `border: 2.5px solid var(--border-strong)`, `border-radius: var(--radius-lg)`, `box-shadow: var(--shadow-card-lg)`, subtle ruled horizontal paper/chalk lines via `repeating-linear-gradient` using warm neutral tints — no dark navy/cyber blue).
  - `.chalkboard-header` — flex header row with title/meta and chapter count badge, separated by a dashed warm border (`border-bottom: 2px dashed var(--border-strong)`).
  - `.chalkboard-controls` — responsive flex-wrap row holding the Grade 5–10 dropdown and Subject pill group.
  - `.chalkboard-meta` — pill row showing active Grade + active Subject + count.
  - `.subject-pill` / `.subject-pill.is-active` — rounded tactile button (`min-height: 48px`, `border: 2px solid var(--border-strong)`, `border-radius: var(--radius-pill)`), active state uses `--accent-primary` with `--accent-primary-shadow`.
  - `.chalkboard-empty` — centered warm-card empty state panel for Grades 5, 6, 9, and 10 with `.chalkboard-planned-list` flex-wrap badge row.

- [ ] **Step 1: Append chalkboard & subject pill styles to `design-system/tokens.css`**

Keep all colors strictly on existing CSS custom properties (`--bg-*`, `--accent-*`, `--ink-*`, `--border-*`). Include a print rule tweak so `.chalkboard-panel` drops heavy shadows when printing.

- [ ] **Step 2: Verify CSS contains no forbidden palette colors and has balanced braces**

Run:
```bash
node -e "const fs=require('fs'); const css=fs.readFileSync('design-system/tokens.css','utf8'); for (const bad of ['#0f172a','#38bdf8','#3b82f6']) if (css.toLowerCase().includes(bad)) throw new Error('forbidden color '+bad); const open=(css.match(/\{/g)||[]).length, close=(css.match(/\}/g)||[]).length; if (open!==close) throw new Error('unbalanced braces '+open+'/'+close); console.log('CSS OK:', open, 'blocks');"
```
Expected: `CSS OK: <N> blocks`

- [ ] **Step 3: Commit**

```bash
git add -- design-system/tokens.css
git commit -m "style(tokens): add warm tactile chalkboard panel and subject pill styles"
```

---

### Task 4: Upgrade `screens/vidya-content.js` with Linked Grade 5–10 Filter & Chalkboard Panel

**Files:**
- Modify: `screens/vidya-content.js`
- Create: `tests/vidya-content.test.mjs`

**Interfaces:**
- Consumes:
  - `GRADE_OPTIONS`, `UI_TEXT`, `getGradeLabel` from `../data/curriculum.js`
  - `buildChalkboardState` from `../data/filter-helpers.js`
  - `escapeHtml`, `OfflinePill`, `ProgressRing`, `TactileCard` from `../design-system/components.js`
- Screen contract: `renderVidyaContent(container, state, actions)`
  - Reads `state.lang`, `state.gradeFilter`, `state.subjectFilter`, `state.chapters`, `state.chapterMastery`, `state.student`.
  - Calls `actions.setGradeFilter(gradeValue)` on `#grade-filter-select` `change` (and if `actions.setSubjectFilter` is a function, resets subject to `'all'` when the current subject does not exist in the new grade).
  - Calls `actions.setSubjectFilter(subjectKey)` on `.subject-pill` `click` when `typeof actions.setSubjectFilter === 'function'`.
  - Preserves existing `#edit-profile-btn` and `.start-vr-btn` listeners.

- [ ] **Step 1: Write the failing render & wiring tests in `tests/vidya-content.test.mjs`**

Use a lightweight stub `container` object (`innerHTML`, `querySelector`, `querySelectorAll`) to test:
- Renders `<select id="grade-filter-select">` containing `'all'` plus all 6 grades (`5`, `6`, `7`, `8`, `9`, `10`).
- Renders localized Grade 7 & Subject pills in `en`, `mr`, and `hi` while preserving `data-subject-key="Physics"` and `is-active` class across language switches.
- Renders `.chalkboard-panel` with `human-heart` and `electric-circuits` cards for Grade 7 + `'all'`, and only `electric-circuits` for Grade 7 + `'Physics'`.
- Renders `.chalkboard-empty` with localized planned subject badges for Grades 5, 6, 9, and 10 (no `undefined` in output).
- Escapes malicious student name (`<script>alert(1)</script>`) via `escapeHtml`.
- Changing grade from 7 (`subjectFilter: 'Biology'`) to 8 triggers `actions.setGradeFilter('8')` and calls `actions.setSubjectFilter('all')` when `actions.setSubjectFilter` is provided, and does not throw when `actions.setSubjectFilter` is omitted.

- [ ] **Step 2: Run tests to verify they fail**

Run: `node --test tests/vidya-content.test.mjs`
Expected: FAIL (`#grade-filter-select` / `.chalkboard-panel` not rendered).

- [ ] **Step 3: Update `screens/vidya-content.js`**

- Compute `board = buildChalkboardState(state.chapters, state.gradeFilter, state.subjectFilter, lang)`.
- Render the linked control bar:
  1. Grade dropdown (`#grade-filter-select`, `.select-tactile`) with `All Classes` + `GRADE_OPTIONS` (5–10) localized via `getGradeLabel(g, lang)`.
  2. Subject pills (`.subject-pill`) starting with `All Subjects` (`data-subject-key="all"`) followed by `board.subjects` (localized label, canonical `data-subject-key`, `aria-pressed`).
- Render the `.chalkboard-panel`:
  - `.chalkboard-header` showing chalkboard label, active grade + subject pill summary, and localized chapter count (`${board.visibleCount} ${t.chaptersCountSuffix}`).
  - If `board.isEmpty`: render `.chalkboard-empty` with `t.emptyGradeTitle`, `t.emptyGradeSub`, and `board.plannedSubjects` badges.
  - Otherwise: render `.grid-cards` with the existing tactile chapter cards (`getChapterIllustration`, `OfflinePill`, `ProgressRing`, `TactileCard`, `.start-vr-btn`).
- Wire `#grade-filter-select` `change` and `.subject-pill` `click` safely, keeping `#edit-profile-btn` and `.start-vr-btn` intact.

- [ ] **Step 4: Run all tests and syntax checks**

Run:
```bash
node --check data/curriculum.js; node --check data/filter-helpers.js; node --check screens/vidya-content.js; node --test tests/filter-helpers.test.mjs tests/vidya-content.test.mjs
```
Expected: All syntax checks exit 0 and all tests PASS.

- [ ] **Step 5: Commit**

```bash
git add -- screens/vidya-content.js tests/vidya-content.test.mjs
git commit -m "feat(vidya-content): add linked grade 5-10 subject filter and chalkboard panel"
```

---

### Task 5: Update Project Reference Docs (if applicable)

**Files:**
- Modify: `scripts/build_reference_pdf.py`

- [ ] **Step 1: Update Sections 2 & 3 in `scripts/build_reference_pdf.py`**

Record `data/filter-helpers.js`, the warm chalkboard panel and Grade 5–10 → Subject filter in `screens/vidya-content.js`, and the new `tests/` suite. Keep Section 4 noting the separate follow-up to reconcile `index.html` / `app.js` / `core/*`.

- [ ] **Step 2: Regenerate `REFERENCE.pdf` if Edge/Chrome is available**

Run: `python scripts/build_reference_pdf.py`
Expected: `Generated ... REFERENCE.pdf (<bytes> bytes)`

- [ ] **Step 3: Commit**

```bash
git add -- scripts/build_reference_pdf.py REFERENCE.pdf
git commit -m "docs(reference): document grade/subject filter and chalkboard panel"
```

---

## Follow-Up (Out of Scope for This Plan)

- Reconcile the mismatched `index.html` / `app.js` / `sw.js` shell (which references missing `./core/*`, `./data/i18n.js`, `./data/syllabus.js`, `./data/lesson-template.js`, `./screens/login.js`, `./screens/student-dashboard.js`) so the app loads end-to-end in the browser via `start_vidyaverse.bat`.
