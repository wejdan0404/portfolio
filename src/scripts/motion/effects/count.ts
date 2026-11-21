/**
 * Count-up for [data-count-to] (MOTION_GUIDELINES §3.3).
 * The final value is expected to be server-rendered; JS sets 0 only for
 * elements that are off-screen at init. Western digits.
 */
import { gsap } from "../gsap";
import { D } from "../tokens";

const fmt = (el: HTMLElement, v: number) => `${Math.round(v)}${el.dataset.countSuffix ?? ""}`;
const target = (el: HTMLElement) => Number(el.dataset.countTo ?? "");

/** Reduced motion: show the final number. */
export function finalValues(root: ParentNode) {
  root.querySelectorAll<HTMLElement>("[data-count-to]").forEach((el) => {
    const to = target(el);
    if (Number.isFinite(to)) el.textContent = fmt(el, to);
  });
}

/** Returns a cleanup that restores server-rendered text (run on context revert). */
export function countUp(root: ParentNode): () => void {
  const restore: Array<() => void> = [];
  root.querySelectorAll<HTMLElement>("[data-count-to]").forEach((el) => {
    const to = target(el);
    if (!Number.isFinite(to)) return;
    if (el.getBoundingClientRect().top <= window.innerHeight) {
      el.textContent = fmt(el, to);
      return;
    }
    const final = el.textContent;
    const proxy = { v: 0 };
    el.textContent = fmt(el, 0);
    gsap.to(proxy, {
      v: to,
      duration: D.slower,
      ease: "wj.out",
      snap: { v: 1 },
      scrollTrigger: { trigger: el },
      onUpdate: () => { el.textContent = fmt(el, proxy.v); },
      onComplete: () => { el.textContent = fmt(el, to); },
    });
    restore.push(() => { el.textContent = final; });
  });
  return () => restore.forEach((fn) => fn());
}
