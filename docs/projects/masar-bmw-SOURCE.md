# Masar BMW (مِسار BMW): verified source record

- **Role:** A14 project-evidence-editor
- **Compiled:** 2026-11-21
- **Repo:** https://github.com/wejdan0404/masar-bmw, shallow clone at commit `627b64b` ("Apply premium monochrome palette across Masar BMW site", 2026-10-14 +0300). The clone was depth 1, so the commit history and dates before that commit were **not** inspected.
- **Live site:** https://wejdan0404.github.io/masar-bmw/. WebFetch on 2026-11-21 returned the loading shell (title "مِسار — تعلّم القيادة من الصفر", message "نجهّز مساحة المذاكرة الخاصة بك…"). The content is rendered by JavaScript, so WebFetch can't see it. The live `manifest.webmanifest` matches the repo copy. To view the full UI, I served the repo locally (see §5).

Rule for this file: every statement below cites a file. Anything not verified is marked **UNVERIFIED** or listed as a question in §9.

---

## 1. What it is, audience, problem

**What it is.** It is a personal Arabic (RTL) website for studying **Saudi driving theory**. It is not a general "interactive learning experience". Driving theory is the specific subject.

- README line 3: «موقع عربي شخصي للمذاكرة النظرية للقيادة في السعودية، باستخدام ألوان الهوية التي اختارتها صاحبة المشروع.»
- `manifest.webmanifest`: «منصة عربية شخصية لتنظيم مذاكرة القيادة النظرية في السعودية وحفظ التقدم على الجهاز.»
- Home hero copy (rendered UI): «مسارك لتعلّم القيادة من الصفر. مساحتك الخاصة لتعلّم القيادة النظرية خطوة بخطوة؛ من معرفة السيارة إلى قراءة الطريق واتخاذ القرار.»
- Sidebar footer: «تعلّم نظري سعودي · نسخة شخصية تجريبية».

**Audience.** `PROJECT_PLAN.md` says: «متدربة مبتدئة تمامًا، تبدأ نظريًا قبل التطبيق العملي، تدرس مبدئيًا أيام السبت والثلاثاء والخميس (30–45 دقيقة)، وتخصص الجمعة للمراجعة». The target car is a Honda Accord, model year and trim unknown (`data/course.json` → `car: {make: Honda, model: Accord, year: null, trim: null}`). The UI addresses the learner with feminine forms (ابدئي، اختاري). This suggests a single learner, probably the owner herself. **UNVERIFIED** (see §9).

**Problem (in the owner's framing).** `PROJECT_PLAN.md` § الهدف: «موقع مذاكرة نظري عربي شخصي، يبدأ من الصفر ويلتزم بإطار التعليم السعودي، يدعم مسارًا من 16 أسبوعًا يضم 48 درسًا مع التقييم والتكرار والملاحظات.» The repo never states an explicit problem statement. A case study would have to supply one, and Wejdan must confirm it.

**The project is honest about content status.** This is an asset for the case study.
- README: «48 درسًا و48 سؤالًا ضمن مسودة تعليمية، وليست مواد صادرة أو معتمدة رسميًا من المرور.»
- `course.json` → `disclaimer`: «لا يُستخدم المحتوى الحالي لتوجيه قيادة فعلية…».
- All 48 lessons have `publication_status: "غير جاهز للنشر"`.

### BMW brand / trademark usage: flagged for review, not a legal judgement
| Item | Evidence | Note |
|---|---|---|
| Product name contains "BMW" | Repo name, README title «مِسار BMW \| MASAR BMW», IndexedDB name `masar-bmw-study`, settings heading «مظهر مِسار · BMW» (`app.js`), print sheet «BMW — ورقة تقييم تدريبية» (`study-hub.js:142`) | README: «اسم المستودع BMW **لا يعني تعديل السيارة التعليمية**». The study car is a Honda. |
| Hero photo of a BMW car with a **visible BMW roundel logo** on the bonnet | `assets/masar-bmw-selected.webp` (960×1050, RGBA, transparent background), displayed on the home hero (`app.js`, `.hero-car-image`). The e2e test calls it "the user-selected transparent BMW image". | **The image's origin and licence are not documented anywhere in the repo.** It looks like a professional or official photo of a modified BMW M4-style car. A public portfolio would show it. **FLAG.** |
| Theme described as BMW-derived | `bmw-theme.css` header: «BMW roundel-inspired palette (not affiliated with or endorsed by BMW)» | A disclaimer exists in the CSS only, not in the UI. |
| Inspiration credits | README / `bmw-theme.css`: Magic UI, Aceternity, shadcn/ui, React Bits. The CSS comment says they are "implemented as native CSS". | No third-party code was found vendored in. Not exhaustively audited. |

Other third-party content risks that the repo itself flags: protected PDF books are deliberately **not** published, only indexed (`licensing_policy`, `docs/UI-AUDIT-2026-10-14.md`). YouTube embeds come from the Qassim University driving school (QUDS) channel. The Thmanyah font is loaded via `local()` only, and its licence is unchecked (`docs/UI-AUDIT-2026-10-14.md`).

---

## 2. Tech stack, architecture, data model, persistence

- **Stack:** native HTML, CSS and JavaScript. There is no framework and no `package.json`, so there are no runtime dependencies. Python 3 (`compile.py`) does the build. Node 22 runs the tests. Playwright is installed ad hoc in CI for the browser e2e tests (`.github/workflows/*.yml`). `docs/DESIGN-SYSTEM.md`: «بُنِي بـHTML/CSS/JavaScript دون تحويل React أو تحميل مكتبة خارجية».
- **Architecture.** Single-page app with hash routing. The authoring sources are split into modules, which `compile.py` concatenates:
  - CSS: `styles.css` + `learning-studio.css` + `bmw-theme.css` → `assets/site.css`
  - JS: `db/indexeddb.js`, `visuals.js`, `study-hub.js`, `traffic-signs.js`, `study-coach.js`, `lesson-guides-core.js`, `lesson-guides-01…04.js`, `learning-studio.js`, `app.js` → `assets/site.js`
  - Data: `data/course.json` → `assets/course-data.js` (`window.MasarCourse=…`)
  - `index.html`: a small public shell (3.5 KB) copied from `index-shell.html`
  - `index-standalone.html`: a 918 KB single file for offline/no-server use, built from `index-template.html`
- **Routes** (`app.js` `resolvePage` and modules): `/home`, `/weeks`, `/week/:n`, `/lesson/:n`, `/quiz`, `/practice-quiz`, `/mock-exam`, `/paper-practice`, `/review`, `/cards`, `/notes`, `/visuals`, `/videos`, `/traffic-signs`, `/sources`, `/study-guide`, `/practice-checklist`, `/settings`, plus a not-found page.
- **PWA:** `manifest.webmanifest` (standalone, `dir: rtl`, `lang: ar`) and `sw.js`. The service worker cache is `masar-static-v20-monochrome-ui` and caches only app files. Its source comment reads: "never personal notes, PDFs or external media".
- **Data model** (`data/course.json`, `schema_version` 1.5.1, `generated_on` 2026-10-12):
  - `weeks[16]` {id, number, title, lesson_ids, assessment_status}
  - `lessons[48]` {id `LES-001`…, order, week_id, title, estimated_minutes, recommended_media, editorial_status, publication_status, verification_status, study_content, question_id, …}
  - `questions[48]` {id `QUIZ-001`…, lesson_id, options, correct_option_index, rationale, status, provenance}
  - `review_questions[36]` {…, visual_key, explanation, is_official_exam_question, review_strategy}
  - `lesson_activities[48]`, `lesson_reading_map[48]`, `sign_library[36]`, `learning_visuals[6]`, `media_resources[6]`, `personal_documents[7]`, `uploaded_image_index[6]`, `external_study_sources[8]`, `sources[9]`, `practical_checklist[5]`, `improvement_backlog[16]`, `content_verification` (confidence levels), `school_specific_evidence[2]`
  - Extended lesson guides live separately, in `lesson-guides-01…04.js`.
- **Persistence:** IndexedDB database `masar-bmw-study`, **version 7** (`db/indexeddb.js`). The stores created there are `weeks`, `lessons`, `questions`, `sources`, `metadata`, `progress`, `answers`, `notes`, `bookmarks`, `attempts`, `visits`, `preferences`. Further state keys appear in the code (`reviewHistory`, `reviewAnswers`, `readingPositions`, `videoNotes`, `sourceNotes`, `signPractice`, `practiceChecks`, `mockSession`, `mockHistory`). They are persisted through the module code, and I did not trace exactly which store holds each. There is also a `localStorage` compatibility copy (README). Progress can be exported and imported as JSON. There are no accounts and no sync. `metadata.courseRevision` is a fingerprint that avoids re-seeding on every visit (`docs/PERFORMANCE-FIX-2026-10-14.md`).
- **Optional cloud schema:** `db/postgres-schema.sql` and `db/postgres-seed.sql`, generated by `scripts/generate_seed_sql.py`. README: «غير مطبّق على أي خادم». It is not used.

---

## 3. Feature inventory

Status key:
- **IMPLEMENTED:** present in code and covered by a passing test (§5).
- **EXPERIMENTAL:** present but self-described as needing device or real-world checks.
- **PLANNED:** an unchecked item in `PROJECT_PLAN.md` or `improvement_backlog`.

| Feature | Status | Evidence |
|---|---|---|
| 16-week / 48-lesson plan, searchable | IMPLEMENTED | `course.json` weeks/lessons; smoke `#/weeks`, `#/week/7`; e2e "timer and search" |
| Four-step lesson journey (read → watch → summarise → test) + focus mode | IMPLEMENTED | `learning-studio.js`; e2e "four-step lesson journey and reading toggle" |
| Extended guide per lesson (steps, road example, common mistakes, hidden-answer question, review activity) | IMPLEMENTED (content draft) | `lesson-guides-0*.js`; validate "48 distinct in-depth lesson guides" |
| Diagnostic pre-question + "what did you understand?" recap | IMPLEMENTED | e2e "diagnostic answer and learning recap" |
| Lesson questions with immediate rationale | IMPLEMENTED | e2e "lesson questions give immediate rationale" |
| Weekly / comprehensive quizzes, mistakes-only and unanswered filters, per-question notes | IMPLEMENTED | `app.js` quizPage; smoke "targeted mistakes review, per-question notes" |
| Timed mock exam, 20 questions in 25 minutes, resumable after reload | IMPLEMENTED | `study-coach.js`; smoke and e2e "resumable timed mock exam". README: not the official Saudi exam spec |
| Printable paper test (36 illustrated questions) | IMPLEMENTED | `study-hub.js`; smoke "36-question paper assessment" |
| Spaced review dashboard «مراجعتي» | IMPLEMENTED | smoke and e2e "spaced-review dashboard" |
| Study indicator (untested / needs review / consolidating / repeated correct) | IMPLEMENTED | `RELEASE-READINESS.md` § مؤشر تثبيت الفهم; smoke "study indicator…" |
| Flip cards | IMPLEMENTED | smoke `#/cards` |
| Traffic-sign gallery + recognition quiz (meaning + correct action) | IMPLEMENTED; pictograms not official | `traffic-signs.js`; e2e "traffic signs test both recognition and the correct driving action" |
| 6 interactive SVG diagrams (markings, priority, roundabout, mirrors/blind spot, following distance, reversing) | IMPLEMENTED | `visuals.js`; `learning_visuals` |
| Click-to-load privacy-enhanced YouTube + timestamped video notes | IMPLEMENTED | smoke "click-to-load privacy-enhanced video player"; e2e "timestamped video notes" |
| Personal PDF library kept local in IndexedDB; PDF.js reader on iOS | EXPERIMENTAL | README (mobile reader); e2e covers PDF import. iOS was not tested here |
| Per-lesson reading map / page summaries without upload | IMPLEMENTED | smoke "per-lesson source summaries without manual upload" |
| Notes, bookmarks, notebook page | IMPLEMENTED | smoke `#/notes`, "progress and answer persistence" |
| Optional 7-day stars ("no penalty") | IMPLEMENTED | e2e "daily learning studio and optional stars persist" |
| Optional focus timer (never on entry) | IMPLEMENTED | e2e "optional timer never appears on entry" |
| Dark/light theme (dark is the default), persisted | IMPLEMENTED | e2e "dark/light themes persist" |
| Practical skills checklist (5 areas) | IMPLEMENTED | smoke "practical checklist" |
| JSON export/import of progress | IMPLEMENTED (code + README); export not exercised by tests I saw | README; `app.js` settings |
| Offline via service worker / installable PWA | IMPLEMENTED | e2e "site loads from service-worker cache without network" |
| Mobile layout without horizontal scroll | IMPLEMENTED (Chromium emulation) | e2e mobile checks. Safari not tested (`UI-AUDIT`) |
| PostgreSQL cloud sync | PLANNED / not applied | `db/postgres-*.sql`, README |
| Legal verification of all 48 lessons and 84 questions | PLANNED (P0) | `PROJECT_PLAN.md` أولوية 0 |
| 12 original interactive diagrams (6 exist) | PLANNED | `PROJECT_PLAN.md` أولوية 1 |
| Licensed video for every lesson (3 direct videos exist) | PLANNED | `UI-AUDIT-2026-10-14.md` |
| Concept-level mastery map | PLANNED | `PROJECT_PLAN.md` |
| Accessibility testing (keyboard / screen reader); usability test with ≥5 beginner learners | PLANNED | `PROJECT_PLAN.md` أولوية 2 |

---

## 4. Content counts (counted from `data/course.json`)

| Item | Count |
|---|---:|
| Weeks | 16 |
| Lessons | 48 (all `غير جاهز للنشر`) |
| Lesson questions | 48 (all status «تقييم تعليمي من إعداد جديد — ليس سؤال اختبار رسمي») |
| Review questions (illustrated) | 36 |
| **Total quiz questions** | **84** |
| Lesson activities | 48 |
| Extended lesson guides | 48 (validator confirmed) |
| Traffic-sign cards | 36: 12 regulatory, 12 warning, 4 guidance, 4 temporary/work zone, 4 road markings |
| Interactive diagrams | 6 |
| Media resources | 6: 3 direct YouTube videos (QUDS) + 3 external collections |
| Personal PDFs indexed | 7 (not published) |
| Lesson reading maps | 48 |
| Improvement backlog items | 16 |

Editorial status: 35 lessons are «مقتطف تدقيق فقط» and 13 are «عنوان مستعاد فقط». 31 lessons are «لم يُعتمد سطرًا بسطر». The rest received partial or precautionary review against Saudi sources (`verification_status`). `RELEASE-READINESS.md` says 14 of the 48 lesson questions were re-edited and the 36 review questions have not been reviewed the same way.

---

## 5. Build / test results (run 2026-11-21)

The checks ran on a **copy** of the clone (`/tmp/masar-build`) with Node v22 and Python 3.13. The repo has no `package.json`, so `npm ci && npm run build` doesn't apply. I ran the repo's own CI steps instead:

| Step | Result |
|---|---|
| `node --check` on all 16 JS files | **PASS** (no syntax errors) |
| `node validate-dataset.js` | **PASS**, 6/6 checks, exit 0 |
| `node smoke-test.js` | **PASS**, 28/28 checks (all routes listed in §2 that it covers), exit 0 |
| `python3 compile.py` + `git diff` | **PASS**, the build is reproducible (no diff in tracked files) |
| `node browser-e2e.js` (real headless Chrome via Playwright, served by `python3 -m http.server`) | **PASS**, all checks, ending "no uncaught JavaScript page errors", exit 0. This includes "Light Mode WCAG AA sampled text contrast across 9 pages" and offline load. |

These are only the repo's own tests. I did not test on Safari or iOS, on a real phone, or with a screen reader. I did not check whether GitHub Actions is green on GitHub.

### QA observations from my own screenshots (desktop 1365×900, dark mode, empty profile)
- **Lesson page, dark mode:** the collapsible headings «اختبار قبلي خفيف · هل أعرف هذه الفكرة؟» and «ما فهمت؟ ابدئي بخلاصة أبسط» render as faint grey on near-black and look low-contrast. The e2e contrast test samples **light** mode only.
- **Home, dark mode:** the four Learning Studio step cards are bright white inside a dark panel, a strong jump that looks inconsistent with the rest of the dark surfaces. The weekday labels on the stars tiles are also faint.
- **Stale or incorrect docs:**
  - README says «IndexedDB v6», but the code is version 7.
  - README "ألوان الهوية" lists `#202D36 · #5C7896 · #7598B9 · #3C0007 · #800C1F · #929CAA`, but the latest commit switched to a monochrome palette (`bmw-theme.css`).
  - README warns about `build_content.py`, which does not exist in the repo.
  - README's disclaimer line says 48 questions, while other sections say 84.
- **Self-reported open items** (`docs/UI-AUDIT-2026-10-14.md`): the font licence, only 3 direct videos, sign pictograms not checked against the official guide, real Safari/Chrome checks at 375/768/1365 px still needed, and legacy hard-coded colours in `styles.css` / `learning-studio.css`.
- There are no `TODO` or `FIXME` comments in the source. No broken routes appeared in the smoke or e2e runs.

---

## 6. UX / interaction details worth showcasing
- **"Start here, step by step" Learning Studio.** It answers "what do I study today?" with one card that shows the last saved lesson and four steps: «افهمي الدرس / شاهدي وتخيّلي / اكتبي ملخصك / اختبري فهمك» (rendered home UI).
- **Honest progress.** A missing video is not counted against the learner: «الفيديو غير متوفر لهذا الدرس حاليًا؛ لا يُحسب ضمن التقدم» (lesson UI, `DESIGN-SYSTEM.md`). Completion is something the learner declares herself, not inferred: «لا نستنتج مشاهدة فيديو من مجرد فتح الصفحة».
- **Non-punitive motivation.** Optional stars: «ما فيه عقوبة ولا خسارة للنجوم لو ارتحتي يوم» (home UI).
- **Careful labelling of claims.** The study indicator was renamed from «ثبات أولي» to «إجابات صحيحة متكررة» so it would not overclaim mastery (`RELEASE-READINESS.md`). Every question carries an "not an official exam question" status. Content verification levels are explicit (`content_verification.levels`).
- **Retrieval practice.** The diagnostic pre-question comes before the explanation. Answers come with an immediate rationale. Hidden-answer reflection questions follow. Mistakes are scheduled for spaced review.
- **Traffic signs** test both recognition and the correct driving action.
- **Privacy by design.** Everything stays local. Personal PDFs never leave the browser. YouTube loads only on click in privacy-enhanced mode.
- **Resilience.** The mock exam resumes after a reload. The app works offline. The fast shell plus lazy re-seeding were added after a performance diagnosis (`PERFORMANCE-FIX-2026-10-14.md`).
- **Layout and accessibility:** focus mode, a grouped sidebar, an in-lesson table of contents, a reading-position restore, a mobile bottom nav, `prefers-reduced-motion` support, a skip link, and `tabindex=-1` on main.

---

## 7. Visual assets in the repo, and screenshots still needed
| Path | Type / dimensions | Notes |
|---|---|---|
| `assets/masar-bmw-selected.webp` | WebP 960×1050 RGBA, 108 KB | BMW car photo with roundel, **provenance unknown** (§1) |
| `icon.svg` | SVG 512×512 | Original monochrome app icon |
| `visuals.js` | 6 inline SVG diagrams | Original; the source comment says "not operational" |
| `traffic-signs.js`, review-question visuals | Inline SVG pictograms | Original and simplified; not matched to the official guide |

There are no screenshots, mockups, Figma links or demo videos in the repo. **Screenshots still needed** (capture with a profile named "test", per the test-data rule):
1. Home, dark and light, desktop 1365 px
2. Home on mobile 375 px
3. Lesson page with the four-step journey and table of contents
4. A lesson question answered, with its rationale
5. Mock exam in progress, plus its results screen
6. «مراجعتي» spaced-review dashboard with some data
7. Traffic-sign quiz
8. One interactive diagram (roundabout or priority)
9. Video player with timestamped notes
10. Offline / installed PWA view

A short screen recording of the lesson → question → review loop would also help.

---

## 8. Metrics / test results
- **User or usage metrics:** none. There are no analytics. The usability test with ≥5 learners is still unchecked in `PROJECT_PLAN.md`.
- **Automated test results:** see §5. Validate passed 6/6, smoke passed 28/28, and the Chromium e2e passed in full, including sampled WCAG AA contrast in light mode.
- **Performance numbers:** none measured. `PERFORMANCE-FIX` lists load timing as remaining work. The only figure is that the old `index.html` was about 900 KB and the new shell is about 3.5 KB (file sizes).

---

## 9. Gaps / questions only Wejdan can answer
1. Who is the learner? Is it you, preparing for your own licence? Did you actually use it to study, and did you pass the theory test?
2. Why "BMW" in the name? Where does the hero photo come from, and do you have the rights to use it publicly? Would you replace it, or remove the roundel, for the portfolio?
3. What was your role versus AI tools? Which parts did you design, write or code yourself, and which did AI agents generate? (The docs read as agent-written audits.)
4. Over what dates was it built? The shallow clone shows only the final commit (2026-10-14).
5. Did anyone besides you use or test it? Any feedback or observations?
6. Were there earlier designs (the README mentions the identity colours `#202D36`…, and the e2e test mentions old "jewelry/Porsche" artwork)? Do you have before/after screenshots of the switch to monochrome?
7. Is there any Figma or other design work for this project?
8. What does "high priority after QA" mean? Should it be a featured case study, and what QA bar must it pass first (e.g. Safari/iPhone, content verification)?
9. Are the content-verification batches (12–13 Oct) your own research, or agent-produced?

---

## 10. Suggested case-study angle (SUGGESTION)
**Angle:** "Designing a trustworthy study tool when the content itself isn't verified yet." The strongest story in the evidence is not the visuals. It is the product decisions:
- progress that doesn't punish missing media,
- motivation without streak loss,
- labels that refuse to overclaim mastery or official status,
- privacy-first local storage,
- a retrieval-practice learning loop.

This fits Wejdan's HCI/UX research positioning. The 48 lessons, 84 questions and 36 signs can be stated as scope. Don't claim outcomes, because none exist. Keep the BMW branding out of the hero until §9 Q2 is resolved.

**Interactive presentation idea (SUGGESTION):** Embed a playable mini-loop inside the case study, built only from real repo content. The reader first answers one diagnostic question, for example `QUIZ-001` «ما أضمن طريقة لمعرفة موقع زر في أكورد غير محددة السنة؟». Next they step through one of the six SVG diagrams, for example the roundabout entry. Then they answer the lesson question and see the immediate rationale. Last, a mock «مراجعتي» card shows the wrong answer scheduled for review. Side annotations explain each design decision (why the pre-question comes first, why the missing video isn't counted, why the indicator is called «إجابات صحيحة متكررة»), with a link to the live site. All state should stay in memory only, so the portfolio doesn't write into the learner's IndexedDB.
