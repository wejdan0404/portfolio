# Wejdan Portfolio

Bilingual (Arabic RTL by default, English LTR) portfolio for Wejdan (وجدان) at **https://wejdan.info**.
Built with Astro 5 (static output), Tailwind CSS 3, GSAP for motion and plain TypeScript for interaction. No React runtime ships to the browser.

Read `CLAUDE.md` (brief) and `portfolio-ops/PROJECT_STATE.md` (current state and decisions) before changing anything substantive. Decisions are recorded in `portfolio-ops/DECISION_REGISTER.md`.

## Local development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # emits ./dist (42 pages)
npm run preview    # serve ./dist locally
npx astro check    # type check (0 errors expected)
```

## Deploy

Deployment is owner-only. Do not push to `main` or deploy from an agent session.
Pushing to `main` deploys via `.github/workflows/deploy.yml` to GitHub Pages (custom domain in `public/CNAME`).

## Scope

The site shows exactly four projects, in this order (single source: `src/data/featured.ts`):
Wejdan Studio, Rafiq, Ittisaq, Masar. Case-study content lives in `src/data/cases.ts`.
No prices are stored in this repo (it is public).

## Project structure

```
src/
  data/                   featured.ts (the 4 projects), cases.ts (case-study content)
  lib/                    i18n helpers, strings.ts, site.ts (email + profile links, single source)
  layouts/Base.astro      head, header, footer, locale/dir, theme, JSON-LD
  components/
    brand/                Logo (W only), Star, Halo, Grain, toggles
    sections/             Header, Hero, ToolsOrbit, About, Contact, Footer
    work/                 Explorer (project drawer)
    case/                 CaseLayout + one interactive demo per project
    page/                 PageHero, Section, Cards (About/Services/CV pages)
  pages/[locale]/         /ar/* and /en/* routes
  scripts/                explorer.ts and other client scripts
  styles/tokens.css       design tokens (dark default, light opt-in)
docs/                     design canvas snapshots, audits, handback reports
portfolio-ops/            state, backlog, decisions, skills register
```

## Content rules

- Public name is "Wejdan / وجدان" only — no surname anywhere.
- Western digits (0–9) in both languages; Arabic text gets no letter-spacing.
- Neutral voice in Arabic UI copy (no gendered imperatives).
- No invented numbers, roles or outcomes; status labels say what was actually tested.
