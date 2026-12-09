# WCAG 2.2 Level AA — conformance review of wejdan.info

- **Date:** 2026-12-09
- **Scope:** all 34 pages in the sitemap (17 Arabic, 17 English), both themes (dark default, light), 1280px desktop, 390px and 320px mobile.
- **Build reviewed:** branch `fix/a11y-wcag22-2026-12-09` (local `astro build` + `astro preview`). The live site matches this only after the branch is merged.
- **Method:** criterion by criterion against WCAG 2.2 (W3C Recommendation, 5 Oct 2023): axe-core 4 on every page, Playwright + Chrome scripted checks (listed per row), keyboard traversal (forward and Shift+Tab), accessibility-tree snapshots, pixel and token contrast measurement, source review.
- **Result:** 55 of 55 Level A and AA success criteria **pass or do not apply** on this build. 8 of them failed (7 on the live site, 1 introduced by the latest main merge) and pass only after the fixes on this branch; 4 more already passed and were strengthened.
- **Re-checked after merging main `5d44274`** (glass header, centred hero, three screens per folder): all checks below re-run on the merged build.

Status: **Pass**; **Pass (fixed)** = failed on the live site, fixed on this branch; **Pass (improved)** = already passed, made more robust; **N/A** = the site has no content the criterion applies to.

## Perceivable

| SC | Level | Status | Evidence |
|---|---|---|---|
| 1.1.1 Non-text Content | A | Pass (improved) | Every `img` has alt; decorative SVG and patterns are `aria-hidden`. Mishkat/WRAF screenshots repeated their caption as alt (axe `image-redundant-alt`, 16 nodes); alt now describes each screen. |
| 1.2.1 Audio-only and Video-only | A | N/A | No `audio`, `video` or embedded media in `src/`. |
| 1.2.2 Captions (Prerecorded) | A | N/A | No video. |
| 1.2.3 Audio Description or Media Alternative | A | N/A | No video. |
| 1.2.4 Captions (Live) | AA | N/A | No live media. |
| 1.2.5 Audio Description (Prerecorded) | AA | N/A | No video. |
| 1.3.1 Info and Relationships | A | Pass | header/nav/main/footer on every page, one h1, no skipped heading levels (34 pages), lists as lists, form labels bound with `for`/`id`, radio group in `fieldset`/`legend`, tabs use `tablist`/`tab`/`tabpanel`. |
| 1.3.2 Meaningful Sequence | A | Pass | DOM order matches the visual order in the accessibility tree (home, contact) and in keyboard order on all pages. |
| 1.3.3 Sensory Characteristics | A | Pass (fixed) | Two instructions relied on position or shape: contact "the direct email is beside the form", home method "each star leads to the project". Both now name the heading or link text. |
| 1.3.4 Orientation | AA | Pass | No orientation media queries or locks in CSS. |
| 1.3.5 Identify Input Purpose | AA | Pass | Name `autocomplete="name"`, email `autocomplete="email"`. |
| 1.4.1 Use of Color | A | Pass (fixed) | Masar quiz marked a wrong answer by red only (the right one had ✓); wrong now shows ✗. Inline text links are underlined; method links are boxed cards. |
| 1.4.2 Audio Control | A | N/A | No audio. |
| 1.4.3 Contrast (Minimum) | AA | Pass (fixed) | Text checked in both themes on 9 page types by computed colour, gradient text by pixel. Hero gradient end in light theme was #9bc4ee on white = 1.82:1; now #4e5c96 = 6.37:1. |
| 1.4.4 Resize Text | AA | Pass | `html { font-size: 200% }` on all 34 pages at 1280px: no clipped text, no horizontal scroll. |
| 1.4.5 Images of Text | AA | Pass | All text is live text. Project screenshots are images of interfaces (essential). |
| 1.4.10 Reflow | AA | Pass | All 34 pages at 320px: `scrollWidth` = 320, no clipped text (the hero clips only its decorative, `aria-hidden` halo). |
| 1.4.11 Non-text Contrast | AA | Pass (fixed) | Selected tab (Siraj) and pressed options (Wejdan Studio) in light theme were sky on white = 1.44:1; now violet fill = 4.58:1. Form fields and chips use `--border-strong`; focus rings ≥ 3:1. |
| 1.4.12 Text Spacing | AA | Pass | WCAG spacing override on all 34 pages: no loss of content. The Wejdan Studio preview card clips its sample post by design, as the tool it demonstrates does; the full text stays available in the editable field and the clip is announced in a status message. |
| 1.4.13 Content on Hover or Focus | AA | Pass | No content appears on hover or focus (no tooltips, popovers or hover-revealed text). Folders "open" on hover as motion only: their three screens and text are always visible. The star cursor is decorative, `aria-hidden`, and off for touch and reduced motion. |

## Operable

| SC | Level | Status | Evidence |
|---|---|---|---|
| 2.1.1 Keyboard | A | Pass | Every control is a native link/button/input; tabs support arrow keys, Home and End. |
| 2.1.2 No Keyboard Trap | A | Pass | Tab traversal up to 160 steps on all 34 pages: focus never stuck. Mobile menu closes with Escape and returns focus. |
| 2.1.4 Character Key Shortcuts | A | N/A | No single-key shortcuts (arrow keys act only inside a focused tablist). |
| 2.2.1 Timing Adjustable | A | N/A | No time limits. |
| 2.2.2 Pause, Stop, Hide | A | Pass (fixed) | The centred hero (main `5d44274`) added seven stars that twinkle forever. They now stop 5s after each page load (`.wj-still`, re-armed on client navigation): 7 looping animations at 2.5s, 0 at 5.7s. No other page has looping motion; archive motion follows the user's scroll; `prefers-reduced-motion` stops all of it. |
| 2.3.1 Three Flashes or Below Threshold | A | Pass | No flashing content. |
| 2.4.1 Bypass Blocks | A | Pass (improved) | Skip link is the first focusable element; it now moves focus into `main` (`tabindex="-1"`). |
| 2.4.2 Page Titled | A | Pass | 34 unique, descriptive titles. |
| 2.4.3 Focus Order | A | Pass | Order follows reading order (header, hero, archive, method, footer). |
| 2.4.4 Link Purpose (In Context) | A | Pass (improved) | Passed through card context; three "تجربة المشروع" links now also carry the project name for screen readers. |
| 2.4.5 Multiple Ways | AA | Pass | Header nav, footer nav and the work index. |
| 2.4.6 Headings and Labels | AA | Pass | Headings name their section; form labels name their field. |
| 2.4.7 Focus Visible | AA | Pass | 2px outline on every control, both themes. |
| 2.4.11 Focus Not Obscured (Minimum) | AA | Pass (fixed) | Archive: focused links under the next sticky file were 0% visible, now 93–100% (`.arc-item:focus-within`). Sticky header covered controls reached with Shift+Tab; `scroll-padding-block-start` (technique C43) keeps them clear, re-tested on 5 page types at 1280px and 390px. |
| 2.5.1 Pointer Gestures | A | Pass | No multipoint or path gestures. |
| 2.5.2 Pointer Cancellation | A | Pass | Actions run on `click` (up-event); `pointerdown` only scales the decorative cursor. |
| 2.5.3 Label in Name | A | Pass | Every `aria-label` contains the visible text (34 pages). |
| 2.5.4 Motion Actuation | A | N/A | No device-motion input. |
| 2.5.7 Dragging Movements | AA | N/A | No drag interactions. |
| 2.5.8 Target Size (Minimum) | AA | Pass (improved) | No target under 24×24 on any page at 390px (inline sentence links excepted). The English "CV" hero link was 20px wide (likely passing on the spacing exception), now 44×48. |

## Understandable

| SC | Level | Status | Evidence |
|---|---|---|---|
| 3.1.1 Language of Page | A | Pass | `lang="ar" dir="rtl"` / `lang="en" dir="ltr"` in the static HTML of every page. |
| 3.1.2 Language of Parts | AA | Pass | English labels inside Arabic pages carry `lang="en"`; remaining Latin text is proper names and technology names, which the criterion exempts. |
| 3.2.1 On Focus | A | Pass | Focus never changes context. |
| 3.2.2 On Input | A | Pass | Choosing a topic does not submit; language change is a link. |
| 3.2.3 Consistent Navigation | AA | Pass | Same header and footer, same order, on every page (one Arabic, one English variant). |
| 3.2.4 Consistent Identification | AA | Pass | Same controls keep the same names across pages. |
| 3.2.6 Consistent Help | A | Pass | Contact link in the header and email in the footer, same place on every page. |
| 3.3.1 Error Identification | A | Pass | Text errors linked by `aria-describedby`, `aria-invalid`, focus moves to the first invalid field. |
| 3.3.2 Labels or Instructions | A | Pass (fixed) | Fields are now `required` and the form states "كل الحقول مطلوبة." |
| 3.3.3 Error Suggestion | AA | Pass | Each error says how to fix it. |
| 3.3.4 Error Prevention (Legal, Financial, Data) | AA | N/A | No legal, financial or data-changing submissions. |
| 3.3.7 Redundant Entry | A | N/A | Single-step form. |
| 3.3.8 Accessible Authentication (Minimum) | AA | N/A | No sign-in. |

## Robust

| SC | Level | Status | Evidence |
|---|---|---|---|
| 4.1.2 Name, Role, Value | A | Pass (fixed) | Theme button exposed no state ("تبديل السمة"); now "الوضع الفاتح" with `aria-pressed`, synced on load, click and page swap. Menu button has `aria-expanded` and `aria-controls`; tabs and toggle groups expose `aria-selected`/`aria-pressed`. |
| 4.1.3 Status Messages | AA | Pass | Form success `role="status"`, failure `role="alert"`; Masar, Ittisaq and Studio widgets announce changes through `aria-live` regions. |

## Limits of this review

- Assistive technology: verified through the accessibility tree in Chrome, not yet with NVDA, JAWS or VoiceOver. Next step: a run on each, using NVDA `H` / `D` / `Insert+F7` / `F` and the VoiceOver rotor.
- Browsers: Chrome only. Safari (iOS) and Firefox not yet checked.
- Text contrast in the light theme was checked on 9 representative page types, not all 34.
- Not WCAG, still open: privacy notice for the contact form (PDPL); security headers (GitHub Pages cannot set them).
