## Accessibility Audit: wejdan.info (DSN-02 build, branch feature/redesign-v2)
**Standard:** WCAG 2.1 AA | **Date:** 2026-11-21 | **Skill:** design:accessibility-review

**Scope:** 12 pages (home AR/EN, /work, the 4 case studies, about, contact, services, CV) × dark and light themes.
**Methods:** axe-core 4 automated scan, a keyboard-only Tab walk, a visible-focus check, reflow at 320 px, reduced-motion check. Not done: a real screen reader (VoiceOver/NVDA) and real devices. A person should do these before launch.

### Summary
- **Issues found:** 4 · Critical: 0 · Major (axe "serious"): 4 · Minor: 0
- **All four are fixed.** The re-scan shows 0 violations on 24 page×theme runs.

### Findings (all fixed)
| # | Issue | WCAG | Where | Fix |
|---|---|---|---|---|
| 1 | Email link `aria-label` ("Open email client") didn't contain the visible email text | 2.5.3 Label in Name | Contact (home) | Label is now "Open email client: wejdan4458@gmail.com" |
| 2 | Success-green status text #207f4d on the light sheet = 4.41:1 | 1.4.3 Contrast | Case "Built" heading, light theme | #1b6c42 in light theme |
| 3 | Brand violet #6172b5 used as small text on #f2f7fe = 4.25:1 | 1.4.3 Contrast | About page labels (×6), About strip | Switched to `--text-accent` #4e5c96 |
| 4 | Same violet on CV link | 1.4.3 Contrast | CV | `--text-accent` |

### Keyboard navigation
| Element | Tab order | Enter/Space | Escape | Arrows |
|---|---|---|---|---|
| Skip link → logo → nav → language → theme | 1–8, logical in RTL and LTR | ✓ | — | — |
| Mobile menu | button → links | toggles | closes, focus returns to button | — |
| Explorer rows | after hero tabs | selects sheet (focus also selects) | — | — |
| Tools filter (radios) | one stop | selects | — | native radio arrows |
| Rafiq role tabs | one stop (roving tabindex) | — | — | follow writing direction; Home/End |
| Masar quiz | options → Next | answers, focus moves to Next | — | — |
| Studio editor | textarea → mode → presets | ✓ | — | — |
| Ittisaq demo | radios → Accept/Later | ✓ | — | native radio arrows |
Visible focus: present on every focusable element tested.

### Reflow and motion
- **Reflow:** no horizontal scroll at 320 px on all 12 pages (1.4.10).
- **Reduced motion:** the star twinkle, orbit and marquee stop and the orbit becomes a static chip cloud. Explorer, quiz and day entrances are skipped (2.3.3 best practice).

### Priority next
1. Screen-reader pass (VoiceOver iOS + NVDA). Real AT is needed for the switcher, quiz and live warnings.
2. Real-device check on Safari/iOS.
