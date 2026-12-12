export {};
/**
 * Small, playful layer on top of the motion system. Everything here is
 * decorative and aria-hidden; nothing carries information.
 *  1. Scroll progress line under the header.
 *  2. Spotlight: card surfaces glow softly where the pointer is (mouse only).
 *  3. Magnetic primary buttons that lean toward the pointer (mouse only).
 *  4. A burst of identity stars on pressing a primary button.
 *  5. Hero sky parallax: stars and halo drift with the pointer (mouse only).
 *  6. Skills ticker on the home page moves with scroll, never on its own (WCAG 2.2.2).
 * Under prefers-reduced-motion only the progress line stays (it only reflects scroll).
 */
type Off = () => void;
let offs: Off[] = [];
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = () => matchMedia("(hover: hover) and (pointer: fine)").matches;

const SPOT = [
  ".mini-body", ".offer", ".step", ".meth-card", ".pc-card", ".mk-made-grid > li", ".mg-card", ".mi-card",
  ".cta-panel", ".part", ".cj-step", ".ct-form", ".ct-direct", ".faq-item", ".mk-more", ".mm",
].join(",");
const MAGNET = ".hero-cta, .hero-secondary, .cta-btn, .mk-live, .button, .work-cta a, .mk-next";
const STAR = "M12 0C12.55 7.1 16.9 11.45 24 12C16.9 12.55 12.55 16.9 12 24C11.45 16.9 7.1 12.55 0 12C7.1 11.45 11.45 7.1 12 0Z";

function on<K extends keyof WindowEventMap>(t: Window | Document | HTMLElement, ev: K | string, fn: any, opt?: AddEventListenerOptions) {
  t.addEventListener(ev, fn, opt);
  offs.push(() => t.removeEventListener(ev, fn, opt));
}

function progress() {
  const bar = document.querySelector<HTMLElement>("[data-dl-progress]");
  if (!bar) return;
  let raf = 0;
  const set = () => {
    raf = 0;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  };
  set();
  on(window, "scroll", () => { if (!raf) raf = requestAnimationFrame(set); }, { passive: true });
  on(window, "resize", () => { if (!raf) raf = requestAnimationFrame(set); }, { passive: true });
}

function spotlight() {
  document.querySelectorAll<HTMLElement>(SPOT).forEach((el) => {
    el.classList.add("dl-spot");
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
  });
  let last: HTMLElement | null = null;
  on(document, "pointermove", (e: PointerEvent) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>(".dl-spot") ?? null;
    if (last && last !== el) last.removeAttribute("data-spot");
    last = el;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--sx", `${e.clientX - r.left}px`);
    el.style.setProperty("--sy", `${e.clientY - r.top}px`);
    el.setAttribute("data-spot", "");
  }, { passive: true });
}

function magnets() {
  document.querySelectorAll<HTMLElement>(MAGNET).forEach((el) => {
    el.classList.add("dl-magnet");
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      el.style.setProperty("--gx", `${(dx * 5).toFixed(1)}px`);
      el.style.setProperty("--gy", `${(dy * 4).toFixed(1)}px`);
    };
    const leave = () => { el.style.removeProperty("--gx"); el.style.removeProperty("--gy"); };
    on(el, "pointermove", move);
    on(el, "pointerleave", leave);
    offs.push(leave);
  });
}

function bursts() {
  const layer = document.querySelector<HTMLElement>("[data-dl-fx]");
  if (!layer) return;
  on(document, "click", (e: MouseEvent) => {
    const btn = (e.target as Element | null)?.closest(MAGNET);
    if (!btn || e.button !== 0) return;
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.5;
      const d = 34 + Math.random() * 30;
      const s = 7 + Math.random() * 7;
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("class", `dl-star${i % 3 === 0 ? " dl-star-v" : ""}`);
      svg.style.cssText = `left:${e.clientX - s / 2}px;top:${e.clientY - s / 2}px;width:${s}px;height:${s}px`;
      svg.innerHTML = `<path d="${STAR}"/>`;
      layer.appendChild(svg);
      svg.animate(
        [
          { transform: "translate(0,0) scale(.4) rotate(0deg)", opacity: 1 },
          { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) scale(1) rotate(${90 + Math.random() * 90}deg)`, opacity: 0 },
        ],
        { duration: 620 + Math.random() * 200, easing: "cubic-bezier(.16,1,.3,1)", fill: "forwards" },
      ).onfinish = () => svg.remove();
    }
  });
}

function heroParallax() {
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (!hero) return;
  let raf = 0;
  on(hero, "pointermove", (e: PointerEvent) => {
    const r = hero.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      hero.style.setProperty("--px", px.toFixed(3));
      hero.style.setProperty("--py", py.toFixed(3));
    });
  });
  on(hero, "pointerleave", () => { hero.style.removeProperty("--px"); hero.style.removeProperty("--py"); });
}

function ticker() {
  const box = document.querySelector<HTMLElement>("[data-ticker]");
  if (!box) return;
  const rows = Array.from(box.querySelectorAll<HTMLElement>("[data-ticker-row]"));
  let raf = 0;
  const set = () => {
    raf = 0;
    const r = box.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const t = (innerHeight - r.top) / (innerHeight + r.height); // 0 → 1 while it crosses the screen
    rows.forEach((row, i) => {
      const span = row.scrollWidth / 3;
      const x = (t - 0.5) * span * 0.9 * (i % 2 ? -1 : 1);
      row.style.translate = `${x.toFixed(1)}px 0`;
    });
  };
  set();
  on(window, "scroll", () => { if (!raf) raf = requestAnimationFrame(set); }, { passive: true });
}

function ambient() {
  const sky = document.querySelector<HTMLElement>("[data-dl-sky]");
  const orb = document.querySelector<HTMLElement>("[data-dl-orb]");
  if (!sky) return;
  const RATE = 0.3; // the star field moves at 30% of the page speed
  const doc = document.documentElement;
  const h = Math.max(innerHeight, (doc.scrollHeight - innerHeight) * RATE + innerHeight);
  sky.style.blockSize = `${h}px`;
  sky.textContent = "";
  // Deterministic scatter (same stars on every visit), about one per 260px of field.
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const n = Math.round(h / 260);
  for (let i = 0; i < n; i++) {
    const s = 5 + rnd() * 8;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.style.cssText = `inset-inline-start:${(rnd() * 96 + 2).toFixed(2)}%;inset-block-start:${(rnd() * (h - 20)).toFixed(0)}px;inline-size:${s.toFixed(1)}px;block-size:${s.toFixed(1)}px`;
    svg.innerHTML = `<path d="${STAR}"/>`;
    sky.appendChild(svg);
  }
  let raf = 0;
  const set = () => { raf = 0; sky.style.transform = `translate3d(0,${(-scrollY * RATE).toFixed(1)}px,0)`; };
  set();
  on(window, "scroll", () => { if (!raf) raf = requestAnimationFrame(set); }, { passive: true });
  if (orb && fine()) {
    on(document, "pointermove", (e: PointerEvent) => {
      const rtl = doc.dir === "rtl";
      orb.style.setProperty("--ox", `${rtl ? e.clientX - innerWidth + 360 : e.clientX - 360}px`);
      orb.style.setProperty("--oy", `${e.clientY - 360}px`);
    }, { passive: true });
  }
}

function init() {
  cleanup();
  progress();
  if (calm()) return;
  ambient();
  ticker();
  bursts();
  if (fine()) { spotlight(); magnets(); heroParallax(); }
}
function cleanup() { offs.splice(0).forEach((f) => f()); }

const w = window as any;
if (!w.__wjDelight) {
  w.__wjDelight = true;
  document.addEventListener("astro:page-load", init);
  document.addEventListener("astro:before-swap", cleanup);
}
