# PROJECT STATE — WEJDAN.INFO Redesign

Single source of truth for the continuous loop. Every cycle reads this first and updates it last.

## Run status
- Status: RUNNING
- Stop rule: owner says "وقف" / STOP, or file `portfolio-ops/controls/STOP_REQUESTED` exists → do not schedule the next cycle.
- Branch: `feature/redesign-v2` (local only — push access to GitHub was refused by the environment; delivery is a git bundle/patch until the owner attaches the repo with push access)
- Production (`main`, wejdan.info): untouched. Never merged or deployed by the loop.

## Current cycle
- Cycle: 0003
- Phase: 2/3 — Define + four-project source audits
- Next task: collect S-03 Ittisaq + A08 motion utilities (running) → review/commit A08 diff → S-06 four distinct project presentations (A04) → DSN-01 Claude Design mock
- Loop: send_later every 5 min (first scheduled 02:33 UTC)

## Completed
- B001 Environment inspection — repo cloned, Node 22, npm 10, Astro ^5.14, Tailwind 3, React 18, 11 case-study JSON files, GitHub Pages deploy workflow
- B002 Ops structure created (this folder)

## Blocked / needs owner
- Push access to wejdan0404/portfolio (needed to open the Draft PR)
- Identity of "عمر" reference portfolio
- 4th featured engineering project
- Freelance document FL-383639302 validity (before any payment work)
- Price approval (no price numbers in the public repo)
- Per-project role/year/team/'My contribution' in Wejdan's words (launch blocker for featured cases)
- Approved CV file for /cv

## Research references (Claude Project docs)
- portfolio/2026-11-21-master-execution-plan.md
- portfolio/2026-11-21-technical-deep-dive.md
- portfolio/2026-11-21-saudi-designers-and-references.md
- portfolio/2026-11-21-project-analysis-and-research.md
