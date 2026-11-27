# Accessibility source audit — 2026-11-27

**Scope:** Portfolio Astro source. This document records proposed changes on a review branch; it is **not** a claim that browser, keyboard, or screen-reader acceptance tests have passed.

## Source-backed baseline

- `src/layouts/Base.astro` already has localized `html[lang]`/`dir`, a skip link, and a main landmark.
- `src/styles/globals.css` includes `:focus-visible` and reduced-motion overrides.
- `src/components/sections/Header.astro` already supports Escape to close the mobile disclosure.
- Original Figma design-system contrast audit: checked 60 mode/token pairs, with 58 meeting normal-text AA; exceptions require semantic text token instead of the original brand color.

## Proposed focused improvements

1. **Skip link:** the `#main` landmark is programmatically focusable via `tabindex="-1"`.
2. **Mobile menu:** explicit `aria-controls`; close on outside click, Escape, or desktop breakpoint, with `aria-expanded` synchronized and focus restored after Escape.
3. **Theme toggle:** a fixed accessible name (`Light mode` / `الوضع الفاتح`) plus `aria-pressed` synchronized across header and mobile controls, including Astro ClientRouter navigation.
4. **Copy-email feedback:** localized live `role="status"` for success/failure and a button label updated for the success state.

## Manual acceptance tests — REQUIRED BEFORE MERGE

| Context | Procedure | Expected |
| --- | --- | --- |
| Both locales | Keyboard Tab from page start | Skip link can be focused, activates #main without trapping navigation |
| 320–899px | Open mobile menu by Enter/Space, then Escape | `aria-expanded` changes true→false; focus returns to menu button |
| 320–899px | Open menu, then click outside | Menu closes; state false |
| 320→900px | Open menu, then resize to desktop | Menu closes and is not visible on desktop |
| Both locales | Toggle Light mode in header, then from mobile, navigate with ClientRouter | `aria-pressed` on both controls matches selected theme after transitions |
| Both locales | Click Copy with working clipboard | Visible and spoken confirmation, reset of button label |
| Both locales | Block clipboard permission | Spoken localized failure, no false “copied” confirmation |
| Reduced motion | Enable OS reduced-motion and inspect section animations | Essential content remains available without movement |
| Screen readers | NVDA + Firefox/Chrome and VoiceOver + Safari | Appropriate landmark navigation, disclosure state, toggle state, copy status announcement |
| High zoom | 200% / 400%; test RTL/LTR | No hidden interactive content or inaccessible focus controls |

**Still not verified:** actual browser keyboard navigation, screen-reader announcement quality, mobile zoom/reflow, third-party integrations, and production deployment. Do not merge merely on static source review.

## Sources

- [W3C — WAI-ARIA Button Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/)
- [W3C — WAI-ARIA status role](https://www.w3.org/WAI/WCAG21/Techniques/aria/ARIA22)
- [Astro — view transitions & page-load lifecycle](https://docs.astro.build/en/guides/view-transitions/)
- [W3C — WCAG 2.2](https://www.w3.org/TR/WCAG22/)
