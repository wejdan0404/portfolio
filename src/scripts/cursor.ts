// Star cursor (identity star). Desktop mouse only; never on touch or with reduced motion.
// Control rules: the star sits exactly on the pointer (no trailing lag; the hotspot is its centre),
// it stretches along the direction of movement and spins with horizontal travel, then settles
// upright the moment the mouse stops. Text fields keep the native text cursor.
const w = window as unknown as { __wjCursor?: boolean };
const fine = matchMedia("(hover: hover) and (pointer: fine)");
const calm = matchMedia("(prefers-reduced-motion: reduce)");

if (!w.__wjCursor && fine.matches && !calm.matches) {
  w.__wjCursor = true;
  const root = document.documentElement;
  const HOT = "a[href],button,summary,label,select,[role='button'],[role='tab'],input[type='radio'],input[type='checkbox'],input[type='submit']";
  const TEXT = "input:not([type='radio']):not([type='checkbox']):not([type='submit']):not([type='button']):not([type='range']),textarea,[contenteditable='true'],iframe";

  let x = -100, y = -100, lastX = 0, lastY = 0, lastT = 0;
  let vx = 0, vy = 0, spin = 0, hover = 0, hoverT = 0, press = 1, pressT = 1;
  let visible = false, moved = false, raf = 0;

  const el = () => document.querySelector<HTMLElement>(".wj-cursor");
  const show = (on: boolean) => { visible = on; el()?.classList.toggle("is-on", on); };

  const frame = () => {
    const c = el();
    if (!c) { raf = 0; return; }
    if (!moved) { vx *= 0.7; vy *= 0.7; }            // decay quickly once the mouse stops
    moved = false;
    const speed = Math.hypot(vx, vy);                  // px per second
    const stretch = 1 + Math.min(speed / 2600, 0.32);
    const ang = Math.atan2(vy, vx);
    if (speed < 40) spin += (Math.round(spin / 90) * 90 - spin) * 0.22; // settle upright (4-fold star)
    hover += (hoverT - hover) * 0.25;
    press += (pressT - press) * 0.35;
    const s = (1 + hover * 0.7) * press;
    c.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    const star = c.firstElementChild as HTMLElement | null;
    if (star) star.style.transform =
      `scale(${s}) rotate(${ang}rad) scale(${stretch}, ${1 / Math.sqrt(stretch)}) rotate(${-ang}rad) rotate(${spin}deg)`;
    const busy = speed > 5 || Math.abs(hoverT - hover) > 0.01 || Math.abs(pressT - press) > 0.01 || Math.abs(spin % 90) > 0.2;
    raf = busy ? requestAnimationFrame(frame) : 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") { root.classList.remove("wj-cursor-on"); show(false); return; }
    root.classList.add("wj-cursor-on");
    const now = e.timeStamp, dt = Math.max(8, now - lastT) / 1000;
    if (lastT) { vx += ((e.clientX - lastX) / dt - vx) * 0.45; vy += ((e.clientY - lastY) / dt - vy) * 0.45; spin += (e.clientX - lastX) * 0.6; }
    lastX = x = e.clientX; lastY = y = e.clientY; lastT = now; moved = true;
    const t = e.target as Element | null;
    const inText = !!t?.closest?.(TEXT);
    if (inText === visible) show(!inText);
    hoverT = !inText && t?.closest?.(HOT) ? 1 : 0;
    el()?.classList.toggle("is-hot", hoverT === 1);
    kick();
  }, { passive: true });
  addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse") { pressT = 0.8; kick(); } }, { passive: true });
  addEventListener("pointerup", () => { pressT = 1; kick(); }, { passive: true });
  document.addEventListener("pointerleave", () => show(false));
  document.addEventListener("pointerout", (e) => { if (!e.relatedTarget) show(false); });
  addEventListener("blur", () => show(false));
  calm.addEventListener("change", () => { if (calm.matches) { root.classList.remove("wj-cursor-on"); show(false); } });
}
