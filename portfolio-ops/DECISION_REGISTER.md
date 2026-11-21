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
