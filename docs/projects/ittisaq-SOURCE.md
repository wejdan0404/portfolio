# Ittisaq (اتّساق) — verified source record (A14)

Role: A14 project-evidence-editor · Read 2026-11-21 · Read-only clone of `https://github.com/wejdan0404/ittisaq` at `/home/claude/src/ittisaq`. Nothing in that repo or in the portfolio code was changed.

Evidence tags used below: **CODE** = I read it in source · **RAN** = I ran it today · **DOC** = the repo's own handoff docs say it and I did not re-check it · **NOT FOUND** = I searched and it is not there.

> Private data rule: the app holds the owner's private profile data (routines, products, money, learning goals and similar). None of it is quoted here. All screenshots in the repo use the test name `test`.

---

## 1. Repo facts

| Item | Finding |
|---|---|
| Branches | `main`, `react-app`, `gh-pages` (shallow clone, 1 commit each) |
| `main` @ `3efd9b8` (2026-10-19) | The **older Flutter/Dart app** (`lib/engine/*.dart`, `lib/ui/screens/*`, `android/`, `ios/`) plus a lot of agent-ops material (`agents/`, `ops/`, `command-center/`, `_transfer/`). 1,200 files. This is the default branch. |
| `react-app` @ `d92f76e` (2026-10-24) | The **current app**: React 18 + TypeScript + Vite PWA. 557 files. One clean snapshot commit. |
| `gh-pages` @ `d2db69a` (2026-10-24) | The built site: "Release 3: missing features wave". |
| Name in code | The app is still called **«وجدان» / "Wejdan Life OS"** everywhere (README, `<title>`, manifest `name`). The words اتّساق / اتساق / Ittisaq appear **nowhere** in either branch (NOT FOUND). The rename exists only as the repo name. |
| Development history | DOC (`docs/handoff/16_DEVELOPMENT_HISTORY.md`): the React rebuild took 75 local commits between 2026-10-23 and 2026-10-24, **"all authored as `Claude`"**. The Flutter version came before that and lives on `main`. The React engine files say they are ports of the Dart ones (for example the `dayPlanner.ts` header reads "Faithful port of `engine/day_planner.dart`"). |

### Live site (checked 2026-11-21 with curl, WebFetch and headless Chrome)
| URL | Result |
|---|---|
| `https://wejdan0404.github.io/wejdan-os/` | **404**, GitHub "Site not found". This is the URL still printed in the README. Broken, as expected. |
| `https://wejdan0404.github.io/ittisaq/` | HTML returns 200, but **the page is blank**. The build uses `base: '/wejdan-os/'` (`vite.config.ts:37`), so every JS, CSS, font and icon request goes to `/wejdan-os/assets/...` and gets a 404. The same files do exist under `/ittisaq/assets/` (200). The manifest also still has `start_url`/`scope` `/wejdan-os/`. |
| Fix (not done; for Wejdan) | Rebuild with base `/ittisaq/`, update the manifest scope and the `navigateFallback`, then republish `gh-pages`. Until that is done **there is no working live demo**, so the case study must not link to one. |

---

## 2. What it is (quotes)

- README: "A personal day-planner / habits / projects / joy / money **PWA** for one owner, in Arabic (RTL, friendly Saudi dialect). Everything is stored **on the device** (IndexedDB via Dexie): no server, no accounts, no analytics, no sync."
- README (Arabic): «تطبيق ويب (PWA) شخصي يرتّب اليوم والعادات والمشاريع والمتعة والمال بدون ضغط ولا لوم.»
- Vision (`docs/handoff/02_PROJECT_VISION.md`): «مساحة شخصية هادية تنظّم اليوم بدون ضغط ولا لوم: الخطة تقترح وهي تقرر، والبيانات على جوالها بس.»
- Manifest description: «مساحتك الشخصية لتنظيم يومك»
- Day planner header (`src/domain/engine/dayPlanner.ts`): "pure, deterministic, explainable … The engine never fills, trims or defers her day by itself."

---

## 3. The "known decisions" checked against code

| Decision (as briefed) | Status | Evidence |
|---|---|---|
| Arabic life system **for everyone** | **NOT FOUND** (code and docs say one owner) | Vision §2: "One owner (Wejdan)"; other people who open the URL get their own on-device data. A "neutral edition for friends" is "not requested and is not built" (Vision §6). Copy uses feminine address throughout. Treat "for everyone" as a **plan**. |
| Simple questions at the start | FOUND (as onboarding steps) | `src/ui/screens/me/OnboardingScreen.tsx:22`: "welcome → name → wake → life map → (extra steps, e.g. joy map) → products → starter habits → privacy". Life map = each area set to «نمو / صيانة / راحة» (`src/domain/studio/lifeMap.ts`). |
| Rules arrange the day with clear reasons ("why was this suggested") | FOUND | `src/domain/engine/dayPlanner.ts` (`suggestDay`, 824 lines). Reason strings are in `src/domain/engine/whyToday.ts` (for example «يوم رايق — نسخة صغيرة تكفي اليوم», «رجعتي — وهذا أهم جزء»). UI: «ليش اليوم؟» in `src/ui/screens/today/ItemDetailScreen.tsx:77-83`, and a «ليش مقترحة؟» row-menu item in `TodayScreen.tsx:360`. Test: "every item carries a why-today line in both languages" (`tests/domain/dayPlanner.test.ts:72`). |
| User edits everything; nothing is forced | FOUND (for the day plan) | `settings.planMode` default `'suggest'` (`models.ts:1142`). Accept / decline / change level / move to «بعدين» actions in `store.ts` (DOC table in `04_CURRENT_IMPLEMENTATION.md` §2). Legacy auto mode can be selected in Settings. |
| No pressure or guilt | FOUND (as a principle backed by code) | Vision §3 table: no red failure states; a habit "rests" (`ترتاح`) instead of failing (`tests/domain/resting.test.ts`); the streak is optional and flexible (`kGraceDaysPerWeek = 2`, `engine/momentum.ts`, `tests/domain/flexibleStreak.test.ts`). |
| **4 tabs** اليوم · المسار · الاهتمامات · الحساب | **NOT FOUND** | `src/ui/components/TabBar.tsx` has **5 tabs: اليوم · عاداتي · مساري · متعتي · أنا**. «الاهتمامات» appears nowhere in either branch. The 4-tab structure is a **plan / redesign**. |
| Today optionally split by prayer-time day parts | **NOT FOUND** as Today sections | Today sections are `morningChain / day / eveningChain` (`models.ts:71`), with groups «الأساسيات» and «الصيانة» (`TodayScreen.tsx:318-324`). Prayer times exist only as **optional cue anchors, off by default**: `engine/anchors.ts` (the `adhan` library, Umm al-Qura method, default location Makkah) and the Settings switch «اربطي العادات بأوقات الصلاة» (`SettingsScreen.tsx:252`). DOC: there is no UI to change the coordinates. |
| On-device profiles with username + password lock | FOUND (optional) | `src/domain/vault/vault.ts` ("Profiles + app lock, all on this device. A 'profile' = own username, own password, own recovery…"), `vault/credentials.ts`, and the UI in `src/ui/lock/*` (`ProfilePicker.tsx`, `UnlockScreen.tsx`, `RecoveryCodeStep.tsx`). |
| Local-only data, no server | FOUND | IndexedDB via Dexie (`src/domain/storage.ts`). DOC: "No network code" (`04` §1). The only runtime dependencies are React, React Router, Dexie, Framer Motion, `adhan` and fonts (`package.json`), and none of them is a network client. |
| Masculine / feminine address choice | **NOT FOUND** | No setting exists for it. The copy is feminine-only by decision (Vision §4: "friendly Saudi dialect, feminine address"). The one "feminine" hit in code is grammatical noun gender in `ChangeLogScreen.tsx:23`. |
| Rules engine separated from UI, with tests | FOUND · RAN | `src/domain/` has **0 React imports** (grep), and the README says the domain has "no React, no UI imports". 17 engine files in `src/domain/engine/`. See §4 for the test run. |
| AI assistant in the design only (not working) | **NOT FOUND in the repo** | There is no assistant or LLM code in either branch, and the design docs and the 31 `design/artboards/*.dc.html` on `main` contain nothing about one. If it exists, it is in the external Claude Design canvas «Wejdan Life OS — Redesign» (named in `docs/handoff/09_ASSETS_AND_RESOURCES.md:136`), which I could not open. Wejdan has to confirm it. |
| Sparks / momentum motivation layer | FOUND | `engine/sparks.ts` (minimum 1 / normal 2 / bonus 3, comeback ×2, daily cap 20 per DOC) and `engine/momentum.ts` (EMA momentum + optional flexible streak); `tests/domain/sparksRecovery.test.ts`, `strengthMomentum.test.ts`. |

**Summary:** the code is the **"Wejdan Life OS" personal app**. Several briefed decisions (the Ittisaq name, the app being for everyone, 4 tabs, Today split by prayer-time day parts, a masculine/feminine address choice, an AI assistant) are **not in the code**. They are either a later redesign or plans. The case study has to label them that way.

---

## 4. Stack and architecture

- **Stack (CODE, `package.json`)**: React 18.3, TypeScript 5.6, Vite 5.4, `vite-plugin-pwa` 0.21 (installable, works offline), React Router 6 (HashRouter), Dexie 4 (IndexedDB), Framer Motion 11, `adhan` 4.4.3 (offline prayer times), self-hosted IBM Plex Sans Arabic + El Messiri. Tests: Vitest 2, Testing Library, jsdom, fake-indexeddb, `ical.js`; Playwright scripts are run by hand.
- **Layers (CODE)**:
  - `src/domain/`: no framework code. Models and JSON codecs (`models.ts`), the engines (`engine/`: dayPlanner, whyToday, anchors, capacityGuard, momentum, sparks, habitStrength, recovery, dues, reminders, experiments, insights, reviewInsights, celebrations, vocabSrs, freshStart, history), the store facade (`store.ts`, 1,766 lines), the repository (`storage.ts`) and the vault (`vault/`).
  - `src/ui/`: screens per tab, the shared kit (`components/`), tokens (`styles/tokens.css`) and the lock UI.
  - `src/pwa/`: the service worker, the update prompt and cleanup of the old Flutter app.
- **How the rules engine works (CODE + test names)**: `suggestDay` returns every candidate as a suggestion with a `fit` reason (`overCap`, `overBudget`, `redRest`) and a bilingual why-line. Nothing is hidden or moved without the user. The test suite pins the rules:
  - caps of ≤3 core, ≤2 maintain and exactly 1 joy item;
  - a time budget × 0.7;
  - energy modes (green / yellow / red): yellow allows at most 2 core items with the rest at minimum; red gives ≤3 minimum essentials plus 1 joy item plus a help link;
  - the minimum version is the default "done" bar;
  - determinism ("same input → identical plan JSON").

  `capacityGuard.ts` caps the life map (3 grow areas, 5 maintain areas, 2 active projects).
- **Tests (RAN today, Node 22.23.5)**: `npm ci` then `npx vitest run` gave **77 files, 849 tests passed, 0 failed** (141 s). `npx tsc --noEmit -p tsconfig.app.json` exited 0. The `dayPlanner.test.ts` file alone has 36 tests. I did not run the build, the e2e scripts or the privacy scan. DOC (`18_REMAINING_BACKLOG.md`, LOS-044) says the hand-run e2e scripts currently fail at onboarding. There is no lint script (LOS-037).

---

## 5. Feature inventory (React app, `react-app` branch)

| Feature | Status | Evidence |
|---|---|---|
| Today: energy check (قليلة / متوسطة / زينة), suggestion list, one-tap «أضيفيه», hero next step, «بعدين» sheet, quick add | IMPLEMENTED | `ui/screens/today/TodayScreen.tsx`, `TodayEnergy.tsx`, `LaterSheet.tsx`, `QuickAddSheet.tsx`; screenshot `10-today-light.png` |
| «ليش اليوم؟» item detail (reason, evidence, size) | IMPLEMENTED | `ItemDetailScreen.tsx` |
| Morning brief («ابدئي يومك» / «أرتّبه بنفسي») and evening close | IMPLEMENTED | `MorningBriefScreen.tsx`, `EveningScreen.tsx`; `12-brief-*.png` |
| Calm-day mode with a visible help link | IMPLEMENTED | `CalmDayScreen.tsx`, `TodayScreen.tsx:402` |
| Focus session | IMPLEMENTED | `FocusScreen.tsx`; `72-focus-free-session-light.png` |
| Habits + flower garden (16 flower kinds × 5 growth stages) | IMPLEMENTED | `ui/components/flowers/drawings.json`, `habits/GardenScreen.tsx`; `22-garden-*.png` |
| Habit studio wizard, routine player (AM/PM) | IMPLEMENTED | `HabitStudioWizard.tsx`, `RoutinePlayerScreen.tsx` |
| Path: projects with a next step, plus learning-goal and driving-practice trackers | IMPLEMENTED | `ui/screens/path/*`; `30-path-*.png` |
| Joy, rewards, joy map, celebrations | IMPLEMENTED | `ui/screens/joy/*`; `40-joy-*.png` |
| Money (payday cycle, envelopes, dues) | IMPLEMENTED | `MoneyScreen.tsx`, `MoneyEnvelopes.tsx`, `engine/dues.ts`; `52-money-*.png` |
| Notes and decisions, Arabic-aware global search, change log with restore, source-file import review | IMPLEMENTED | `ui/screens/notes/*`, `ui/screens/sources/*`, `domain/features/*` |
| Weekly review (6 neutral questions), insights | IMPLEMENTED (insights screen has no direct UI test, DOC) | `WeeklyReviewScreen.tsx`, `InsightsScreen.tsx` |
| Sparks, momentum, optional flexible streak | IMPLEMENTED | §3 |
| In-app reminders (only while the app is open) + `.ics` calendar export | IMPLEMENTED | `inAppReminders.ts`, `ics.ts`, `reminders/*`; `82-*.png`, `83-*.png` |
| App lock: multiple profiles, username + password, recovery code, auto-lock, encrypted backup | IMPLEMENTED (optional) | `domain/vault/*`, `ui/lock/*`; `80-*.png`, `81-*.png` |
| JSON export / import with preview and automatic pre-import backup (last 5) | IMPLEMENTED | `storage.ts`, `SettingsScreen.tsx` |
| Migration of data from the old Flutter app | IMPLEMENTED | `domain/migration/flutterHive.ts`, `LegacyMigrationSheet.tsx` |
| Light + dark themes, reduced motion | IMPLEMENTED | `ui/shell/theme.tsx`, `ui/motion.ts` |
| Prayer-time cue anchors | IMPLEMENTED, off by default; location not editable (DOC) | `engine/anchors.ts`, `SettingsScreen.tsx:252` |
| Habit-strength questionnaire, automatic recovery prompt, fresh-start offer, N-of-1 experiments | PARTIAL: domain logic exists with **0 UI callers** (DOC `04` §2) | `engine/habitStrength.ts`, `recovery.ts`, `freshStart.ts`, `experiments.ts` |
| English UI | NOT PRESENT: the engine has `en` strings, but there is no language switch (DOC) | `whyToday.ts` |
| Optional sensitive module | Data model and toggle only, off by default, no recording UI (DOC) | `Settings.cycleModule` |
| AI assistant | **NOT IN REPO** (see §3) | — |
| Ittisaq name, 4 tabs (Today · Path · Interests · Account), Today split by prayer-time day parts, masculine/feminine address, app for everyone | **PLANNED / not in code** | §3 |

---

## 6. Privacy model

| Data | Where | Encrypted? |
|---|---|---|
| All app records (plan, habits, notes, money and the rest) | IndexedDB (Dexie, DB `wejdan_life_os` or one DB per profile) | Only when the optional lock is on: AES-GCM-256 per record, a random IV, the row address as AAD, and one data key wrapped by PBKDF2-SHA256 (310,000 iterations) from the password and from a 16-character recovery code (CODE `vault/crypto.ts`; DOC `17_SECURITY_AND_LIMITATIONS.md` §2) |
| Profile registry: display name, username, avatar, salts, wrapped keys | `localStorage` `wejdan.vault.v1` + a header row in each DB | No (by design) |
| Device conveniences (recent searches, drafts, theme, reminder memory) | `localStorage` `wejdan.*` | No; wiped on manual lock and on profile switch |
| Personal action library (imported by the user, never in the repo) | Encrypted DB when the lock is on; `localStorage` when it is off | Depends on the lock |
| Service-worker cache | Cache Storage | Static assets and the neutral library only (DOC: an e2e test checks that no cache entry contains the password, code or username) |

- There is **no server, account, analytics or sync**. The repo calls the lock "a local privacy barrier for a shared or borrowed device … not an authentication system" (DOC `17` §1).
- Honest limits the repo documents itself: the plain pre-lock DB stays until the first real unlock on a later launch (LOS-032), and small crash windows exist (LOS-040/042/043). Undo lasts 10 s and is kept in memory only.
- `npm run privacy:scan` exists (`scripts/privacy-scan.mjs`).
- **Repo exposure, reported by the repo's own doc and NOT verified by me:** `17_SECURITY_AND_LIMITATIONS.md` §7 says the public default branch `main` "still contains the old Flutter code and personal data" and "two live access tokens" (owner actions LOS-030 rotate, LOS-031 history cleanup). I did not open or search for them. Wejdan should confirm and resolve this **before the portfolio links to the repo**. Linking to the repo root opens `main`.

---

## 7. UX details worth showcasing (all in code)

1. **Suggestion mode.** The plan proposes and she decides: «اقتراحات — أنتِ تختارين», with «+ أضيفيه» on every row and «يومك فاضي للحين … ما ينضاف شي ليومك إلا لما تختارينه» on an empty day (screenshot `10-today-light.png`).
2. **Explainability.** Every suggested item carries a «ليش اليوم؟» reason produced by the rules engine (§3).
3. **Energy-aware planning.** Three energy states change how many items are offered and how big they are; the "minimum version is enough" rule (`dayPlanner.test.ts` "Energy modes").
4. **No-guilt language.** Habits "rest" instead of failing, the streak is flexible and optional, the weekly review asks neutral questions, and the calm day links to help.
5. **Honest copy.** The reminders screen says reminders appear only while the app is open and points to the calendar export for phone alerts (`RemindersScreen.tsx:104`).
6. **Growth metaphor.** One flower per life area, growing through 5 stages with habit strength.
7. **Privacy as a feature.** Local-only data, an optional lock with profiles, a recovery code and encrypted backup.
8. **Arabic-first craft.** Saudi dialect copy with no formal-Arabic phrasing (DOC grep audit), a bidi component (`ui/components/Bidi.tsx`), and Arabic-normalising search.

---

## 8. Visual assets in the repo (`react-app`)

| Asset | Path | Size |
|---|---|---|
| 29 app screenshots, neutral `test` data, light (+ dark for 12 screens) | `docs/handoff/screenshots/*.png` (onboarding, today, brief, habits, habit-detail, garden, path, joy, me, money, settings, notes, quick-add, focus, lock-unlock, profile-picker, reminder-banner, ics-ready) | 390 × 844 each |
| W mark SVGs | `public/brand/w-ink.svg`, `w-white.svg` | viewBox 227 × 205 |
| App icons | `public/icons/icon-192/512.png`, `maskable-192/512.png`, `public/apple-touch-icon.png` | 192, 512, 180 |
| iOS splash screens (light/dark, 11 device sizes) | `public/splash/splash-*-{light,dark}.png` | 750×1334 … 1320×2868 |
| Flower drawings (vector data) | `src/ui/components/flowers/drawings.json` | 16 kinds × 5 stages |
| Old Flutter design artboards (HTML) | `main`: `design/artboards/*.dc.html` (31 files) | n/a |

**Still needed:** retina (2× or 3×) captures, since the existing ones are 1×; the «ليش اليوم؟» detail screen; the energy-state change (قليلة vs زينة on the same day); the onboarding life map; weekly review; a short screen recording of accept → why → done; and before/after images of the Flutter version versus the React version if Wejdan wants a process story. All must be captured with `test` data, and only after the live site is fixed or from a local build.

---

## 9. Metrics

No usage, user or outcome metrics exist in the repo. Only engineering facts are available: 849 passing tests in 77 files (RAN); 132 neutral library entries (DOC); a precache of 155 entries ≈ 2.4 MB (DOC); first load on slow 4G ≈ 4 s against a 3 s target (DOC, LOS-016). Do not present these as user impact.

---

## 10. Gaps only Wejdan can answer

1. **Her role.** The commits are authored by `Claude` (AI agents). Which parts did she do: product decisions, UX, copy review, design boards in Claude Design, QA? The case study depends on this answer.
2. **Ittisaq.** Is it a redesign that has not been built yet (4 tabs, app for everyone, masculine/feminine address, Today split by prayer-time day parts, an AI assistant)? Where are those designs (Claude Design canvas, Figma), and can they be exported?
3. Should the case study show the shipped **"Wejdan Life OS"** app, the planned **Ittisaq** redesign, or both, clearly labelled?
4. Will she fix the live URL (rebuild with base `/ittisaq/`)? Until then there is no live demo.
5. The repo-exposure items in §6: are the tokens rotated and the old `main` cleaned? Until then, should the portfolio link to the repo at all?
6. Did any real use or testing happen (her own daily use, friends)? Is there any quote or observation she can share without private data?
7. The research behind the action library: `main` has a `docs/research/*` folder with source verification. Can it be shown as process evidence?

---

## 11. Suggested case-study angle (SUGGESTION)

**"A planner that explains itself."** Pitch Ittisaq as a calm, Arabic-first, private life system whose central UX idea is that the plan only suggests. A deterministic rules engine builds a realistic day from a few inputs (energy, life map, time), gives every item a plain-Arabic reason, and leaves every choice to the user, with no guilt mechanics and no server. The evidence supports this angle: suggestion mode, the why-lines, energy modes, and an engine kept separate from the UI with 849 passing tests. Present the planned redesign as **"next: Ittisaq for everyone"**, clearly marked as not yet built.

**Interactive presentation idea (SUGGESTION):** an in-page demo: "Answer 3 questions, then watch the day get built." Visitors pick an energy level (قليلة / متوسطة / زينة), mark two or three life areas as grow / maintain / rest, and set available time. A small, simplified port of the documented rules then builds a day on screen: caps of ≤3 core, ≤2 maintain and 1 joy item; minimum versions on low energy; overflow moved to «بعدين». Each card shows its «ليش؟» reason, and every card can be removed, to demonstrate that the user stays in control. Use only neutral sample items. Label it "simplified illustration of the app's rules" unless the real `src/domain` engine is bundled.
