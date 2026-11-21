# Keyboard pass + image audit — 2026-11-21 (cycle 0036)

Method: Playwright, Chromium, 1440px. Tab through each page (45 presses), record every focus stop inside <main>, check a visible focus style (outline or box-shadow) and that the element is on screen. Then key behaviour per widget. This is an automated pass; a real screen-reader pass (VoiceOver/TalkBack) is still open (QA-RS).

## Keyboard
| Page | Tab stops in main | Visible focus | Keys checked | Result |
|---|---|---|---|---|
| /ar/work (explorer) | 4 project links + case link | all | Tab order follows reading order | pass |
| /ar/work/masar (quiz) | back link, 3 options, next link | all | Enter on an option → focus moves to «التالي» | pass — **fixed:** result was not announced to screen readers; now a polite live region says correct/incorrect + the right answer (answer marked lang="ar" on the English page) |
| /ar/work/rafiq (roles) | one stop for the tablist (roving tabindex) | all | ArrowLeft in RTL → next tab, Home/End | pass |
| /ar/work/wejdan-studio (editor) | textarea, theme ×2, presets ×3 | all | typing updates the card | pass |
| /ar/work/ittisaq (day) | radio groups, accept/later per item | all | radios change the day | pass — **fixed:** every button was named «أقبل»/«بعدين» with no item; now «أقبل: مشي قصير» etc. The day's new count is announced after a change |

## Neutral voice (brand rule)
The guard list missed three imperatives; it now also scans data-* attributes (text that scripts render). Fixed in Claude Design first, then code:
- CV: «اطلب نسخة بالبريد» → «طلب نسخة بالبريد»
- Masar: «أعد المحاولة» → «محاولة جديدة»
- Ittisaq: «أرجِع المؤجَّل» → «إرجاع المؤجَّل»; «تقرّر أنت» → «القرار لك»

## Images
All 7 images rendered on the four case pages and home have width/height (no layout shift), 5–58 KB each.
Only one is oversized for its display: wejdan-studio/home.webp (1440×900, 58 KB) shown at 340px on a 390px phone. A 720w variant with srcset would save ≈35 KB on mobile. Not done: mobile Lighthouse performance is already 92–100 and resampling changes pixels; recorded as an option.
