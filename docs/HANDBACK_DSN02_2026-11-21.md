# Hand-back — DSN-02 build (branch `feature/redesign-v2`, not merged, not deployed)

Date 2026-11-21. Design source: Claude Design canvas https://claude.ai/artifact/SWqUP5HtMaYHJn9hXcWYfn.
Range: from `bf38af2` (D013, rich identity) to the commit containing this file. Over that range, `src` and `public` gained 25 files, changed 18 and removed 1, with about +1,800 / −660 lines.

## 1. Files changed
**Added**
- Brand: `src/components/brand/{Star,Halo,Grain}.astro`
- Home: `src/components/work/Explorer.astro`, `src/scripts/explorer.ts`, `src/components/sections/ToolsOrbit.astro`
- Data (single source for the 4 projects): `src/data/featured.ts`, `src/data/cases.ts`
- Case studies:
  - shared layout: `src/components/case/CaseLayout.astro`
  - demos: `MasarQuiz.astro`, `RafiqRoles.astro`, `StudioEditor.astro`, `IttisaqDay.astro`
  - routes: `src/pages/[locale]/work/{masar,rafiq,wejdan-studio,ittisaq}.astro`
- Assets:
  - real screenshots captured from the live sites: `public/img/projects/wejdan-studio/home*.webp`, `public/img/projects/masar/{weeks,quiz}*.webp`
  - share image: `public/og.png`

**Modified**
- `src/styles/tokens.css`: dark default, identity tokens, spacing, radii, per-language type scales, motion tokens (moved here)
- `src/styles/globals.css`: dark `color-scheme`, skip-link fix
- `src/layouts/Base.astro`:
  - font subsets and preloads, `viewport-fit=cover`
  - `og:image` and `og:locale`, JSON-LD
  - single `theme-color`
- `Header.astro`, `Footer.astro`, `Hero.astro`, `About.astro`, `Contact.astro`, `AboutStrip.astro`, `Logo.astro`, `ThemeToggle.astro`
- `src/pages/[locale]/index.astro`: new section order
- `work/index.astro`: shows the 4 projects only
- `work/[slug].astro`: excludes the 4 featured slugs
- `about.astro`, `cv.astro`: contrast fixes
- `src/scripts/motion/{index,tokens}.ts`

**Removed**
- `src/scripts/motion/tokens.css`, now merged into `tokens.css`

## 2. Functional changes
- Home order is Hero → Explorer → Tools → How I work → Contact.
- **Explorer:**
  - Rows select one sheet at a time, on hover, focus or click.
  - With JavaScript off, all four sheets are shown.
- **Tools filter:** pure CSS (radio + `:has`).
- **Case demos:**
  - Masar: 3 questions copied verbatim with a progress ring.
  - Rafiq: an ARIA tab switcher.
  - Studio: a text-fit editor.
  - Ittisaq: an energy/time day arranger with accept, later and restore.
  - Every demo has a fallback when JavaScript is off.
- `/work` lists the 4 projects only. The 9 legacy pages are still reachable by URL (D011).
- **FIX-12:** the copy-email button works after client-side navigation.
- **Theme:** dark is the default. Light is an explicit choice that is remembered.

## 3. Visual changes
- **Identity surfaces from the studio's own templates:**
  - aurora gradient
  - glows made with gradients, not blur
  - a white→sky gradient star
  - grain
  - a CSS star field kept out of the text columns
  - the W on a halo, never boxed
- Fixed display type, no transform tricks.
- Headlines stay in IBM Plex Sans (the owner's "not serif" spec). The serif fonts are not loaded until the owner picks one.

## 4. Design system changes
- New tokens:
  - `--aurora`, `--halo(-dark/-light)`, `--star-a/b`, `--sheet`, `--sheet-deep`, `--hairline`, `--grain-opacity`
  - `--space-1…11`, `--space-section`, `--radius-s/m/l/pill`, `--header-h`
  - `--fs-*`, `--lh-*`, `--tr-*` (Arabic tracking is 0)
  - motion tokens following ART_DIRECTION §7.2
- `--font-arabic` now includes Plex Sans Latin, so Latin words inside Arabic text use the same family.

## 5. Verification
- **Build:** 42 pages.
- **Lighthouse, mobile emulation:**
  - performance 92–100, accessibility 100, best practices 100, SEO 100, CLS ≤ 0.016
  - see `docs/audit/LIGHTHOUSE_2026-11-21.md`
- **Accessibility:**
  - axe-core on 12 pages × dark/light: 0 violations
  - keyboard walk and visible focus checked
  - no horizontal scroll at 320 px
  - reduced motion checked
  - see `docs/audit/ACCESSIBILITY_2026-11-21.md`
- **Playwright interaction runs:**
  - full Masar quiz run, including a check that focus does not move on page load
  - Rafiq arrow keys
  - Studio worst-case text at 320/390/1440
  - Ittisaq later / restore / empty states
- **RTL checker:** 0 errors.
- **`astro check`:** 26 type errors, all in pre-existing files that were not touched (`components/services/*`, `WorkGrid.astro`). None are in the new code.

## 6. Risks and assumptions
- Not tested with a real screen reader, on real phones, or in Safari.
- "Continue" (13:00) was treated as approval of DSN-02. The owner has not explicitly said "approved".
- The About, Services, Contact and CV pages only received token-level changes. They were never designed in the canvas, so they look plainer than home and the case studies.
- Owner slots `[ ]` are visible on the case pages: year, solo or team, "My contribution".
- The Galaxy WebGL island was not built. The CSS star sky met the design and the performance gate.
- The legacy `Chain`, `SelectedWork` and `Capabilities` components remain in the repo. Capabilities is still used on /services.

## 7. Waiting on Hamdan
1. Push access to `wejdan0404/portfolio`, or approval of a git bundle.
2. An explicit approval of DSN-02, and the headline font (Plex, or a serif from the canvas switcher).
3. LinkedIn `wejdan-uiux`: confirm it.
4. Keep or delete the 9 legacy case pages.
5. Masar's public name with or without "BMW". BMW photos and marks are already excluded.
6. Whether the visitor-facing feminine wording on Contact («تواصلي معي») should stay. The rest of the site uses masculine generic.

## 8. Waiting on Wejdan
1. For each project: role, year, solo or team, and "My contribution" in her own words.
2. The three "How I work" sentences, if she wants them different from source-copy.
3. CV PDF and graduation date.
4. Fixes in her own repos:
   - Ittisaq live build: change the base to `/ittisaq/`.
   - Studio meta description: 200 → 220.
   - Rotate the Ittisaq repo tokens. This is reported by the repo's own document; I did not verify it.

## 9. Next recommended step
Design About, Services, Contact and CV in the Claude Design canvas in the same identity, then build them. Do a real-device and screen-reader pass before any deploy.
