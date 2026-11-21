# PROJECT PRESENTATIONS — the four sheets (2026-11-21)

Owner: A04 creative-director · Branch `feature/redesign-v2` · Design spec only, no source changed.

Inputs read in full: `docs/design/ART_DIRECTION.md`, `docs/design/MOTION_GUIDELINES.md`, `docs/strategy/INFORMATION_ARCHITECTURE.md`, `docs/projects/{wejdan-studio,masar-bmw,ittisaq,rafiq}-SOURCE.md`.
Checked against code (read-only): `src/content.config.ts`, `src/content/case-studies/rafiq.json`, `src/scripts/motion/{index,tokens,split}.ts`, `public/img/projects/rafiq/v6/*` (sizes measured), and the local source clones at `/home/claude/src/{wejdan-studio,masar-bmw,ittisaq}`. From those clones I read only `masar-bmw/data/course.json`, Ittisaq's `whyToday.ts` and `dayPlanner.test.ts` (via `git show origin/react-app:…`, no checkout), and the Ittisaq screenshot file list.

Rule for this file: every product fact below comes from one of the four source records, or from the files named above. Where I relied on a file outside the records, I name it. Anything only Wejdan can supply is an **owner slot**, shown as `⟦OWNER: …⟧`. It is never filled with a guess.

---

## 0. What changed, and what it breaks in the approved docs

The owner's final scope is **four projects**: Wejdan Studio, Masar, Ittisaq, Rafiq. `ART_DIRECTION.md` §7.4–7.5 and `INFORMATION_ARCHITECTURE.md` §6 were written for 11 projects with Mishkat, Arcadea, Rafiq and WRAF featured. The art direction itself still holds. The following parts no longer apply, and each needs a short owner or A03 decision.

| # | Approved-doc assumption | Situation with the four | What this spec does |
|---|---|---|---|
| C1 | Featured four = Mishkat, Arcadea, Rafiq, WRAF; 7 more on a "lower shelf" | 4 projects in total. There is no lower shelf. | The drawer holds all four. Home §6 ("Rest of the archive") is dropped. |
| C2 | `/work` filters (category × evidence, live count) | 4 items: every chip would return 1–2 results, and IA §6.2 already says a chip under 2 results is not rendered | **No filters.** `/work` shows the same drawer at full width plus an index list. The filter Flip code is not needed. |
| C3 | Home evidence ledger: measured findings with spark + n | **None of the four has a user-tested finding.** Studio has no tests or metrics. Masar's and Ittisaq's numbers are automated build checks. Rafiq is a mock-data design study. | **Zero sparks on the site.** The spark rule ("measured finding only, with n") stays. The ledger becomes a plain "What was checked / ما الذي فُحص" list in Body size with no spark (§6.3), or it is dropped. Owner or A03 decides. |
| C4 | Evidence chip vocabulary `tested · review · planned · early` | None of these fits a live, unevaluated tool (Studio) or a built app with no live demo (Ittisaq) | Each tab gets one status phrased from the record, with "no user evaluation" stated in every case (§1.2). |
| C5 | Old `rafiq.json` (bracelet, four safety states, spec counts 4/6/11) and the pre-V6 images in `public/img/projects/rafiq/*.webp` | The Rafiq record (S-04) verifies **only V6**: 11 frames, Pilgrim, Leader and Watch, mock only. The bracelet, the four-state names and 4/6/11 do not appear in it. | The presentation uses V6 only. The older content can appear only as "the earlier version" in a Before × After chapter, once Wejdan confirms it (§5). |

There are also two naming decisions the spec cannot make:
- **Masar BMW.** The record flags the brand name and the hero photo. This spec titles the project **«مِسار» / "Masar»** and never shows the BMW photo, the roundel, the settings heading «مظهر مِسار · BMW» or the print sheet title «BMW — ورقة تقييم تدريبية». `⟦OWNER: keep "BMW" in the public name or drop it⟧`
- **Ittisaq.** The word appears only in the repo name. The code, title and manifest all say «وجدان» / "Wejdan Life OS". This spec titles the project **«اتّساق» / "Ittisaq"** and puts "Built under the working name Wejdan Life OS / بُني باسم العمل Wejdan Life OS" in the file label strip. `⟦OWNER: confirm⟧`

---

## 1. The drawer with four sheets (shared rules)

### 1.1 Order and continuity

Recommended order, owner to confirm:

| Index | Project | Why it sits here |
|---|---|---|
| 01 | Wejdan Studio | Live, publicly checkable, and built on her own identity system. It is the fastest proof for a recruiter. |
| 02 | Rafiq | The purest UX/HCI design work in the set, and the Hajj/Umrah context roots the voice (ART_DIRECTION §6 Do). |
| 03 | Ittisaq | The deepest product and engineering story: an engine that explains every suggestion, with 849 passing tests. It has no live demo. |
| 04 | Masar | A learning-design story with honest labels and passing automated tests. Content is self-flagged "not ready to publish". |

The open curve hands over in a loop: 01 → 02 → 03 → 04 → 01. The archive never closes, as §3 of the art direction intends.

### 1.2 Tab: four labels at most (ART_DIRECTION §7.5)

`index · year · type · status`. Year is `⟦OWNER⟧` for all four. Until Wejdan supplies it, the year label is **omitted, not shown as "—"**, and the tab carries three labels.

| Sheet | Type (AR / EN) | Status chip (AR / EN). No spark on any of them. |
|---|---|---|
| 01 Studio | أداة ويب / Web tool | منشورة · لم تُقيَّم مع مستخدمين / Live · no user evaluation |
| 02 Rafiq | دراسة تصميم · Figma / Design study · Figma | تصميم ببيانات تجريبية · لم يُختبر / Mock-data design · not tested |
| 03 Ittisaq | تطبيق ويب شخصي / Personal web app | مبني ومُختبر آليًا · بلا نسخة حية / Built, automated tests · no live demo |
| 04 Masar | موقع مذاكرة شخصي / Personal study site | نسخة شخصية تجريبية · المحتوى غير جاهز للنشر / Personal trial version · content not ready to publish |

Chip style: outline chip (the `planned` treatment from §7.5) for all four. One chip per sheet, written as text. Contrast is checked on each sheet tint.

### 1.3 How the four sheets differ (the "not four identical cards" rule)

The four sheets share the drawer's anatomy: tab, title, sub and a 16:10 cover. That shared anatomy is the system. They differ in three ways, all within the art direction:

1. **Tint.** Each sheet mixes the core four colours with `color-mix(in oklab, …)`. No new hues.
   - Studio: Sky + White (the base tint from §7.5).
   - Rafiq: Violet 10% + White. Dark theme: Violet 18% + Ink.
   - Ittisaq: Sky 14% + Violet 6% + White.
   - Masar: Ink 6% + White. Dark theme: Ink + 8% White. This nods to its monochrome palette.

   Every tint must pass a 4.5:1 check for tab labels in both themes.
2. **Cover = a still frame of the instrument.** Each cover is a static preview of that project's signature interaction (§2–§5), not a generic screenshot collage. This is what makes the drawer read as four different files.
3. **Lifted-state hint.** When a sheet becomes the top sheet (hover or focus on its rail row, `--motion-base`), the cover plays **one** short state change (≤ 280 ms, once per lift, no loop) that previews the interaction. Under reduced motion it does not play. The hint is decoration only: the cover's caption already says in text what the interaction is.

### 1.4 Signature interaction: shared shell

Every signature interaction sits inside one shared component, `DemoFrame`, so that all four follow the same honesty and accessibility contract:

- **Heading and label.** An H3 plus a fixed **honesty label** in Small, directly under the heading and never collapsible. Each project's label is given below. The label is text, not an icon.
- **Two voices.** Inside the mock frame, the product speaks in its own voice. That voice is feminine address in Studio, Masar and Ittisaq, quoted as-is from the code. Outside the frame, the portfolio speaks in its own register, which the copy owner decides (ART_DIRECTION §6). The two are never mixed in one sentence.
- **No-JS baseline.** A static `<figure>` or `<details>` version that teaches the same point. It is server-rendered and replaced only when the TS module boots.
- **State.** In memory only. Nothing is written to `localStorage`, IndexedDB or cookies, and nothing is sent anywhere. Reload resets it.
- **Live region.** One `aria-live="polite"` region per demo for the result of each action.
- **Position.** The demo sits inside the chapter it proves, never at the top of the page. The H1 stays the LCP, and the cinematic "open file" moment stays the only cinematic moment.
- **Reset.** A "Start again / من البداية" button returns the demo to its initial state and moves focus to the first control.

---

## 2. 01 · Wejdan Studio (استوديو وجدان)

**Verified core** (`wejdan-studio-SOURCE.md` §1, §4):
- A static site for LinkedIn and X posts in Wejdan's identity: **220 designs = 11 categories × 20**.
- Sizes: LinkedIn and carousel **1200×1500**, X **1600×900**.
- Arabic and English, light and dark.
- Export: **PNG** for every design, **PDF for carousels only**.
- Core promise, from the README: "The layout is fixed — only the words change." Text re-fits automatically, with a gentle warning when it shrinks a lot or a secondary line has to hide.

### 2.1 Sheet (closed state)

- Title: «استوديو وجدان» / "Wejdan Studio".
- Sub: «موقع ثابت لتصاميم منشورات LinkedIn و X من نظام الهوية: 220 تصميمًا، والتنسيق ثابت ولا يتغيّر إلا النص.» / "A static site for LinkedIn and X post designs built from the identity system: 220 designs where the layout stays fixed and only the words change."
- Cover (a still of the instrument): one reduced quote frame in the 4:5 LinkedIn ratio, with a short sample text and the «عيّنة» pill (Studio's own sample-honesty badge, record §5). Beside it, at small size, the same frame in 16:9 for X.
  - Until captures exist, the frames are drawn in HTML/CSS with portfolio tokens. They are not screenshots.
  - The W appears only if the frame design includes it as Studio's own brand mark, whole and never cropped.
- Lifted-state hint: the sample line swaps once to a longer line and the type steps down one ladder size. Opacity crossfade plus one size step, ≤ 280 ms.
- Caption, always visible: «جرّب الكتابة داخل تصميم حي في الملف» / "Try typing into a live design inside the file".

### 2.2 Signature interaction: "Only the words change" (live mini editor)

The skill it proves is that a constraint can be designed as a feature, with honest system feedback. The visitor types, and watches a fixed layout defend itself.

**Layout.**
- Desktop: the frame takes 7 columns, the controls 3.
- Mobile: frame on top, controls below.

**Controls**, all native and labelled:
- A `<textarea>` "نص التصميم / Design text". It is pre-filled with a sample in the current locale, and the «عيّنة» pill shows while the sample is untouched.
- A segmented control (`aria-pressed` buttons): LinkedIn 1200×1500 / X 1600×900.
- AR / EN content language. This changes the frame's `lang` and `dir` and swaps in the separate type ladder.
- Light / Dark frame mode.
- A counter line in Small: «11 فئة × 20 = 220 تصميمًا · منصتان · لغتان · وضعان». No count-up animation.

**Behaviour.** This is a simplified port of `E.fit`, whose logic is described in record §2.4:
1. On every input, debounced to one `requestAnimationFrame`, take the frame's text box and step the font down a ladder until `scrollHeight ≤ clientHeight`. There are separate AR and EN ladders, and Arabic gets taller line-heights (record §2.3).
2. If the smallest step still overflows, hide the secondary line (the attribution). This mirrors `data-drop`.
3. If even that fails, keep the text clipped inside the frame and show the overflow warning.
4. The warnings quote Studio's own copy (record §5), with a short note that they are quoted:
   - shrink: «صغُر الخط كثيرًا ليتسع النص — النص القصير يبدو أجمل في هذا التصميم.»
   - overflow: «النص أطول من المساحة المتاحة في هذا التصميم — اختصريه قليلًا.»
   - drop: a line naming the hidden secondary text.
5. Switching the platform re-runs the fit, so a text that fits at 4:5 can warn at 16:9. That is the lesson the demo teaches.
6. Close the demo with links to "Open the live Studio / افتح الاستوديو الحي" (`https://wejdan0404.github.io/wejdan-studio/`, verified live in record §0) and the brand guide (`…/wejdan-studio/guide/`).
   - A deep link to the same archetype (`#/d/<design-id>/li`) only after the exact design id has been checked in the live app. `quote-01` in the record is a suggestion, not a verified id.

**Honesty label:** «نموذج مبسّط لخوارزمية الملاءمة في الاستوديو، مكتوب لهذا الملف — ليس محرّك الاستوديو نفسه. لا شيء يُحفظ.» / "A simplified model of the Studio's fit algorithm, written for this page. It is not the Studio engine itself. Nothing is saved."

**Not included, on purpose:**
- PNG export. It would need snapdom vendored into the portfolio; the live Studio already does it.
- Embedding `engine.js`. That needs MIT licence carry-over and owner approval (record §9), and adds 231 KB.

**Accessibility.**
- The textarea is the editing surface. The frame is a live preview with `aria-hidden="true"` on its decorative layers, and its text is mirrored for screen readers by the live region.
- Studio itself edits on the canvas with `contenteditable`. The portfolio deliberately uses a labelled field, and the case study can say so in one line ("the portfolio demo uses a labelled field so it works with any assistive tech").
- Live region: announces only *state changes* ("Font reduced to fit", "Secondary line hidden", "Text too long"), not every keystroke, at most once per 800 ms of idle.
- Frame text has `dir` set per content language, and Latin tokens inside Arabic are wrapped in `<bdi>`.
- Controls are ≥ 44 px. The order is textarea → platform → language → mode → reset.

**Reduced motion.** There are no size tweens, and size steps apply instantly. Warnings appear without a transition. The platform switch changes the aspect ratio instantly; there is no Flip.

**No-JS fallback.** A 2×2 static figure showing the same short and long text at 4:5 and 16:9, with the warning that fires captioned under the long one. The fallback is rendered at build time by the same fit function in Node with fixed font metrics, or as four captured images once those exist (§2.4).

### 2.3 Case-study chapters (evidenced only)

| # | Chapter AR / EN | Content source | Status |
|---|---|---|---|
| 1 | ما هو / What it is | README quote, live H1 «اكتبي، اختاري التصميم، وحمّليه.», "personal tool for Wejdan herself" (record §1) | ✓ |
| 2 | لماذا بنته / Why she built it | Memory note "not dependent on Claude Design" (record §1 marks it as needing confirmation) | `⟦OWNER: in her own words⟧`. Hidden until supplied |
| 3 | القيد ميزة / The constraint is the feature | Fixed layout; plain-text editing (formatting, drag-drop and rich paste blocked) | ✓ |
| 4 | مستويان من المحتوى / Two levels of content | Category form fans out to 20 designs; per-design override, with the UI copy «النص الحالي من محتوى الفئة…» | ✓ |
| 5 | الملاءمة والتنبيه الصادق / Fit and honest feedback | `E.fit`, live warnings → **signature interaction here** | ✓ |
| 6 | النظام / The system | Tokens from the design system; 3 palettes, 8 surfaces; AR/EN ladders; 40 named archetypes; 9 flagged «من فيقما» | ✓ |
| 7 | العربية أولًا / Arabic first | `dir="rtl"`, logical properties, mirrored chart and pager, Thmanyah detect-only | ✓ |
| 8 | تحت الغطاء / Under the hood | Static and serverless; storage that never throws; images downscaled to 2000 px; lazy gallery; PNG/PDF export; deep links | ✓ |
| 9 | أمانة العيّنات / Sample honesty | «عيّنة» pill; sample content cites its sources | ✓ |
| 10 | ما بقي مفتوحًا / Still open | No tests, analytics or user results; meta description says 200, not 220; guide `[CONTENT REQUIRED]` items | ✓ |
| — | مساهمتي / My contribution · role · year · team | Record §8 Q1–3. The engine header cites "Claude Design, tokens.json", so authorship needs stating accurately | `⟦OWNER⟧` **publish gate** |

No Evidence/Results chapter. There is nothing measured (record §7).

### 2.4 Assets

- **In the portfolio already:** `public/brand/W.svg`, `w-ink900.svg`, `w-white.svg` (for the brand cover fallback).
- **In the Studio repo:** only `assets/brand/W-monogram-*.svg` and `favicon.svg`. There are no screenshots.
- **Must be captured** (record §6; type "test" for any content that is saved):
  1. Gallery, AR desktop, "all", with fit tags.
  2. One category with platform "both".
  3. Editor mid-edit with a fit warning showing.
  4. The 2×2 grid of AR/EN × light/dark for one design.
  5. Carousel editor with the pager, plus the exported PDF.
  6. Thread with a mockup and the QR closing frame.
  7. Mobile under 560 px.
  8. Guide pages (contents, logo system, contrast pairs).
  9. Full-size PNG exports at 1200×1500 and 1600×900.
  10. A 10–15 s screen recording of typing and re-fitting. Muted, with captions, and a poster frame for reduced motion.
- Store under `public/img/projects/wejdan-studio/` with a `-thumb.webp` per image (the existing convention).

### 2.5 Skills proven

Design systems (tokens, dual-language ladders, archetypes); UX/product (constraint as a feature, two-level content model); HCI (honest system feedback, RTL-first interaction); frontend engineering (static architecture, fit algorithm, client-side export); content ethics (sample badges).
**Not proven:** UX research and testing. There are none, and the case study says so.

### 2.6 Implementation

| Item | Path |
|---|---|
| Content | `src/content/case-studies/wejdan-studio.json` (new; `demo: "studio-fit"`) |
| Component | `src/components/demos/StudioFit.astro` (markup, no-JS figure) |
| Pure logic | `src/lib/demos/studioFit.ts`: ladders and `pickStep(measure)` with no DOM access, so it can be tested |
| Behaviour | `src/scripts/demos/studio-fit.ts` (input, debounce, live region) |
| Data | Sample strings ar/en: a neutral quote of `⟦COPY OWNER⟧` text. Do **not** reuse Studio samples that cite Mishkat or WRAF findings, because those projects are out of scope. AR/EN ladders transcribed from `engine.js` `LAD` at reduced scale. |

**Complexity: M.** The fit loop is small. The work is in the ladders, RTL, and a debounced announcer.

---

## 3. 02 · Rafiq (رفيق)

**Verified core** (`rafiq-SOURCE.md`):
- A Figma design study, file `eBB57KVtfUSkxgEYv56Idc`. The latest version is **V6, "Contextual Journey"**, chosen through a comparison matrix.
- 11 V6 frames across Pilgrim, Leader and Watch.
- Every screen carries «بيانات تجريبية • لا يوجد اتصال تشغيلي فعلي».
- No code, no live product, no user testing.

### 3.1 Sheet (closed state)

- Title: «رفيق» / "Rafiq".
- Sub, from the V6 cover: «رفيق كمنتج iOS متماسك — الحالة، الخريطة، والمساعدة في تكوين واحد.» / "Rafiq as one coherent iOS product: status, map and help in a single composition."
- Cover (a still of the instrument): three device silhouettes in a row. Each one is the exported frame cropped by its device mask, never by a sheet-tab shape:
  - Pilgrim `home-light-thumb.webp`
  - Leader `leader-inbox-light-thumb.webp`
  - Watch `watch-safe-light-thumb.webp`

  The pilgrim frame is at full opacity and the other two at 0.55.
- Under the cover, in Small: «دراسة تصميم ببيانات تجريبية — ليست تطبيقًا يعمل».
- Lifted-state hint: full opacity passes once from pilgrim to leader to watch, 3 × 90 ms, then settles back on the pilgrim.
- Caption: «لحظة واحدة من ثلاث زوايا» / "One moment from three points of view".

### 3.2 Signature interaction: role switcher around one moment

The moment is "a pilgrim's location is unavailable / موقع الحاج غير متاح الآن". The skill it proves is multi-actor HCI: designing one safety event so that each role sees what it needs, with honest uncertainty and no silent closing.

**Structure.**
- A segmented control with three `aria-pressed` buttons: الحاج / Pilgrim · القائد / Leader · الساعة / Watch.
- Beside it, a three-step stepper for the moment. Each step is a button, with the text "Step 1 of 3" and so on.
  1. «الموقع غير متاح الآن» — location lost.
  2. «طلب مساعدة» — the pilgrim asks for help. The SOS states it is a simulation before sending.
  3. «تأكيد الحالة» — the leader verifies, with an explicit outcome.
- The stage shows the exported V6 frame for the selected role and step. Next to it is one **decision note** (Body, 2–3 lines) taken from the record's "UX decisions" list.

**Frame map.** Only V6 frames are used. Each cell must be confirmed against its Figma node before build.

| Step \ Role | Pilgrim | Leader | Watch |
|---|---|---|---|
| 1 Location unavailable | P_MAP `5644:2` (`map-light.webp`). ⚠ confirm it shows «غير متاح الآن» | L_HOME `5644:110` (`leader-home-light.webp`): "case needing review" | W_SAFE `5637:624` (`watch-safe-light.webp`): «أنت بخير» + open help. ⚠ see the gap below |
| 2 Help requested | P_SOS `5644:83` (`sos-light.webp`): mock notice before sending | L_INBOX `5644:143` (`leader-inbox-light.webp`): new vs resolved, kept apart "so they don't get lost" | W_SAFE: the "open help" entry |
| 3 Verify | P_SOS_RESULT `5644:178`: pending, "no real external send". **Not exported yet** | L_CASE_VERIFY `5644:193`: explicit outcome, leader sees «غير مؤكد» rather than a false "safe". **Not exported yet** | — (no V6 frame; the cell says so in text) |

**Gaps that must not be filled in code:**
- **The Watch has only the safe state in V6** (W_SAFE light/dark). There is no watch frame for "location unavailable". The switcher shows the existing watch frame with an honest caption: «في النسخة السادسة صُمّمت للساعة حالة "أنت بخير" وباب المساعدة فقط». If Wejdan wants a watch view of this moment, it must be **designed in the Figma file first and exported**, never drawn in the portfolio.
- The record's suggested Safe/Warning/Danger/Emergency state driver comes from the pre-V6 content (C5). It is **not used** unless Wejdan confirms those states exist in V6.
- Mock persona names: the record flags «أحمد السالمي». Check every exported frame used here and swap in a first name in Figma before export if it appears.

**Interaction details.**
- Role and step are independent. Changing role keeps the step, so the visitor compares the *same moment* across roles. That comparison is the point of the demo.
- The decision note changes with the frame. Examples:
  - Pilgrim step 2: «قبل الإرسال، الشاشة تقول بوضوح إنها محاكاة.»
  - Leader step 3: «لا تُغلق الحالة بصمت: القائد يختار نتيجة صريحة، و"غير مؤكد" بدل "آمن".»
- Keyboard: Tab to the role group, then arrow keys move between roles. This is an enhancement; Tab still reaches each button. The step buttons work the same way.
- Light/dark: V6 has home in dark (`home-dark.webp`). The demo follows the site theme only where a dark export exists. Otherwise it shows the light frame, with no fake dark filter.

**Honesty label:** «دراسة تصميم في Figma ببيانات تجريبية — لا يوجد تطبيق يعمل ولا اتصال فعلي، ولم تُختبر مع مستخدمين.» / "A Figma design study with mock data. There is no working app and no real connection, and it has not been tested with users."

**Accessibility.**
- Each frame `<img>` has an alt that states the screen's job, not its pixels. For example: «شاشة الخريطة للحاج: الموقع غير متاح الآن، مع زر العودة لنقطة التجمع والتواصل مع القائد». The alt is written per frame by the copy owner from the frame's visible text.
- The stage has `aria-live="polite"` announcing "Leader · Step 2 of 3: Help requested".
- No information is carried by device position or colour alone. The role name is always printed above the frame.
- Frames are 402×874 and 310×390. Render them at a fixed height with explicit `width`/`height` (no layout shift), and give each a "View full size" link that opens the full-size image as a normal link (no lightbox trap).

**Motion.**
- Role change: GSAP Flip between the device slots, `D.medium`, `wj.flow`. The selected device moves to the centre slot; the others recede to 0.55 opacity.
- Step change: crossfade of the frame image, `D.fast`. The decision note reveals with `y: X.sm`.
- No x literal: Flip measures real layout, so RTL needs nothing extra.

**Reduced motion.** No Flip. The selected device swaps in place with a ≤ 160 ms opacity crossfade, and the note appears instantly. The live announcement is identical.

**No-JS fallback.** A static 3×3 table (role × step) of thumbnails with captions, including the "no V6 frame" cells as text.

### 3.3 Case-study chapters

| # | Chapter | Source | Status |
|---|---|---|---|
| 1 | ما هو / What it is | V6 cover quote; «V5 محفوظة • V6 مستقلة • Mock only • Arabic RTL • Light + Dark + Watch» | ✓ |
| 2 | المشكلة / Problem | The older `rafiq.json` problem text (separation in crowds) is pre-V6 content | `⟦OWNER: confirm it still describes V6⟧` |
| 3 | اختيار الاتجاه / Choosing the direction | Page "10 V6 Direction Comparison": Contextual Journey chosen through a matrix | ✓ (needs capture) |
| 4 | قرارات السلامة / Safety decisions | Safety-first home («أحتاج مساعدة» / «أنا بخير»); honest uncertainty; mock-safety SOS; separate leader inbox; explicit verify | ✓ |
| 5 | لحظة واحدة من ثلاث زوايا / One moment, three views | **signature interaction** | ✓ |
| 6 | قبل وبعد / Before × After | Page "05 Before × After" | ✓ (needs capture) |
| 7 | نظام التصميم / Design system | Page "10 V6 Design System", page "00 Foundations & Components" | ✓ (needs capture) |
| 8 | البحث ومواصفات التجربة / Research & UX specs | Page "06 Feature Research & UX Specs" | ◐ show only after the content is read and verified; the record lists the page but not its contents |
| 9 | ما بقي مفتوحًا / Still open | Not tested with users; prototype links need re-linking in V6; watch/smartband change and the cinematic video are not in V6 | ✓ |
| — | مساهمتي · role · year · team | record "Gaps" | `⟦OWNER⟧` **publish gate** |

### 3.4 Assets

- **Use** (`public/img/projects/rafiq/v6/`, each with `-thumb.webp`):
  - `home-light`, `home-dark`, `map-light`, `sos-light`, `leader-home-light`, `leader-inbox-light` (402×874)
  - `watch-safe-light` (310×390)
- **Do not use** in this presentation: `public/img/projects/rafiq/*.webp` outside `v6/` (pre-V6, C5). They may come back only as the "before" in chapter 6, after Wejdan confirms.
- **Must be exported from Figma:**
  - Frames: P_SOS_RESULT `5644:178`, L_CASE_VERIFY `5644:193`, P_GROUP `5644:35`, P_MEETING `5644:61`, W_SAFE dark `5637:634`.
  - Dark versions of any other frame used, if they exist.
  - Page captures: the V6 Direction Comparison, Before × After, the V6 Design System, and Feature Research (after review).

### 3.5 Skills proven

HCI (multi-actor design, safety-critical states, honest uncertainty); UX/product (direction comparison, decision rationale); design systems (V6 DS page, light, dark and watch).
**Not proven:** research outcomes or testing. Frontend engineering is shown only by the portfolio demo itself, which is not part of Rafiq.

### 3.6 Implementation

| Item | Path |
|---|---|
| Content | `src/content/case-studies/rafiq.json`: rewrite for V6. Move the pre-V6 text and spec counts into a `before` block or delete them, as the owner decides. |
| Component | `src/components/demos/RafiqRoles.astro` |
| Behaviour | `src/scripts/demos/rafiq-roles.ts`; motion in `src/scripts/motion/effects/demo-flip.ts` |
| Data | `src/content/demos/rafiq-moment.json`: `{role, step, frame, node, alt{ar,en}, note{ar,en}}` × 9 cells, with `frame: null` where no V6 frame exists |

**Complexity: M.** The logic is simple. The work is the Figma exports, node checks, alt text, and Flip.

---

## 4. 03 · Ittisaq (اتّساق)

**Verified core** (`ittisaq-SOURCE.md`): the shipped code is a personal life-planning **PWA for one owner**, Arabic RTL.
- Data is local only (IndexedDB via Dexie). No server, accounts, analytics or sync.
- A deterministic rules engine (`suggestDay`) gives every item a bilingual why-line. Suggestion mode is the default.
- **849 tests passed in 77 files**, run on 2026-11-21. `tsc` is clean.
- The domain layer has 0 React imports.
- **No working live demo**: the base path is broken.
- **Do not link the repo** (pending owner security fix, record §6).
- The public-product plans (Ittisaq for everyone, 4 tabs, prayer-time sections, address choice, an AI assistant) are **not in code**.

### 4.1 Sheet (closed state)

- Title: «اتّساق» / "Ittisaq". The label strip (not the tab) notes the working name.
- Sub: «تطبيق ويب شخصي لتخطيط اليوم: يقترح ولا يقرّر، ويشرح سبب كل اقتراح، وبياناته على الجهاز فقط.» / "A personal day-planning web app: it suggests but never decides, explains every suggestion, and keeps all data on the device."
- Cover (a still of the instrument): one phone frame with `10-today-light.png` (from the Ittisaq repo, `test` data), and in front of it three small suggestion cards, each with a «ليش؟» chip.
  - Until the screenshot is approved, the cards appear alone, drawn in HTML.
- Lifted-state hint: one «ليش؟» chip expands to show its reason line, then collapses. Opacity and height through `scaleY` on an inner wrapper; transform only.
- Caption: «جاوب على سؤالين وشوف اليوم يتركّب» / "Answer two questions and watch the day assemble". The copy owner sets the register.

### 4.2 Signature interaction: "Why? / ليش؟" day assembler

The skill it proves is explainable, user-controlled automation: a system that proposes, explains, and leaves every decision to the person.

**Inputs: three questions, one visible step at a time.**
1. **Energy.** Three radio buttons using the app's own labels: قليلة / متوسطة / زينة (mapped to red / yellow / green).
2. **Life areas.** Three neutral sample areas, for example "Home / البيت", "Learning / التعلّم", "Health / الصحة". Each gets نمو / صيانة / راحة, the app's own life-map values (record §3).
3. **Time available today.** Three choices, such as 30 / 60 / 120 minutes. The exact values come from the copy owner; they are demo values, not the app's.

**Output.** The day assembles in three groups, plus a fourth for what didn't fit:
- «الأساسيات» (core)
- «الصيانة» (maintain)
- one متعة (joy) item
- «بعدين» (later)

Every card shows its size (normal or "minimum version") and its **«ليش؟» line**. Every card has «أضيفيه» and «بعدين» buttons. Nothing is in "my day" until the visitor adds it. The empty-day line uses the app's copy: «يومك فاضي للحين … ما ينضاف شي ليومك إلا لما تختارينه».

**Simplified rules.** These are a fresh port of the documented rules. Each line is backed by a test name in `tests/domain/dayPlanner.test.ts` on `react-app`, which I read.

| Rule | Backing test name |
|---|---|
| Green: ≤ 3 core, ≤ 2 maintain, exactly 1 joy | "caps: ≤3 core, ≤2 maintain, exactly 1 joy" |
| Minimum version is the default done bar | "minimum is the default done bar on every item" |
| Time budget × 0.7 | "time budget × 0.7 is respected" |
| What does not fit even at minimum → «بعدين» | "tiny budget defers what does not fit even at minimum" |
| Yellow: max 2 core, non-core at minimum | "Yellow: max 2 core, non-core at minimum" |
| Red: ≤ 3 minimum essentials + 1 joy + help link | "Red: ≤3 minimum essentials … + 1 joy, help link" |
| An area set to «راحة» hides its items | "Rest domain hides its habits" |
| Same input → same plan | "deterministic: same input → identical plan JSON" |

**Reason lines.** Use only these neutral templates, copied verbatim from `src/domain/engine/whyToday.ts`:

| Key | Arabic | English |
|---|---|---|
| `whyGrowFocus` | «من تركيز موسمك: {domain}» | Part of your season focus: {domain} |
| `whyMaintainLight` | «نحافظ عليها بخفّة: {domain}» | Light maintenance: {domain} |
| `whyFreeJoy` | «متعة لك — بلا شروط» | Joy for you — no strings attached |
| `whyRedEssential` | «يوم رايق — نسخة صغيرة تكفي اليوم» | A gentle day — a small version is enough today |
| `whyYellowMinimum` | «طاقتك متوسطة — النسخة الصغيرة تكفي» | Medium energy — the minimum version is enough |
| `whyTimeTrimmed` | «يومك مزدحم — النسخة الصغيرة تناسب وقتك» | A full day — the minimum version fits your time |

- Do **not** use the IELTS, strength/walk, vocabulary or project templates. They describe the owner's personal routine.
- Overflow cards say which rule moved them, in demo copy: "over the core limit" or "doesn't fit today's time". These mirror the engine's `fit` codes `overCap` and `overBudget`.

**Item pool.** About 10 neutral items written for the demo, for example "ترتيب ركن صغير", "قراءة 10 صفحات", "مشي قصير", "شاي مع صديقة". Each has `kind`, `area`, `minutes` and `minMinutes`. **No item may come from the app's personal library or seed data.**

**Honesty label:** «عرض توضيحي مبسّط لقواعد التطبيق، مكتوب لهذا الملف وببيانات وهمية — ليس محرّك التطبيق نفسه، ولا يُحفظ شيء. لا توجد نسخة حية من التطبيق حاليًا.» / "A simplified demonstration of the app's rules, written for this page with made-up data. It is not the app's engine, nothing is saved, and there is no live version of the app right now."

**Accessibility.**
- Each question is a `<fieldset>` with a `<legend>` and radio inputs. "Next" moves on, and "Back" stays available.
- All three questions remain on the page (completed ones collapse to a one-line summary with "Change"), so nothing is lost.
- On assembly, focus moves to the result heading «يومك المقترح». The live region announces "5 suggestions, 2 moved to Later".
- Every «ليش؟» line is **visible text** under the item title, not a tooltip. In the app it sits behind a menu; the demo deliberately shows it inline so that it works on touch and for screen readers.
- «أضيفيه» / «بعدين» are buttons with accessible names that include the item ("Add: Short walk"). After moving a card, focus goes to the next card in the same group.
- The help link in red mode is real text. Its target is `⟦OWNER: the same help resource the app links, or none⟧`; no invented hotline.

**Motion.**
- Assembly: cards travel from a faded "pool" row into their groups with GSAP Flip, `D.medium`, `wj.flow`, `stagger: S.tight`, total ≤ `S.max`. This is the "watch it assemble" moment; it plays once per submit.
- Add or later: a single Flip to the new group, `D.base`.
- The «ليش؟» line reveals with opacity and `y: X.sm`, after its card lands.

**Reduced motion.** No Flip. The result renders in place with a 160 ms fade, and the reason lines are visible at once. The announcement is identical.

**No-JS fallback.** A static three-column comparison of the same pool planned for قليلة / متوسطة / زينة at 60 minutes, with every reason line visible. It is generated at build time by the same pure rules module, so the fallback and the demo cannot disagree.

### 4.3 Case-study chapters

| # | Chapter | Source | Status |
|---|---|---|---|
| 1 | ما هو / What it is | README quote, vision «الخطة تقترح وهي تقرر، والبيانات على جوالها بس.» | ✓ |
| 2 | تقترح ولا تقرّر / It suggests, you decide | `planMode: 'suggest'` default, accept/decline/change level/«بعدين» | ✓ |
| 3 | محرّك يشرح نفسه / An engine that explains itself | `suggestDay`, why-lines, «ليش اليوم؟» → **signature interaction here** | ✓ |
| 4 | الطاقة والنسخة الصغيرة / Energy and the minimum version | energy modes, minimum as the done bar | ✓ |
| 5 | بلا لوم / No guilt | habits "rest" instead of failing, a flexible optional streak (2 grace days), neutral weekly review, calm day with a help link | ✓ |
| 6 | الخصوصية ميزة / Privacy as a feature | local-only; optional lock (AES-GCM-256, PBKDF2 310,000), described by the repo as "a local privacy barrier … not an authentication system" | ✓ (keep that exact framing) |
| 7 | الهندسة / Engineering | domain has 0 React imports; 17 engine files; **849 tests / 77 files passed, run 2026-11-21**; `tsc` clean; React port of the earlier Flutter engine | ✓ |
| 8 | ما بقي مفتوحًا / Still open | no live demo (base path); hand-run e2e fails at onboarding (DOC); no English UI; 4 engines with 0 UI callers; first load ≈ 4 s vs a 3 s target (DOC) | ✓ |
| 9 | التالي: اتّساق للجميع / Next: Ittisaq for everyone | 4 tabs, an app for everyone, prayer-time day parts, address choice, AI assistant | **Labelled "Planned · not built / مخطط · لم يُبنَ"**. Text only, no mock screens unless exported from the Claude Design canvas with owner approval |
| — | مساهمتي · role · year · team | the record says the React rebuild was 75 commits "all authored as `Claude`" | `⟦OWNER⟧` **publish gate**. This one is critical: the case study must say plainly what she decided, designed and reviewed |

**Links.** None to the repo or the broken live URL. A "Live demo" button renders only once the base path is fixed and verified (IA §7 `links[].verified`).

### 4.4 Assets

- **Candidates** (Ittisaq repo, branch `react-app`, `docs/handoff/screenshots/`, 390×844 at 1×, `test` data). Use after owner approval; convert to WebP plus thumbnails under `public/img/projects/ittisaq/`:
  - `10-today-light.png`, `10-today-dark.png`
  - `12-brief-light.png`
  - `20-habits-light.png`, `22-garden-light.png`
  - `30-path-light.png`, `40-joy-light.png`
  - `72-focus-free-session-light.png`
  - `80-lock-unlock-light.png`, `81-lock-profile-picker-light.png`
- **Do not use** `52-money-*`, `58-settings-*` or `60-notes-*` until Wejdan has looked at each one, even with `test` data. Those screens show the shapes of finance and notes, and the brief is to keep private-data patterns out.
- **Must be captured** at 2× from a local build with `test` data (record §8):
  - the «ليش اليوم؟» item detail
  - the same day at قليلة vs زينة
  - the onboarding life map
  - the weekly review
  - a 10–15 s accept → why → done recording
- **Never** take files from `main`, which holds the old Flutter app and, per the repo's own doc, personal data.

### 4.5 Skills proven

Product thinking (suggestion mode, the minimum version, no-guilt mechanics); HCI (explainability, user control, calm-day design); frontend engineering (domain/UI separation, PWA, local encryption); testing (849 automated tests that pin the planning rules, determinism).
**Not proven:** UX research with users, because no use or testing is recorded (record §9).

### 4.6 Implementation

| Item | Path |
|---|---|
| Content | `src/content/case-studies/ittisaq.json` (new; `demo: "ittisaq-day"`, `links: []`) |
| Pure rules | `src/lib/demos/ittisaqRules.ts`: `plan(input, pool) → {groups, later}`, deterministic, no DOM. It is also used at build time for the no-JS table. |
| Component | `src/components/demos/IttisaqDay.astro` |
| Behaviour | `src/scripts/demos/ittisaq-day.ts`; motion via `effects/demo-flip.ts` |
| Data | `src/content/demos/ittisaq-day.json`: pool items, area names, time options, and the 6 reason templates (ar/en) with their source keys |

**Complexity: L.** It combines rules, a form flow, two Flip choreographies, a build-time fallback, and the most copy.

---

## 5. 04 · Masar (مِسار)

**Verified core** (`masar-bmw-SOURCE.md`):
- A personal Arabic study site for **Saudi driving theory**.
- 16 weeks, 48 lessons, 84 questions, 36 sign cards, 6 diagrams.
- All 48 lessons are `«غير جاهز للنشر»` ("not ready to publish"). Every question is «ليس سؤال اختبار رسمي» ("not an official exam question").
- Local only (IndexedDB v7), offline PWA.
- The repo's own checks passed on 2026-11-21: validate 6/6, smoke 28/28, Chromium e2e in full (including sampled light-mode WCAG AA contrast).
- **No BMW logo or photo may appear.**

### 5.1 Sheet (closed state)

- Title: «مِسار» / "Masar" (naming decision in §0).
- Sub: «موقع شخصي لمذاكرة القيادة النظرية في السعودية: درس، ثم سؤال، ثم سبب الإجابة، ثم مراجعة.» / "A personal site for studying Saudi driving theory: lesson, question, the reason behind the answer, then review."
- Cover (a still of the instrument): one question card drawn in HTML. It holds:
  - the warning-triangle pictogram (Masar's own simplified SVG from `traffic-signs.js`)
  - three options, the middle one outlined as if being chosen
  - a three-segment progress row at 1 of 3

  **Never** a capture of Masar's home hero, which carries the BMW photo.
- Lifted-state hint: the chosen option fills and a one-line rationale fades in under it, once.
- Caption: «جرّب ثلاثة أسئلة كما يدرسها التطبيق» / "Try three questions the way the app teaches them".

### 5.2 Signature interaction: three-question mini loop with progress

The skill it proves is learning design (retrieval practice, immediate rationale, spaced review) and claim discipline (labels that never overclaim).

**Content.** Copied verbatim from `masar-bmw/data/course.json` → `review_questions`, with id, `status` and `last_reviewed` kept beside each in the data file:

| # | ID | Question (verbatim) | Why this one |
|---|---|---|---|
| 1 | `SIG-01` | «ماذا يعني الشكل المثلث ذو الإطار الأحمر في الغالب؟» | recognition (`visual_key: warning`) |
| 2 | `SIG-06` | «ما التصرف المناسب قبل الدوار؟» | the correct *action*, not just meaning (record §6: "test both recognition and the correct driving action") |
| 3 | `SIG-15` | «هل الإشارة الجانبية تمنحك أولوية تلقائيًا؟» | a common wrong belief |

The options, the correct index and the explanation are taken as-is from the same entries. The pictograms are Masar's own inline SVGs (`traffic-signs.js` for `warning`, the roundabout diagram from `visuals.js`), each captioned «رسم تبسيطي — ليس الرسم الرسمي».

**Flow.** This mirrors the app's own loop (record §6):
1. **Before the explanation.** The question is shown first, as Masar's diagnostic pre-question comes before the lesson. A one-line note says why: «السؤال قبل الشرح: محاولة التذكّر تثبّت الفكرة».
2. **Answer.** The visitor picks an option, then presses «تحقّق / Check». Nothing is revealed on selection alone.
3. **Immediate rationale.** Right or wrong, the `explanation` is shown in full. A wrong answer is marked in words, never in red alone, and never with a penalty sound or a shake.
4. **Review card.** A wrong answer is added to a small «مراجعتي» card at the end ("comes back for review"), held in memory.
5. **End state.** The result is stated in Masar's own careful vocabulary: "2 of 3 correct · 1 question added to review". There is no score badge, no stars, no "mastered". This is a deliberate echo of the record's rename from «ثبات أولي» to «إجابات صحيحة متكررة».

**Progress.** A three-segment row with text, "السؤال 2 من 3 / Question 2 of 3".
- It is **not an open arc**. The case-study page already uses its single permitted arc as the reading-progress line (ART_DIRECTION §7.7, max 1 per screen).
- Segments fill with `scaleX` from `var(--origin-start)`, so they grow from the right in Arabic.

**Honesty label:** «أسئلة تدريبية من مسودة المشروع — ليست أسئلة اختبار رسمية، ولا يُعتمد عليها في قيادة فعلية. لا يُحفظ شيء.» / "Practice questions from the project's draft. They are not official exam questions and must not guide real driving. Nothing is saved." This restates the repo's own disclaimer, record §1.

**Accessibility.**
- Each question is a `<fieldset>` + `<legend>` with native radios. «تحقّق» is disabled until an option is chosen, and its text says so.
- After «تحقّق», focus moves to the feedback block, which starts with "Correct / إجابة صحيحة" or "Not quite / ليست الإجابة" in text, followed by the explanation. The live region carries the same text.
- «التالي» appears only after feedback, so the reading order is question → feedback → next.
- No timer. This is deliberate, and matches the app's rule that the "optional timer never appears on entry".
- Pictograms have an `alt` with their meaning **removed**, for example «مثلث بإطار أحمر», so the image never gives away the answer.

**Motion.**
- Feedback block: opacity + `y: X.sm`, `D.base`.
- Progress segment fill: `scaleX`, `D.medium`, `wj.flow`.
- Question change: crossfade `D.fast`. There is no slide, because a slide would need an x value and teaches nothing.

**Reduced motion.** Feedback appears instantly. The segment fills instantly; the progress stays, because it carries information. The question swaps without a crossfade.

**No-JS fallback.** The three questions as a list, each with a `<details><summary>الإجابة وسببها</summary>…</details>`, so the answer is still hidden until asked for.

### 5.3 Case-study chapters

| # | Chapter | Source | Status |
|---|---|---|---|
| 1 | ما هو / What it is | README and manifest quotes; disclaimer «لا يُستخدم المحتوى الحالي لتوجيه قيادة فعلية…» directly under the label strip | ✓ |
| 2 | لمن / Who it is for | `PROJECT_PLAN.md`: a complete beginner, 30–45 min on set days. The record infers that the learner is the owner | `⟦OWNER: confirm⟧`. Show the plan quote only |
| 3 | حلقة التعلّم / The learning loop | pre-question → four-step lesson → question with rationale → spaced review → **signature interaction here** | ✓ |
| 4 | تقدّم لا يعاقب / Progress that doesn't punish | a missing video is not counted; completion is declared, not inferred; optional stars «ما فيه عقوبة» | ✓ |
| 5 | كلمات لا تبالغ / Labels that don't overclaim | indicator renamed; "not official" status on every question; explicit content-verification levels | ✓ |
| 6 | خصوصية ومرونة / Private and resilient | local IndexedDB; PDFs never leave the browser; click-to-load privacy-enhanced YouTube; offline; resumable mock exam | ✓ |
| 7 | النطاق / Scope | 16 weeks · 48 lessons · 84 questions · 36 signs · 6 diagrams, as **scope facts in Body**, never display numerals | ✓ |
| 8 | ما الذي فُحص / What was checked | validate 6/6, smoke 28/28, Chromium e2e all passing, **run 2026-11-21, the repo's own tests**; not tested on Safari/iOS or with a screen reader | ✓ (no spark) |
| 9 | ما بقي مفتوحًا / Still open | legal verification of lessons (P0); usability test with ≥ 5 learners planned; dark-mode low-contrast headings observed; README is out of date (v6 vs v7, palette); the naming/photo question | ✓ |
| — | مساهمتي · role · year · team | record §9 Q3–4 | `⟦OWNER⟧` **publish gate** |

### 5.4 Assets

- **Usable from the repo:** `icon.svg` (original monochrome icon); inline SVGs in `visuals.js` (6 diagrams) and `traffic-signs.js`. These are her own originals and must be captioned as simplified.
- **Never use:** `assets/masar-bmw-selected.webp` (BMW photo with roundel, provenance unknown).
- **Must be captured** with a profile named `test` (record §7). In every capture, the home hero car area and any "BMW" text must be out of frame. Where that is impossible, skip the screen.
  1. Lesson page with the four-step journey and table of contents.
  2. A lesson question answered, with rationale.
  3. Mock exam in progress, plus its results.
  4. «مراجعتي» with some data.
  5. Sign quiz.
  6. Roundabout or priority diagram.
  7. Video notes.
  8. Mobile at 375 px (lesson, not home).
  9. A 10–15 s lesson → question → review recording.

  Store under `public/img/projects/masar/`.

### 5.5 Skills proven

Learning/UX design (retrieval practice, non-punitive motivation); HCI (honest status language, privacy by design); frontend engineering (dependency-free PWA, IndexedDB, offline, reproducible build); testing (validator, smoke and e2e suites including a contrast check).
**Not proven:** user research. The usability test is still planned.

### 5.6 Implementation

| Item | Path |
|---|---|
| Content | `src/content/case-studies/masar.json` (new; `demo: "masar-quiz"`) |
| Component | `src/components/demos/MasarQuiz.astro` |
| Behaviour | `src/scripts/demos/masar-quiz.ts` (no GSAP needed beyond the shared reveal; segments in CSS transitions with tokens) |
| Data | `src/content/demos/masar-quiz.json`: 3 entries copied from `course.json` (`id, question, options, correct_option_index, explanation, visual_key, status, last_reviewed, source_id`) plus the two SVG pictograms as strings, each with a provenance line |

**Complexity: S–M.** The data is in hand; there is only one interaction pattern; no Flip.

---

## 6. Shared implementation notes

### 6.1 Files

```
src/components/explorer/ProjectExplorer.astro   (per ART_DIRECTION §7.5, 4 sheets, no filters)
src/components/explorer/ExplorerSheet.astro     (tab, title, sub, cover slot, status chip)
src/components/explorer/covers/{Studio,Rafiq,Ittisaq,Masar}Cover.astro   (still-of-the-instrument covers + lifted hint hook)
src/components/demos/DemoFrame.astro            (heading, honesty label, fallback slot, live region, reset)
src/components/demos/{StudioFit,RafiqRoles,IttisaqDay,MasarQuiz}.astro
src/lib/demos/{studioFit,ittisaqRules}.ts       (pure, DOM-free)
src/scripts/demos/{studio-fit,rafiq-roles,ittisaq-day,masar-quiz}.ts
src/scripts/motion/effects/{explorer,demo-flip}.ts
src/content/demos/{rafiq-moment,ittisaq-day,masar-quiz}.json
src/content/case-studies/{wejdan-studio,rafiq,ittisaq,masar}.json
```

### 6.2 Lifecycle and motion

- Each demo root carries `data-demo="<name>"`. Init on `astro:page-load`, destroy on `astro:before-swap`, with an idempotent guard (`el.dataset.ready`). This is the same contract as `motion/index.ts`.
- Add `[data-demo]` to `MOTION_HOOKS` in `src/scripts/motion/tokens.ts`.
- Load Flip on `[data-explorer],[data-flip]`, not only `[data-explorer]` (`index.ts` today). RafiqRoles and IttisaqDay carry `data-flip`.
- All demo tweens are registered inside the page's `gsap.matchMedia()` context through an exported `register(ctx, cond)`, so one revert cleans them. Demo *logic* (state, a11y, announcements) runs whether or not GSAP loads. Motion is an enhancement on top.
- SplitText is not used in any demo. Demo text changes too often to split, and Arabic would need words-only splitting anyway.
- No React islands (D002). Vanilla TS, about 2–6 KB each gzipped. Each demo script is imported only on its own case-study page.

### 6.3 The "What was checked" ledger (replaces the evidence ledger, C3)

If the owner keeps a ledger on Home, it lists only these, with no spark, in Body 600, each with its date and "the project's own tests":
- Ittisaq: 849 tests passed in 77 files.
- Masar: validator 6/6, smoke 28/28, browser e2e passing.

Studio and Rafiq have nothing to list. They are not padded. The closing line stays: "No project here has been tested with users yet; each file says what it is. / لم يُختبر أي مشروع هنا مع مستخدمين بعد، وكل ملف يقول ما هو."

### 6.4 Data contract additions (for A17)

Add these fields to the content schema:
- `demo: "studio-fit" | "rafiq-roles" | "ittisaq-day" | "masar-quiz"`
- `buildStatus: "live" | "built-no-demo" | "design-study"`
- `evaluation: "none"`, so that no Results group can render for any of the four
- `workingName?: bilingual`, for Ittisaq
- `links[].verified`, as in the IA

`role`, `year` and `team` stay optional, and **render nothing when absent**.

### 6.5 QA per demo (adds to ART_DIRECTION §7.8 step 7)

Test each demo against all of the following:
- ar/en × light/dark × reduced motion × keyboard only × 320 px × touch × JS off
- with a screen reader: VoiceOver and NVDA, checking the live-region text
- after 5 soft navigations away and back: no duplicate listeners, `ScrollTrigger.getAll()` stable
- `grep` the built demo data for private-data patterns:
  - no Ittisaq seed items
  - no surname
  - no «أحمد السالمي»
  - no "BMW" outside §0's decided name

---

## 7. Build order recommendation

1. **Shared ground (S).**
   - `DemoFrame`, the four-sheet explorer without filters, status chips, and per-sheet tints with contrast checks.
   - The content JSONs with owner slots empty.
   - `MOTION_HOOKS`/Flip loader changes.

   Nothing project-specific can ship without these.
2. **Masar quiz (S–M).** Every input is already verified and in hand: three `course.json` entries and two of her own SVGs. There are no asset or Figma dependencies. It is the fastest way to prove the `DemoFrame` contract end to end (fieldset flow, live region, no-JS `<details>`).
3. **Rafiq role switcher (M).** The V6 exports already exist. In parallel, ask for the Figma checks and exports listed in §3.4: P_SOS_RESULT, L_CASE_VERIFY, the «غير متاح الآن» string, the persona name. The first Flip use here also hardens `demo-flip.ts` for Ittisaq.
4. **Studio mini editor (M).** It needs the AR/EN ladders transcribed and its captures taken. It is independent of the others.
5. **Ittisaq day assembler (L).** Last, because:
   - it has the most logic and copy
   - its screenshots need owner approval
   - its "My contribution" statement is the most sensitive (commits authored by AI agents)
   - it has no live demo to link

   It reuses the Flip effect proven in step 3.

**Publish gate for all four**, before any case study goes public:
- Wejdan's own "My contribution" statement (with an honest account of AI-agent work where it applies)
- the Masar naming decision
- the Ittisaq repo security fix, before any repo link (none is planned in this spec)
- captures taken under the rules above

Year, team size and role render only when she supplies them.
