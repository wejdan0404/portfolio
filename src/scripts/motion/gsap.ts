/**
 * GSAP runtime: core + ScrollTrigger + CustomEase, registered once.
 * Loaded lazily by index.ts only on pages with motion hooks.
 * Flip and SplitText are separate chunks behind loadFlip / loadSplit.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { D, EASES } from "./tokens";

gsap.registerPlugin(ScrollTrigger, CustomEase);
for (const [name, path] of Object.entries(EASES)) CustomEase.create(name, path);
// Tiny overshoot, confirmation icons only.
gsap.registerEase("wj.settle", gsap.parseEase("back.out(1.2)"));

gsap.defaults({ duration: D.slow, ease: "wj.out", overwrite: "auto" });
ScrollTrigger.defaults({ start: "top 88%", once: true });
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };

export const loadFlip = async () => {
  const { Flip } = await import("gsap/Flip");
  gsap.registerPlugin(Flip);
  return Flip;
};

export const loadSplit = async () => {
  const { SplitText } = await import("gsap/SplitText");
  gsap.registerPlugin(SplitText);
  return SplitText;
};
