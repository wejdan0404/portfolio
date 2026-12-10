// What counts as a problem in the speech NVDA produced. Pure functions, no browser: they can be run on saved logs.

const MARKS = /[ً-ٰٟـ​-‏­]/g; // Arabic diacritics, tatweel, invisible marks
export const clean = (s) => s.normalize("NFC").replace(MARKS, "").replace(/ /g, " ").toLowerCase();
export const words = (s) => clean(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean);

// Words NVDA adds itself (roles, states, symbol names). They are never reported as fused.
const NVDA_WORDS = new Set(
  words(
    "link same page banner landmark navigation main region list with items item out of clickable heading level button collapsed expanded content info complementary form figure graphic current toggle not pressed selected tab control edit required blank invalid entry multi line radio checked grouping document window dot at slash table row column separator checkbox combo box menu bar dialog alert status visited article no next previous wrapping unavailable read only has popup frame نقطة سهم لليمين لليسار شرطة مائلة علامة تنصيص مزدوجة للفتح للإغلاق زائد",
  ),
);

const entities = { "&nbsp;": " ", "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&#x27;": "'" };

/** The page's text with EVERY tag turned into a space, so words from neighbouring elements stay separate words. */
export function pageText(html) {
  const body = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ");
  const attrs = [...body.matchAll(/\b(?:aria-label|alt|title|placeholder)="([^"]*)"/g)].map((m) => m[1]).join(" ");
  return clean((body.replace(/<[^>]+>/g, " ") + " " + attrs).replace(/&[#a-z0-9]+;/gi, (e) => entities[e] ?? " "));
}

/** Spoken words that are two words of the page glued together, e.g. "فيمشكاة" or "waystarts" or "معقدة؟أصمم". */
export function fusedWords(phrases, text) {
  const vocabulary = new Set(words(text));
  const found = new Map();
  for (const phrase of phrases) {
    for (const w of words(phrase)) {
      if (vocabulary.has(w) || NVDA_WORDS.has(w) || /^\p{N}+$/u.test(w) || w.length < 4 || found.has(w)) continue;
      for (let i = 2; i <= w.length - 2; i++) {
        if (vocabulary.has(w.slice(0, i)) && vocabulary.has(w.slice(i))) {
          found.set(w, `${w.slice(0, i)} + ${w.slice(i)}`);
          break;
        }
      }
    }
    // joined across punctuation with no space, where the page has no such string
    for (const [joined] of clean(phrase).matchAll(/\p{L}{2,}[.؟?!]\p{L}{2,}/gu)) {
      if (!text.includes(joined) && !found.has(joined)) found.set(joined, "no space after the punctuation");
    }
  }
  return [...found].map(([w, how]) => `${w} (${how})`);
}

/**
 * @param h1Speech what NVDA said for the first H press from the top
 * @param phrases everything NVDA said on the page
 * @param html the page's rendered HTML
 */
export function checkPage({ h1Speech, phrases, html }) {
  const problems = [];
  const warnings = [];
  if (!phrases.some((p) => p.trim())) problems.push("NVDA said nothing on this page");
  if (!/heading, level 1/.test(h1Speech)) problems.push(`the first heading is not read as level 1: "${h1Speech.slice(0, 160)}"`);
  else if (/(^|[\s,])(نقطة|dot)([\s,.]|$)/.test(clean(h1Speech))) problems.push(`a full stop is read as a word in the h1: "${h1Speech.slice(0, 160)}"`);
  for (const f of fusedWords(phrases, pageText(html))) problems.push(`words read as one: ${f}`);
  const slash = phrases.find((p) => /شرطة مائلة|\bslash\b/.test(clean(p)));
  if (slash) warnings.push(`a slash is read as a word (fine inside "UX/UI", not as decoration): "${slash.slice(0, 160)}"`);
  return { problems, warnings };
}
