# ARCHITECTURE BASELINE (2026-11-21)

Owner: A17 astro-frontend-architect · Branch `feature/redesign-v2` @ `0d7f62a` · Research only, no source changed.
Measured with `npx astro build --outDir /tmp/a17dist` (36 pages, ~11 s), so the tracked `dist/` was not touched.

Installed versions (`npm ls`): astro 5.18.2, @astrojs/tailwind 6.0.2, tailwindcss 3.4.19, @astrojs/react 4.4.2, @astrojs/sitemap 3.7.4, @astrojs/check 0.9.10, react 18. `package.json` engines `node: 20.x`; this box runs Node 22.23.5. Latest on npm today: astro 7.4.13, tailwindcss 4.3.5, @tailwindcss/vite 4.3.5, @astrojs/react 7.1.9.

---

## 1. CLAUDE.md / README.md vs code

### CLAUDE.md — stale or historical
| Statement | Reality |
|---|---|
| "This repo contains nothing but a placeholder `index.html`… building from scratch" (top note) | Historical. A full Astro site exists: 9 page files, 25 components, 11 case studies. |
| §3 tokens block puts `:root:not([data-theme="light"])` next to `[data-theme="dark"]` outside the media query | Changed on purpose. `src/styles/tokens.css` moved auto-dark under `@media (prefers-color-scheme: dark)`, with a comment saying why. Keep the code version. |
| §4 "do not serve خط ثمانية"; §12.4 "Thmanyah font cannot be used on this site" | Partly stale. The code has a `local()`-only "Thmanyah Local" face (`tokens.css` lines 1–95), first in `--font-arabic`. No file is served or committed, which matches the licence. §4 says the same thing, so §4 and §12.4 contradict each other: §4 is current. |
| §5.1 inline `<head>` script that sets `lang`/`dir` from `?lang`/localStorage | Not used. `lang`/`dir` are server-rendered per route (see §4 below). Only theme is set by an inline script. |
| §6 project view = **dialog on desktop + page on mobile**, sticky TOC with scroll-spy (`aria-current` on section buttons) | Not built. `ProjectView.astro` is a full page only. There is no `<dialog>` and no scroll-spy. `aria-current` is used only on the breadcrumb (line 206). There is a sticky `.pv-bar` with a back link. |
| §6/§8 `ProjectViewDialog` / `ProjectViewPage`, `components/ui/` (Button, Badge, Card, Pill) | Do not exist. Buttons are global classes `.btn`, `.btn-primary`, `.btn-ghost` and `.btn-link` in `globals.css`. |
| §7 "six case studies" | 11 JSON entries: arcadea, fairmont-training, flynas-redesign, mental-health-platforms, mishkat, nusuk-accessibility, petcare, rafiq, smart-farm-srs, vui, wraf. |
| §8 `lib/firebase.ts`, `functions/contact.ts`, Firestore contact form (§9, §13.6) | Not built. The contact page uses `mailto:` plus a copy-email button. No backend. |
| §8 "React islands for theme/lang toggle, ProjectView dialog, contact form" | Zero React islands (see §5). All of these are `.astro` with small inline scripts. |
| §8/§9 deploy on Firebase Hosting | Deploy is on GitHub Pages (`.github/workflows/deploy.yml`). README flags this as a deviation. |
| §12.5 "W monogram SVG not available, use text placeholder" | Stale. The real Figma path is in `src/lib/logo.ts` (node 404:5855). `public/brand/w-ink900.svg` and `w-white.svg` exist. |
| §5.8 Eastern Arabic-Indic digits by default | Overridden. README deviation #1 says Western digits everywhere. |

### CLAUDE.md — still true and enforced in code
- Semantic tokens only. Raw hex outside `tokens.css` and the Tailwind config: 8 hits in components (`WorkCard.astro` 39–40, 445–447; `ProjectView.astro` 65–66, 877, 886, 932–934: `#fff` and tint fallbacks `#E7EFFB`/`#1A2240`) and in `textures.css` 65–72 (`#ffffff`). These are small debts.
- `logo-primary` is the only colour the W uses (`Logo.astro` binds `var(--logo-primary)`).
- No letter-spacing on Arabic runs: every `type-*` class has an `html[lang="ar"]` override with `letter-spacing: 0`.
- `button, input, select, textarea { font: inherit }`, and `min-height: 1lh` on text elements: both in `globals.css`.
- Route-based locales `/ar`, `/en` with hreflang alternates: in `Base.astro`.
- Evidence-dot legend (`EvidenceDot.astro`) and review mode (`ReviewFlag.astro`, `?review=1` or `#review` in the `ProjectView.astro` inline script) exist.

### README.md
- True: Astro 5 + Tailwind + React (the React integration is installed, but no island uses it). GitHub Pages deploy. `public/CNAME`. Deviations 1–3.
- Stale: the "Project structure" section leaves out `components/services/`, `scripts/`, the four extra style files, and `lib/logo.ts`. It calls `public/brand/W.svg` a "placeholder W monogram" although real exports exist. Its "Open items" still lists "Real W monogram SVG export" as pending. `public/case-studies/<slug>/` is gitignored; images actually live in `public/img/`.
- Stale comment in `src/lib/i18n.ts` (BASE doc): says the default is `/portfolio`. `astro.config.mjs` now defaults `BASE_PATH` to `/`.

---

## 2. Architecture map

```
astro.config.mjs     static output; site https://wejdan.info; base from BASE_PATH (default "/")
                     i18n { locales [ar,en], defaultLocale ar, prefixDefaultLocale true, redirectToDefaultLocale false }
                     integrations: tailwind({applyBaseStyles:false}), react(), sitemap(i18n ar-SA/en-US)
                     vite.build.assetsInlineLimit 2048
tailwind.config.mjs  TW3 config: colours mapped to CSS vars, fonts, maxWidth measure/layout, spacing.section
src/content.config.ts  Content Layer: glob loader **/*.json in src/content/case-studies; Zod schema with .passthrough()
src/layouts/Base.astro  single layout: fontsource imports (4 weights × 2 families), globals.css, <html lang dir>,
                        meta/OG/hreflang, theme pre-paint inline script, <ClientRouter/>, Header, <main>, Footer,
                        bundled import of scripts/reveal.ts
src/pages/
  index.astro            meta-refresh + inline script: navigator.languages → /ar or /en (Arabic wins if both)
  404.astro              bilingual, uses Base locale="ar"
  [locale]/index.astro   Hero, Chain, SelectedWork, About, Capabilities, Contact
  [locale]/work/index.astro   getCollection + WorkCard + EvidenceDot + Pattern
  [locale]/work/[slug].astro  getStaticPaths over collection × LOCALES → ProjectView
  [locale]/services.astro (558 lines; ServiceBlock, ProcessStrip, PrincipleGrid, HonestyBlock, WorkGrid, Capabilities)
  [locale]/about.astro (AboutStrip, About)   [locale]/contact.astro (mailto + copy)   [locale]/cv.astro (99 lines)
src/components/
  brand/     Logo, LangToggle (plain <a> to other-locale path), ThemeToggle (inline script), Pattern
  sections/  Header (menu inline script), Footer, Hero, Chain, SelectedWork, About, AboutStrip,
             Capabilities, Contact (bundled <script>), ContactStrip (UNUSED: imported nowhere)
  work/      WorkGrid, WorkCard (575 lines), ProjectView (1263 lines), EvidenceDot, ReviewFlag, MetricTile, DeviceFrame
  services/  ServiceBlock (507 lines), ProcessStrip, PrincipleGrid, HonestyBlock
src/lib/     i18n.ts (Locale, dirOf, otherLocale, withBase, localePath, switchLocaleFromPath)
             strings.ts (171 lines, {en,ar} UI string table + pick())
             logo.ts (W monogram path + viewBox)
src/scripts/reveal.ts   IntersectionObserver reveal ([data-reveal]), count-up ([data-count-to]),
                        pointer tilt ([data-tilt]); re-inits on astro:page-load; honours reduced motion
src/styles/  globals.css imports tokens → patterns → textures → depth → sparks, then @tailwind base/components/utilities
.github/workflows/deploy.yml  push main → Node 20, npm ci, npm run build, upload ./dist → deploy-pages@v4
```

Routes built: `/`, `/404`, and for each of ar and en: index, work, 11 × work/[slug], services, about, contact, cv. That is 36 pages. Note: `docs/audit/BASELINE.md` finding 4 ("no /about/ route") is wrong. `/ar/about/` and `/en/about/` are both built.

Styling model: almost all styling is **scoped `<style>` in each .astro file plus CSS custom properties**. Tailwind is barely used: 0 `dark:` utilities, 3 `@apply` (the `.container-*` classes), and almost no utility classes in markup. This matters for the upgrade (§6).

---

## 3. Design tokens (current)

### Colour: semantic, `src/styles/tokens.css`
| Token | Light | Dark |
|---|---|---|
| surface-default / subtle / elevated | #ffffff / #f2f7fe / #ffffff | #0e121c / #181c26 / #222630 |
| surface-inverse / dark | #0e121c / #0e121c | #ffffff / #0e121c |
| text-primary / secondary / muted | #0e121c / #2b3358 / #50545c | #ffffff / #d1d2d5 / #a2a4a9 |
| text-accent / inverse | #4e5c96 / #ffffff | #bedaf7 / #0e121c |
| brand-primary / secondary | #6172b5 / #9bc4ee | #7587cf / #bedaf7 |
| logo-primary | #0e121c | #ffffff |
| border-default / subtle / strong | #9bc4ee / #bedaf7 / #0e121c | #6e7179 / #40444d / #86898f |
| action-default / hover / pressed | #6172b5 / #3d4877 / #2b3358 | #9bc4ee / #bedaf7 / #7faae3 |
| action-disabled / focus-ring / glow-accent | #e5e6e7 / #6172b5 / #9bc4ee | #40444d / #bedaf7 / #bedaf7 |
| overlay-scrim | rgb(14 18 28 / .56) | same |
| status success / warning / error / info | #207f4d / #966400 / #a71a1e / #2169c7 | #78e8af / #ffcd53 / #f78383 / #78b7ff |

Raw primitives exist only in `tailwind.config.mjs`: `ink.900 #0E121C`, `ink.800 #181C26`, `ink.700 #222630`, `ink.600 #2B3358`, `sky.brand #BEDAF7`, `violet.brand #6172B5`. There is no full 50–900 ramp in code.

**Against brand core:** Ink #0E121C, White #FFFFFF, Sky #BEDAF7 and Violet #6172B5 are all present and used as intended. Violet is the light-mode brand/action colour; Sky is the light-mode subtle border and the dark-mode accent/focus colour. The match holds. Points to note:
- Dark-mode `brand-primary` is #7587cf, a lightened Violet, not core Violet. This is deliberate, for contrast.
- #9bc4ee (a deeper Sky step) carries most of the "Sky" work: light-mode brand-secondary, border-default and glow, and dark-mode action-default.

### Typography
- `--font-latin`: "IBM Plex Sans", system-ui, …
- `--font-arabic`: "Thmanyah Local" (local() only), "IBM Plex Sans Arabic", "Geeza Pro", system-ui
- `--font-body` / `--font-display` switch to Arabic under `:root[lang="ar"]`.
- Fontsource weights 400/500/600/700 for both families. Thmanyah Local declares 300/400/500/700/900 with size-adjust 92%, ascent 118% and descent 45.1%.
- **Thmanyah compliance:** no `.otf`, `.ttf` or `thmanyah*` file is in the repo (checked with `find`). **But `.gitignore` has no guard against it**: an agent who drops the font into `public/fonts/` would commit it. Recommendation: add `*.otf`, `*.ttf` and `**/*thmanyah*` (case-insensitive variants) to `.gitignore`.
- Tailwind `fontFamily.sans` hardcodes `"IBM Plex Sans", "IBM Plex Sans Arabic"`, so it bypasses the tokens and Thmanyah. Unused today, but it is a trap.
- Type scale (`globals.css` `@layer components`): display-xl clamp(2.75rem, 7.2vw, 5.5rem) · display-l clamp(1.875rem, 3.4vw, 2.875rem) · display-m clamp(1.5rem, 2.4vw, 2rem) · h2 clamp(1.3125rem, 1.9vw, 1.625rem) · h3 clamp(1.125rem, 1.8vw, 1.375rem) · body 1.0625rem/1.6 (ar 1.8) · small .9375rem · caption .8125rem uppercase (ar .875rem, no case) · eyebrow .75rem 600 .14em. Arabic changes only line-height and tracking. It is not a separate scale, so CLAUDE.md §4 "separate scale" is still open.

### Spacing, layout, radii, motion: not tokenised
- Spacing: one token, `spacing.section` = clamp(4rem, 8vw, 7rem). Widths: measure 68ch, layout 1200px, layout-wide 1360px (`.container-wide`), narrow 760px. Gaps are ad hoc: 0.5rem ×22, 1rem ×19, 0.75rem ×19, 0.4rem ×10, plus 0.25/0.3/0.35/0.6/1.25/1.5/2rem.
- Radii in use (count): 999px ×21 (pills), 12px ×8, 16px ×6, 4px ×5, 20px ×5, 14px ×4, 24px ×3, 50% ×3, 3/6/8/10px. That makes **10+ distinct radii**, which needs a scale.
- Motion: 160ms `ease` ×26 (hover and colour transitions), reveal 700ms `cubic-bezier(.2,.7,.2,1)` with 60ms stagger steps (up to 360ms), tilt 280ms (60ms on hover), view-transition root 220ms, count-up 900ms easeOutExpo (JS), plus 1800ms keyframes. One easing curve is written in two spellings. Reduced motion is handled globally in `globals.css` and in each script.
- Hardcoded layout coupling: `.pv-bar { top: 68px }` in `ProjectView.astro` assumes the header height, and `scroll-margin-top: 5.5rem` in `globals.css` does the same. Make both a `--header-h` token.

---

## 4. RTL / LTR

- **lang/dir are set server-side in static HTML.** `Base.astro`: `<html lang={locale} dir={dirOf(locale)}>`, where the locale comes from `[locale]` `getStaticPaths`. There is no JS flip and no flash. On a ClientRouter navigation between locales, the new document's root attributes are swapped in. The only pre-paint JS sets the theme.
- Root `/` uses a JS + meta-refresh redirect and hardcodes `lang="ar" dir="rtl"`. This is acceptable.
- `404.astro` renders with `locale="ar"`, so the shell is RTL, and the English lines get `lang="en" dir="ltr"` spans. Correct.
- **Logical properties dominate.** 45 uses of `inset-inline`, `margin-inline`, `padding-inline`, `ms-`, `me-`, `ps-`, `pe-`, `text-start` and `text-end`. A grep for `left:`/`right:`, `margin-left`/`margin-right`, `padding-left`/`padding-right`, `text-align: left`/`text-align: right`, and `ml-`/`mr-`/`pl-`/`pr-` across components, pages, layouts and styles found **0 hits**.
- **No `flex-row-reverse` anywhere.**
- Physical-direction leftovers, all small:
  - `globals.css` `.skip-link { border-radius: 0 0 8px 0 }` is physical bottom-right. Use `border-end-end-radius`.
  - `patterns.css` 89–96: gradient masks `to bottom right` / `to bottom left`, with an explicit `[dir="rtl"]` override. Correct, but a manual mirror.
  - `translateX(-50%)` centring with `[dir="rtl"] translateX(50%)` mirrors in `Hero.astro` 253/259, `WorkCard.astro` 434/444, `ProjectView.astro` 923/931 and `depth.css` 57/74. This works, but it is a recurring hand-mirror. Prefer `translate: -50%` with `inset-inline-start: 50%` replaced by grid/`place-self` centring, or a `--dir-sign` custom property (`[dir=rtl]{--dir-sign:-1}`) for every future GSAP/x-transform.
  - `.mirror` utility (`[dir="rtl"] .mirror { scaleX(-1) }`) exists for directional icons.

---

## 5. JavaScript shipped

- **React islands: 0. `client:*` directives: 0.** There are no `.tsx` or `.jsx` files in `src/`.
- Built `_astro/*.js`:
  | File | Raw | Gzip | Loaded by HTML? |
  |---|---|---|---|
  | `client.*.js` (React renderer) | 143.5 KB | 46.1 KB | **No.** Referenced by 0 HTML files. It is dead weight in `dist`, not a visitor cost. |
  | `ClientRouter…js` | 15.4 KB | 5.4 KB | Yes, every page |
  | `Base.astro…script` (reveal.ts) | 2.1 KB | 0.9 KB | Yes, every page |
  
  So the **real JS per page is about 17.4 KB raw / 6.3 KB gz**, plus small inline scripts: theme pre-paint, Header menu, ThemeToggle, contact copy, review mode, and the Contact section script. This corrects `BASELINE.md` finding 1: the 143 KB runtime is emitted but not downloaded. Removing `@astrojs/react` is still right, since it is an unused dependency and an upgrade liability, unless the Explorer island (§7) is written in React.
- Built CSS: `about.*.css` 110.7 KB raw / 21.5 KB gz is the global sheet loaded on 35 of 36 pages. It holds 45 `@font-face` rules: fontsource emits cyrillic, cyrillic-ext, greek, vietnamese, latin-ext, latin and arabic subsets for 4 weights, which is 36 woff2 + 36 woff in `_astro`. Unicode-range means browsers fetch only the subsets they need, but the CSS text is still shipped. Page CSS: `_slug_` 23.5 KB, `services` 17.9 KB, `index` 14.2 + 13.4 KB, `contact` and `about` about 4 KB. Total CSS about 190 KB raw.
  - Cheap win: import only the `latin` and `arabic` subset files, for example `@fontsource/ibm-plex-sans/latin-400.css`, instead of `400.css`.
  - The `.woff` fallbacks are unnecessary for this browser target.
- **Likely bug, verify in a browser:** `components/sections/Contact.astro` line 90 uses a *bundled* `<script>` that binds `.copy-btn` with `querySelectorAll` at module evaluation. With `<ClientRouter/>`, bundled module scripts run once per full load and do not re-run after a soft navigation. So on the homepage reached via an in-site link, the copy buttons are probably unbound. The other scripts use the `window.__wj*Bound` plus delegated-listener pattern, or listen to `astro:page-load`. This one does not.

---

## 6. Upgrade assessment (Astro 5 → 6/7)

What breaks, concretely for this repo:
1. **Node.** Astro 6.0.6+ and 7 require Node ≥22.12, and Astro 7.x pins ≥22.23.4. `package.json` `engines.node: "20.x"` and `deploy.yml` `node-version: "20"` must both change, or CI fails.
2. **`@astrojs/tailwind` 6.0.2** has peer `astro ^3 || ^4 || ^5` and is deprecated. It must be replaced by `@tailwindcss/vite`, which also means moving to **Tailwind v4**:
   - `@tailwind base/components/utilities` (`globals.css` 6–8) becomes `@import "tailwindcss"`.
   - `tailwind.config.mjs` moves to CSS `@theme`, or is loaded with `@config`.
   - The 3 `@apply` uses with responsive variants in `.container-*` need checking.
   - The `darkMode` config becomes `@custom-variant`.
   - `applyBaseStyles:false` has no equivalent, so preflight scope changes.
   - Impact is **low** because utilities are barely used, but preflight changes (border colour, button cursor, placeholder colour) will make visual diffs everywhere.
3. **Zod 3 → 4** (astro 5.18 ships zod ^3.25, astro 6/7 ship zod ^4). `content.config.ts` uses `.passthrough()` twice (deprecated in v4 as `.loose()`), `.default([])` (v4 short-circuits defaults on undefined differently), and `z.union` with objects. All 11 JSON files must re-validate.
4. **Vite 6 → 7 (Astro 6) → 8 (Astro 7).** Watch `vite.build.assetsInlineLimit` and the fontsource asset handling.
5. **`@astrojs/react` 4 → 7** (if kept). Not needed: there are no islands.
6. **ViewTransitions → ClientRouter: already done** (`Base.astro` imports `ClientRouter` from `astro:transitions`). The Content Layer `glob` loader is already in use, so there is no legacy-collections migration.
7. `@astrojs/sitemap` 3.7.x and `@astrojs/check` are minor.

**Recommendation: stay on Astro 5.18 for this redesign. Upgrade as its own isolated cycle after the redesign ships.** Reasoning:
- The redesign will touch nearly every visual file. The upgrade adds a Tailwind v4 preflight change, a Zod 4 schema change and a Node bump, all at once. Combined, any visual regression could not be attributed to either cause.
- Astro 5 is not blocking anything the redesign needs: islands, scripts and content collections all work.
- The upgrade's main value (Vite 8 speed, newer APIs) does not show up for visitors of a 36-page static site.
- The two forward-compatible steps can be done now at near-zero risk:
  (a) avoid new Tailwind utilities and `@apply` (keep the scoped-CSS + tokens model, which makes the later TW4 move trivial);
  (b) write any new Zod schema without `.passthrough()`.
- Optional low-risk prep: bump CI to Node 22 now. Astro 5.18 supports it, and the build already passes on 22 here.

---

## 7. Where new code should live

- **`src/components/explorer/`: Project Explorer island.** Proposed files: `ProjectExplorer.astro` (server-rendered list of all cards from `getCollection`, fully usable without JS), `explorer.ts` (progressive enhancement: filter and sort by `tier`, `status`, `methods`), `ExplorerFilters.astro`, and `types.ts`.
  - **Prefer a vanilla TS enhancement over a React island.** The site has 0 islands and about 6 KB of JS. Adding React costs about 46 KB gz for a filter UI.
  - If React is chosen anyway, use `client:visible` (never `client:load`), keep the island to the filter bar, and pass serialisable props only.
  - Bind with `document.addEventListener("astro:page-load", …)` plus an idempotency guard (see the §5 Contact bug).
  - Filter state goes in the URL (`?status=tested`), so links are shareable and the state survives locale switches; `switchLocaleFromPath` must preserve `location.search`, which it currently does not.
- **`src/scripts/motion/`: GSAP utilities.** Proposed files: `gsap.ts` (single dynamic `import("gsap")` plus plugin registration, so it is code-split and loaded only when a page has `[data-motion]`), `tokens.ts` (durations and easings mirrored from new CSS custom properties `--motion-fast`, `--motion-base`, `--motion-slow` and `--ease-out`, so CSS and JS share one source), `dir.ts` (`dirSign()` returns -1 in RTL, applied to every x/xPercent), `reduced.ts` (`gsap.matchMedia()` with `prefers-reduced-motion`), and per-effect modules.
  - Every module exports `init(root)` and `destroy()`, called on `astro:page-load` and `astro:before-swap`, so the ClientRouter does not leak ScrollTriggers.
  - `reveal.ts` stays the no-GSAP baseline. Migrate it into `scripts/motion/` only if GSAP replaces it.
- **`src/config/pricing.ts`: unpublished prices.**
  - Typed export: `export const PRICING = { published: false, currency: "SAR", items: [...] } as const`.
  - Renders only when `published === true`, or in review mode.
  - **Caveat:** this is a public repo, so anything in `src/config/pricing.ts` is publicly readable on GitHub even if it is never rendered. If prices must stay confidential, keep only the schema and a `published:false` flag in the repo, and inject the values at build time from an env var or GitHub Actions secret (`import.meta.env.PRICING_JSON`) or a gitignored `pricing.local.ts`. Also confirm that no price string reaches `dist/` when `published:false`: grep `dist` in the quality gate.

### Housekeeping noted (not blocking)
- Delete or reuse `components/sections/ContactStrip.astro`, which is unused.
- `ProjectView.astro` (1263 lines) and `WorkCard.astro` (575) are the biggest regression surfaces. Split ProjectView into section partials under `components/work/project/` before redesigning it.
- Fix the stale BASE comment in `lib/i18n.ts`, and update README structure and open items.
