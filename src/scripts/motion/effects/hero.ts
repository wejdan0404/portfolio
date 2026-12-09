/**
 * Home hero choreography (MOTION_GUIDELINES §3.2).
 * - The H1 is never hidden, split or moved (LCP anchor).
 * - Sequence ≤ 1s, once per session: brand art, halo, then status/lede/tags/CTAs.
 *   Items are pre-hidden only by html.wj-motion (set in the head script before
 *   paint, full motion only); a CSS failsafe reveals them at 1.2s regardless.
 * - After the sequence the hero star starts its CSS twinkle.
 * - One parallax layer (the W mark), desktop + fine pointer only, scrub 0.6.
 */
import { gsap } from "../gsap";
import { D, S, X } from "../tokens";
import type { Cond } from "./types";

export function hero(root: ParentNode, c: Cond): () => void {
  const hero = root.querySelector<HTMLElement>("[data-hero]");
  if (!hero) return () => {};
  const html = document.documentElement;
  const stage = hero.querySelector<HTMLElement>(".hero-stage");
  const mark = hero.querySelector<HTMLElement>(".hero-mark");
  const halo = hero.querySelector<HTMLElement>(".hero-halo");
  const items = Array.from(hero.querySelectorAll<HTMLElement>("[data-hero-item]"));
  const stars = Array.from(hero.querySelectorAll<SVGElement>(".hero-star"));
  const twinkle = () => stars.forEach((s) => s.setAttribute("data-twinkle", "true"));

  if (html.classList.contains("wj-motion")) {
    // Drop the CSS failsafe before GSAP owns opacity.
    gsap.set(items, { animation: "none" });
    const copy = items.filter((el) => el !== stage);
    const tl = gsap.timeline({
      onComplete: () => {
        html.classList.remove("wj-motion");
        try { sessionStorage.setItem("wj-hero-seen", "1"); } catch { /* storage blocked */ }
        twinkle();
      },
    });
    if (stage) tl.fromTo(stage, { opacity: 0, y: X.sm }, { opacity: 1, y: 0, duration: D.slower, ease: "wj.out", clearProps: "transform" }, 0);
    if (mark) tl.fromTo(mark, { scale: 0.92 }, { scale: 1, duration: D.slower, ease: "wj.flow", clearProps: "scale" }, 0.05);
    if (halo) tl.fromTo(halo, { opacity: 0 }, { opacity: 1, duration: D.slower, ease: "wj.inOut", clearProps: "opacity" }, 0.1);
    tl.fromTo(copy, { opacity: 0, y: X.sm }, { opacity: 1, y: 0, duration: D.slow, stagger: S.base, ease: "wj.out", clearProps: "transform" }, 0.15);
  } else {
    twinkle();
  }

  // Parallax on the brand art only (one layer), desktop + fine pointer.
  if (mark && c.desktop && c.fine) {
    gsap.fromTo(mark, { y: -X.lg / 2 }, {
      y: X.lg,
      ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6, once: false },
    });
  }

  return () => stars.forEach((s) => s.removeAttribute("data-twinkle"));
}
