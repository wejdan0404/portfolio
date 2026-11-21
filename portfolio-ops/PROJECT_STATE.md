# PROJECT STATE — WEJDAN.INFO Redesign

Current snapshot only (overwritten each cycle). History lives in `portfolio-ops/cycles/CYCLE_LOG.md`; tasks in `MASTER_BACKLOG.md`; decisions in `DECISION_REGISTER.md`.

## Run status
- Status: RUNNING — project manager: Claude (owner: Hamdan, 2026-11-21)
- Last cycle: 0036 · last commit: see `git log -1`
- Branch: `feature/redesign-v2` (local only; no push access). Backup: full git bundle sent to the owner each time a cycle ends with new commits worth keeping.
- Production (`main`, wejdan.info): untouched. Never merged or deployed by the loop.

## Loop rules (owner)
1. The loop runs until the owner says «وقف» or `portfolio-ops/controls/STOP_REQUESTED` exists. Claude never adds its own stop condition. When owner-free work runs out, take the next open row in MASTER_BACKLOG; if none is left, propose the next improvement instead of stopping.
2. Exactly one scheduled follow-up exists at any time: schedule it as the last step of a cycle (send_later, 1 minute).
3. Each cycle has a number. If a scheduled message arrives for a cycle number already in CYCLE_LOG (because the owner's message triggered that work first), it is a duplicate: do no work, only make sure one follow-up is scheduled.
4. An owner message mid-cycle takes priority: answer it, then continue the loop from the backlog.
5. Every cycle loads the applicable skills from SKILLS_REGISTER.md and logs "Skills used: …".

## Cycle checklist (every cycle, before commit)
1. `npm run build` (42 pages), `npx astro check` (0 errors), `scripts/ensure-preview.sh` (server on :4321)
2. `python3 scripts/qa-guards.py` → surname 0 · price 0 · bmw 0 · gendered-imperative 0
3. `python3 scripts/pxshots.py <dir>` before/after + `python3 scripts/pxdiff.py` → only intended changes
4. `scripts/axe_run.py` → 0 violations (needs axe-core in /tmp/axe)
5. Commit, append to CYCLE_LOG, update this snapshot, schedule the next cycle
6. Design-first: anything visible that is new or changed exists in Claude Design before code

## Now
- Next owner-free work: none blocking-free left in the backlog besides QA-RS (needs a person on a device); the loop proposes the next improvement each cycle (see CYCLE_LOG). FIX-13b waits for approval of the RadiusProposal board.
- Waiting on Hamdan: Thmanyah font files + heading family (D014), push access, DSN-02/03 approval, LinkedIn URL, legacy pages, BMW in Masar name.
- Waiting on Wejdan: per-project role/contribution, CV PDF, Arabic review, fixes in her repos.

## Research references (Claude Project docs)
- portfolio/2026-11-21-master-execution-plan.md
- portfolio/2026-11-21-technical-deep-dive.md
- portfolio/2026-11-21-saudi-designers-and-references.md
- portfolio/2026-11-21-project-analysis-and-research.md

