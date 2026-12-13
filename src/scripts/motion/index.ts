/**
 * Motion lifecycle entry (MOTION_GUIDELINES §7).
 * - Statically imports nothing heavy: GSAP + ScrollTrigger load only on pages
 *   with motion hooks; Flip only with [data-explorer]; SplitText only with [data-split].
 * - astro:page-load is the only init trigger (it also fires on first load);
 *   astro:before-swap is the only teardown trigger.
 * - Everything is registered inside one gsap.matchMedia() so a single revert
 *   cleans tweens, ScrollTriggers, sets and splits.
 * - The hero headline (LCP) is never hidden, split or moved: reveal only
 *   touches [data-reveal] elements below the fold, and split skips anything
 *   already in view.
 */
import { MOTION_HOOKS, D, S } from "./tokens";
import { dirSign } from "./dir";
import type { Cond } from "./effects/types";
import { autoTag } from "./auto";

type GsapMod = typeof import("./gsap");
type MM = ReturnType<GsapMod["gsap"]["matchMedia"]>;

let mm: MM | null = null;
let st: GsapMod["ScrollTrigger"] | null = null;
let generation = 0; // guards async init racing a navigation

async function init() {
  if (document.documentElement.dataset.calm) return;
  const gen = ++generation;
  const root = document;
  if (matchMedia("(prefers-reduced-motion: no-preference)").matches) autoTag(root);
  if (!root.querySelector(MOTION_HOOKS)) return;

  const mod = await import("./gsap");
  if (gen !== generation) return; // navigated away while loading
  const { gsap, ScrollTrigger, loadFlip, loadSplit } = mod;
  st = ScrollTrigger;

  const hasSplit = !!root.querySelector("[data-split]");
  // The explorer is plain TS + WAAPI (src/scripts/explorer.ts), so Flip is not loaded for it.
  const [Flip, SplitText] = await Promise.all([
    Promise.resolve(null),
    hasSplit ? loadSplit() : Promise.resolve(null),
  ]);
  const [{ reveal }, count, { hero }] = await Promise.all([
    import("./effects/reveal"),
    import("./effects/count"),
    import("./effects/hero"),
  ]);
  if (gen !== generation) return;
  void Flip; void loadFlip;

  mm = gsap.matchMedia();
  mm.add(
    {
      full: "(prefers-reduced-motion: no-preference)",
      reduce: "(prefers-reduced-motion: reduce)",
      fine: "(hover: hover) and (pointer: fine)",
      desktop: "(min-width: 900px)",
    },
    (ctx) => {
      // Direction is re-read on every init (a locale switch swaps the document).
      const c = { ...(ctx.conditions as Omit<Cond, "sign">), sign: dirSign() } as Cond;

      if (c.reduce) {
        // No from-states, no split: everything stays visible. Information stays.
        count.finalValues(root);
        document.documentElement.classList.remove("wj-motion");
        return;
      }

      const restoreHero = hero(root, c);
      reveal(root, c);
      const restoreCounts = count.countUp(root);
      const splits: Array<{ revert(): void }> = [];

      if (SplitText) {
        import("./split").then(async ({ fontsSettled, splitText }) => {
          const ok = await fontsSettled();
          if (!ok || gen !== generation || !mm) return;
          ctx.add(() => {
            root.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
              if (el.getBoundingClientRect().top <= window.innerHeight) return; // never split what is already seen
              const s = splitText(SplitText, el);
              splits.push(s);
              gsap.from(s.pieces, {
                opacity: 0,
                y: "0.6em",
                stagger: S.tight,
                duration: D.slow,
                scrollTrigger: { trigger: el },
              });
            });
          });
          ScrollTrigger.refresh();
        });
      }

      return () => {
        // Runs on matchMedia change or mm.revert().
        splits.splice(0).forEach((s) => s.revert());
        restoreCounts();
        restoreHero();
      };
    },
  );
}

function cleanup() {
  generation++; // cancel in-flight async init
  mm?.revert();
  mm = null;
  // Belt and braces for anything created outside a context.
  st?.getAll().forEach((t) => t.kill());
}

// Bind once per full page load; ClientRouter does not re-evaluate bundled modules.
const w = window as any;
if (!w.__wjMotionBound) {
  w.__wjMotionBound = true;
  document.addEventListener("wj:motion", () => { cleanup(); void init(); });
  document.addEventListener("astro:page-load", init); // fires on first load too: no extra init() call
  document.addEventListener("astro:before-swap", cleanup);
}
