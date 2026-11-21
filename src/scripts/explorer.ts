// Project explorer enhancement (D002: plain TS, no React).
// - One sheet visible at a time; rows select on click, hover (fine pointer) and keyboard focus.
// - Pointer spotlight: sets --mx/--my on the active sheet (ported idea of React Bits SpotlightCard, MIT + Commons Clause, credit kept here).
// - Reduced motion: no entrance animation, no spotlight.
const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export function initExplorer() {
  const root = document.querySelector<HTMLElement>("[data-explorer]");
  if (!root || root.dataset.ready === "1") return;
  root.dataset.ready = "1";
  root.classList.add("is-enhanced");

  const rows = Array.from(root.querySelectorAll<HTMLAnchorElement>("[data-row]"));
  const sheets = new Map(Array.from(root.querySelectorAll<HTMLElement>("[data-sheet]")).map((s) => [s.dataset.sheet!, s]));
  let current = rows.find((r) => r.getAttribute("aria-current") === "true")?.dataset.row ?? rows[0]?.dataset.row;

  const select = (slug: string | undefined, animate = true) => {
    if (!slug || slug === current) return;
    const next = sheets.get(slug);
    if (!next) return;
    sheets.forEach((s, k) => (s.dataset.active = k === slug ? "true" : "false"));
    rows.forEach((r) => (r.dataset.row === slug ? r.setAttribute("aria-current", "true") : r.removeAttribute("aria-current")));
    current = slug;
    if (animate && !reduce()) {
      next.animate(
        [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }],
        { duration: 280, easing: "cubic-bezier(.2,.7,.2,1)" },
      );
    }
  };

  rows.forEach((r) => {
    r.addEventListener("click", (e) => {
      e.preventDefault();
      select(r.dataset.row);
      // On one-column layouts bring the sheet into view after choosing.
      if (!window.matchMedia("(min-width: 960px)").matches) {
        sheets.get(r.dataset.row!)?.scrollIntoView({ behavior: reduce() ? "auto" : "smooth", block: "start" });
      }
    });
    r.addEventListener("focus", () => select(r.dataset.row));
    r.addEventListener("pointerenter", () => { if (finePointer()) select(r.dataset.row); });
  });

  if (finePointer() && !reduce()) {
    sheets.forEach((s) => {
      s.addEventListener("pointermove", (e) => {
        const b = s.getBoundingClientRect();
        s.style.setProperty("--mx", `${e.clientX - b.left}px`);
        s.style.setProperty("--my", `${e.clientY - b.top}px`);
      });
    });
  }
}
