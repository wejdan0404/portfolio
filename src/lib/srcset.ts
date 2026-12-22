// Smaller copies of a project screenshot sit next to it as <name>-320w.webp and <name>-720w.webp.
// Returns a srcset with whichever of them exist plus the original, or undefined when there are none.
// Build-time only (reads public/), so call it from .astro files and pass the string on.
import { existsSync } from "node:fs";
import { withBase } from "./i18n";
export function srcsetFor(img: string, w: number): string | undefined {
  const small = [320, 720].filter((x) => x < w && existsSync(`./public${img.replace(/\.webp$/, `-${x}w.webp`)}`));
  if (!small.length) return undefined;
  return [...small.map((x) => `${withBase(img.replace(/\.webp$/, `-${x}w.webp`))} ${x}w`), `${withBase(img)} ${w}w`].join(", ");
}
