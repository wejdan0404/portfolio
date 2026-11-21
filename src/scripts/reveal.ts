/**
 * Page scripts entry (bundled once; ClientRouter does not re-evaluate it).
 * - Reveal / count-up / split live in ./motion (GSAP, lazy-loaded per page).
 *   Content is visible without JS; motion only hides what is still below the
 *   fold at init, then reveals it.
 * - Pointer tilt stays a CSS transform driven by --mx / --my (not a GSAP job).
 * Lifecycle: init once per astro:page-load (which also fires on first load),
 * clean up on astro:before-swap.
 */
import "./motion/index";

type Off = () => void;
let offs: Off[] = [];

function tilt(root: ParentNode = document) {
  const els = Array.from(root.querySelectorAll<HTMLElement>("[data-tilt]"));
  if (!els.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // Fine pointers (mouse) only; touch devices skip the effect.
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  els.forEach((el) => {
    let raf = 0;
    const onMove = (ev: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const mx = ((ev.clientX - r.left) / r.width) * 2 - 1; // -1..1
      const my = ((ev.clientY - r.top) / r.height) * 2 - 1; // -1..1
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", mx.toFixed(3));
        el.style.setProperty("--my", my.toFixed(3));
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(raf);
      el.style.removeProperty("--mx");
      el.style.removeProperty("--my");
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("pointercancel", onLeave);
    offs.push(() => {
      onLeave();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("pointercancel", onLeave);
    });
  });
}

function init() {
  cleanup();
  tilt();
}

function cleanup() {
  offs.splice(0).forEach((off) => off());
}

const w = window as any;
if (!w.__wjRevealBound) {
  w.__wjRevealBound = true;
  document.addEventListener("astro:page-load", init); // fires on first load too: no extra init() call
  document.addEventListener("astro:before-swap", cleanup);
}
