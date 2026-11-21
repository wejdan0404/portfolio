# IMPLEMENTATION PLAN — DSN-02 "Rich identity"

Status: **plan only. Nothing here is built until Hamdan approves DSN-02.**
Design source of truth: Claude Design canvas https://claude.ai/artifact/SWqUP5HtMaYHJn9hXcWYfn (local snapshot in `docs/design/canvas-snapshots/`).
Inputs: `IDENTITY_EXTRACT.md` (values, star paths, glow recipes), `COMPONENT_LIBRARY_MAP.md` (licences, sizes, candidates), `ART_DIRECTION.md` §7 (grid, spacing, type), D013.
Branch: `feature/redesign-v2`. No merge to main, no deploy, no prices.

Each step below ends with the same gate: `npm run build` passes (page count unchanged unless the step adds pages), the changed pages are checked in a browser at 390 px and 1440 px in AR and EN, and then one commit is made.

---

## 0. Decisions this plan assumes (owner can override)

| # | Assumption | If the owner says otherwise |
|---|---|---|
| A1 | Dark is the default theme; the light theme stays and is toggled | Swap the `:root` default only (§1.1) |
| A2 | Headline font: the hero keeps the standing owner spec (IBM Plex Sans SemiBold, "not Serif", from source-copy.md) until Hamdan/Wejdan pick in the canvas switcher. Noto Naskh Arabic / Source Serif 4 are loaded as tokens (`--font-display-ar/en`) but not applied. Thmanyah stays `local()` only | One token change |
| A3 | Aceternity is not used; 21st.dev only if the original repo has an open licence | — |
| A4 | Hero sky = React Bits **Galaxy** as one `client:only` island, idle-loaded after LCP; fall back to the zero-React port if Lighthouse mobile < 90 | Step 9 decides |
| A5 | ~~Replace the W~~ — checked 2026-11-21: portfolio `lib/logo.ts` path and the studio file render the same mark (only framing differs). Keep the existing path. | — |
| A6 | The 9 other case-study pages stay untouched and unlinked (D011) | — |

---

## 1. Foundations (CSS only, no JS) — shared files, owner A17/ORCH

### 1.1 `src/styles/tokens.css` (FIX-13, extended)
- Add from ART_DIRECTION §7.2: `--space-1…11`, `--space-section`, `--radius-s/m/l/pill`, `--header-h` (64/72).
- Motion: one set only. Adopt ART_DIRECTION names (`--motion-fast 160`, `--motion-base 280`, `--motion-slow 520`, `--motion-cinematic 800`, `--ease-out`, `--ease-soft`) and keep the extra MOTION_GUIDELINES tokens; delete `src/scripts/motion/tokens.css` and update `tokens.ts` so the numbers match (`D.base 0.28`, `D.slow 0.52`, add `D.cinematic 0.8`).
- Identity tokens from IDENTITY_EXTRACT: `--aurora` (160°: `#0F1220 → #1E243F 50% → rgba(97,114,181,.85)`), `--halo-dark`, `--halo-light`, `--star-grad-a/b`, `--grain-opacity: .07` (marked as proposal: Figma's texture recipe is UNVERIFIED).
- Type scales per language (§7.3), plus `--font-display-ar`, `--font-display-en`.
- Theme default → dark (A1). Keep the existing light block and the `prefers-color-scheme` block consistent.

### 1.2 Fonts
- Add Noto Naskh Arabic 700 and Source Serif 4 700 (OFL) as self-hosted subsets (FIX-10 subsetting at the same time). No Thmanyah files in the repo.

### 1.3 Brand assets
- Replace `public/brand/W.svg`, `w-ink900.svg`, `w-white.svg` with the official monogram (viewBox `0 0 227 205`). Update `Logo.astro`. Clear space ¼ of size, min 16 px.
- New `src/components/brand/Star.astro` (prop `size`, `variant: solid|gradient`, the template path `M12 0C12.55 7.1 …`), `Halo.astro` (radial gradient, star at 48 %), `Grain.astro` (SVG noise overlay, `pointer-events:none`).

Acceptance: build passes; no visual change except colours/fonts/W; contrast AA on every text token in both themes (script check).

---

## 2. Shell — `Header.astro`, `Footer.astro`, `Base.astro`
- Header per HomeDark: W only (no wordmark), nav Work · About · Services · Contact, EN/ع toggle, theme toggle; transparent over the aurora, hairline after scroll.
- Mobile: menu button with `aria-expanded`, full-width panel (MobileDark).
- Fix FIX-12 (copy button rebinding after ClientRouter) via event delegation in Base.

Acceptance: keyboard order, focus ring visible on dark, 44 px targets, RTL/LTR mirror.

---

## 3. Home hero — `Hero.astro`
- Aurora section + `Grain` + CSS star field (12 stars, twinkle 6 s cycle, ≤1 flash per 6 s, static under reduced motion) = the no-JS baseline.
- Copy column 7/12, W + halo 5/12; fold tabs for the 4 projects at the bottom edge.
- Galaxy island layered over the CSS field (step 9) — never the LCP element.

## 4. Project explorer — new `src/components/work/Explorer.astro` + `src/scripts/explorer.ts`
- Server markup first: `<ol>` of 4 buttons + 4 `<article>` sheets, all content in HTML, works with no JS (each row is a link to its case study).
- Enhancement in plain TS + GSAP (D002 stands for the explorer): selection, Flip between sheets, SpotlightCard pointer→CSS-var logic **ported** (≈40 lines, credit header kept), off on coarse pointers and under reduced motion.
- Data: single source `src/data/featured.ts` (FIX-07/FIX-16) listing the 4 slugs in order.

## 5. Tools orbit — `src/components/sections/ToolsOrbit.astro`
- Pure CSS orbit (px radius per ring, even phase per ring as in the canvas), filter chips with a tiny inline script (or `<details>`-free radio inputs for no-JS).
- Tool list fixed to the 12 verified tools; per-project mapping lives in each case-study JSON (`tools: []`).
- Marquee: CSS only, `dir="ltr"` track, paused under reduced motion.

## 6. How I work, About strip, Contact
- Chain reworked into 3 dark cards under a gradient arc (stroke-draw once on enter, GSAP).
- Contact: aurora + halo star at the inline-end (never behind text), copy button (FIX-12).

## 7. Case studies — content + 4 presentations
- Content: add `wejdan-studio.json`, `ittisaq.json`, `masar.json` (AR + EN) from the SOURCE files; update `rafiq.json`. Fields: status (implemented / draft-or-needs-fix / planned lists), facts row, decisions, tools, `[owner]` slots kept as visible placeholders until Wejdan writes them.
- `[slug].astro`: shared aurora hero sheet, facts row, decisions list, status grid, "My contribution", next-project link.
- One interactive island per case study, each loaded `client:visible` below the fold:
  - Studio: template editor in a Safari frame (Magic UI Safari, MIT) — vanilla TS, no React needed.
  - Rafiq: role switcher (existing design) — vanilla TS.
  - Ittisaq: day assembler — the only Motion island (Magic UI AnimatedList pattern, `MotionConfig reducedMotion="user"`).
  - Masar: 3-question quiz + SVG progress ring — vanilla TS; questions copied verbatim from `data/course.json` with the project's own "not an official exam question" label.
- Masar: no BMW photo or roundel anywhere (S-11). Ittisaq: no live-demo link while the build is blank (S-14).

## 8. English
- All strings in `lib/strings.ts` / JSON; EN uses the EN type scale (tight leading, negative tracking); AR tracking always 0.

## 9. Performance gate (decides A4)
- Budget: home ≤ ~52 KB gz JS + GSAP with the Galaxy island, or ≤ ~5 KB + GSAP with the port. Case pages: Ittisaq ≤ ~78 KB, others ≤ 10 KB.
- Lighthouse mobile ≥ 90 (Performance, Accessibility ≥ 95), CLS < 0.05, LCP is text. If Performance < 90 → swap to the zero-React Galaxy port.

## 10. QA before handing back
- Every page AR/EN × light/dark × 390/1440, keyboard-only pass, reduced-motion pass, no-JS pass (content readable, links work).
- `prefers-reduced-motion`: no twinkle, no orbit, no marquee, no Flip.
- Link audit; no surname; no prices; status labels match the SOURCE files.

---

## Build order (one commit per step)
1 tokens/fonts/brand → 2 shell → 3 hero → 4 explorer → 5 orbit → 6 how/about/contact → 7a Masar → 7b Rafiq → 7c Studio → 7d Ittisaq → 8 English pass → 9 performance gate → 10 QA.
(Case-study order follows S-18: simplest interaction first.)

## Still needed from the owner (does not block steps 1–6)
Approve DSN-02 · pick the headline font · Wejdan's role/year/team/"my contribution" per project · LinkedIn handle · CV PDF · push access or accept a git bundle.
