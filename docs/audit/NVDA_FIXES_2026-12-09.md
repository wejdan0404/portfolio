# NVDA test: findings and fixes (2026-12-09)

Source: a real NVDA 2026.3.2 run on wejdan.info (Windows 11, Chrome for Testing 159, Guidepup), with NVDA's
`spokenPhraseLog` saved verbatim. This file maps each finding to a code change, or to the reason no change was made.

## Fixed in code

| Finding (what NVDA said) | Cause | Fix |
|---|---|---|
| `أنا وجدان نقطة أبحث…` / `I’m Wejdan dot I research…` (h1) | The h1 is two block spans with no character between them, so NVDA read `وجدان.أبحث` and spoke the full stop as a word. | Hero.astro: a visually hidden no-break space between the lines. |
| Words fused: `طبّقتها فيمِشكاة`, `عندك مشكلة معقدة؟أصمم`, `A clearer waystarts here.` and the same pattern in the About rows, About cards, Services draft links, the Work archive links, Arcadea captions and the "next project" link | A whitespace text node between block or flex children is not rendered, so Chrome exposes no space and NVDA joins the words. Checked in Chrome's accessibility tree: a plain space disappears; a `<br>` or a no-break space survives. | A visually hidden no-break space between the parts, in each of these components. No visual change: pixel diff against the live site at 1280 px and 390 px. |
| `مِشكاة(يفتح في نافذة جديدة)` | The leading space inside an `sr-only` span is collapsed by layout. | The notice now starts with a comma: `، يفتح في نافذة جديدة` / `, opens in a new tab`. |
| Only the first form error was spoken | Focus moves to the first invalid field, which reads its own error; the others had no announcement. | ContactForm.jsx: when two or more fields fail, a polite live region lists them, e.g. `الحقول اللي تحتاج تصحيح: الاسم، البريد الإلكتروني، الرسالة.` |
| A third `الذهاب إلى الصفحة الرئيسية` link inside the closing section | The decorative logo in the CTA panel was a link. | Logo.astro: new `decorative` mode (no link, `aria-hidden`), used in CtaPanel. |
| `wejdan 4458 at gmail نقطة com` | The address sat inside Arabic content with no language. | `lang="en"` on email and handle links (footer, contact, services, about, form failure message). |
| Contact page external links had no new-tab notice | — | Same visually hidden notice as the project links. |
| `وجدان شَرطة مائلة خدمات مستقلة` (run 2, Naayf) | The slash in the Services eyebrow and the Work kicker is a decorative separator. | The slash is `aria-hidden`; the words keep their spaces. `UI/UX` and the «» quotes are content and stay. |

Script used to find every fused name across all 51 built pages: `fused.py` (joins text the way NVDA did and flags
words that are not words of the rendered text). Before: 96 distinct fusions on 33 pages. After: none; the only
remaining flags are punctuation attached to the word before it (`المشروع:`, `مِشكاة،`), which is correct.

axe-core after the change: 0 violations.

## Not changed, with the reason

| Finding | Why no code change |
|---|---|
| First Tab lands on the logo, not the skip link | A plain keypress without NVDA reaches the skip link first, and the page logged no Tab keydown for NVDA's first Tab. This points to NVDA's browse-mode caret starting on the skip link. To confirm: same NVDA, physical keyboard, and compare with a site known to be correct (for example gov.uk). |
| Enter on the skip link: Arabic logged nothing, English read the whole `main` | Not reproducible without NVDA; cause unknown. Needs a run with a physical keyboard and audio. |
| `pressed. pressed` on the theme button, and each tab announced twice | Both follow the WAI-ARIA APG patterns (aria-pressed toggle; tabs set `aria-selected` before moving focus). To confirm the cause, run the APG reference examples in the same NVDA: if they also repeat, it is NVDA/Chrome behaviour. |
| Quiz moves focus to "التالي" | Intended: the answered options become disabled, so focus would otherwise be lost to the page. NVDA read the result and then the button, which is the right order. |
| Region name read again by its heading | Regions are labelled by their own heading (`aria-labelledby`), the recommended pattern; NVDA speaks both. |
| `clickable` before lists and the form | React attaches its event listeners to the island root, and Chrome reports that as clickable. Not a WCAG failure. |
| 29 Arabic strings tagged English | Test-machine setting: NVDA's default voice was English (David). Names from labels carry no language, so they go to the default voice. An Arabic user's NVDA defaults to an Arabic voice. Re-test with Microsoft Naayf as the NVDA voice. |
| `Linked In`, `i OS` | The source text is `LinkedIn` and `iOS`; the split is NVDA's speech processing. |

## Run 2 (2026-12-10, fix branch c5150be, NVDA voice Microsoft Naayf)

- Every expectation in home (Arabic and English) and contact passed: no "نقطة"/"dot" in the h1, no fused words,
  new-tab notices read with the comma, two home links per page, and the form summary line read after the first error.
- With an Arabic default voice, no Arabic string went to an English voice (run 1: 29).
- First Tab missing the skip link: reproduced on a minimal control page with no site code, so it is NVDA with Chrome.
- Enter on the skip link: NVDA reads the whole `main` in both languages and on the control page (NVDA behaviour).
  Run 1's "empty" Arabic phrase was a capture gap in the test tool, not silence.
- Tabs announced twice: the W3C APG tabs example repeats the same way (NVDA/Chrome behaviour).
- Theme toggle "pressed" twice: NOT explained by NVDA. The APG toggle, a native button and a copy of the pattern
  each say it once. Cause still open; isolating it in run 3.
