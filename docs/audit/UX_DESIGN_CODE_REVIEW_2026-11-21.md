# Step 10 part 3 — UX heuristics, design critique, code review (2026-11-21)

## UX heuristics (anthropic-skills:ux-heuristics-review)
Verdict: ⚠️ Several issues to address. Two of them are fixed.

**H2, match between system and the real world**
- "افتح الملف / Open the file" read like a download.
- Fixed: it now reads "اقرأ دراسة الحالة / Read the case study", and "Inside the case study" replaces "Inside the file".

**H3, user control and freedom**
- In the Ittisaq demo, an item sent to "Later" could not come back without changing the answers.
- Fixed: a «أرجِع المؤجَّل (n)» button now appears. Verified: count 1→2 after restore, and the button hides.

**H4, consistency and standards (flagged, not changed)**
- The Contact page addresses the visitor in the feminine («تواصلي معي»), while the rest of the site uses the masculine generic. This is owner copy, so it is a decision for Hamdan.

**H8, aesthetic and minimalist design**
- About, Services, Contact and CV are plain dark pages next to the rich home and case pages.

Priority actions:
1. Design the 4 secondary pages in the canvas.
2. Settle the visitor gender form.
3. Fill the owner slots.

## Design critique vs the Claude Design canvas (design:design-critique)
**What matches DSN-02**
- Home: hero, explorer, orbit and contact match the canvas.
- The four case pages match the four case artboards.

**Intended differences**
- Hero copy follows the owner's source-copy, not the canvas draft line.
- "How I work" has 4 owner principles instead of the canvas's 3 placeholder cards.
- There is no Galaxy WebGL; the CSS star sky is used instead (performance gate).

**Biggest gap**
- The secondary pages were never designed in the canvas. They need the design-first step.

**What works**
- One light source per composition.
- No star sits behind text.
- Status labels are honest on every project.
- The real screenshots carry the proof.

## Code review (engineering:code-review)
**Security**
- `set:html` is used only for our own static strings (`<bdi>` markup in featured.ts and cases.ts), never for user input.
- The Studio editor writes user text with `textContent`.
- The Ittisaq items set every data string with `textContent`.
- Verdict: OK.

**Correctness**
- BUG, fixed: the Masar quiz moved focus to its first option on page load, which pulled keyboard and screen-reader users into the middle of the page.
- Focus now moves only after the user acts. Verified: activeElement is BODY on load, and it is on the option after "Try again".

**Lifecycle**
- Every init is guarded with `data-ready` and runs on `astro:page-load`.
- Listeners bind to the new DOM each swap, and nothing is duplicated.
- The ResizeObserver dies with its element.

**Type check**
- `astro check` reports 26 errors, all in untouched legacy files (`components/services/*`, `WorkGrid.astro`). There are 0 in the new code.
- Logged as a follow-up, not fixed here (out of scope).

**Verdict:** approve for the branch, after the fix above. Not for merge until the owner decides.
