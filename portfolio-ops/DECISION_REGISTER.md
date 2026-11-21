# DECISION REGISTER

| ID | Date | Decision | Source | Reason |
|----|------|----------|--------|--------|
| D001 | 2026-11-21 | Stay on Astro 5.18 for the redesign; Astro 7 / Tailwind v4 upgrade is a separate later task | A17 ARCHITECTURE_BASELINE | Upgrade needs Node 22 CI, Tailwind v4 migration and Zod 4 schema changes — too much risk stacked on the redesign. Supersedes "Astro 7" in the master plan. |
| D002 | 2026-11-21 | Project Explorer built as plain TypeScript + GSAP (no React island) | A17 | Site currently ships zero islands; avoids adding a 143 KB runtime for one feature |
| D003 | 2026-11-21 | No price numbers in the repo — the repo is public. Proposed prices live only in the Claude Project doc | A17 | Committing prices = publishing them |
| D004 | 2026-11-21 | Public name is "Wejdan / وجدان" only | Owner rule 2026-10-03 | Remove surname from site (FIX-04) |
| D005 | 2026-11-21 | Featured set: Mishkat, Arcadea, Rafiq, WRAF (VUI fallback) | A14 CONTENT_AUDIT | Strongest evidence + real screens |
| D006 | 2026-11-21 | Art direction = Direction 3 "Open Archive": projects as labelled sheets in a drawer; open curve → sheet tabs, open arc → drawer edge + reading progress, star = measured finding only (with n). Angular diamond lattice/burst stars excluded. Explorer works as plain links without JS | A04 ART_DIRECTION (scores 27/17/31 of 35) | Strongest brand fit; explorer is the concept, not an add-on; visually separates tested vs planned work |
| D007 | 2026-11-21 | Design-first: the Open Archive screens are mocked in Claude Design before code | Owner standing rule | Build follows the approved design |
| D008 | 2026-11-21 | IA: keep all URLs, no new routes; home = Hero → Explorer (featured) → How she thinks → Education & training → Services teaser → Contact; Explorer filters in URL (?cat=, ?ev=); filters with <2 results hidden | A03 INFORMATION_ARCHITECTURE | Recruiter reaches Mishkat in 1 click, CV in 1, contact in 3; client reaches Services in 1 |
| D009 | 2026-11-21 | **FINAL SCOPE (owner): exactly 4 projects** — Wejdan Studio, Masar BMW, Ittisaq (Life OS), Rafiq. Each gets its own distinct interactive presentation (not 4 identical cards). No other project is added, researched or proposed. **Supersedes D005.** | Owner message 2026-11-21 | — |
| D010 | 2026-11-21 | Life OS and Ittisaq are the same product → ONE case study titled Ittisaq (Life OS as internal/project origin) | Owner decisions 2026-11-09 (public name اتّساق/Ittisaq, "OS" internal only) + 2026-11-10 (repo wejdan-os renamed to ittisaq) | Prevents duplication |
| D011 | 2026-11-21 | Existing 9 other case-study pages are left untouched (not deleted) and dropped from the featured/explorer set pending owner answer | ORCH | No deletion without owner approval |
| D012 | 2026-11-21 | With 4 projects: no /work filters, no 'rest of archive' shelf; no star/spark anywhere (none of the 4 has a measured user finding); test counts shown as 'What was checked' facts; old rafiq.json bracelet content and pre-V6 images not used | A04 PROJECT_PRESENTATIONS §0 | Evidence rule |

## D013 — Direction change: rich identity, not quiet (owner, 2026-11-21)
Owner: the portfolio must use Wejdan's identity the way Wejdan Studio and the Figma file do (dark ink surfaces, glowing four-point stars, grain, glow, the W with stars, strong display type) and must use the rich interactive component libraries he sent (React Bits, Magic UI, Aceternity UI, 21st.dev, Motion, react-three-fiber) — "not plain".
Supersedes the restraint rules in ART_DIRECTION §6 (no glow, stars only for measured findings, one rich object per page) and D012's "no stars anywhere". Honesty rules stay: no fake metrics, status labels stay.
Consequences: S-05 (study Figma 733-174 + studio guide) becomes the first task; canvas DSN-01 is redone as DSN-02 before any code; React islands become the motion layer (supersedes D002 for rich components); each copied component's licence is checked before use (Aceternity has free and paid tiers).
| D014 | 2026-11-21 | Typography: خط ثمانية for headings only, IBM Plex (Sans + Sans Arabic) for everything else; fewer weights. Supersedes the Plex-only headings note in CLAUDE.md §4 | Owner (Hamdan) states he holds a licence from Thmanyah | Waiting on the font files and the heading family; licence terms not yet seen in repo |

| D015 | 2026-11-21 | Hamdan (real message): from now on, merge to main and deploy are authorised for everything ("من الآن وقدام ادمج وانشر"). Still never: prices (D003), BMW marks, surname, repo/live link for Ittisaq, invented claims. Production changes are verified after deploy. | owner |
