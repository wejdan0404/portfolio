# Content Audit — Case-Study Truthfulness and Evidence

Role: A14 project-evidence-editor · Branch: `feature/redesign-v2` · Date: 2026-11-21
Scope: `src/content/case-studies/*.json` (11 files), `src/content.config.ts`, `public/img/projects/manifest.json`, `public/img/projects/screens.json`, and the files actually present under `public/img/projects/`.
Method: every field read directly; images checked on disk (existence, pixel size, md5). Nothing below is inferred beyond what the files say. Quotes are verbatim field values.

---

## 0. Cross-cutting findings

| # | Finding | Evidence |
|---|---|---|
| X1 | **No case study has a `role` field.** The schema allows `role` (bilingual, optional), and its comment says public copy "intentionally avoids personal role, teammate names, and team size". Yet three files make individual-contribution claims in evidence labels (Arcadea "screens I designed and built", VUI "set in my ASR section"). Contribution is therefore asserted in passing but never stated. | `content.config.ts` comment; arcadea/vui evidence |
| X2 | **"Team of N" is never stated anywhere.** The rule is "use team of N" instead of names; currently there is neither names nor N. Arcadea and VUI mention "the team" with no size. | all files |
| X3 | **No teammate/supervisor names appear in visible copy** in any file. Names only appear inside `flags.ownerDecisions` notes (internal) — WRAF notes "Supervisors' names appear across four courses — kept out"; Rafiq notes fictional sample names on the dashboard screenshot ("Fatima A.", "Ibrahim K.", "Aisha M."). Rafiq and Arcadea list `"supervisor_or_instructor_name"` under `contentRequired` — this **contradicts the no-names rule** and should be removed. | flags |
| X4 | **Surname "Almalki / المالكي" does not appear in any case-study file.** It does appear site-wide outside this scope: `src/components/sections/Hero.astro:14-15`, `src/components/brand/Logo.astro:26`, `src/pages/[locale]/index.astro:25-26`, `src/lib/strings.ts:7,9,10,150`, `src/pages/index.astro:18`. All violate the "public name is just Wejdan/وجدان" rule. | grep |
| X5 | **`year` is missing on all 5 flagship files and petcare** (mishkat, rafiq, arcadea, wraf, vui, petcare). Present only on flynas (2024), nusuk (2024), mental-health (2024), smart-farm (2024), fairmont (2025). | files |
| X6 | **No file has `context`, `tagline`, `hero`, `methods`, `quotes`, `openItems`, or `sourceNote` consistently.** Flagships have no `context`/`methods`; core/early ones have no `flags`. The two halves of the collection were written to different templates. | files |
| X7 | **Evidence provenance**: flagship + petcare entries carry `_sources: "facts.md …"`. No `facts.md` exists in the repo or on disk in this session, and `_sources` is not rendered (`ProjectView.astro` renders `n` but not `_sources`; the schema's `source` field is unused). The five core/early files (flynas, nusuk, mental-health, fairmont, smart-farm) have **no source reference at all**. | grep; `ProjectView.astro:446` |
| X8 | **`n` (sample size) is used on only 5 entries** (Mishkat ×2, Arcadea ×2… see below). WRAF writes n=7 into labels but not into `n`. | files |
| X9 | **Ordering collision drops two flagships from the homepage.** `SelectedWork.astro` takes the first 5 non-early entries by `order`. Orders: mishkat 1, arcadea 2, **nusuk 2**, rafiq 3, **mental-health 3**, wraf 4, vui 5. Result: Mishkat, Arcadea, Nusuk, Mental Health, Rafiq — **WRAF and VUI (both tier `flagship`) are not shown**, while two `core` cases are. | `SelectedWork.astro:15-26` |
| X10 | **Status vocabulary is only partly honest.** `status: "tested"` is set on cases whose "test" is an expert/tool audit, not user testing (nusuk, mental-health, fairmont), and on flynas where the only number is a survey. | files |
| X11 | **Mixed Arabic register.** Many `ar` fields use Gulf colloquial ("ما يحتاجون", "يصير", "مو", "عشان", "ممكن يبان") while flagship evidence labels use MSA. Not a truth issue, but inconsistent with a professional portfolio voice. | problem/closing fields |

---

## 1. Mishkat — مِشكاة

- **Tier / status / order**: flagship / `tested` / 1
- **Category (from copy)**: Arabic mental-wellness mobile app, HCI case. `sub.en`: "Arabic mental wellness support for gifted students."
- **Year**: missing. **Role**: missing. **Team**: not stated.
- **Numbers claimed**
  | Value | Label | n | Method/source in file |
  |---|---|---|---|
  | "68 → 92%" | "Task completion, GP1 comparative test" | 6 | `_sources: facts.md F71` — method "comparative test" named; what changed between 68 and 92 (two versions? two conditions?) **not stated** |
  | "287" | "Validated survey responses" | — | facts.md F20; "validated" criterion not explained |
  | "6 / 6" | "Scenarios completed without intervention (GP2 test)" | 6 | F81, F85 |
  | "15 / 15" | "Functional tests passed after two fixes" | — | F80 |
  | callout | "No SUS score published" | — | Honest disclosure — good |
- **Tested/planned**: tested, and the evidence supports it (two rounds with n=6 each).
- **Names / surname**: none.
- **Images**: `images[]` journey-map, persona-sarah, storyboard-3-engagement; `posterScreens` breathe-inspire, mood-match-color, activities, mood-find-smile — **all 7 exist**, dimensions match manifest.
- **Missing bilingual fields**: none in present fields. Missing `year`, `context`, `methods`, `role`.
- **Inflation risk**
  - `closing.en`: "an implemented mobile experience" / `ar`: "تجربة موبايل قابلة للاستخدام" — but `flags.contentRequired` lists `"running_app_screens"` and `"demo_links_verified"`, and all poster screens are Figma node exports (`figma_node` in manifest). The "implemented" claim is not evidenced in the repo. Keep only if demo links are verified.
  - Poster alt "Activities · fineness" / "الأنشطة · اللطف" — "fineness" looks like a mistranslation (likely "kindness"); check against the screen.
  - `persona-sarah` — persona named "Sarah" is a fictional persona, fine, but confirm it is labelled as a persona in the caption.
  - Storyboard frame shows "Request Support via Sehhaty" (owner decision) — implies a government-service integration that does not exist; caption it as a proposal.

## 2. Rafiq — رفيق

- **Tier / status / order**: flagship / `planned` / 3
- **Category**: safety interaction system (bracelet + leader app) for Hajj/Umrah group separation.
- **Year / role / team**: all missing.
- **Numbers claimed**
  | Value | Label | Note |
  |---|---|---|
  | callout | "Evaluation planned — no completed test results claimed" — "5–7 proxy participants, 7 tasks and 6 stress conditions. No participants were recruited and no sessions were run." | Honest |
  | "4" | "States, each with two independent sensing signals…" | Design spec count, not a result |
  | "6" | "Coordinating actors…" | Design spec count |
  | "11" | "Risks, each with a mitigation and a trust mechanism" | Design spec count |
  | callout | "An informal scenario review surfaced four failures: arrows fail above 5 persons/m²…" | **"5 persons/m²" has no cited source in the copy**; "informal scenario review" — who/how many is unknown (`contentRequired: informal_scenario_review_who_how_many_method`) |
- **Risk**: the three counts (4 / 6 / 11) are styled `kind: "metric"`, which visually reads like measured results. They are spec counts. Recommend `kind: "callout"` or a "design spec" label.
- **Tested/planned**: correctly `planned`.
- **Names**: dashboard sample data contains fictional names ("Al-Fajr Group", "Fatima A.", "Ibrahim K.", "Aisha M.") per ownerDecisions. Fictional, acceptable if captioned "sample data". `contentRequired` asks for `"supervisor_or_instructor_name"` — remove (conflicts with no-names rule).
- **Images**: all referenced exist (four-states, state-model-journey-map, leader-dashboard, leader-pilgrim-detail, pilgrim-today, map, emergency). Unused but present: welcome, choose-role.
  - **Manifest defect**: `leader-dashboard.webp` is listed twice in `manifest.json` — once as `support` 503×956 and once as `screen` 402×874. The file on disk is **402×874**. The 503×956 dashboard image (matching leader-pilgrim-detail's size) was likely overwritten by the screen export. `images[]` uses it as a "detail" — and `posterScreens` uses the same file, so the dashboard is shown twice.
- **Inflation risk**: `sub.en` "A safety interaction system" — fine for a concept; make sure no copy calls it deployed. Privacy claims ("data auto-deleted 30 days after the season") are design intent, should read "designed to".

## 3. Arcadea

- **Tier / status / order**: flagship / `tested` / 2
- **Category**: personal game-backlog mobile app, Figma → Flutter.
- **Title**: `ar` = "Arcadea" (Latin brand name kept; acceptable). Year/role/team: missing.
- **Numbers claimed**
  | Value | Label | n | Note |
  |---|---|---|---|
  | "100%" | "Task completion, 10 tasks" | 5 | — |
  | "79.5" | "Mean SUS score (CI 73.5–85.5, computed)" | 5 | **CI on n=5 is statistically fragile**; "computed" means the portfolio computed it, not the original report. Recommend dropping the CI or labelling it "indicative". |
  | "6" | "Usability issues (severity 1–2 on Nielsen's 0–4 scale; none blocking)" | — | — |
  | "3 / 6" | "Issues on screens I designed and built (Sign Up, Profile, empty search)" | — | **Only individual-contribution claim in the file**; no role field backs it. Good honesty (owns the issues), but needs a role statement. |
  | quote | P5: "The colors used for each status make it easy…" | — | Anonymised — fine |
  | callout | "Informal remote/home setting … Debug build on an Android emulator … observed errors 'when possible'" | — | Honest limitation |
- **Tested**: yes, n=5, informal remote setting. Evidence level: moderate.
- **Names**: none visible. `contentRequired` includes `"supervisor_or_instructor_name"` — remove.
- **Images**: auth-flow, library-states, statistics, components, library-all, detail-silent-hill, stats, welcome — **all exist**. Present but unused: detail-ff7, profile. `statistics.webp` and `stats.webp` are different files (different md5), both 402×874 — two near-identical stats views; keep one.
- **Inflation / IP risk**: screens show commercial game titles ("Silent Hill 2", "Final Fantasy VII Remake"), presumably with cover art. Not a truth issue, but a third-party IP issue for a public portfolio; caption as sample data.
- `closing`: "move from Figma prototype to Flutter implementation" — supported by "Debug build on an Android emulator". OK. ownerDecisions note a known footer-padding glitch on Sign Up/Log in — auth-flow is the **cover** image; re-export before featuring.

## 4. WRAF — وراف

- **Tier / status / order**: flagship / `tested` / 4
- **Category**: bilingual tea-community product, across three courses (persuasive UX, prototyping, design system).
- **Title inconsistency**: `title.ar` "وراف" vs `approach.ar` "ورف" — two spellings. `title.en` "WRAF" vs `approach.en` "Wraf".
- **Year / role / team**: missing.
- **Numbers claimed**
  | Value | Label | Note |
  |---|---|---|
  | "7" | "Moderated participants, in-person, in their own environments" | n not in `n` field |
  | "4 / 7" | "Participant records noted a navigation problem" | — |
  | "2 / 7" | "Found the community '+' add-post icon unclear" | — |
  | "5 / 7" | "Search-task records noted no issue" | — |
  | quote | P2 "Got a bit lost because the footer is not fixed…" | — |
  | callout | fixes "…The documents do not record whether any were made." | Honest |
  - Report's "83.3% success figure is excluded … does not reconcile with 7 participants" — correct call (83.3% = 5/6, not x/7).
- **Tested**: yes (n=7 moderated). No post-test iteration documented.
- **Names**: none visible. Supervisor names exist in sources (ownerDecisions) — correctly excluded.
- **Images — contradiction**: `images: []` and ownerDecisions says **"No screens survive in the sources at any fidelity level — cover rendered as a brand composition"**, but `posterScreens` references four WRAF screens (recipe-butterfly-pea, tea-store, product-blackcurrant, recipes-grid) that **exist on disk** with Figma node IDs. Either the screens were rebuilt later (then the ownerDecision is stale) or they are new recreations (then they must be labelled "rebuilt for portfolio", not presented as the tested artefact). This must be resolved before featuring.
- **Inflation risk**: `sub.en` "explored through three design lenses" — fine. `closing` "one product idea can mature" — fine.

## 5. Drive-thru voice assistant — مساعد صوتي لخدمة السيارات (slug `vui`)

- **Tier / status / order**: flagship / `planned` / 5
- **Category**: voice UI / conversation design.
- **Year / role / team**: missing.
- **Numbers claimed**
  | Value | Label | Note |
  |---|---|---|
  | callout | "Evaluation planned — … The report records no sessions, participants, observations or data." | Honest |
  | "90%" | "A target in the test plan — not a measured result" | Styled `kind: "metric"` — a big "90%" will be read as a result regardless of the label. **Change to callout or remove.** |
  | "1.5 / 10 / 7 s" | "…timeouts set in my ASR section" | Design parameter; "my ASR section" = individual contribution claim, no role field |
  | callouts | barge-in, unclear vs invalid, "Academic concept — not affiliated with McDonald's" | Disclaimer good |
- **Planned**: correctly marked.
- **Names**: none.
- **Images**: flow-full, recovery-unclear, asr-timeouts — all exist. `closing` says "best shown without extra visuals" while 3 images are attached — minor tension.
- **Open issue**: ownerDecisions — source has "9 logged internal inconsistencies (… Arabic support vs English-only scripts, … price totals that do not add up)". `approach` does not mention Arabic, good; ensure no copy claims bilingual voice support.
- **Missing**: `sub` is thin ("A drive-thru voice ordering scenario.").

## 6. Flynas Ticket Reservation Redesign — إعادة تصميم حجز تذاكر Flynas

- **Tier / status / order**: early / `tested` / 10 · **Year**: 2024
- **Category**: flight-booking web redesign.
- **Numbers**: "42" — "Survey responses informing the redesign". **No source, no method, no `n`, no flags.**
- **Status `tested` is weakly supported**: `approach` says "survey input, user testing, personas, IA…" but no test result, participant count or finding is given. Either add test evidence or set `status: "early"`.
- **Inflation risk**: `approach.en` lists 7 methods ("survey input, user testing, personas, information architecture, wireframing, prototyping, and iteration") and claims it will "reduce extra clicks, and improve visual hierarchy" — outcomes with no before/after evidence. Rephrase as goals.
- **Brand/IP**: uses the real airline name "Flynas" in the title with no "academic concept / not affiliated" disclaimer (VUI has one; this should too).
- **Names**: none. **Images**: `images: []`, `coverTreatment: "brand"`; no flynas folder exists.
- **Missing**: `sub.ar` "Redesign مركز لمسار حجز التذاكر" — English word inside Arabic sentence; no `flags`, no `role`.

## 7. Nusuk Accessibility Audit — تدقيق إمكانية الوصول لموقع Nusuk

- **Tier / status / order**: core / `tested` / 2 (collides with Arcadea) · **Year**: 2024
- **Category**: accessibility audit (tool-based).
- **Numbers**: "85" low-contrast (WAVE), "30" empty buttons (WAVE), "32" missing field labels (Silktide). **No date of scan, no page scope (which URLs), no source/report reference, no flags.** Automated-tool counts on a live government site change over time; must be dated ("as scanned in 2024").
- **Status**: `tested` means "tool-audited" here, not user-tested. Recommend a distinct label (e.g. "audit") or wording in the card.
- **Inflation risk**: `methods` lists "WCAG 2.2 AA recommendations" while `context` calls the site "high-impact"; fine. `closing` "become concrete design and front-end decisions" — no evidence any were implemented; it is a recommendations deliverable. Also `ar` title uses Latin "Nusuk" inside Arabic — use "نُسك".
- **Brand/IP**: real Saudi government platform named; add "independent academic audit — not commissioned by or affiliated with Nusuk".
- **Names / images**: none / none (`images: []`).

## 8. Fairmont Cooperative Training — التدريب التعاوني في Fairmont

- **Tier / status / order**: early / `tested` / 11 · **Year**: 2025
- **Category**: co-op training / applied CX (only real work-experience entry).
- **Numbers**: callout "5 page groups" (Home, Rooms, Offers, Dine, Location & Contact) — scope, not result.
- **Gaps**: no role, no duration, no which property (Fairmont has many hotels), no source, no flags. `approach` names "TrustYou review analysis, LQA standards, Nielsen heuristic evaluation, WCAG review" — none has a finding attached.
- **Confidentiality risk**: TrustYou review data and LQA standards are typically internal to the hotel; confirm Wejdan is allowed to publish this work at all.
- **Inflation risk**: none overt, but `closing` "This belongs in the experience section" is an internal note written as public copy — it should not render on the site.
- **Names / images**: none / none.

## 9. Mental Health Platforms Evaluation — تقييم منصات الصحة النفسية

- **Tier / status / order**: core / `tested` / 3 (collides with Rafiq) · **Year**: 2024
- **Category**: comparative heuristic evaluation of Labayh, Tetamman, Estenarh booking flows.
- **Numbers**: callouts "3 platforms", "Severity 3-4", "Nielsen heuristics". **No count of issues, no number of evaluators, no source.**
- **Status**: expert review, not user testing; `tested` overstates.
- **Inflation risk**: `closing.en` "This is a strong evaluation case" — self-praise in public copy; remove. Platform names in `ar` are Latin — use "لبيه" / "طمّن" / "استنارة" if those are the official Arabic names (verify).
- **Disclaimer**: three real companies named and criticised (severity 3–4) — add "independent academic evaluation, [date]".
- **Names / images**: none / none.

## 10. Pet Care

- **Tier / status / order**: early / `early` / 6 · **Year**: missing
- **Title**: `ar` = "Pet Care" (no Arabic title).
- **Numbers**: "1 W5H + 1 map + 4 + 4" (artefact counts) styled as metric — unreadable as a stat; make it a callout or list.
- Evidence is admirably honest ("Phase 1 only — no evaluation recorded", "Scope mismatch", "No inclusion decision visible").
- **Contradiction**: `approach.en` claims "The project documents inclusive design decisions, semantic structure, navigation landmarks, and ARIA labeling", and `closing` says "especially through structure and ARIA documentation" — but the evidence callout says "Phase 1 names no accessibility requirement or user group beyond pet owners" ("No inclusion decision visible"). approach/closing over-claim relative to the file's own evidence.
- **Names / images**: none / `images: []`; `manifest.json` has `"petcare": []`, no folder.
- Recommendation in its own ownerDecisions: early/explorations only. Agree. The internal critical callouts ("Scope mismatch to flag") read as reviewer notes and should not render publicly as-is.

## 11. Smart Farm SRS — توثيق متطلبات Smart Farm

- **Tier / status / order**: early / `planned` / 9 · **Year**: 2024
- **Category**: requirements specification (document only).
- **Numbers**: none (`evidence: []`).
- **Status**: `planned` is odd — an SRS is a completed document, not a planned test; `early` fits better.
- **Gaps**: no role, team, source, flags, images. `title.ar` mixes Latin.
- **Inflation risk**: low. `closing` "shows product thinking" — acceptable.

---

## 12. Image inventory summary

| Project | Referenced | Exist | Missing | Present but unused |
|---|---|---|---|---|
| mishkat | 7 | 7 | 0 | 0 |
| rafiq | 7 unique (leader-dashboard used twice) | 7 | 0 | welcome, choose-role |
| arcadea | 8 | 8 | 0 | detail-ff7, profile |
| wraf | 4 (posterScreens) | 4 | 0 | — (conflicts with "no screens survive") |
| vui | 3 | 3 | 0 | — |
| flynas, nusuk, fairmont, mental-health, smart-farm, petcare | 0 | — | — | no folders |

No referenced image is missing. Defect: `manifest.json` rafiq `leader-dashboard.webp` declared 503×956 (support) but file is 402×874.

---

## 13. Recommended Featured set (4)

1. **Mishkat** — strongest evidence: two test rounds (n=6 each), 287-response survey, 68→92% with honest "no SUS published"; full HCI arc. *Condition*: drop or verify "implemented" claim.
2. **Arcadea** — only case with SUS (79.5, n=5), completed tasks, owned issues, and a Figma→Flutter build. *Condition*: drop CI, re-export cover, add role line.
3. **Rafiq** — best safety-UX/system-thinking piece, honestly labelled `planned`; distinctive Saudi context. *Condition*: restyle spec counts as non-metrics; source or remove "5 persons/m²".
4. **WRAF** — real moderated test (n=7) with specific findings and quotes. *Condition*: resolve the screens contradiction first; if unresolved, demote and feature **VUI** instead (honest planned conversation-design case, but weaker as a featured card because it has no results).

Not featured: Nusuk and Mental Health (good supporting audit cases, but unsourced tool/expert counts and no user testing); Flynas, Fairmont, Pet Care, Smart Farm (thin evidence).

---

## 14. Concrete fixes (priority order)

1. **Remove surname** from `Hero.astro:14-15`, `Logo.astro:26`, `pages/[locale]/index.astro:25-26`, `lib/strings.ts:7,9,10,150`, `pages/index.astro:18` → "Wejdan" / "وجدان".
2. **Fix order collisions** so the intended flagships render: e.g. mishkat 1, arcadea 2, rafiq 3, wraf 4, vui 5, nusuk 6, mental-health 7 (or filter featured by `tier === "flagship"`).
3. **Resolve WRAF screens contradiction** (`posterScreens` vs ownerDecision "No screens survive"); label as rebuilt if they are recreations.
4. **Remove `"supervisor_or_instructor_name"`** from `flags.contentRequired` in rafiq and arcadea.
5. **Add `role` + "team of N"** (from Wejdan, not invented) to every file; at minimum Arcadea and VUI, which already say "I designed and built" / "my ASR section".
6. **Add `year`** to mishkat, rafiq, arcadea, wraf, vui, petcare (from Wejdan).
7. **Demote spec counts from `kind: "metric"`**: VUI "90%" target, Rafiq "4"/"6"/"11", Pet Care "1 W5H + 1 map + 4 + 4".
8. **Arcadea**: remove "(CI 73.5–85.5, computed)" or label "indicative, n=5".
9. **Mishkat**: state what the 68% and 92% conditions were; keep "implemented mobile experience" only if demo links verified; fix "fineness" alt text.
10. **Status honesty**: set flynas and smart-farm to `early`; add an "audit/expert review" distinction for nusuk, mental-health, fairmont (schema enum or visible label).
11. **Sourcing for core/early numbers**: add `source` (report name + date) for Nusuk 85/30/32 and Flynas 42; date the Nusuk scan.
12. **Affiliation disclaimers** for real brands: Flynas, Nusuk, Labayh/Tetamman/Estenarh, Fairmont (and confirm publication permission for Fairmont internal data).
13. **Remove internal/self-praise copy** from public `closing` fields: mental-health "This is a strong evaluation case", fairmont "This belongs in the experience section", flynas "This case is best used to show…", vui "best shown without extra visuals", petcare reviewer-style callouts.
14. **Pet Care**: align `approach`/`closing` ("documents … ARIA labeling") with its own evidence ("No inclusion decision visible"); add an Arabic title.
15. **WRAF**: unify name spelling (وراف vs ورف; WRAF vs Wraf); put 7 into `n`.
16. **Rafiq manifest**: fix the duplicate `leader-dashboard.webp` entry (503×956 vs actual 402×874); restore the original support image if it existed; avoid showing the dashboard twice.
17. **Render provenance**: move `_sources` to the schema's `source` field, or document that `facts.md` lives outside the repo (it is not present in this session).
18. **Arabic**: use Arabic names for Nusuk (نُسك) and Smart Farm; harmonise colloquial `ar` fields to MSA.
