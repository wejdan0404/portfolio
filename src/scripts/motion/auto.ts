/**
 * Site-wide motion tagging. Runs at the start of every motion init (before
 * reveal/split read the DOM) and only adds the existing hooks:
 *  - [data-reveal] on card-like blocks, so they rise in as they enter;
 *  - [data-split] on section headings, so their words rise in;
 *  - [data-tilt] on project files and service cards (CSS tilt, fine pointer).
 * Nothing is hidden here: reveal.ts hides only what is still below the fold,
 * and reduced motion skips all of it. Header and footer are never touched.
 */
const REVEAL = [
  ".mini", ".offer", ".step", ".meth-card", ".pc-card", ".faq-item", ".rows > .row", ".cj-step", ".part",
  ".mk-made-grid > li", ".mg-card", ".mi-card", ".mm", ".mk-shots > li", ".mk-more", ".mk-moodfig",
  ".ct-form", ".ct-direct", ".acad-col", ".svc-faq", ".refl-card", ".kv",
].join(",");
const TILT = [".mini", ".offer", ".pc-card"].join(",");

export function autoTag(root: Document = document) {
  const main = root.querySelector("main");
  if (!main) return;
  main.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
    if (el.hasAttribute("data-reveal") || el.parentElement?.closest("[data-reveal]") || el.closest("[data-hero]")) return;
    // Only the first ~8 siblings get a stagger; the rest arrive together.
    const i = Array.prototype.indexOf.call(el.parentElement?.children ?? [], el);
    el.setAttribute("data-reveal", "");
    if (i > 0) el.dataset.revealDelay = String(Math.min(i, 6));
  });
  main.querySelectorAll<HTMLElement>("h2").forEach((h) => {
    if (h.hasAttribute("data-split") || h.classList.contains("sr-only") || h.closest("[data-reveal],[data-hero],details,.mm")) return;
    if ((h.textContent ?? "").trim().length < 3) return;
    h.setAttribute("data-split", "");
  });
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    main.querySelectorAll<HTMLElement>(TILT).forEach((el) => el.setAttribute("data-tilt", ""));
  }
}
