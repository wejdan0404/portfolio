# Accessibility & screen-reader fixes — 2026-12-09

Standard: **WCAG 2.2 Level AA** (W3C Recommendation, 5 Oct 2023).
Audit run on the live site (34 pages, 1440px and 390px), then re-run on the local build of this branch.
Tools: axe-core 4 (wcag2a/aa, wcag21a/aa, wcag22aa, best-practice), Playwright + Chrome, Lighthouse 12,
manual keyboard pass, accessibility-tree snapshot, pixel contrast measurement, `rtl_check.py`, `scripts/qa-guards.py`.

## Findings fixed

| # | Finding | WCAG / rule | Before (live) | After (this branch) | Change |
|---|---|---|---|---|---|
| 1 | Focused "More about the project" links for Siraj, Arcadea, Wejdan Studio hidden under the next sticky file | 2.4.11 Focus Not Obscured (Minimum), AA | 0 of 330–341 sample points visible | 318–330 of 330–341 visible (≈96%), all 8 archive links, AR + EN | `archive.css`: `.arc-item:focus-within { z-index: 10 }` |
| 2 | Hero gradient end too light in light theme | 1.4.3 Contrast (Minimum), AA, large text ≥ 3:1 | last stop `#9bc4ee` on white = 1.82:1 | last stop `#4e5c96` on white = 6.37:1; dark theme unchanged (`#bedaf7`, 12.98:1) | `Hero.astro`: gradient ends on `--text-accent` |
| 3 | Required contact fields not marked | 3.3.2 Labels or Instructions (A), 4.1.2 Name, Role, Value (A) | no `required`, no instruction | `required` on name/email/message + visible "كل الحقول مطلوبة." referenced by the form's `aria-describedby` | `ContactForm.jsx`, `contact.astro` |
| 4 | Three "تجربة المشروع" links with identical names | 2.4.4 Link Purpose (best practice) | "تجربة المشروع (يفتح في نافذة جديدة)" ×3 | "تجربة المشروع : مِشكاة / خُزامى / Wejdan Studio …" | `ArchiveStack.jsx`: visually hidden project name |
| 5 | Screenshot alt text repeated the visible caption | 1.1.1 Non-text Content; axe `image-redundant-alt` | 16 nodes on mishkat + wraf (AR + EN) | 0; each alt now describes what the screen shows | `CaseShots.astro`: separate `alt` per shot |
| 6 | Mobile menu icon did not show the open state; no `aria-controls` | Nielsen #1; APG Disclosure pattern | ☰ stays ☰ when open | ✕ when `aria-expanded="true"`, `aria-controls="mobile-menu"`, `type="button"`, reduced-motion respected | `Header.astro` |
| 7 | "CV" hero link 20px wide on mobile (EN) | 2.5.8 Target Size (Minimum), AA | 20×48 | 44×48 | `Hero.astro`: `min-inline-size: 44px` |
| 8 | Skip link did not move focus | 2.4.1 Bypass Blocks (robustness) | focus stayed on `body` | focus on `main`, next Tab = first hero link | `Base.astro`: `tabindex="-1"` on main; `globals.css`: no ring on main, logical corner radius on the skip link |

## Re-test results on this branch

- axe-core: **0 violations on all 34 pages** (was 16 nodes on 4 pages).
- Arabic letter-spacing: `rtl_check.py` reports 30 warnings in source, but the computed `letter-spacing` on every element with Arabic text is 0 on all 17 Arabic pages — each one is already overridden under `html[lang="ar"]` or applies to Latin runs only. No change needed.
- `rtl_check.py`: 0 errors. `qa-guards.py`: 0 hits.

## Not covered here

- Real screen-reader runs (NVDA, JAWS, VoiceOver on iPhone). Protocol: NVDA `H` headings, `D` landmarks, `Insert+F7` links list, `F` form fields; VoiceOver rotor → Headings / Links / Form controls. Expected: every project announced by name, every link by destination, every field with its label and "required", errors read without searching.
- Privacy notice for the contact form (PDPL) — content decision, tracked separately.
- Security headers — GitHub Pages cannot set them; needs Cloudflare in front.

## Second round, same day — full WCAG 2.2 AA review

All 55 Level A and AA criteria were then reviewed one by one: `docs/audit/WCAG22_AA_CONFORMANCE_2026-12-09.md`.
It found and fixed five more: sticky header hiding focus on Shift+Tab (2.4.11, `scroll-padding`), theme button state (4.1.2),
light-theme selected tab/option contrast (1.4.11), Masar wrong answer shown by colour only (1.4.1), and two position/shape-only
instructions (1.3.3).
