# Wejdan Studio (استوديو وجدان): verified source record

Role: A14 project-evidence-editor. Compiled 2026-11-21.
Rule for this file: every statement below is backed by a file path or by a fetch of the live page. Anything not backed is marked **[UNVERIFIED]** or listed under Gaps.

## 0. Sources examined

| Source | What was read | How |
|---|---|---|
| Repo `github.com/wejdan0404/wejdan-studio` | All 15 files (shallow clone, HEAD `1c34456`, 2026-10-23 22:48 UTC, "Add brand guide at /guide and link it from the studio header") | `git clone --depth 1`, static reading only |
| Live site `https://wejdan0404.github.io/wejdan-studio/` | Title, hero copy, controls, footer | WebFetch, 2026-11-21 |
| Live guide `https://wejdan0404.github.io/wejdan-studio/guide/` | Title, chapter list, intro, logo downloads | WebFetch, 2026-11-21 |

Limits:
- The shallow clone shows one commit, so commit history, timeline and how many commits there were **cannot be read from this clone**. A full clone (`git log`) would show them.
- The JavaScript was **not executed**. Counts come from reading the registry source in `assets/engine.js`. I did not interact with the live UI in a browser.
- The engine header mentions `src/thread.js`, `cats.js` and a "built bundle" (`assets/engine.js` lines 1550, 3846). Those source files and any build script are **not in the public repo**. Only the bundled output is published.

Repo file list: `.nojekyll`, `README.md`, `index.html` (8.5 KB), `guide/index.html` (192 KB), `assets/app.js` (46 KB), `assets/engine.js` (231 KB, 4,240+ lines), `assets/style.css` (12 KB), `assets/favicon.svg`, `assets/brand/W-monogram-ink.svg`, `assets/brand/W-monogram-white.svg`, `assets/vendor/{snapdom.js, jspdf.umd.min.js, *.LICENSE.txt, README.txt}`.

---

## 1. What it is, who it is for, the problem it solves

**What it is.** The README (English half) says:
> "A static design site for LinkedIn and X posts in Wejdan's identity [surname omitted per site rule]: 220 designs across 11 categories (including threads with images and a QR code), Arabic and English, light and dark."

The Arabic half says the same: "موقع تصاميم ثابت لمنشورات LinkedIn و X بهوية وجدان [حُذف اسم العائلة]: ٢٢٠ تصميمًا في ١١ فئة …"

**Core promise** (README, "Use"):
> "The layout is fixed — only the words change. Text re-fits automatically to stay inside its space, with a gentle warning when it shrinks a lot or a secondary line has to hide."

**UI copy on the live site** (`index.html`, confirmed by WebFetch):
- H1: «اكتبي، اختاري التصميم، وحمّليه.» ("Write, choose the design, and download it.")
- Lead: «كل تصميم هنا من نظام هوية وجدان. اضغطي على أي تصميم لفتحه، ثم اضغطي على النص نفسه لتعديله — التنسيق ثابت ولا يتغير إلا الكلام.» ("Every design here comes from Wejdan's identity system. Click any design to open it, then click the text itself to edit it. The layout stays fixed; only the words change.")
- Header subtitle: «تصاميم منشورات الهوية» ("identity post designs")

**Who it is for.** All UI copy uses feminine second-person Arabic forms (اكتبي، اختاري، حمّليه), and the default signature is Wejdan's own (`E.SIG` in `assets/engine.js` around line 1447: `Wejdan Almalki`, `@wejdan404ui`, `UX & HCI`). The evidence therefore points to a **personal tool for Wejdan herself**. The signature fields can be edited, but nothing in the sources says it targets other users.

**Problem it solves (inferred from README and UI copy, not stated as a "problem" anywhere).** The README never states the problem directly. The fixed-layout, text-only editing model shows the intent: posts stay on-brand while only the words change. The memory note (project memory, `areas/wejdan-studio.md`, source "cowork") says she "wants her own design website built as code (not dependent on Claude Design): open a brand template, edit only its texts, download it". The repo confirms that this is what was built.

**Hosting.** README: "Everything is plain static files at the repo root … No server, no sign-in, no GitHub Actions." `.nojekyll` is present. The live URL loads (WebFetch), which confirms it is hosted on GitHub Pages.

**Brand guide.** `guide/` is a separate single page titled «دليل هوية وجدان» ("Wejdan identity guide"). Its intro, quoted from the live page: «الدليل يجمع ملف فيقما «الهوية البصرية» في كتاب واحد مرتّب: العلامة، والألوان، والخطوط، والأنماط، والمكوّنات، والقوالب، والصوت، والحوكمة. كل قيمة هنا منقولة من المصدر كما هي، وما لم يُقرأ بوضوح يبقى معلّمًا [CONTENT REQUIRED].» (Translation: the guide gathers the Figma "visual identity" file into one ordered book covering mark, colours, type, patterns, components, templates, voice and governance. Every value is copied from the source as-is, and anything that could not be read clearly stays marked [CONTENT REQUIRED].)

---

## 2. Tech stack, architecture, engineering decisions

**Stack (no `package.json`; there is no npm build in the public repo):**
- Plain HTML, CSS and vanilla JavaScript in IIFE modules, with `'use strict'` (`assets/app.js`, `assets/engine.js`).
- Vendored libraries, shipped unmodified (`assets/vendor/README.txt`):
  - `@zumer/snapdom 3.3.3` (MIT): converts DOM to PNG.
  - `jsPDF 2.5.1` (MIT): builds multi-page PDFs.
- Bundled inside `engine.js`: `qrcode-generator 1.4.4` by Kazuhiko Arase (MIT), with its licence header kept (line 1550 onward).
- Fonts load from Google Fonts at runtime: IBM Plex Sans, IBM Plex Sans Arabic, Source Serif 4, Noto Naskh Arabic (`index.html`). The Thmanyah heading font is **never shipped**. The site only detects a locally installed copy (README, "Fonts").

**Architecture**

| Layer | File | Responsibility |
|---|---|---|
| Engine "core" | `assets/engine.js` lines 1–424 | Sizes, palettes, surfaces, type ladders, the auto-fit algorithm, brand marks (W path, star, harlequin pattern, halftone) |
| Engine "composition archetypes" | `engine.js` lines 425–777 | 40 named layout archetypes (`NAMES`, around line 1311) |
| Engine "categories + registry" | `engine.js` lines 778–1549 | 10 categories, sample content, the `E.DESIGNS` registry, `E.render(id, opts)` |
| Engine "thread" | `engine.js` lines 1550–end | Bundled QR generator, thread category (20 designs), image slots, phone and browser mockups; wraps `E.render` |
| App | `assets/app.js` | Gallery, filters, content form, click-to-edit editor, localStorage persistence, hash routing, PNG and PDF export |
| Guide | `guide/index.html` | Self-contained brand book with its own inline script (copy-to-clipboard tokens, contrast calculation, logo PNG export) |

**Notable engineering decisions (each with evidence):**
1. **Designs as data plus code, not images.** Each design is a registry tuple `[archetype, surface, mode, kind, params]` that renders to HTML at runtime. Example: `add('insight', [['arc','soft','light',X_], …])` in `engine.js` around lines 1337–1430. One archetype set yields 220 designs × 2 formats × 2 languages × 2 modes.
2. **Tokens come from the design system.** The engine header says: "Values: Wejdan design system (Claude Design, tokens.json) + Figma page 13 masters." Semantic palettes `light`, `dark` and `violet` (`PAL`) and 8 named surfaces (`SURF`: plain, subtle, soft, brand, aurora, frost, ink, violet) are defined in `engine.js` lines 15–64.
3. **Separate type ladders for Arabic and English.** `LAD` (around line 81) defines index-aligned `en`/`ar` [size, line-height] ladders for display (`d`), quote (`q`), body (`b`) and number (`n`). Arabic uses taller line-heights, for example display `[200,236]` (AR) against `[190,202]` (EN).
4. **Auto-fit text algorithm** (`E.fit`, around lines 296–370). It steps each text down its ladder until it fits, chooses which element to shrink by weighted priority (`data-pr`), then tightens gaps and padding, and as a last resort hides secondary elements in `data-drop` order. It reports `{ok, dropped, shrink}` to the UI.
5. **Figma provenance flag.** Nine archetypes are flagged as coming from the Figma masters (`FIGMA` set: arc, centerStar, imageCard, timeline, quoteGlow, announce, chart, band, centerPill). The gallery shows a «من فيقما» ("from Figma") tag on them (`app.js` around line 214).
6. **Storage that degrades gracefully** (`app.js` lines 14–51). All localStorage access is wrapped so it "never throws". Images are stored under separate keys "so a full quota never costs the text edits" (code comment), and a toast warns when the quota is full.
7. **Image downscaling on upload.** Uploaded images are re-encoded to at most 2000 px on the long side, as JPEG at quality 0.86 (`readImage`, `app.js` around line 292).
8. **Safe in-place editing.** Text fields use `contenteditable="plaintext-only"` where the browser supports it. Paste is forced to plain text. Bold, italic, underline and drop are blocked. Enter is allowed only in multi-line fields (`app.js` lines 527–645).
9. **Font detection.** `fontInstalled()` compares canvas text-width measurements across three fallback fonts (`app.js` around line 143). This drives the "Thmanyah not installed" note and its download link.
10. **Cache-busting.** Asset URLs carry `?v=2cc35436bd` (`index.html`).
11. **Lazy gallery rendering.** An IntersectionObserver with a 700 px margin paints cards as they approach the viewport, and the first 4 cards paint at once (`app.js` around lines 185 and 226). A ResizeObserver scales the fixed-size frames into their thumbnails.
12. **Deep links.** Hash routes take the form `#/d/<design-id>/<li|x>` (`app.js` lines 453 and 776–785).

---

## 3. Feature inventory

| Feature | Status | Evidence |
|---|---|---|
| Gallery of 220 designs | IMPLEMENTED | `engine.js` registry (`add(...)` around lines 1337–1430 and the thread `add` around 4178–4210); `app.js` `renderGallery` |
| Filter by platform: LinkedIn / X / both | IMPLEMENTED | `index.html#segFmt`; `app.js` `S.fmt` in `['li','x','both']` |
| Filter by category (11, plus "all") | IMPLEMENTED | `index.html#chipsCat`; `app.js` `filtered()` |
| Language toggle: Arabic / English | IMPLEMENTED | `#segLang`; `LANGS=['ar','en']` |
| Mode: auto / light / dark | IMPLEMENTED | `#segMode`; `S.mode` in `['auto','light','dark']` |
| Style filter: all / plain (سادة) / expressive (معبّر) | IMPLEMENTED | `#segStyle`; `S.style`; `d.kind` |
| Category content form (one edit applies to every design in the category), including repeatable list rows | IMPLEMENTED | `app.js` `buildForm`, `rep`, `arraySchema` |
| "Reset to sample" button for category content | IMPLEMENTED | `#btnReset` |
| Click-to-edit text directly on the design | IMPLEMENTED | `app.js` `prepEditable`, `input` handler |
| Per-design text overrides saved in the browser, with "reset this design's text" | IMPLEMENTED | `DKEY`, `setOv` / `delOv`; `#edReset` |
| Live auto-fit with warnings (too long / font shrank a lot / secondary text hidden) | IMPLEMENTED | `engine.js` `E.fit`; `app.js` `edWarn`, `fitTags` |
| Fit-warning tags on gallery cards | IMPLEMENTED | `app.js` `fitTags` |
| Undo with ⌘Z / Ctrl+Z | IMPLEMENTED (native browser undo inside contenteditable; no custom undo stack found) | hint text in `index.html`; no undo code in `app.js` |
| Image slots (upload, change) | IMPLEMENTED (thread category and image-card archetypes) | `#filePick`, `readImage`, `mediaClick`; `E.FIELDS.thread` includes `image` |
| QR code on the closing frame, with an editable URL | IMPLEMENTED (thread category) | bundled qrcode-generator; `mediaClick` QR popover; sample `qr: 'https://wejdan.info'` |
| Phone and browser mockups for showing work | IMPLEMENTED (thread) | thread designs "Browser · web work" and "Phone · app work" |
| Multi-slide pager (carousel / thread) | IMPLEMENTED | `#edPager`, `edPager()` |
| Signature: name, X handle, role | IMPLEMENTED | `#sigName`, `#sigHandle`, `#sigRole`; `E.SIG` |
| Custom heading-font name, with Thmanyah detection and download note | IMPLEMENTED | `#fontName`; `detectFont()`; `#fontNote` / `#fontOk` |
| PNG export at full size (1200×1500 or 1600×900) | IMPLEMENTED | `rasterize` (snapdom, `dpr:1, scale:1`) |
| PDF export of carousels (one page per slide) | IMPLEMENTED (carousel only) | `exportPdf`; `edPdf.hidden = d.cat !== 'carousel'` |
| Thread export | IMPLEMENTED as **one PNG per slide** from the editor. The gallery download button exports only the first frame for non-carousel designs. Threads have no PDF option. | `exportCurrent` / `exportPngs` (`k=0`) |
| "Both" platforms in one download | IMPLEMENTED (gallery button loops over formats) | `exportPngs(d, fmts(), …)` |
| Predictable file names | IMPLEMENTED: `wejdan-<id>-<linkedin|x>-<lang>[-NN].png/pdf` | `fname`, `app.js` line 732 |
| Site UI theme toggle (light/dark), remembered | IMPLEMENTED | `#btnTheme`; `wjs-theme` |
| Deep link to a design and format | IMPLEMENTED | hash router |
| Brand guide page (22 sections incl. contents; numbered 00–20 + A) | IMPLEMENTED | `guide/index.html`; live fetch |
| Guide: logo downloads, SVG ink/white plus PNG 512/1024/2048 | IMPLEMENTED (per the live page; PNGs generated client-side via canvas) | live guide fetch; canvas/Blob code in guide script |
| Guide: click-to-copy colour tokens, computed contrast ratios | IMPLEMENTED | guide script `copy()`, `cr()`/`lum()` |
| Content marked [CONTENT REQUIRED] in guide | PLANNED / gaps flagged in the guide itself | guide intro text |
| Anything in a TODO or roadmap | none found | grep for TODO/FIXME/planned in non-vendor files: no matches |

No EXPERIMENTAL features were identified.

---

## 4. Counts actually present

- **Designs: 220.** 11 categories × 20 each, counted from the registry source: insight 20, quote 20, research 20, stat 20, announcement 20, achievement 20, project 20, compare 20, list 20, carousel 20, thread 20. The code comment says "the registry: 10 categories × 20"; thread is added separately.
  - ⚠ **Inconsistency:** the `<meta name="description">` in `index.html` (and on the live site) still says «٢٠٠ تصميم» (200). The README says 220. The code has 220. Wejdan should fix the meta description.
- **Categories: 11.** Arabic names: إنسايت (insight), اقتباس (quote), نتيجة بحث (research finding), stat, announcement, achievement, project, compare, list, كاروسيل (carousel), سلسلة / ثريد (thread). The Arabic labels for stat through list are defined in `engine.js` lines 879–925.
- **Layout archetypes: 40 named** (`NAMES`), plus carousel cover/slide/close variants and thread cover/post/close variants. **9** are flagged "from Figma".
- **Style split:** every design is tagged `plain` or `expr`. I did not compute the exact split per category, but each category block lists both kinds.
- **Platforms / sizes: 2.** LinkedIn (and carousel) 1200×1500 px; X 1600×900 px (`E.SIZES`). Margin 96 px in both.
- **Languages: 2** (AR, EN), with separate sample content per language.
- **Modes:** light and dark, plus "auto" (each design's default mode). There are 3 palettes (light, dark, violet) and 8 surfaces.
- **Export formats implemented:** PNG (all designs) and PDF (carousel only). Guide: SVG and PNG for the logo. No JPG, SVG or video export for posts.

---

## 5. UX and interaction details worth showcasing

- **Two levels of editing:** (a) category content in the side form fans out to all 20 designs in that category; (b) per-design overrides on the canvas. The UI makes the distinction explicit: «النص الحالي من محتوى الفئة. أي تعديل هنا يخص هذا التصميم فقط.» ("The current text is the category content. Any edit here affects this design only.") `app.js` edRender.
- **Constraint as a feature:** "The layout is fixed — only the words change." Editing is plain text only: formatting shortcuts, drag-drop and rich paste are blocked. This prevents off-brand output by design.
- **Honest feedback when text does not fit.** Live, polite (`aria-live`) warnings, for example «النص أطول من المساحة المتاحة في هذا التصميم — اختصريه قليلًا.» ("The text is longer than the space in this design. Shorten it a little.") and «صغُر الخط كثيرًا ليتسع النص — النص القصير يبدو أجمل في هذا التصميم.» ("The font shrank a lot to fit the text. Short text looks better in this design.") It also names any secondary text it hid.
- **Sample-content honesty.** Sample text carries a visible «عيّنة» / SAMPLE pill (`B.pill(... lbl(ctx,'sample'))`). The note «هذا محتوى عيّنة …» ("This is sample content …") disappears once the user edits. Sample content cites real sources, for example "Mishkat, GP2 report §1.4.2" and "WRAF usability test report, pp. 4–5, 10". This matches the guide's principle «الدليل، لا الرأي» ("evidence, not opinion": "no invented numbers, roles or results").
- **RTL-first.** `<html lang="ar" dir="rtl">`; the engine uses logical CSS properties (`insetInlineStart` / `End`) throughout. The chart mirrors direction for Arabic (`xa = ar ? x2 : x1`). Arabic has its own type ladder and fonts (IBM Plex Sans Arabic, Noto Naskh Arabic, Thmanyah if installed). Pager arrows are mirrored (→ for previous).
- **Brand tokens in action:** palettes, surfaces, the W monogram path, the star "sparkle", harlequin and halftone patterns, glow, and arcs are all generated from code (`engine.js` core).
- **Accessibility signals:** `aria-pressed` segmented controls, `aria-live` status regions, `aria-label` on every thumbnail and media control, keyboard Enter/Space on image and QR slots, Escape closes popovers, `aria-current` on the pager, and a `prefers-reduced-motion` media query (`style.css`). No accessibility audit results exist. Do not claim WCAG conformance.
- **Responsive:** breakpoints at 1000 px and 560 px (`style.css`). The content panel collapses by default under 1000 px (`app.js` around line 804).
- **Privacy:** no server and no sign-in; edits stay in the browser's localStorage (README).

---

## 6. Visual assets available

| File | Type | Dimensions | Notes |
|---|---|---|---|
| `assets/brand/W-monogram-ink.svg` | SVG | 227×205 (viewBox 0 0 227 205) | Official ink mark (#0E121C per guide) |
| `assets/brand/W-monogram-white.svg` | SVG | 227×205 | White mark |
| `assets/favicon.svg` | SVG | viewBox 0 0 227 205 | Favicon |

The repo contains **no raster images and no screenshots.** The guide's PNG logos (512/1024/2048) are generated in the browser on download; they are not files in the repo.

**Screenshots still to capture from the live site** (suggested list; use the "test" name for any content typed during capture if anything is saved):
1. Gallery, desktop, Arabic, "all categories", showing the count line and fit tags.
2. Gallery filtered to one category with platform "both" (LinkedIn and X thumbnails side by side).
3. Editor with a text field focused mid-edit (caret visible), plus the fit warning showing.
4. The same design in AR and EN, and in light and dark (a 2×2 grid).
5. Carousel editor with the pager, plus the downloaded PDF opened.
6. Thread design with phone or browser mockup and the QR closing frame.
7. Mobile view under 560 px.
8. Guide: contents page, logo-system chapter (size ladder and misuse grid), colour tokens with contrast pairs.
9. Exported PNGs at full size (1200×1500, 1600×900) to show output fidelity.
10. Short screen recording: typing into a title and watching it re-fit live.

---

## 7. Metrics and test results

**None.** There are no tests, analytics, usage numbers or user-testing results in the repo or on the live pages. The "Mishkat" and "WRAF" findings in the sample content belong to *other* projects and are not metrics for this one.

---

## 8. Gaps and questions only Wejdan can answer

1. **Role and authorship:** what did she do herself (concept, design system, Figma masters, specification, code), and what did AI coding agents do? The engine header cites "Claude Design, tokens.json". Memory suggests the site was built through an AI-assisted workflow. This must be stated accurately in the case study.
2. **Timeline:** start date and duration. The shallow clone shows only the HEAD commit (2026-10-23). A full `git log` would give a date range.
3. **Team:** was it solo?
4. **Why she built it:** what was the pain with the previous workflow (Figma or Claude Design or Canva per post)? Memory says she wanted it "not dependent on Claude Design". She needs to confirm this in her own words.
5. **Usage:** has she published posts made with it? How many? Any time saved? (Only if she has real numbers.)
6. **Users:** is it only for her, or meant for others too?
7. **Source files:** where do `src/thread.js` and `cats.js` and the build step live? Is that repo public?
8. **Design decisions:** why 20 per category, why the plain/expressive split, why fixed layout? Were there iterations she can show (before and after)?
9. **Thmanyah font:** a licensing or design rationale for detect-only rather than shipping it.
10. **Fix needed:** the meta description says 200, but there are 220 designs.
11. **Guide placeholders:** which [CONTENT REQUIRED] items remain open?

---

## 9. Suggested case-study angle and interactive idea (SUGGESTION, not evidence)

**Angle (suggestion):** "Turning a brand system into a tool that protects it." The project shows:
- **Product/UX:** a deliberate constraint ("only the words change"), a two-level content model, and honest system feedback when text does not fit.
- **HCI and accessibility:** RTL-first bilingual interaction, ARIA live feedback, keyboard support, reduced motion.
- **Design systems:** tokens, separate AR and EN type ladders, 40 archetypes generating 220 × 2 × 2 × 2 variants, and Figma provenance tracked per design.
- **Engineering literacy:** a static, serverless architecture, the auto-fit algorithm, graceful storage limits, client-side PNG and PDF export.
- **Evidence ethics:** SAMPLE badges and sourced sample content.

Keep the authorship framing accurate (see Gap 1).

**Interactive presentation idea (suggestion):** embed a live mini editor in the case study. Show one real archetype (for example "Quote glow") at reduced scale, with a text box beside it. As the visitor types, the frame re-fits live and shows the same warnings («صغُر الخط…», "font shrank a lot"). Add AR/EN and light/dark toggles and a LinkedIn/X switch so the four variants flip instantly. A small counter could make the scale visible: "1 archetype → 220 designs × 2 platforms × 2 languages × 2 modes". Finish with a "Download PNG" button that runs the real export. The simplest route is to link or iframe the live Studio with a deep link such as `#/d/quote-01/li`. Embedding the engine itself would need its MIT vendor licences carried along and Wejdan's approval.
