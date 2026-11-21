# wejdan.info redesign — delivery summary (2026-11-21)

For Hamdan. Every line points to evidence in this repo. Branch `feature/redesign-v2`: 52 commits on top of `main` (67bde30). **Production (`main`, wejdan.info) is untouched.**

## 1. What was built
| Area | What | Evidence |
|---|---|---|
| Identity on the web | Dark-first Wejdan identity: aurora, halo, gradient star, grain, W monogram (Ink 900 / White only), Western digits, no Arabic letter-spacing | `src/styles/tokens.css`, `src/components/brand/*`, `docs/design/IDENTITY_EXTRACT.md` |
| Home | Hero, project explorer (4 projects), tools orbit, about, contact | `src/pages/[locale]/index.astro` |
| Work | Explorer page + 4 case studies, each with one interactive demo: Masar quiz, Rafiq role switcher, Studio live editor, Ittisaq day builder | `src/pages/[locale]/work/*`, `src/components/case/*`, `src/data/cases.ts` |
| Pages | About, Services (no prices), Contact, CV (waiting for the PDF), bilingual 404 | `src/pages/[locale]/*.astro`, `src/pages/404.astro` |
| Languages | Arabic RTL default + English LTR, 41 pages + 404 (42 built) | `npm run build` |
| Design-first | Every visible page exists in Claude Design before code | Canvas: https://claude.ai/artifact/SWqUP5HtMaYHJn9hXcWYfn · snapshots in `docs/design/canvas-snapshots/` |

Scope kept as instructed: exactly 4 projects (Wejdan Studio, Rafiq, Ittisaq, Masar); no prices anywhere in the repo; no surname; no BMW marks; no Ittisaq repo/live link.

## 2. How it is verified (every cycle)
| Check | Result now | How to re-run |
|---|---|---|
| Build | 42 pages | `npm run build` |
| Type check | 0 errors | `npx astro check` |
| Content guards | surname 0 · prices 0 · BMW 0 · gendered imperatives 0 | `python3 scripts/qa-guards.py` |
| Accessibility (automated) | axe: 0 violations on 12 pages × dark/light | `scripts/axe_run.py` (needs axe-core) |
| Visual change control | deterministic screenshots, 22 per run; any change must be intended | `scripts/pxshots.py` + `scripts/pxdiff.py` |
| Lighthouse mobile (cycle 0039) | perf 92–100, a11y 100, best practices 100, SEO 100, CLS ≤ 0.016 on home + 4 cases, AR/EN | see table below |
| Keyboard + screen-reader cues | tab order, visible focus, arrows in RTL, live announcements in demos | `docs/audit/KEYBOARD_AND_IMAGES_2026-11-21.md` |
| Reflow | 320px with text at 200%: no horizontal overflow on home, work, 4 cases, About/Services/Contact/CV | `CYCLE_LOG.md` cycles 0030, 0037 |

Lighthouse mobile, cycle 0039 (local preview, Chromium headless):

| Page | Perf | A11y | BP | SEO | LCP |
|---|---|---|---|---|---|
| /ar/ | 94 (3 runs, after cycle 0040 fix; was 92–93) | 100 | 100 | 100 | ≈3.0 s (was 3.1–3.3) |
| /en/ | 98 | 100 | 100 | 100 | 2.3 s |
| /ar/work/rafiq · /en | 97 · 99 | 100 | 100 | 100 | 2.3 · 1.9 s |
| /ar/work/masar · /en | 98 · 98 | 100 | 100 | 100 | 2.3 · 2.2 s |
| /ar/work/ittisaq · /en | 97 · 99 | 100 | 100 | 100 | 2.4 · 1.7 s |
| /ar/work/wejdan-studio · /en | 98 · 100 | 100 | 100 | 100 | 2.5 · 1.8 s |

Note: Arabic home LCP was slower than English because of font swap (3 Arabic font preloads); cycle 0040 trimmed it to ≈3.0 s with no visual change. The rest is the weight of the Arabic font itself.

Not verified by automation (needs a person): real VoiceOver/TalkBack pass, real phones, native review of Arabic copy Claude wrote.

## 3. Waiting — on whom
**Hamdan**
1. Push access, or push the bundle yourself (below). Until then the work exists only in the backup files.
2. Approve the designs (DSN-02 home/work/cases, DSN-03 pages) and the radius proposal board (28→32, 14→12).
3. Thmanyah font files + which family for headings (decision D014; you hold the licence).
4. Owner copy questions (OWN-06): WCAG claim, listed research methods, "available for freelance", About principle 1 AR≠EN.
5. LinkedIn `wejdan-uiux` correct? · keep or delete the 9 legacy pages · keep "BMW" in Masar's name?
6. Rafiq: which version (Figma V6 study vs safety bracelet + app) and solo or team (OWN-07).

**Wejdan**
1. Role, year, team and "My contribution" per project.
2. CV PDF (+ experience and training as she writes it).
3. Native review of the Arabic copy.
4. Fixes in her own repos: Studio meta (200→220), Masar QA notes, Ittisaq base path, token rotation before any Ittisaq link.

Full list with status: `portfolio-ops/MASTER_BACKLOG.md`.

## 4. Restore the backup and preview locally
```bash
git clone wejdan-portfolio-redesign-v2-full.bundle wejdan-portfolio -b feature/redesign-v2
cd wejdan-portfolio
npm install
npm run build && npm run preview     # http://localhost:4321/ar/
```
To publish the branch for review (no merge): `git remote add origin https://github.com/wejdan0404/portfolio.git && git push -u origin feature/redesign-v2`.

## 5. Why production stays untouched
- `main` deploys straight to wejdan.info on push (`.github/workflows/deploy.yml`); one merge = live.
- Content still has visible placeholders waiting for Wejdan ("[year]", "[solo or team]", "My contribution", CV PDF).
- Owner approvals above are not given yet, and the Thmanyah heading change will alter every page.
- Order to go live: approvals + content → review the pushed branch → merge by the owner.
