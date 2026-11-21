# MASTER BACKLOG

Status: TODO · DOING · DONE · BLOCKED. One owner per task. Gate = how it is verified.

| ID | Task | Owner | Status | Gate |
|----|------|-------|--------|------|
| B006 | Baseline build + page inventory + BASELINE.md | A20 | DONE (887ecdd) | 36 pages build OK |
| B006b | Architecture + docs-vs-code audit | A17 | DONE | docs/audit/ARCHITECTURE_BASELINE.md |
| FIX-10 | Font subsets: ship only arabic + latin subsets actually used | A18 | TODO | CSS gz drops |
| FIX-11 | .gitignore guard for Thmanyah font files | A17 | DONE (3f4abad) | — |
| FIX-12 | Verify Contact copy buttons after ClientRouter navigation | A19 | DONE (cycle 0031: soft-nav + back-nav, clipboard verified) | browser |
| FIX-13 | Tokenise spacing, radii (10+ in use), motion | A05 | TODO | build |
| FIX-14 | Update stale CLAUDE.md/README to match the code | A17 | DONE (cycle 0031: README rewritten; surname removed from README/CLAUDE.md) | — |
| B006c | Content truth audit of 11 case studies (tested/planned/exploratory) | A14 | DONE | docs/audit/CONTENT_AUDIT.md |
| FIX-04 | DONE (3f4abad) — Remove surname "Almalki/المالكي" from Hero, Logo, [locale]/index, strings.ts, pages/index (owner rule 2026-10-03: public name is "Wejdan/وجدان" only) | A15 | TODO | grep dist = 0 hits |
| FIX-05 (scope D009: only if page kept) | Evidence labels: VUI "90%" is a target, Rafiq 4/6/11 are design counts — restyle as non-results; nusuk/mental-health/fairmont/flynas re-label from `tested` to audit/survey type | A14 | TODO | build + visual |
| FIX-06 | Remove `supervisor_or_instructor_name` from rafiq/arcadea contentRequired | A14 | TODO | grep |
| FIX-07 | Featured/explorer set = the 4 scoped projects only (D009) | A14 | TODO | home shows 4 |
| FIX-08 | WRAF note contradicts existing screens — reconcile wording | A14 | TODO | — |
| FIX-09 | manifest.json rafiq leader-dashboard size 503×956 → 402×874 | A20 | DONE | — |
| OWN-01 | Role, year, team size + 'My contribution' statement per featured project — required before launch | owner | BLOCKED | Wejdan supplies, in her words |
| B006d | Link audit (LinkedIn variants, GitHub, X, email, CV) | A14b | DONE | docs/audit/LINK_AUDIT.md |
| FIX-01 | 404 page links to non-existent /404/, /ar/404, /en/404 + lang toggle | A11 | DONE | 0 dead 404 links, noindex |
| FIX-02 | Centralise email/socials (hard-coded in 6+ files) into one config | A17 | DONE (cycle 0031: src/lib/site.ts) | build |
| FIX-03 | LinkedIn `wejdan-uiux`: live link on home vs 'not verified' on /contact — make consistent | A14 | BLOCKED | owner confirms URL |
| B008 | Art direction decision (3 directions → 1) | A04 | DONE — Direction 3 'Open Archive' (31/35) | docs/design/ART_DIRECTION.md |
| B009 | IA + recruiter/client journeys | A03 | DONE | docs/strategy/INFORMATION_ARCHITECTURE.md |
| B009b | Motion language spec (GSAP only, reduced-motion) | A07 | DONE | docs/design/MOTION_GUIDELINES.md |
| FIX-15 DONE | `[data-reveal]` hides content before JS + permanent will-change; reveal.ts double-init on first load — fix per MOTION_GUIDELINES | A08 | TODO | content visible with JS off |
| DSN-01 | Owner design-first rule: mock Open Archive homepage + Explorer + case study in Claude Design before code | A04/ORCH | DONE — https://claude.ai/artifact/SWqUP5HtMaYHJn9hXcWYfn (Main desktop interactive, Mobile, Rafiq case + role switcher) | Design artifact exists |
| F001 | Add GSAP dependency + motion utilities with matchMedia reduced-motion | A17/A08 | DONE | build + headless checks (JS on/off/reduced) |
| P0-1 | Interactive Project Explorer (filter + Flip, keyboard, touch, deep links) | A12 | TODO | build + browser check |
| P0-2 | Explorer ↔ case-study transition | A12/A08 | TODO | browser check |
| P1 | Hero redesign (W mark preserved, word-level Arabic reveal) | A10 | TODO | build + screenshot |
| P2 | Interactive case-study viewer (TOC, progress, gallery, evidence) | A13 | TODO | build + screenshot |
| P3 | Token/system consolidation | A05/A06 | TODO | build |
| P4a | Services page; pricing.ts holds **structure only, no numbers** (repo is public) | A16 | TODO | build; grep no SAR amounts |
| P4b | About + skills map linked to projects | A15 | TODO | build |
| P4c | Header/mobile nav/toggles polish — add active-page state; lang toggle must keep ?cat/?ev filters and #anchor | A11 | TODO | keyboard check |
| FIX-16 | Project order hard-coded in 4 disagreeing places → single source (content `order`) | A17 | TODO | build |
| FIX-17 | /cv is a placeholder — no Download button until the approved CV file exists | A15 | BLOCKED | owner CV file |
| P5 | SEO JSON-LD, hreflang, OG | A18 | TODO | build output check |
| P6 | WCAG 2.2 AA + mobile pass | A19 | TODO | docs/qa/ACCESSIBILITY_REPORT.md |
| P7 | Final QA + delivery bundle | A20 | TODO | docs/DELIVERY_SUMMARY.md |
| C1 | Commerce (Moyasar/Supabase/Cloudflare) | A16/A17 | BLOCKED | owner approval + freelance doc |

## Scope D009 — four projects
| ID | Task | Owner | Status | Gate |
|----|------|-------|--------|------|
| S-01 | Source audit: Wejdan Studio (repo + live site + guide) | A14 | DONE | docs/projects/wejdan-studio-SOURCE.md |
| S-02 | Source audit: Masar BMW (repo + live) | A14 | DONE — repo checks pass; 48 lessons flagged 'not ready to publish' | docs/projects/masar-bmw-SOURCE.md |
| S-03 | Source audit: Ittisaq (repo + live) | A14 | DONE — 849/849 tests pass; code is personal Life OS (5 tabs), Ittisaq plans not yet in code | docs/projects/ittisaq-SOURCE.md |
| S-04 | Source audit: Rafiq (Figma eBB57KVtfUSkxgEYv56Idc + existing repo content/images) | ORCH (Figma MCP) | DONE — 7 V6 screens exported | docs/projects/rafiq-SOURCE.md |
| S-05 | Brand source: Figma pei6kBFtNKDcYAwPBG1gTN node 733-174 (Portfolio Content) + wejdan-studio guide → tokens check | A05 | TODO | docs/design/BRAND_SOURCES.md |
| S-06 | Per-project presentation concept (4 distinct experiences inside Open Archive) | A04 | DONE | docs/design/PROJECT_PRESENTATIONS.md |
| S-07 | Bilingual case studies ×4 (implemented vs experimental vs planned) | A13/A15 | TODO | content files |
| S-09 | Capture Wejdan Studio screenshots from live site (repo has none) — needs browser | A20 | TODO | images in public/img/projects/wejdan-studio |
| S-10 | Wejdan Studio meta description says 200 designs; actual 220 (11×20) — tell owner (her repo) | ORCH | TODO | note to owner |
| S-11 | Masar: home shows a BMW photo with BMW logo, no source/licence → do NOT use it in the portfolio; use own UI screenshots only | A04/A14 | TODO | no BMW marks on site |
| S-12 | Masar QA issues (dark-mode heading contrast, white step cards in dark panel, stale README) — tell owner, it's her repo | ORCH | TODO | note to owner |
| S-13 | Ittisaq: do NOT link the repo from the portfolio until owner rotates the two tokens the repo's own handoff says were committed to old `main` (LOS-030) and decides on history cleanup (LOS-031). Current main tree: 0 hits for common token patterns; git history not checked | ORCH → owner | BLOCKED | owner confirms |
| S-14 | Ittisaq live build is blank (base path still /wejdan-os/) — tell owner | ORCH | TODO | note |
| S-15 | Motion: GSAP chunk 49.1 KB gz > 45 KB target (CustomEase kept) — accept or drop CustomEase | A07/A18 | TODO | decision |
| S-16 | Check "Transition was aborted… Snapshot capture failed" on soft nav — baseline vs new | A20 | TODO | browser |
| S-17 | Rafiq: design the missing watch frame for 'location unavailable' in Figma (owner's file — needs owner OK to edit) | owner/A04 | BLOCKED | Figma frame |
| S-18 | Build order: shell (S) → Masar quiz (S–M) → Rafiq switcher (M) → Studio editor (M) → Ittisaq assembler (L) | A12/A13 | TODO | per item build + browser |
| OWN-02 | Names: keep 'BMW' in Masar's public name? Public title 'اتّساق' while code says Wejdan Life OS? Honest note on AI-agent authorship in 'My contribution' | owner | BLOCKED | owner answers |
| S-08 | Skills ↔ project map for the 4 projects | A15 | TODO | — |
