# DECISION REGISTER

| ID | Date | Decision | Source | Reason |
|----|------|----------|--------|--------|
| D001 | 2026-11-21 | Stay on Astro 5.18 for the redesign; Astro 7 / Tailwind v4 upgrade is a separate later task | A17 ARCHITECTURE_BASELINE | Upgrade needs Node 22 CI, Tailwind v4 migration and Zod 4 schema changes — too much risk stacked on the redesign. Supersedes "Astro 7" in the master plan. |
| D002 | 2026-11-21 | Project Explorer built as plain TypeScript + GSAP (no React island) | A17 | Site currently ships zero islands; avoids adding a 143 KB runtime for one feature |
| D003 | 2026-11-21 | No price numbers in the repo — the repo is public. Proposed prices live only in the Claude Project doc | A17 | Committing prices = publishing them |
| D004 | 2026-11-21 | Public name is "Wejdan / وجدان" only | Owner rule 2026-10-03 | Remove surname from site (FIX-04) |
| D005 | 2026-11-21 | Featured set: Mishkat, Arcadea, Rafiq, WRAF (VUI fallback) | A14 CONTENT_AUDIT | Strongest evidence + real screens |
