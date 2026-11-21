/**
 * Section reveal (MOTION_GUIDELINES §3.3, §6.4).
 * Content is visible by default. At init, only elements still below the fold
 * get a from-state; anything already in view is left alone. Must run inside
 * the active gsap.matchMedia context so mm.revert() restores everything.
 */
import { gsap, ScrollTrigger } from "../gsap";
import { D, S, X } from "../tokens";
import type { Cond } from "./types";

const belowFold = (el: Element) => el.getBoundingClientRect().top > window.innerHeight;

const delayOf = (el: Element, i: number) => {
  const n = Number((el as HTMLElement).dataset.revealDelay);
  return Math.min(Number.isFinite(n) && n > 0 ? n * S.base : i * S.base, S.max);
};

export function reveal(root: ParentNode, c: Cond) {
  const els = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]")).filter(belowFold);
  if (!els.length) return;

  const y = c.desktop ? X.md : X.sm;
  // transition:none while GSAP owns transform/opacity (no double easing, §6.8);
  // cleared on complete so [data-tilt] and hover transitions work again.
  gsap.set(els, { opacity: 0, y, transition: "none" });

  ScrollTrigger.batch(els, {
    interval: 0.1,
    batchMax: c.desktop ? 12 : 6,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: D.slow,
        ease: "wj.out",
        delay: (i: number, el: Element) => delayOf(el, i),
        clearProps: "opacity,transform,transition",
      }),
  });
}
