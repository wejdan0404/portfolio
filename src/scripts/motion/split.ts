/**
 * Text split helper (MOTION_GUIDELINES §3.3), safe for Arabic.
 * - Words (ar) or lines (en) only. Character splitting is not supported on
 *   purpose: it breaks Arabic letter joining.
 * - Waits for document.fonts.ready (raced against a timeout) so line breaks
 *   are measured with the final font. Resolves null on timeout or if the
 *   font is not usable; callers then fall back to the plain reveal.
 * - aria: "auto" keeps an aria-label on the parent and aria-hidden on pieces.
 */
import type { SplitText as SplitTextType } from "gsap/SplitText";

export type SplitBy = "words" | "lines";
export type SplitResult = { pieces: Element[]; revert: () => void };

const FONT_TIMEOUT = 800;

export async function fontsSettled(timeout = FONT_TIMEOUT): Promise<boolean> {
  if (!("fonts" in document)) return false;
  const ok = await Promise.race([
    document.fonts.ready.then(() => true),
    new Promise<boolean>((r) => setTimeout(() => r(false), timeout)),
  ]);
  if (!ok) return false;
  try {
    return document.fonts.check("1em " + getComputedStyle(document.body).fontFamily);
  } catch {
    return true;
  }
}

/** Default split unit for the current document language. */
export const defaultSplitBy = (): SplitBy =>
  document.documentElement.lang.startsWith("ar") ? "words" : "lines";

export function splitText(
  SplitText: typeof SplitTextType,
  el: HTMLElement,
  by: SplitBy = defaultSplitBy(),
): SplitResult {
  // Only "words" or "lines" can reach SplitText; anything else falls back to words.
  const type: SplitBy = by === "lines" ? "lines" : "words";
  const ar = document.documentElement.lang.startsWith("ar");
  const label = el.getAttribute("aria-label");
  const s = SplitText.create(el, {
    type,
    mask: type === "lines" && !ar ? "lines" : undefined,
    aria: "auto",
  });
  // Guarantee an accessible name survives the split.
  if (!el.getAttribute("aria-label")) el.setAttribute("aria-label", label ?? (el.textContent ?? "").trim());
  return {
    pieces: type === "lines" ? s.lines : s.words,
    revert: () => {
      s.revert();
      if (label === null) el.removeAttribute("aria-label");
    },
  };
}
