/**
 * About page interactions (principles, capabilities, path).
 * Everything is rendered in the HTML; this only switches which piece is visible.
 * Without JS the first item of each group stays shown and every title still reads.
 * Motion: a short fade on the shown panel, switched off under prefers-reduced-motion in CSS.
 */
const $$ = <T extends HTMLElement>(root: ParentNode, sel: string) => Array.from(root.querySelectorAll<T>(sel));

function show(panels: HTMLElement[], index: number) {
  panels.forEach((p, i) => {
    const on = i === index;
    p.hidden = !on;
    p.classList.toggle("ab-in", on);
  });
}

function think(root: HTMLElement) {
  const btns = $$<HTMLButtonElement>(root, "[data-pr]");
  const mobile = $$<HTMLElement>(root, "[data-pr-m]");
  const desk = $$<HTMLElement>(root, "[data-pr-d]");
  const set = (i: number) => {
    btns.forEach((b, k) => {
      b.classList.toggle("is-on", k === i);
      b.setAttribute("aria-expanded", String(k === i));
    });
    show(mobile, i);
    show(desk, i);
  };
  btns.forEach((b, k) => b.addEventListener("click", () => set(k)));
}

function capabilities(root: HTMLElement) {
  const btns = $$<HTMLButtonElement>(root, "[data-cap]");
  const panels = $$<HTMLElement>(root, "[data-cap-panel]");
  let cur = 0;
  const set = (i: number, focus = false) => {
    cur = Math.max(0, Math.min(panels.length - 1, i));
    btns.forEach((b, k) => {
      b.classList.toggle("is-on", k === cur);
      b.setAttribute("aria-pressed", String(k === cur));
    });
    show(panels, cur);
    if (focus) panels[cur].querySelector<HTMLButtonElement>("[data-cap-step]:not([disabled])")?.focus();
  };
  btns.forEach((b, k) => b.addEventListener("click", () => set(k)));
  panels.forEach((p) => {
    p.querySelectorAll<HTMLButtonElement>("[data-cap-step]").forEach((b) =>
      b.addEventListener("click", () => set(cur + Number(b.dataset.capStep), true)),
    );
    const more = p.querySelector<HTMLButtonElement>("[data-cap-more]");
    more?.addEventListener("click", () => {
      const open = p.classList.toggle("is-open");
      more.setAttribute("aria-expanded", String(open));
      more.textContent = open ? more.dataset.less ?? "" : more.dataset.more ?? "";
    });
  });
}

function path(root: HTMLElement) {
  const btns = $$<HTMLButtonElement>(root, "[data-st]");
  const lis = $$<HTMLElement>(root, "[data-st-li]");
  const mobile = $$<HTMLElement>(root, "[data-st-m]");
  const desk = $$<HTMLElement>(root, "[data-st-d]");
  const prog = root.querySelector<SVGPathElement>(".ab-tl-arc .prog");
  const list = root.querySelector<HTMLElement>(".ab-tl-list");
  const n = Number(root.dataset.count) || btns.length;
  let cur = Number(root.dataset.start) || 0;

  // Mobile: the filled part of the vertical thread ends at the open station.
  const fill = () => {
    if (!list || !lis[cur]) return;
    const top = lis[cur].offsetTop + 22;
    list.style.setProperty("--fill", `${Math.max(0, top - 22)}px`);
  };

  const set = (i: number, focus = false) => {
    cur = Math.max(0, Math.min(n - 1, i));
    btns.forEach((b, k) => b.setAttribute("aria-expanded", String(k === cur)));
    lis.forEach((li, k) => {
      li.classList.toggle("is-on", k === cur);
      li.classList.toggle("is-done", k < cur);
    });
    show(mobile, cur);
    show(desk, cur);
    prog?.setAttribute("stroke-dasharray", `${((cur + 0.5) / n) * 100} 100`);
    fill();
    if (focus) desk[cur]?.querySelector<HTMLButtonElement>("[data-st-step]:not([disabled])")?.focus();
  };

  btns.forEach((b, k) => b.addEventListener("click", () => set(k)));
  desk.forEach((p) =>
    p.querySelectorAll<HTMLButtonElement>("[data-st-step]").forEach((b) =>
      b.addEventListener("click", () => set(cur + Number(b.dataset.stStep), true)),
    ),
  );
  fill();
  if ("ResizeObserver" in window && list) new ResizeObserver(fill).observe(list);
}

function init() {
  document.querySelectorAll<HTMLElement>("[data-about]").forEach((page) => {
    if (page.dataset.abReady) return;
    page.dataset.abReady = "1";
    const t = page.querySelector<HTMLElement>("[data-think]");
    const d = page.querySelector<HTMLElement>("[data-do]");
    const p = page.querySelector<HTMLElement>("[data-path]");
    if (t) think(t);
    if (d) capabilities(d);
    if (p) path(p);
  });
}

// ClientRouter fires astro:page-load on the first load and on every navigation.
document.addEventListener("astro:page-load", init);
