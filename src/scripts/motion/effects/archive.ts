/**
 * Project archive settle (ProjectArchive.astro).
 * The files stick with CSS (native scroll, no pinning). One scrubbed
 * ScrollTrigger over the whole list moves them as each next file arrives:
 * - the arriving file lands flat from a slight tilt and its paper slides
 *   out of the folder;
 * - the file underneath steps back (scale) and its paper slides back in.
 * Transform properties only (rotate, scale, yPercent). Full motion only;
 * reduced motion keeps the static stack.
 */
import { gsap } from "../gsap";
import type { Cond } from "./types";

export function archive(root: ParentNode, c: Cond): void {
  root.querySelectorAll<HTMLElement>("[data-archive]").forEach((list) => {
    const files = Array.from(list.querySelectorAll<HTMLElement>(".file"));
    const sheets = files.map((f) => f.querySelector<HTMLElement>("[data-archive-sheet]"));
    const n = files.length;
    if (n < 2) return;
    const tl = gsap.timeline({
      defaults: { ease: "none", duration: 1 },
      scrollTrigger: {
        trigger: list,
        start: "top 85%",
        end: "bottom bottom",
        scrub: 0.6,
        once: false,
      },
    });
    for (let i = 1; i < n; i++) {
      const tilt = (i % 2 ? 1.6 : -1.6) * c.sign;
      const prev = files.at(i - 1)!, cur = files.at(i)!;
      const prevSheet = sheets.at(i - 1), curSheet = sheets.at(i);
      tl.fromTo(cur, { rotate: tilt }, { rotate: 0 }, i - 1);
      if (curSheet) tl.fromTo(curSheet, { yPercent: 28 }, { yPercent: 0 }, i - 1);
      tl.to(prev, { scale: 0.95 }, i - 1);
      if (prevSheet) tl.to(prevSheet, { yPercent: 22 }, i - 1);
    }
  });
}
