# ART DIRECTION (2026-11-21)

Owner: A04 creative-director · Branch `feature/redesign-v2` · Design only, no source changed.
Inputs read: `docs/audit/ARCHITECTURE_BASELINE.md`, `docs/audit/CONTENT_AUDIT.md`, `docs/audit/BASELINE.md`, `src/styles/*.css`, `src/components/sections/Hero.astro`, `src/components/brand/*`, `public/brand/W.svg`, `src/lib/logo.ts`, `src/content.config.ts`.

---

## 0. Fixed ground (applies to every direction)

These are inputs, not choices. A direction that breaks one of them is rejected.

| Constraint | What it means in practice |
|---|---|
| W monogram is the primary mark | Use `W_MONOGRAM_PATH` from `src/lib/logo.ts` as-is. Never redraw, smooth, re-trace, outline-stroke, split into parts, or animate its path points. Allowed motion is on the *container* only: opacity, scale (uniform), and a mask/clip wipe that reveals the filled shape. |
| Four core colours | Ink #0E121C, White #FFFFFF, Sky #BEDAF7, Violet #6172B5. Existing semantic tokens in `tokens.css` (including derived steps #9BC4EE, #7587CF, #2B3358, #3D4877) stay the only way colour reaches a component. No new hues. Per-project tints must be mixes of the core four (`color-mix`), not new colours. |
| Fonts | IBM Plex Sans / IBM Plex Sans Arabic ship. "Thmanyah Local" stays `local()`-only, first in `--font-arabic`. Every layout must be designed and approved **in Plex Sans Arabic**, because that is what visitors see. |
| Aesthetic | Soft, flowing, professionally refined. Curves, not corners. This rules out the harlequin diamond lattice and the `diamond` spark as primary motifs (see §6 Don't). |
| Logo meaning | Letter = the person at the centre. Open arc = a system that does not close on its user. Three stars = evidence, not opinion. Open curve = continuity after handover. Graphic language is derived from these four ideas; the mark itself is not dismantled to get them. |
| Voice | Saudi / Jeddah-Makkah rooted. No lead lines about "human impact" or "defending the human". Public name "Wejdan / وجدان" only (the surname is still in `Hero.astro`, `Logo.astro`, `strings.ts` and `pages/index.astro` per CONTENT_AUDIT X4 and must go). |
| Honesty | The site shows `tested` vs `planned` truthfully (CONTENT_AUDIT §0, §14). Visual design must make a spec count look different from a measured result. |
| Engine | GSAP 3.13+ (free, incl. Flip, ScrollTrigger, SplitText). Not installed yet: `npm i gsap`. Arabic SplitText: `type: "words,lines"` only, never `chars` (breaks letter joining). |
| Codebase | Astro 5.18, scoped CSS + tokens, `<ClientRouter/>`, ~6 KB gz JS today, 0 React islands. Explorer is vanilla TS progressive enhancement (ARCHITECTURE_BASELINE §7). |

---

## 1. Direction 1 — Premium Interactive Editorial

**Concept.** The portfolio as a quarterly design journal from Jeddah. Each project is a feature story; the homepage is the issue's cover and table of contents. Confidence comes from typography, white space and pacing, not effects.

**Composition.** Asymmetric 12-column layouts with wide margins; big headline blocks set against narrow running text; generous full-bleed image spreads between text sections; folio numbers and running heads (issue number, section name) in the margins.

**Type.**
- EN: Plex Sans 600 at very large display sizes (to 7–8rem), tight tracking (-0.025em), body at 1.125rem with a 64ch measure. Small caps-style eyebrows.
- AR: Plex Sans Arabic 600 display to ~5.5rem, line-height 1.3, zero tracking; body 1.1875rem / 1.9. Editorial impact in Arabic depends on display weight and size, and Plex Arabic is plain at that size. The direction's best typography only arrives with Thmanyah, which cannot ship.

**Colour.** White and Ink dominate (90%+), Violet only for links and the active TOC item, Sky as quiet section grounds. Dark mode is a "night edition" with Ink paper.

**Graphic language.** The open arc as a large crop that frames a spread; the three stars as section dividers ("✦ ✦ ✦" in the four-point spark); the open curve as the end-of-article mark.

**Motion character.** Slow, page-like: line-by-line headline reveals (SplitText lines), image curtains, scrubbed parallax on spreads. Calm, 600–900 ms.

**Project Explorer.** A table-of-contents list: large project titles in a column, a hover preview image that follows the pointer, and a page-turn into the article.

**Risks.**
- The cursor-follow preview over a big title list is now one of the most common Awwwards portfolio patterns; it reads as a template.
- The interaction shows taste, not HCI skill. Nothing in it is a usability argument.
- Arabic display typography is the weakest point, for the font reason above.
- Hover-preview has no touch or keyboard equivalent without a second design.

---

## 2. Direction 2 — Futuristic Human–Computer Interface

**Concept.** The site is an operating system. Visitors "boot" into Wejdan's workspace: windows, a command palette, system readouts, a cursor that reacts to targets.

**Composition.** Full-viewport desktop metaphor: draggable windows, docked panels, status bar with time in Jeddah, coordinates and grid crosshairs.

**Type.**
- EN: Plex Sans plus Plex Mono for labels and readouts, uppercase micro-labels with wide tracking.
- AR: Plex Sans Arabic; mono labels have no real Arabic equivalent, so the Arabic version loses the system voice or becomes mixed-script noise.

**Colour.** Ink default, Sky and Violet as interface light: glowing focus rings, scanlines, luminous panels.

**Graphic language.** The arc becomes a radar sweep, the stars become target markers, the curve becomes a signal trace.

**Motion character.** Fast and mechanical: snapping windows, typed-on text, flicker, glitch transitions, ambient loops.

**Project Explorer.** A file manager window with icon grid, list view toggle and a "preview pane"; opening a project launches it as an app window.

**Risks.**
- Directly contradicts the brand brief: geometric, mechanical, angular. Glow and HUD styling are on the avoid list.
- Window drag, focus management and command palettes are hard to make accessible. A screen-reader user gets a worse site than the plain baseline.
- Highest JS and GPU cost; ambient loops fight the "Twinkle at most once every six seconds" rule in `sparks.css`.
- Recruiters scanning on a phone in under a minute meet a metaphor before they meet the work.
- Saudi/Jeddah rootedness has no natural place in a sci-fi OS.

---

## 3. Direction 3 — Digital Archive / Exploratory Portfolio

**Concept.** "The open archive" (الأرشيف المفتوح). Wejdan's work is kept the way a careful researcher keeps it: every project is a labelled sheet in a drawer, with its provenance, method and evidence status written on the tab. The visitor opens the drawer, pulls a sheet, reads the file. The interaction is itself an information-architecture argument: findable, filterable, honest about what is tested and what is planned. That is HCI skill shown, not claimed.

The soft brand character carries it. These are not office folders: sheet tabs are cut along the logo's open curve, the drawer edge follows the open arc, and the archive never closes. There is always one sheet slightly lifted, an invitation to continue.

**Composition.** A quiet editorial base (white/ink paper, wide margins, one strong headline per screen), with one rich interactive object per page: the drawer on Home and /work, the file on a case study. Everything else stays still.

**Type.**
- EN: Plex Sans 600 for display, 400/500 for text; file labels in Plex Sans 500 at small sizes with tabular numerals (`font-variant-numeric: tabular-nums`). No mono font needed.
- AR: Plex Sans Arabic 600 display, 400 text at a larger size and taller leading than EN (own scale, §7.3). File labels in Arabic first, Latin tokens (n=6, SUS) isolated with `<bdi>`.

**Colour.** White paper and Ink type. Sky is the "sheet" colour (each project sheet a tint mixed from Sky and White, or Ink and Violet in dark). Violet marks the one active thing: the lifted sheet, the focused row, the current chapter. No gradients on text, no glow fields except the single permitted hero glow.

**Graphic language (derived, never dismantling the mark).**
| Logo idea | Derived element | Where |
|---|---|---|
| Letter, the person at the centre | The W sits on the cover of every sheet that has no screenshot (`coverTreatment: "brand"`), always whole, always centred | Brand covers, favicon, header |
| Open arc | A single soft arc stroke (new SVG, 1.25px, not cut from the logo) that forms the drawer's top edge and the progress line in a case study. Open at one end, always | Explorer drawer, case-study progress |
| Three stars, evidence | The four-point spark marks *evidence items only*: one spark per measured finding. Never a rating, never decoration | Evidence ledger, file labels |
| Open curve, continuity | The sheet tab's top edge is a soft S-curve; the case study ends with the curve leading to the next sheet | Tabs, "next project", contact |

**Motion character.** Paper-soft and physical, never springy-cartoon: sheets lift a few pixels with a slow ease-out, slide with a slight lag, settle. Fast feedback (≤160 ms) on hover and focus, slower (520–800 ms) only for the one cinematic moment per page: opening a file.

**Project Explorer.** A drawer of tabbed sheets with an index rail; detailed in §7.5.

**Risks.**
- Skeuomorphic kitsch: paper textures, fake shadows, office-folder icons. Mitigation: no folder icons, no paper photographs, one grain texture at the existing low opacity, flat sheets with one shadow token.
- The metaphor hides content: if it takes a click to see what a project is, the explorer failed. Mitigation: titles, one-line summary and evidence status are always visible without interaction.
- RTL: the stacking and tab offsets must mirror; a hand-mirrored transform is error-prone. Mitigation: one `--dir-sign` property and `dirSign()` helper for every x-transform.
- Over-labelling: too many file metadata fields make it look like a database. Mitigation: four labels maximum on a tab (§7.5).
- "Archive" can sound like old work. Mitigation: public label is "الأعمال / Work"; "archive" lives in the interaction, not the nav.

---

## 4. Scores (1–5)

| Criterion | D1 Editorial | D2 Futuristic HCI | D3 Open Archive |
|---|---|---|---|
| Originality | 3 | 3 | 5 |
| Brand fit (soft, W/arc/stars/curve, Saudi voice) | 4 | 1 | 5 |
| UX clarity (recruiter on a phone, under a minute) | 4 | 2 | 4 |
| Interaction potential (interaction proves HCI) | 3 | 5 | 5 |
| Feasibility on this codebase (Astro 5, vanilla TS, scoped CSS) | 5 | 2 | 4 |
| Accessibility | 4 | 2 | 4 |
| Performance | 4 | 2 | 4 |
| **Total / 35** | **27** | **17** | **31** |

Notes on the scores:
- D2's originality is 3, not 5: OS-metaphor portfolios are a well-worn genre.
- D3 loses a point on UX clarity and accessibility only because it adds a custom component that must be built carefully; the baseline (a list of links) is fully accessible without JS.
- D1 is the safest build and the most forgettable result.

---

## 5. Recommendation

**Direction 3, The Open Archive, as one coherent system.** It is the only direction where the flagship feature, the brand meaning and the content truth all point the same way:
- The Explorer *is* the concept, not a feature bolted onto a theme.
- "Three stars = evidence" becomes a working UI rule (spark = measured finding), which also solves CONTENT_AUDIT X10 and the metric-vs-spec styling problem.
- The soft curve and arc become the shapes of real UI parts (tabs, drawer, progress), so the softness is structural, not decorative.
- It can be built as server-rendered HTML that works without JS, then enhanced with GSAP. That fits the 0-island, 6 KB baseline.

What is deliberately not taken from D1/D2: no cursor-follow previews, no big-type magazine spreads as a theme, no HUD, mono labels, glows or window dragging. D3 uses editorial restraint as its base because the archive needs quiet around it, not because it borrows D1.

---

## 6. Do / Don't

### Do
- Keep every project's title, one-line summary, year and evidence status readable with JS off and motion off.
- Use the spark only to mark a measured finding, with its `n` next to it. A planned project shows no sparks; it shows an outline label "Planned · not yet tested / مخطط · لم يُختبر بعد".
- Style spec counts (Rafiq 4/6/11, VUI 90% target) as labelled facts in body size, never in display numerals.
- One cinematic moment per page (opening a file). Everything else is ≤280 ms.
- Mirror every x-motion with `--dir-sign` / `dirSign()`. Arabic is the default design, English the adaptation.
- Use real Arabic copy in every mock. Design in Plex Sans Arabic.
- Write Arabic in one register per surface (copy owner decides; CONTENT_AUDIT X11 notes mixed colloquial/MSA today).
- Root the voice in place and practice: Umm Al-Qura HCI, Makkah/Jeddah, Hajj/Umrah context (Rafiq), Arabic-first products (Mishkat). Facts only from the content files.
- Respect the existing density ladder in `patterns.css` / `sparks.css` / `textures.css` (one pattern per composition, none behind text).

### Don't
- Don't redraw, smooth, stroke, split or morph the W. Don't put the W inside a sheet tab shape or crop it.
- Don't use gradient text, a "hero + two buttons" opener, three identical cards, bento grids, glowing blobs, glassmorphism, purple gradients, or one reveal animation applied to everything.
- Don't use the harlequin diamond lattice or the diamond/burst sparks in this direction; they are the angular end of the graphic language. Allowed: four-point, thin-four-point, dot, halftone-field pattern (faded), star-dotted-line at subtle.
- Don't show stars as a rating (★★★☆). Evidence is counted, not scored.
- Don't split Arabic by characters. Don't letter-space Arabic. Don't set Arabic in all-caps-style eyebrows.
- Don't block content behind an intro or preloader. Don't scroll-jack. Don't pin a section longer than one viewport.
- Don't use folder icons, paper photographs, drop-shadow stacks, rubber-band springs or page-curl effects.
- Don't put "archive" in the navigation; the nav says Work.
- Don't name supervisors or teammates, and don't show the surname anywhere.

---

## 7. Specification — The Open Archive

### 7.1 Grid and layout

| Breakpoint | Columns | Gutter | Outer margin | Container |
|---|---|---|---|---|
| ≥1280 | 12 | 24px | clamp(48px, 5vw, 80px) | max 1360px (existing `layout-wide`) |
| 960–1279 | 12 | 20px | 40px | fluid |
| 600–959 | 8 | 20px | 32px | fluid |
| <600 | 4 | 16px | 20px | fluid, works at 320px |

- Implement as one CSS grid utility (`.grid-site`, `grid-template-columns: repeat(var(--cols), minmax(0,1fr))`) in scoped CSS, no new Tailwind utilities (ARCHITECTURE_BASELINE §6).
- Text measure: EN 64ch, AR 58ch for body. Headlines constrained by `em`, not `ch` (keeps Thmanyah and Plex wrapping identically, as `Hero.astro` already does).
- Add `--header-h` token (64px mobile, 72px desktop) and use it for every sticky offset and `scroll-margin-top`.

### 7.2 Spacing rhythm

Base unit 4px; the scale is a token set (`--space-*`) in `tokens.css`:

| Token | px | Use |
|---|---|---|
| 1 | 4 | icon gaps |
| 2 | 8 | label gaps, chip padding-block |
| 3 | 12 | chip padding-inline, list row gap |
| 4 | 16 | paragraph spacing, card padding (mobile) |
| 5 | 24 | card padding, grid gutter |
| 6 | 32 | block spacing inside a section |
| 7 | 48 | heading to content |
| 8 | 64 | between sub-sections |
| 9 | 96 | section spacing (mobile/tablet) |
| 10 | 128 | section spacing (desktop) |
| 11 | 160 | before/after the one cinematic block per page |

Section spacing: `--space-section: clamp(96px, 10vw, 128px)` (replaces `spacing.section`). Vertical rhythm inside a section: eyebrow → 12 → headline → 48 → content.

Radii (replace the 10+ ad-hoc radii): `--radius-s 8px` (chips, inputs), `--radius-m 16px` (cards, screens), `--radius-l 28px` (sheets, drawer), `--radius-pill 999px`. The sheet's tab corner is the curve shape in §7.5, not a radius.

Motion tokens (CSS custom properties mirrored in `src/scripts/motion/tokens.ts`):

| Token | Value | Use |
|---|---|---|
| `--motion-fast` | 160ms | hover, focus, colour |
| `--motion-base` | 280ms | sheet lift, preview swap, filters |
| `--motion-slow` | 520ms | section entrances |
| `--motion-cinematic` | 800ms | opening a file (one per page) |
| `--ease-out` | cubic-bezier(.2,.7,.2,1) (existing curve, one spelling) | default |
| `--ease-soft` | cubic-bezier(.45,.05,.25,1) | sheet travel, Flip |

### 7.3 Type scale per language

Arabic is its own scale, not English with a line-height override (closes CLAUDE.md §4 open item). Sizes in rem at 16px root.

| Role | EN size | EN lh / tracking / weight | AR size | AR lh / weight |
|---|---|---|---|---|
| Display | clamp(2.75rem, 1.6rem + 4.6vw, 5.5rem) | 1.02 / -0.022em / 600 | clamp(2.5rem, 1.5rem + 4vw, 4.75rem) | 1.32 / 600 |
| H1 | clamp(2rem, 1.4rem + 2.4vw, 3.25rem) | 1.08 / -0.018em / 600 | clamp(1.875rem, 1.35rem + 2.1vw, 3rem) | 1.38 / 600 |
| H2 | clamp(1.5rem, 1.2rem + 1.2vw, 2.125rem) | 1.15 / -0.012em / 600 | clamp(1.5rem, 1.2rem + 1.2vw, 2.125rem) | 1.45 / 600 |
| H3 | 1.25rem | 1.3 / -0.005em / 600 | 1.3125rem | 1.55 / 600 |
| Body L (ledes) | 1.1875rem | 1.55 / 0 / 400 | 1.25rem | 1.85 / 400 |
| Body | 1.0625rem | 1.6 / 0 / 400 | 1.125rem | 1.85 / 400 |
| Small | 0.9375rem | 1.5 / 0 / 400 | 1rem | 1.75 / 400 |
| Label (file tab) | 0.8125rem | 1.3 / 0.02em / 500, tabular nums | 0.875rem | 1.5 / 500 |
| Caption | 0.8125rem | 1.4 / 0.01em / 400 | 0.875rem | 1.6 / 400 |

Rules:
- Arabic tracking is always 0. Arabic never uses the uppercase eyebrow style; use weight 500 + `--text-accent` instead.
- Max two weights per screen in Arabic (400 + 600), three in English (400, 500, 600).
- Numerals: Western digits (README deviation #1). Metric numerals in `tabular-nums`.
- Mixed runs: wrap Latin tokens in Arabic text (`SUS`, `n=6`, `Figma`, `Flutter`) in `<bdi>` so punctuation does not jump.

### 7.4 Homepage, section by section

Order and purpose. One rich object (the drawer) on the page; everything else is quiet.

**0. Header** (existing, simplified). W monogram at the inline-start (logo only, no wordmark), nav: الأعمال · عنّي · الخدمات · تواصل / Work · About · Services · Contact, then language and theme toggles. 72px, surface colour, hairline border appears only after scroll. No motion beyond the border fade.

**1. Opening (hero)**, `min-height: calc(100svh - var(--header-h))`, but the bottom ~18% of the viewport always shows the tops of the four featured sheet tabs, so the drawer is visible at first paint and the first thing a visitor can interact with is real work.
- Columns (desktop): copy spans 7 of 12 at the inline-start; the W panel spans 4 at the inline-end (existing panel reused: one glow, one soft grain, the whole W at ~60%).
- Content: small label "وجدان · تفاعل الإنسان مع الحاسب" / "Wejdan · Human–Computer Interaction"; one H1 statement of what she does and where, grounded in facts from the content (UQU HCI, Arabic-first and Hajj/Umrah projects, tests with users). The copy owner writes it; art direction requires: a concrete verb, a place or audience, no abstractions, max two lines in Arabic at desktop. One text link "تصفح الأعمال ↓ / Browse the work" that scrolls to the drawer. No button pair.
- Motion (once per session, ≤1.2s, never blocks reading; text is visible from first paint):
  1. W container: mask wipe in the writing direction (inline-start → end), 700ms `--ease-out`. The path is untouched.
  2. The glow fades in behind it, 520ms.
  3. H1 lines rise 12px and fade in by line (SplitText `lines`, Arabic `words,lines`), 60ms stagger.
  4. The four sheet tabs at the fold edge rise 16px with 80ms stagger.
- Mobile: W panel hidden (existing decision), statement + link, tabs visible at the bottom.

**2. The drawer — featured work** (`#work`). Mishkat, Arcadea, Rafiq, WRAF in that order (order fix per CONTENT_AUDIT X9: filter by `tier === "flagship"` and an explicit `featured` list rather than `order` collisions). Full spec in §7.5. Section heading: "أعمال مختارة / Selected work" plus a one-line count "٤ من ١١ ملفًا" is not used (Western digits): "4 of 11 projects · see all".
- WRAF condition from CONTENT_AUDIT §4: if the screens contradiction is not resolved, WRAF's sheet uses the brand cover (W centred) and VUI is the fallback fourth. The layout must work with a brand cover in any slot.

**3. How I work** (`Chain` reworked). Three steps (Research → Decision → Interface) set along one open arc stroke that runs across the section and stays open at the inline-end. Each step: label, H3, one sentence. On entering the viewport the arc draws (stroke-dashoffset) over 800ms once; steps fade in at 1/3, 2/3, end of the draw. Reduced motion: arc and steps static. No cards.

**4. Evidence ledger.** A single horizontal ledger (stacked on mobile), not stat tiles. Three to four *measured* findings only, each: spark · value · label · n · project link. Candidates from the content, all subject to the CONTENT_AUDIT fixes: Mishkat 6/6 scenarios (n=6); Arcadea SUS 79.5 (n=5, labelled indicative, no CI); WRAF 4/7 navigation finding (n=7). Values in H2 numerals with tabular nums. No count-up animation (a count-up makes a small n look like a dashboard). A closing line in Small: "Planned projects are marked as planned. / المشاريع المخططة موسومة بأنها مخططة."

**5. About, short.** 7/12 text, 5/12 for either a portrait (if Wejdan supplies one) or the brand cover. Two short paragraphs: education (UQU HCI), where she works (Makkah/Jeddah, remote), what she wants to do next. Link to /about and /cv. Capabilities move to /services and /about; the homepage keeps a single line of four tags maximum.

**6. Rest of the archive.** A compact index list (not cards) of the remaining 7 projects: year · title · type · status label, each a link. Same rows as the /work explorer index, so it reads as the drawer's lower shelf.

**7. Contact, the open curve.** H2 invitation, email with copy button (fix the bundled-script rebinding bug noted in ARCHITECTURE_BASELINE §5), LinkedIn. A single open-curve stroke leads from the heading toward the email: the "continuity after handover" idea, drawn once on entry. 

**8. Footer.** W small, name, year, language switch, links. Static.

### 7.5 Project Explorer — interaction spec

Files: `src/components/explorer/ProjectExplorer.astro`, `ExplorerSheet.astro`, `ExplorerFilters.astro` (on /work only), `explorer.ts`; motion helpers in `src/scripts/motion/` (`gsap.ts` dynamic import, `dir.ts`, `reduced.ts`, `tokens.ts`). Init on `astro:page-load`, destroy on `astro:before-swap`, idempotent guard.

**Markup baseline (no JS).** An ordered list; each item is one `<a href="/ar/work/<slug>/">` containing the sheet: tab labels, title, one-line `sub`, cover (poster screens or brand W), status label. Fully usable, fully readable, normal Tab order. JS only adds preview, motion and filtering.

**Anatomy of a sheet.**
- Tab: a raised strip at the top of the sheet, offset per index along the inline axis (sheet 1 at the start, sheet 4 at the end), its top edge an S-curve (one SVG `clip-path: path()` shape derived from the open-curve idea, drawn fresh, symmetric so it mirrors cleanly). Tab holds max four labels: `01` index · year · type (e.g. تطبيق جوال / Mobile app) · evidence status.
- Evidence status chip: `tested` → spark + "اختُبر مع مستخدمين · n=6"; audit/expert-review cases → "مراجعة خبير / Expert review" (no spark); `planned` → outline chip "مخطط · لم يُختبر بعد", no spark.
- Body: title (H3 on home, H2 on /work), `sub` (Body), cover area 16:10 holding up to three poster screens at slight overlap or the brand W cover.
- Surface: sheet tint = `color-mix(in oklab, var(--brand-secondary) 22%, var(--surface-default))` light / `color-mix(in oklab, var(--brand-primary) 14%, var(--surface-subtle))` dark. Border `--border-subtle`. One shadow token `--shadow-sheet: 0 1px 0 var(--border-subtle), 0 12px 32px -20px rgb(14 18 28 / .35)`. Radius `--radius-l` on the body.

**Layout.**
- Desktop (≥960, fine pointer): two zones on the 12-col grid. Index rail (4 cols, inline-start): the four sheets' tabs as rows, each row = index, title, status. Stage (8 cols, inline-end): the four sheets stacked with 24px vertical offset and the tab offsets visible, top sheet fully shown. The rail and the stage are the same links (rail rows are the links; stage sheets are `aria-hidden="true"` mirrors with `tabindex="-1"`, so there is one tab stop per project).
- Tablet and touch (any coarse pointer, or 600–959): no rail. Sheets in a vertical stack, each fully visible (tab + title + sub + cover), 24px gap, the tab offset kept as a visual rhythm only.
- Mobile (<600): same as tablet, single column, cover 4:3, poster screens reduced to two.

**States.**

| State | Trigger | Visual | Timing |
|---|---|---|---|
| Rest | — | Top sheet = first featured; others show tab + top 24px | — |
| Hover (fine pointer) | pointer over rail row, 90ms intent delay | Row: Violet index, 2px inline-start rule in Violet. Stage: that sheet moves to the top via GSAP Flip (lift `y: -8px` then settle), the previous top sheet slides back into its slot | `--motion-base`, `--ease-soft`; Flip with `absolute: true`, `nested: true` |
| Focus-visible (keyboard) | Tab / Arrow onto a row | Same as hover plus the global focus ring (`--focus-ring`, 2px, 3px offset) on the row | same; never suppressed |
| Arrow keys | ↑/↓ on a focused row (enhancement only, no roving tabindex, Tab still works) | Moves focus to previous/next row; Home/End to first/last | — |
| Pressed | pointerdown / Enter | Sheet `scale: .985` | 120ms |
| Touch tap | tap a sheet (coarse pointer) | No preview step: tap = open (navigates). Pressed state shows for feedback | — |
| Open | click / Enter / tap | Cinematic transition, below | `--motion-cinematic` |
| Filtered out (/work) | filter chip | Sheet removed with Flip (fade + collapse), remaining reflow | `--motion-base` |
| Empty filter | no match | Message + "Show all" button | — |
| No JS | — | Vertical stack layout for all widths | — |

Never hover-only: everything revealed on hover (top sheet position) is already in the row text.

**Open transition (the one cinematic moment).**
1. On activation, `explorer.ts` sets `transition:name` targets: the sheet's cover gets `view-transition-name: cover-<slug>`, title gets `title-<slug>`. The case-study page uses the same names on its hero cover and H1 (`transition:name` in Astro).
2. Before navigating, GSAP lifts the chosen sheet (`y: -12`, 160ms) and fades the other sheets and the rail to 0.4 (160ms). Then `navigate(href)` from `astro:transitions/client`.
3. Astro ClientRouter's view transition morphs cover → case-study hero and title → H1 (browser-native in Chromium/Safari 18+; Astro's fallback animation elsewhere). Duration set via CSS `::view-transition-group(cover-*) { animation-duration: var(--motion-cinematic); animation-timing-function: var(--ease-soft); }`.
4. On the case-study page, after `astro:page-load`, the file label strip and first paragraph rise in (SplitText lines, 60ms stagger), 520ms.
- Middle-click / Cmd-click / Ctrl-click: not intercepted; the browser opens a tab normally.
- Back button: returns to the explorer with the same sheet on top (state in `history.state`; on /work filters live in the URL, `?status=tested&type=app`, and `switchLocaleFromPath` must preserve `location.search`).

**Filters (/work only).** A row of toggle buttons (`aria-pressed`): Evidence — All · Tested with users · Expert review · Planned; Type — App · Web · Voice · System. A polite live region announces "4 projects shown / ٤ مشاريع" (Western digits: "4 مشاريع"). Filters are buttons, not a listbox; Tab reaches them before the list.

**Reduced motion (`prefers-reduced-motion: reduce`, via `gsap.matchMedia()`).**
- No Flip travel, no lift, no stagger. Hover/focus changes the top sheet with a 120ms opacity crossfade.
- Open: no view-transition morph; a 150ms root crossfade only (`::view-transition-group(*) { animation: none }` + root fade).
- Hero: everything static at final state; no mask wipe.
- Arc/curve strokes: rendered fully drawn.
- Sparks: no twinkle (already enforced in `sparks.css`).

**Accessibility checklist.**
- One tab stop per project; decorative stage mirrors `aria-hidden`.
- Status text is text, not only a spark or colour.
- Contrast: tab labels on sheet tint ≥ 4.5:1 (check `--text-secondary` on the tinted sheet in both themes).
- Touch targets ≥ 44px rows; chips ≥ 44px tall hit area.
- The explorer is announced as a list with a heading; each link's accessible name = title + status ("Mishkat, tested with users").
- No focus trapping anywhere; the explorer is not a dialog.

**Performance budget.** GSAP core + Flip + ScrollTrigger + SplitText loaded by dynamic import only on pages with `[data-motion]`; target ≤ 45 KB gz added JS on Home and case studies, 0 on pages without motion. Poster screens use the existing `-thumb.webp` in the explorer, full-size only in the case study. Covers have explicit width/height. LCP element is the H1 text, never an animated image.

### 7.6 Case-study layout

Route `/[locale]/work/[slug]`. Split `ProjectView.astro` (1263 lines) into partials under `components/work/project/` first (ARCHITECTURE_BASELINE housekeeping), then restyle.

1. **File cover** (arrives through the view transition). Full container width, `--radius-l` sheet with the same tab, title (H1), `sub` (Body L), cover image or brand W. Tab labels: year · type · evidence status · role (role only once Wejdan supplies it; CONTENT_AUDIT X1).
2. **File label strip.** One row under the cover: Context · Methods · Evidence status · Duration (only fields that exist; missing fields are omitted, not shown as "—").
3. **Body with chapter index.** Desktop: 3-col sticky chapter index at the inline-start (المشكلة · المنهج · الأدلة · القرارات · ما بقي مفتوحًا / Problem · Approach · Evidence · Decisions · Still open), text in 7 cols, 2 cols for margin notes (captions, sources). The open-arc progress line runs beside the index and fills with scroll (ScrollTrigger `scrub: true`, transform only). Scroll-spy sets `aria-current="true"` on the active chapter link. Mobile: index collapses into a "In this file / في هذا الملف" disclosure under the label strip.
4. **Problem / Approach.** Text-led, Body size, one supporting image each at most. Images: `--radius-m`, caption below, `role` (persona, storyboard) labelled in the caption ("Persona (fictional)").
5. **Evidence.** The ledger pattern from the homepage, per project. Measured results: spark + value (H2 numerals) + label + n + source note. Spec counts and targets: no spark, Body weight 600, labelled "Design spec / مواصفة تصميم" or "Target, not a result / هدف وليس نتيجة". Quotes: Body L, participant ID only ("P5"). Honest callouts ("No SUS score published") styled as a note with a 2px inline-start rule, not as a warning.
6. **Screens.** One full-bleed band per project (the only full-bleed moment in the body): poster screens in a row that scrolls horizontally on mobile (native scroll-snap, not GSAP), laid out side by side on desktop with soft parallax ≤ 24px (disabled under reduced motion). Sample-data and third-party-IP captions where the audit requires them.
7. **Still open** (`openItems`) and closing paragraph, then the **open curve hand-over**: a curve stroke leads into the next project's sheet tab (Next project). Activating it uses the same open transition.
8. Affiliation disclaimers (Nusuk, Flynas, mental-health platforms, VUI) sit in a Small caption directly under the label strip, not hidden in a footer.

### 7.7 Graphic-language usage table for this direction

| Element | Allowed on | Max per screen | Motion |
|---|---|---|---|
| W monogram | header, hero panel, brand covers, footer | 2 (header + one more) | container mask/opacity only |
| Glow (`.wj-glow`) | hero panel only | 1 per site visit view | fade in once |
| Four-point spark | evidence items, status chip | one per measured finding | none, or the existing twinkle on the hero panel only |
| Open-arc stroke | drawer edge, How-I-work, case-study progress | 1 | draw once / scrub progress |
| Open-curve stroke | tab edge (static shape), contact, next-project | 1 drawn stroke | draw once |
| Halftone-field pattern | section openers away from text, faded | 1 | none |
| Soft grain | hero panel, brand covers | 1 surface | none |
| Harlequin, diamond, burst | not used in this direction | 0 | — |

### 7.8 Build order (for the implementing roles)

1. Tokens: spacing, radii, motion, `--header-h`, `--dir-sign`, Arabic type scale (CSS only).
2. Explorer server markup + no-JS layout (Home + /work), status chips, featured-set fix.
3. `scripts/motion/` scaffolding with reduced-motion and RTL helpers; GSAP dynamic import.
4. Explorer enhancement (hover/focus Flip, open transition with view-transition names), then filters on /work.
5. Case-study partial split, then layout (§7.6).
6. Hero, How-I-work arc, evidence ledger, contact curve.
7. QA pass: ar/en × light/dark × reduced motion × keyboard only × 320px × touch, Lighthouse on Home and one case study.

### 7.9 Open items for other roles (not decided here)

- Hero statement and all public copy, in one Arabic register: copy owner.
- Portrait for About: Wejdan.
- WRAF screens provenance, Mishkat "implemented" claim, role and year per project: Wejdan via the content editor (CONTENT_AUDIT §14).
- Whether VUI replaces WRAF in the featured four: depends on the WRAF fix.
