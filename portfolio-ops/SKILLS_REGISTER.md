# SKILLS REGISTER — wejdan.info (owner rule, 2026-11-21)

**Owner rule (Hamdan, 2026-11-21):** every cycle on this project first picks the installed skills that apply to its task from this register, loads them with the Skill tool **before** doing the work, follows them, and records in the cycle log which skills were used. A cycle that skips an applicable skill must say why.

Inventory taken from the session's installed skill list on 2026-11-21. Only skills that apply to this project are listed; the rest (finance, Zilliz, Tebt, Woven Archive, Flutter, etc.) are out of scope here.

## A. Always (every cycle)
| Skill | Why |
|---|---|
| `superpowers:verification-before-completion` | Evidence (build, screenshots, tests) before claiming a step is done |
| `anthropic-skills:wejdan-brand-system` | Wejdan's brand rules for any output |
| `superpowers:systematic-debugging` | Whenever anything breaks (before fixing) |

## B. By task type
| Task | Skills to load |
|---|---|
| Planning a step / multi-file change | `superpowers:writing-plans`, `superpowers:executing-plans`, `anthropic-skills:implementation-planning`, `anthropic-skills:execution-checkpoints` |
| Building or changing UI (Astro/CSS/TS) | `anthropic-skills:frontend-design`, `anthropic-skills:impeccable`, `anthropic-skills:emil-design-eng`, `anthropic-skills:refactoring-ui`, `anthropic-skills:no-redesign-strict-mode` (when the canvas is the spec) |
| Arabic / RTL | `anthropic-skills:rtl-ui`, `anthropic-skills:arabic-uiux-master`, `anthropic-skills:arabicskill` |
| Motion | `anthropic-skills:motion-performance-and-accessibility`, `anthropic-skills:ui-animation-review`, `anthropic-skills:calm-animation-taste` |
| Mobile | `anthropic-skills:mobile-native` |
| Copy / microcopy (EN and AR) | `design:ux-copy`, `anthropic-skills:writing-texts`, `anthropic-skills:arabicskill` |
| Case-study content | `anthropic-skills:verified-content-post` (no invented claims), `design:design-critique` |
| Design in Claude Design (canvas) | `anthropic-skills:wejdan-brand-system`, `design:design-system`, `design:design-critique` |
| Figma reads | `anthropic-skills:figma-use` / `figma:figma-use`, `figma:figma-design-to-code`, `anthropic-skills:figma-scope-protection` (read-only) |
| QA — accessibility | `design:accessibility-review`, `anthropic-skills:web-design-guidelines` |
| QA — stress / edge cases | `anthropic-skills:break-ui`, `anthropic-skills:webapp-testing` |
| QA — UX heuristics | `anthropic-skills:ux-heuristics-review`, `design:design-critique` |
| SEO | `searchfit-seo:seo-check`, `searchfit-seo:technical-seo`, `searchfit-seo:schema-markup`, `searchfit-seo:on-page-seo` |
| Code review before a hand-back | `engineering:code-review`, `superpowers:requesting-code-review`, `anthropic-skills:code-review-gate` |
| Diff / change summaries | `anthropic-skills:diff-reporting` |
| Git safety (branch only, no merge) | `anthropic-skills:git-worktree-safety`, `superpowers:finishing-a-development-branch` (decide, never merge without owner) |
| Agent work reviewed | `anthropic-skills:agent-deliverable-review` |
| Commerce phase (later) | `anthropic-skills:saas-unit-economics-model`, `anthropic-skills:decision-evidence-gate` — prices stay out of the repo (D003) |

## C. Log
Each cycle entry in PROJECT_STATE.md / CYCLE_LOG.md ends with: `Skills used: …` (and `Skipped: … because …` if any).
