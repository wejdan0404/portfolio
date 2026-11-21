# MASTER BACKLOG

Status: TODO · DOING · DONE · BLOCKED. Every DONE names its evidence (commit, file or check).
Reconciled against the code on 2026-11-21 (cycle 0034). Earlier rows had drifted (DONE work still marked TODO).

## Open — owner-free (the loop works these, top to bottom)
| ID | Task | Status | Gate |
|----|------|--------|------|
| D014 | Typography: Thmanyah for headings only, IBM Plex for the rest, fewer weights. Claude Design first, then code | BLOCKED — waiting for the Thmanyah font files + heading family from Hamdan | pixel diff reviewed, axe, Lighthouse |
| FIX-13b | Two off-brand radii on live pages: 28→32 (12 large surfaces) and 14→12 (3 notes/frames). Watch image 36px kept (device shape). Legacy-only values (10/18/22/14) wait on OWN-05 | BLOCKED — proposal board in Claude Design (RadiusProposal), waiting for Hamdan's approval | approval, then pixel diff of the intended change only |
| P7 | Delivery summary | DONE (cycle 0039) — docs/DELIVERY_SUMMARY.md; update again after D014 | doc |
| PERF-AR | Arabic home LCP: cause = font swap of the hero paragraph (render delay), AR preloaded 3 fonts vs EN 1. Latin-400 preload dropped on AR pages → LCP ≈3.2→3.0 s, perf 93→94 (3 runs each), 0 visual change. Dropping the 600 preload too gave ~80 ms more but CLS 0.001→0.003 and a headline font flash → rejected. Further cut would need glyph subsetting, unsafe because the Studio demo accepts any typed text | DONE (cycle 0040) | Lighthouse 3 runs before/after |
| LIGHT-1 | Light theme, non-text contrast. DONE (0041): method-card icons + Masar ring via `--accent-graphic`. DONE (0042): Studio textarea border now `--border-strong` (light 4.3:1, dark ≈5:1), which the DS file already specifies for input borders; `--border-default` stays decorative (DS says so). OPEN, low: a light-theme home board in Claude Design (none exists), and `accent-graphic` is a code token not in tokens.json (closest DS token: brand-primary) | DONE for code; board gap logged | — |
| LIGHT-2 | DONE (0050): light-theme current row = 3:1 outline in `--accent-graphic`, hover 45% outline; dark unchanged (pixel diff 0/22). Matches the light Main board's #6172B5 mark | done |
| LEG-1 | The 9 legacy pages (arcadea, fairmont-training, flynas-redesign, mental-health-platforms, mishkat, nusuk-accessibility, petcare, smart-farm-srs, vui, wraf): owner wants them changed completely. Rebuild each in the new case layout from sourced material only; no invented roles/results; Najmah excluded | IN PROGRESS: petcare, wraf, vui, mishkat, arcadea rebuilt (0051-0056). BLOCKED for nusuk-accessibility, flynas-redesign, mental-health-platforms, fairmont-training, smart-farm-srs: no source document in the project (only the old JSON; its numbers carry no source). Needs the original files from Wejdan (OWN-08). Najmah excluded | per-page source check |
| RAF-1 (text done 0051; images pending Wejdan) | Rafiq: fill every section with everything known (text, scope, features, decisions, status), leave image slots, she is still developing the design | TODO next after publish | source check + pixel diff |
| IMG-1 | Optional: 720w srcset for wejdan-studio/home.webp (≈35 KB saved on mobile) | TODO — low value, perf already 92–100 | pixel diff + Lighthouse |
| QA-RS | Real screen-reader + real-phone pass (VoiceOver / TalkBack) | TODO — needs a person on a device | notes in docs/audit |

## Blocked — waiting on Hamdan
| ID | Task | Needed |
|----|------|--------|
| OWN-03 | Push access (or he pushes the bundle) — 50+ commits exist only in this environment | push access (GRANTED 0049: branch feature/redesign-v2 pushed to origin; main untouched) |
| OWN-04 | Approve DSN-02 + DSN-03 designs | review |
| FIX-03 | LinkedIn `wejdan-uiux` — shown with "not confirmed" note until he confirms | URL |
| OWN-05 | Keep or delete the 9 legacy case-study pages (FIX-05 and FIX-08 only matter if kept) | decision |
| OWN-02 | Keep "BMW" in Masar's public name? | decision |
| OWN-06 | DONE (0050, owner authorised publishing): the unsupported implication removed (EN «Screens that hold up under research» → matches AR; About principle 1 EN aligned to AR). Service descriptions (WCAG 2.2 AA pass, methods, freelance) are the owner's own offering copy and stay; they describe what is offered, not finished work | done |
| OWN-07 | Rafiq: CLAUDE.md §7 describes a different version (safety bracelet + app, team of 3) from the Figma V6 study — which one does the case study present, and solo or team? | owner/Wejdan |
| C1 | Commerce (Moyasar/Supabase/Cloudflare) — no prices in this public repo | approval + freelance document |

## Blocked — waiting on Wejdan
| ID | Task | Needed |
|----|------|--------|
| OWN-01 | Role, year, team + "My contribution" per project, in her words | text |
| FIX-17 | /cv download button | approved CV PDF |
| S-17 | Rafiq watch frame "location unavailable" (her Figma file) | her OK to edit |
| S-13 | Ittisaq repo/live link stays off until tokens are rotated (LOS-030/031) | confirmation |
| S-10/12/14 | Fixes in her own repos (Studio meta 200→220; Masar QA notes; Ittisaq base path) — reported in docs/HANDBACK_DSN02_2026-11-21.md | her fixes |
| AR-REV | Native review of Arabic copy written by Claude | review |

## Done (evidence)
| ID | Task | Evidence |
|----|------|----------|
| B006/B006b/B006c/B006d | Baseline, architecture, content-truth and link audits | docs/audit/* |
| B008/B009/B009b | Art direction (Open Archive), IA, motion spec | docs/design, docs/strategy |
| DSN-01/02/03 | Claude Design canvas for home, explorer, 4 cases, About/Services/Contact/CV | artifact SWqUP5HtMaYHJn9hXcWYfn |
| F001 | GSAP + reduced-motion utilities | build |
| FIX-01 | 404 links | 3f4abad era |
| FIX-02 | Contact details from one file | src/lib/site.ts (92dfc11) |
| FIX-04 | No surname on the site | scripts/qa-guards.py → surname 0 (runs every cycle) |
| FIX-06 | `supervisor_or_instructor_name` removed from rafiq/arcadea contentRequired | cycle 0034 |
| FIX-07 / FIX-16 | Exactly 4 projects, one order source | src/data/featured.ts |
| FIX-09 / FIX-11 | Manifest size; Thmanyah .gitignore guard | earlier commits |
| FIX-10 | Font subsets audited: only arabic+latin ship; all 4 weights rendered (will change with D014) | cycle 0033 |
| FIX-12 | Copy button after soft/back navigation | cycle 0031 |
| FIX-13a | Radii tokenised where value-identical: brand scale 4/8/12/16/20/24/32 + pill added to tokens.css from the Wejdan design system | 22 screenshots, 0 changed (cycles 0034–0035) |
| CLEAN-2 | 4 unused section components removed (ContactStrip, SelectedWork, AboutStrip, Chain) | cycle 0035, 0 visual change |
| FIX-14 | README matches the code | 92dfc11 |
| FIX-15 | Content visible with JS off | cycle 0034: main text present on 4 pages with JS disabled |
| P0-1 | Project explorer (plain TS; click/focus/hover; no-JS stacked) | src/components/work/Explorer.astro |
| P0-2 / S-16 | Page transitions: duplicate `site-logo` transition name aborted every navigation → scoped to header | cycle 0034: 0 console errors over 7 navigations (was 12) |
| P1 | Hero (W on halo, star sky, fold tabs) | DSN-02 |
| P2 / S-07 / S-18 | 4 bilingual case studies with one interactive demo each | src/data/cases.ts, src/components/case/* |
| P3 | Tokens consolidated (dark default, spacing/radius/motion tokens) | src/styles/tokens.css |
| P4a | Services: 3 services, proof links to the 4 projects only, no prices | qa-guards price 0 |
| P4b / S-08 | About + tools linked to projects | About page, ToolsOrbit |
| P4c | Language switch keeps #anchor and ?query; header active state | cycle 0034 browser test |
| P5 | JSON-LD, hreflang, OG image | dist check cycle 0034 |
| P6 | WCAG automated + keyboard pass | axe 0 on 24 runs every cycle; docs/audit/ACCESSIBILITY_2026-11-21.md |
| S-01..S-06 | Source audits + presentation concepts | docs/projects/* |
| S-05 | Brand sources → tokens | docs/design/IDENTITY_EXTRACT.md |
| S-09 | Wejdan Studio screenshots | public/img/projects/wejdan-studio |
| S-11 | No BMW marks | qa-guards bmw 0 |
| S-15 | GSAP chunk 49 KB gz kept: loaded by dynamic import, Lighthouse perf 92–100 (decided by PM, cycle 0034) | Lighthouse |
| COPY-1 | Case copy aligned with sources (Rafiq 10 screens/12 frames, card no longer claims a watch frame that doesn't exist; Ittisaq default mode + decline, English UI removed from plans; Studio warning condition, licence rationale removed; Masar one status, translation fix); neutral voice in Studio lede/card | cycle 0038, design-first (canvas v1795285179-c8f7) |
| A11Y-2 | Masar result announced; Ittisaq buttons named per item + count announced; guard widened (data-* text, more imperatives); 3 gendered imperatives fixed design-first | cycle 0036, docs/audit/KEYBOARD_AND_IMAGES_2026-11-21.md |
| REACT | Unused React integration removed (46 KB gz dead chunk no longer emitted; build 12s→4s) | cycle 0034, 0 visual change |
