// The desk scene on the Mishkat page: scroll picks a picture, and the app's screens are laid onto the phone in it.
import DATA from "./desk.json";

type Quad = number[][];
type Pictures = { n: number; w: number; h: number; fx: number; fy: number; q: Quad[]; name: string; img: (HTMLImageElement | null)[]; started: boolean };
type Shot = HTMLImageElement | HTMLVideoElement;

/* Where each beat lives on the way down, 0 to 1, and where its hour button lands.
   Gaps are wider than two fades, so one text is fully gone before the next one starts. */
const BEATS = [[-1, .12], [.19, .32], [.39, .53], [.60, .71], [.79, 2]], FADE = .033, AT = [0, .25, .46, .65, 1];
const STRIPS = 36;
const SHEET = [585, 1266]; // one copy of the playing screen per frame, then the strips are cut from it

/* Rounded corners of the screen, as points on a 1 by 1 sheet */
const CUT = (() => {
  const rx = .115, ry = rx * .462, o: number[][] = [];
  for (const [cx, cy, a0] of [[1 - rx, ry, -90], [1 - rx, 1 - ry, 0], [rx, 1 - ry, 90], [rx, ry, 180]])
    for (let i = 0; i <= 8; i++) { const a = ((a0 + i * 11.25) * Math.PI) / 180; o.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); }
  return o;
})();

/* Perspective map from the flat screen to the four corners of the phone glass */
function lens(q: Quad) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3, z = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / z, h = (dx1 * dy3 - dx3 * dy1) / z, a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, d = y1 - y0 + g * y1, e = y3 - y0 + h * y3;
  return (u: number, v: number) => { const w = g * u + h * v + 1; return [(a * u + b * v + x0) / w, (d * u + e * v + y0) / w]; };
}

/* 2:00 to 6:00, on the hour in the middle of each beat */
function minutes(c: number) {
  const K = [[0, 0], [.25, 60], [.46, 120], [.65, 180], [1, 240]];
  for (let i = 1; i < 5; i++) if (c <= K[i][0]) { const [a, x] = K[i - 1], [b, y] = K[i]; return x + ((y - x) * (c - a)) / (b - a); }
  return 240;
}

export function initMishkatDesk() {
  const root = document.querySelector<HTMLElement>("[data-mishkat-desk]");
  if (!root || root.dataset.ready === "1") return;
  const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const stage = $("[data-stage]"), canvas = $<HTMLCanvasElement>("[data-canvas]"), cx = canvas.getContext("2d", { alpha: false });
  if (!cx) return;
  root.dataset.ready = "1";
  const screen = $<HTMLButtonElement>("[data-screen]"), clock = $("[data-clock]"), half = $("[data-half-now]"), still = $<HTMLButtonElement>("[data-still]");
  const dialog = $<HTMLDialogElement>("[data-dialog]"), large = $<HTMLImageElement>("[data-large]");
  const beats = [...root.querySelectorAll<HTMLElement>("[data-beat]")], hours = [...root.querySelectorAll<HTMLButtonElement>("[data-hour]")];
  const shots = [...screen.children] as Shot[], posters = new Map<Shot, HTMLImageElement>();
  const halves = root.dataset.half!.split("|"), names = root.dataset.shots!.split("|");
  const calm = matchMedia("(prefers-reduced-motion: reduce)"), thrifty = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  const sheet = document.createElement("canvas"), sx = sheet.getContext("2d");
  [sheet.width, sheet.height] = SHEET;
  const off = new AbortController(), on = { signal: off.signal };
  const isVideo = (e: Shot): e is HTMLVideoElement => e.tagName === "VIDEO";

  const sets = Object.fromEntries((["wide", "tall"] as const).map((k) => [k, { ...DATA[k], name: k, img: Array(DATA[k].n).fill(null), started: false } as Pictures]));
  let set = sets.wide, W = 0, H = 0, cover = 0, drop = 0, cur = 0, goal = 0, shot = 0, was = 0, fade = 1, turned = -1e4, seen = true, raf = 0, then = 0, gone = false, woke = false;
  let paused = calm.matches || !!thrifty;

  /* Pictures arrive coarse to fine, so scrolling works from the first second.
     With reduced motion only the five resting pictures load; with data saving, every eighth. */
  function load(s: Pictures) {
    if (s.started) return;
    s.started = true;
    const rest = AT.map((a) => Math.round(a * (s.n - 1))), queue = [...rest];
    if (!calm.matches) for (const step of thrifty ? [16, 8] : [16, 8, 4, 2, 1]) for (let i = 0; i < s.n; i += step) if (!queue.includes(i)) queue.push(i);
    let live = 0;
    const next = () => {
      while (live < 5 && queue.length && !gone) {
        const i = queue.shift()!, im = new Image();
        live++;
        im.decoding = "async";
        im.onload = () => { s.img[i] = im; live--; if (s === set) ask(); next(); };
        im.onerror = () => { live--; next(); };
        im.src = `${root!.dataset.img}/${s.name}-${String(i).padStart(2, "0")}.webp`;
      }
    };
    next();
  }
  function size() {
    W = stage.clientWidth; H = stage.clientHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = W * dpr; canvas.height = H * dpr;
    cx!.setTransform(dpr, 0, 0, dpr, 0, 0); cx!.imageSmoothingQuality = "high";
    set = sets[W / H <= .95 ? "tall" : "wide"];
    cover = set.name === "tall" ? Math.max(0, -parseFloat(getComputedStyle(root!).marginTop) || 0) * .8 : 0; // room for the floating header
    drop = set.name === "tall" ? Math.max(0, (760 - H) * .3, W / H > .65 ? 58 : 0) : 0; // small stages: the desk steps down where the words are longest
    load(set); read();
  }
  const near = (i: number) => { for (let d = 0; d < set.n; d++) { if (set.img[i - d]) return i - d; if (set.img[i + d]) return i + d; } return -1; };

  function glass(q: Quad) {
    const at = lens(q);
    const put = (e: Shot, alpha: number) => {
      const im = isVideo(e) ? (e.readyState > 1 ? e : posters.get(e)) : e;
      if (!im || !(isVideo(im) ? im.videoWidth : im.naturalWidth)) return;
      let from: CanvasImageSource = im, iw = SHEET[0], ih = SHEET[1];
      if (isVideo(im)) { if (!sx) return; sx.drawImage(im, 0, 0, iw, ih); from = sheet; } // Safari's engine leaves a hole when a video is drawn half-transparent
      else { iw = im.naturalWidth; ih = im.naturalHeight; }
      cx!.globalAlpha = alpha;
      const sh = ih / STRIPS;
      for (let i = 0; i < STRIPS; i++) {
        const v0 = i / STRIPS, v1 = (i + 1) / STRIPS, [ax, ay] = at(0, v0), [bx, by] = at(1, v0), [dx, dy] = at(0, v1), [ex, ey] = at(1, v1), tall = Math.min(sh + 1, ih - i * sh);
        cx!.save();
        cx!.transform((bx - ax + ex - dx) / 2 / iw, (by - ay + ey - dy) / 2 / iw, (dx - ax + ex - bx) / 2 / sh, (dy - ay + ey - by) / 2 / sh, ax, ay);
        cx!.drawImage(from, 0, i * sh, iw, tall, 0, 0, iw, tall);
        cx!.restore();
      }
    };
    cx!.save(); cx!.beginPath();
    CUT.forEach(([u, v], i) => { const [x, y] = at(u, v); i ? cx!.lineTo(x, y) : cx!.moveTo(x, y); });
    cx!.closePath(); cx!.clip();
    cx!.globalAlpha = 1; cx!.fillStyle = "#fbfbfd"; cx!.fill();
    if (fade < 1 && was !== shot) put(shots[was], 1);
    put(shots[shot], fade);
    cx!.restore(); cx!.globalAlpha = 1;
  }

  function draw() {
    raf = 0;
    if (gone) return;
    const now = performance.now(), dt = Math.min(64, now - then);
    then = now;
    cur = calm.matches ? goal : cur + (goal - cur) * (1 - Math.exp(-dt / 95)); // same pace at any frame rate
    if (Math.abs(goal - cur) < .0004) cur = goal;
    const s = set, f = cur * (s.n - 1), i = Math.floor(f + 1e-6), u = Math.max(0, f - i), j = Math.min(s.n - 1, i + 1);
    const room = H - cover, k = Math.max(W / s.w, room / s.h), ox = (W - s.w * k) * s.fx, oy = cover + (room - s.h * k) * s.fy + drop * Math.max(0, 1 - cur / .18, Math.min(1, (cur - .7) / .1));
    const lay = (im: HTMLImageElement, a: number) => {
      cx!.globalAlpha = a;
      if (oy > 0) cx!.drawImage(im, 0, 0, s.w, 3, ox, 0, s.w * k, oy + 1); // the wall goes on up behind the header
      cx!.drawImage(im, ox, oy, s.w * k, s.h * k);
      cx!.globalAlpha = 1;
    };
    let q: Quad | null = null;
    if (s.img[i] && (u < .01 || s.img[j])) {
      lay(s.img[i]!, 1);
      if (u >= .01) lay(s.img[j]!, u);
      q = s.q[i].map((p, c) => p.map((v, a) => v + (s.q[j][c][a] - v) * (u < .01 ? 0 : u)));
    } else { const n = near(Math.round(f)); if (n >= 0) { lay(s.img[n]!, 1); q = s.q[n]; } }
    if (q) {
      q = q.map(([x, y]) => [ox + x * s.w * k, oy + y * s.h * k]);
      fade = calm.matches ? 1 : Math.min(1, (performance.now() - turned) / 380);
      glass(q);
      canvas.classList.add("is-drawn");
      const X = q.map((p) => p[0]), Y = q.map((p) => p[1]), l = Math.min(...X), t = Math.min(...Y);
      screen.style.cssText = `visibility:visible;left:${l}px;top:${t}px;width:${Math.max(...X) - l}px;height:${Math.max(...Y) - t}px`;
    }
    let top = 0, best = -1;
    beats.forEach((e, n) => { const [a, b] = BEATS[n], o = Math.max(0, Math.min(1, (cur - a) / FADE + 1, (b - cur) / FADE + 1)); e.style.opacity = String(o); if (o > best) { best = o; top = n; } });
    beats.forEach((e, n) => e.classList.toggle("is-on", n === top));
    hours.forEach((e, n) => (n === top ? e.setAttribute("aria-current", "step") : e.removeAttribute("aria-current")));
    if (top !== shot) { was = shot; shot = top; turned = performance.now(); screen.setAttribute("aria-label", `${root!.dataset.zoom} ${names[shot]}`); play(); }
    const m = Math.round(minutes(cur) / 5) * 5;
    clock.textContent = `${2 + Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
    half.textContent = halves[m >= 235 ? 2 : m >= 130 ? 1 : 0];
    stage.classList.toggle("is-day", cur > .77);
    if (cur !== goal || fade < 1 || (isVideo(shots[shot]) && !paused && seen)) ask();
  }
  const ask = () => { if (!raf && !gone) raf = requestAnimationFrame(draw); };
  function read() {
    const r = root!.getBoundingClientRect(), p = Math.max(0, Math.min(1, (stage.getBoundingClientRect().top - r.top) / (r.height - H)));
    goal = calm.matches ? AT.reduce((a, b) => (Math.abs(b - p) < Math.abs(a - p) ? b : a)) : p;
    goal = Math.round(goal * (set.n - 1)) / (set.n - 1);
    if (p > 0 && !woke && !paused) { woke = true; shots.forEach((e) => { if (isVideo(e)) e.preload = "auto"; }); }
    ask();
  }
  function play() {
    shots.forEach((e, n) => { if (!isVideo(e)) return; if (n === shot && !paused && seen) e.play()?.catch(() => {}); else e.pause(); });
    still.hidden = !isVideo(shots[shot]);
  }
  const label = () => { still.textContent = (paused ? root!.dataset.go : root!.dataset.stop) ?? ""; };
  function jump(n: number, smooth = true) {
    const r = root!.getBoundingClientRect(), pin = parseFloat(getComputedStyle(stage).top) || 0;
    scrollTo({ top: scrollY + r.top - pin + AT[n] * (r.height - H), behavior: smooth && !calm.matches ? "smooth" : "instant" });
  }

  for (const e of shots) {
    if (isVideo(e)) { const p = new Image(); p.onload = ask; p.src = e.poster; posters.set(e, p); }
    else if (!e.complete) e.addEventListener("load", ask, on);
  }
  hours.forEach((e, n) => e.addEventListener("click", () => jump(n), on));
  beats.forEach((e, n) => e.addEventListener("focusin", () => { if (n !== shot) jump(n, false); }, on));
  screen.addEventListener("click", () => { const e = shots[shot]; large.src = isVideo(e) ? e.poster : e.src; large.alt = names[shot]; dialog.showModal(); }, on);
  dialog.addEventListener("click", (e) => { if (e.target !== large) dialog.close(); }, on);
  still.addEventListener("click", () => { paused = !paused; label(); play(); ask(); }, on);
  addEventListener("scroll", read, { passive: true, signal: off.signal });
  const fit = new ResizeObserver(size), eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting; play(); ask(); });
  fit.observe(stage); eye.observe(stage);
  document.addEventListener("astro:before-swap", () => { gone = true; off.abort(); fit.disconnect(); eye.disconnect(); cancelAnimationFrame(raf); }, { once: true });
  label(); size(); cur = goal;
}
