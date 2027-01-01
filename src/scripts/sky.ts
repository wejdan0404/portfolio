// The project stars around the greeting (src/components/home/Sky.astro): one card open at a time, and a gentle lean
// toward the mouse. The loop runs only while a star is still moving.
export {};
let off: (() => void) | null = null;
function init() {
  off?.(); off = null;
  const root = document.querySelector<HTMLElement>("[data-sky]"), hero = root?.parentElement;
  if (!root || !hero) return;
  const ac = new AbortController(), o = { signal: ac.signal };
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-s]"));
  const card = (b: HTMLButtonElement) => b.nextElementSibling as HTMLElement;
  const isOpen = (b: HTMLButtonElement) => b.getAttribute("aria-expanded") === "true";
  const set = (b: HTMLButtonElement, on: boolean) => {
    const c = card(b);
    b.setAttribute("aria-expanded", String(on)); c.hidden = !on;
    if (!on) return;
    c.classList.remove("up"); c.style.removeProperty("--dx");
    const s = b.getBoundingClientRect(), w = c.offsetWidth, mid = s.left + s.width / 2, gap = 12, vw = document.documentElement.clientWidth;
    c.style.setProperty("--dx", `${Math.max(gap + w / 2 - mid, Math.min(0, vw - gap - w / 2 - mid))}px`);
    c.classList.toggle("up", s.bottom + c.offsetHeight + 16 > innerHeight && s.top > c.offsetHeight + 80);
  };
  const close = () => { const b = buttons.find(isOpen); if (b) set(b, false); return b; };
  buttons.forEach((b) => b.addEventListener("click", () => { const was = isOpen(b); close(); if (!was) set(b, true); }, o));
  document.addEventListener("pointerdown", (e) => { if (!(e.target as Element).closest?.("[data-sky] li")) close(); }, o);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close()?.focus(); }, o);
  root.addEventListener("focusout", (e) => { const b = buttons.find(isOpen), to = e.relatedTarget as Node | null; if (b && to && !b.parentElement!.contains(to)) set(b, false); }, o);
  addEventListener("resize", close, o);

  let raf = 0;
  if (matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let mouse: [number, number] | null = null;
    const st = buttons.map((b) => ({ b, x: 0, y: 0, vx: 0, vy: 0 }));
    const tick = () => {
      raf = 0; let busy = false;
      st.forEach((s) => {
        let tx = 0, ty = 0;
        if (mouse && !isOpen(s.b)) {
          const r = s.b.parentElement!.getBoundingClientRect(), dx = mouse[0] - r.left - r.width / 2, dy = mouse[1] - r.top - r.height / 2, d = Math.hypot(dx, dy);
          if (d < 150) { const k = (1 - d / 150) * 0.3; tx = dx * k; ty = dy * k; }
        }
        s.vx = (s.vx + (tx - s.x) * 0.1) * 0.78; s.vy = (s.vy + (ty - s.y) * 0.1) * 0.78; s.x += s.vx; s.y += s.vy;
        if (Math.abs(tx - s.x) + Math.abs(ty - s.y) + Math.abs(s.vx) + Math.abs(s.vy) > 0.1) busy = true; else { s.x = tx; s.y = ty; s.vx = s.vy = 0; }
        s.b.style.translate = `${s.x.toFixed(1)}px ${s.y.toFixed(1)}px`;
      });
      if (busy) raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
    hero.addEventListener("pointermove", (e) => { mouse = [e.clientX, e.clientY]; wake(); }, { ...o, passive: true });
    hero.addEventListener("pointerleave", () => { mouse = null; wake(); }, o);
  }
  off = () => { ac.abort(); cancelAnimationFrame(raf); close(); };
}
document.addEventListener("astro:page-load", init);
document.addEventListener("astro:before-swap", () => { off?.(); off = null; });
