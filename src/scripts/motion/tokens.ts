/**
 * Motion tokens (MOTION_GUIDELINES §2.2). Must stay identical to the CSS
 * custom properties in src/styles/tokens.css.
 */
/** Durations, seconds. */
export const D = {
  instant: 0.08,
  fast: 0.16,
  base: 0.28,
  medium: 0.4,
  slow: 0.52,
  cinematic: 0.8,
  slower: 0.9,
} as const;

/** Stagger, seconds. */
export const S = {
  base: 0.06,
  tight: 0.04,
  max: 0.36,
} as const;

/** Distances, px. Any x value must go through dir.ts (fromStart / fromEnd). */
export const X = {
  sm: 8,
  md: 14,
  lg: 24,
} as const;

/** CustomEase paths, registered in gsap.ts. */
export const EASES = {
  "wj.out": "M0,0 C0.2,0.7 0.2,1 1,1",
  "wj.flow": "M0,0 C0.16,1 0.3,1 1,1",
  "wj.inOut": "M0,0 C0.65,0 0.35,1 1,1",
  "wj.in": "M0,0 C0.4,0 0.9,0.4 1,1",
  "wj.soft": "M0,0 C0.45,0.05 0.25,1 1,1",
} as const;

/** Total stagger for a group of n items, capped at S.max. */
export const staggerAmount = (n: number, each: number = S.base) =>
  Math.min(Math.max(n - 1, 0) * each, S.max);

/** Selector for any element that needs the GSAP runtime. */
export const MOTION_HOOKS =
  "[data-reveal],[data-motion],[data-count-to],[data-split],[data-chapter],[data-hero],[data-archive]";
