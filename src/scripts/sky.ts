// Motion for «سماء وجدان» (src/components/home/Sky.astro). One loop that runs only while something is moving.
// Each star is a small spring: its home is a point between the greeting and the W, set by how far the page has scrolled.
export {};
type S = { el: HTMLButtonElement; x: number; y: number; vx: number; vy: number; w: [number, number]; away: [number, number]; drag: boolean };
let off: (() => void) | null = null;

function init() {
  off?.(); off = null;
  const root = document.querySelector<HTMLElement>("[data-sky]");
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (!root || !hero) return;
  const stage = root.querySelector<HTMLElement>("[data-stage]")!, line = root.querySelector<SVGPathElement>("[data-line]")!;
  const svg = line.ownerSVGElement!, letter = Number(root.dataset.letter);
  const ac = new AbortController(), o = { signal: ac.signal };
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stars: S[] = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-s]")).map((el) => ({ el, x: 0, y: 0, vx: 0, vy: 0, w: [0, 0], away: [0, 0], drag: false }));

  const name = root.querySelector("[data-c-name]")!, kind = root.querySelector("[data-c-kind]")!, sr = root.querySelector("[data-c-sr]")!, link = root.querySelector<HTMLAnchorElement>("[data-c-link]")!;
  const pick = (s: S) => {
    stars.forEach((t) => t.el.setAttribute("aria-pressed", String(t === s)));
    const d = s.el.dataset;
    name.textContent = d.name!; kind.textContent = d.kind!; sr.textContent = `: ${d.name}`; link.href = d.href!;
  };
  const toStage = (smooth: boolean) => stage.scrollIntoView({ block: "center", behavior: smooth ? "smooth" : "auto" });

  if (calm) {
    stars.forEach((s) => s.el.addEventListener("click", () => pick(s), o));
    off = () => ac.abort();
    return;
  }

  let end = 1, raf = 0, seen = true, mouse: [number, number] | null = null;
  const measure = () => {
    const b = stage.getBoundingClientRect(), h = hero.getBoundingClientRect(), phone = innerWidth < 760;
    end = Math.max(1, b.top + scrollY + b.height / 2 - innerHeight / 2);
    svg.setAttribute("viewBox", `0 0 ${b.width} ${b.height}`);
    stars.forEach((s) => {
      const d = s.el.dataset, [ax, ay] = (phone ? d.phone! : d.wide!).split(",").map(Number);
      s.w = [(Number(d.x) / 100) * b.width, (Number(d.y) / 100) * b.height];
      s.away = [h.left - b.left + (ax / 100) * h.width, h.top - b.top + (ay / 100) * h.height];
    });
  };
  const progress = () => { const t = Math.min(1, Math.max(0, scrollY / end)); return t * t * (3 - 2 * t); };
  const home = (s: S, p: number): [number, number] => [s.away[0] + (s.w[0] - s.away[0]) * p, s.away[1] + (s.w[1] - s.away[1]) * p];
  const draw = (p: number) => {
    stars.forEach((s) => { s.el.style.transform = `translate3d(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px,0)`; });
    line.setAttribute("d", stars.slice(0, letter).map((s, i) => `${i ? "L" : "M"}${s.x.toFixed(1)} ${s.y.toFixed(1)}`).join(""));
    line.style.opacity = String(Math.max(0, (p - 0.72) / 0.28) * 0.75);
    root.classList.toggle("away", p < 0.86);
    root.classList.toggle("fly", p > 0.04 && p < 0.86 && !stars.some((s) => s.drag));
  };
  const tick = () => {
    raf = 0;
    const p = progress(); let busy = false;
    const held = stars.findIndex((s) => s.drag);
    stars.forEach((s, i) => {
      if (s.drag) { busy = true; return; }
      let [tx, ty] = home(s, p);
      // The string: neighbours on the letter give a little when a star is pulled.
      if (held >= 0 && held < letter && i < letter && Math.abs(i - held) <= 2) {
        const h = stars[held], [hx, hy] = home(h, p), k = Math.abs(i - held) === 1 ? 0.34 : 0.12;
        tx += (h.x - hx) * k; ty += (h.y - hy) * k;
      } else if (mouse && held < 0) {
        const dx = mouse[0] - tx, dy = mouse[1] - ty, r = Math.hypot(dx, dy);
        if (r < 130) { const k = (1 - r / 130) * 0.32; tx += dx * k; ty += dy * k; }
      }
      s.vx = (s.vx + (tx - s.x) * 0.11) * 0.77; s.vy = (s.vy + (ty - s.y) * 0.11) * 0.77;
      s.x += s.vx; s.y += s.vy;
      if (Math.abs(tx - s.x) + Math.abs(ty - s.y) + Math.abs(s.vx) + Math.abs(s.vy) > 0.15) busy = true;
      else { s.x = tx; s.y = ty; s.vx = s.vy = 0; }
    });
    draw(p);
    if (busy) wake();
  };
  const wake = () => { if (!raf && seen) raf = requestAnimationFrame(tick); };
  const place = () => { measure(); const p = progress(); stars.forEach((s) => { [s.x, s.y] = home(s, p); s.vx = s.vy = 0; }); draw(p); };

  const at = (e: PointerEvent): [number, number] => { const b = stage.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  stars.forEach((s) => {
    let from: [number, number] | null = null, moved = false;
    const drop = () => { from = null; if (s.drag) { s.drag = false; wake(); } };
    s.el.addEventListener("pointerdown", (e) => { if (e.button || stars.some((t) => t.drag)) return; from = at(e); moved = false; }, o);
    s.el.addEventListener("pointermove", (e) => {
      if (!from) return;
      const [x, y] = at(e);
      if (!s.drag) { if (Math.hypot(x - from[0], y - from[1]) < 6) return; s.drag = moved = true; s.el.setPointerCapture(e.pointerId); }
      // Further away, harder to pull.
      const [hx, hy] = home(s, progress()), dx = x - hx, dy = y - hy, r = Math.hypot(dx, dy) || 1, k = Math.min(1, (150 * (1 - Math.exp(-r / 150))) / r);
      s.x = hx + dx * k; s.y = hy + dy * k; s.vx = s.vy = 0; wake();
    }, o);
    for (const ev of ["pointerup", "pointercancel", "lostpointercapture"] as const) s.el.addEventListener(ev, drop, o);
    s.el.addEventListener("click", (e) => {
      if (moved) { moved = false; return; }
      pick(s);
      if (progress() < 0.86) toStage(e.detail > 0); // a key press jumps, a tap glides
    }, o);
  });
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const follow = (e: PointerEvent) => { mouse = at(e); wake(); }, leave = () => { mouse = null; wake(); };
    for (const t of [hero, root]) { t.addEventListener("pointermove", follow, { ...o, passive: true }); t.addEventListener("pointerleave", leave, o); }
  }
  addEventListener("scroll", wake, { ...o, passive: true });
  const ro = new ResizeObserver(place); ro.observe(stage); ro.observe(hero);
  const io = new IntersectionObserver((es) => { es.forEach((e) => (e.target as HTMLElement).dataset.seen = e.isIntersecting ? "1" : ""); seen = !!(hero.dataset.seen || stage.dataset.seen); wake(); }, { rootMargin: "120px" });
  io.observe(hero); io.observe(stage);
  place();
  root.classList.add("live");
  off = () => { ac.abort(); ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf); };
}
document.addEventListener("astro:page-load", init);
document.addEventListener("astro:before-swap", () => { off?.(); off = null; });
