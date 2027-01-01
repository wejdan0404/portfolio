/* One material for the whole site: fine threads of light. What people say arrives tangled; the work is to
   follow each thread until the whole becomes clear. The same threads form every figure, so a figure never
   appears, it is arrived at. Small WebGL2 engine, no library. The scene is decoration over real text:
   it never navigates, rests when idle (WCAG 2.2.2) and is a still drawing under reduced motion. */
export type Figure = (line: number, u: number, out: number[], view: View) => void;
export type View = { hw: number; hh: number; rtl: number; phone: boolean };
export type Threads = { set: (t: number, jump?: boolean) => void; stop: () => void; spin: (x: number) => void };
const LINES = 190, STEPS = 170, TAU = Math.PI * 2;
export const count = LINES;
export const rnd = (n: number) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

const VS = `#version 300 es
precision highp float;
in vec3 a0; in vec3 a1; in vec3 a2; in vec3 a3; in vec3 k; // k: line, place along it, chance
uniform float T, clock, aspect, phone; uniform vec2 turn; uniform vec3 mouse; uniform vec4 pluck; uniform float loose[4];
out float vA; out vec3 vK; out vec2 vN;
vec3 wave(vec3 p, float s){ return vec3(sin(p.y*1.3+s+k.z*6.3)+sin(p.z*2.1-s*.7), sin(p.x*1.1+s*.8+k.z*4.1)+sin(p.z*1.7+s*.5), sin(p.x*1.4-s*.6)+sin(p.y*1.9+s*.9+k.z*5.))*.5; }
void main(){
  float f = fract(T), bump = sin(f*3.14159);
  float t = clamp(T + (k.z-.5)*.75*bump, 0., 3.); float b = floor(t), m = smoothstep(0.,1.,t-b); t = b+m;
  vec4 w = max(vec4(0.), 1.-abs(vec4(t)-vec4(0.,1.,2.,3.)));
  vec3 p = a0*w.x + a1*w.y + a2*w.z + a3*w.w;
  float soft = loose[0]*w.x + loose[1]*w.y + loose[2]*w.z + loose[3]*w.w;
  p += wave(p*.8, clock*.55)*(soft + bump*.34);
  float cx=cos(turn.x), sx=sin(turn.x), cy=cos(turn.y), sy=sin(turn.y);
  p = vec3(p.x*cx+p.z*sx, p.y, -p.x*sx+p.z*cx); p = vec3(p.x, p.y*cy-p.z*sy, p.y*sy+p.z*cy);
  float z = 9.-p.z; vec2 n = vec2(p.x/aspect, p.y)*3./z; // half height is 3 at the centre
  vec2 d = vec2((n.x-mouse.x)*aspect, n.y-mouse.y); float r = length(d)+1e-4;
  n += vec2(d.x/aspect, d.y)/r * mouse.z * .1 * exp(-r*r*9.);
  vec2 q = vec2((n.x-pluck.x)*aspect, n.y-pluck.y); float l = length(q)+1e-4, age = pluck.z;
  n += vec2(q.x/aspect, q.y)/l * sin(l*16.-age*11.) * exp(-age*1.9) * exp(-l*1.7) * .055 * pluck.w;
  gl_Position = vec4(n, 0., 1.); vN = n; vK = k; vA = clamp(1.1-(z-6.5)/6., .14, 1.15);
}`;
const FS = `#version 300 es
precision highp float;
in float vA; in vec3 vK; in vec2 vN; out vec4 o;
uniform float clock, dark, hole, gain; uniform vec2 holeSize, holeAt;
void main(){
  vec3 sky=vec3(.745,.855,.969), blue=vec3(.608,.769,.933), violet=vec3(.443,.522,.80), deep=vec3(.30,.36,.60);
  vec3 c = mix(violet, blue, smoothstep(.15,.7,vK.z)); c = mix(c, sky, smoothstep(.72,.98,vK.z));
  float run = fract(vK.y - clock*.045 - vK.z*3.7), spark = smoothstep(.86,.995,run)*(1.-smoothstep(.995,1.,run));
  float a = (.2+.2*fract(vK.z*7.3))*vA*gain;
  if(dark>.5) c = mix(c, vec3(1.), spark*.75); else c = mix(deep, violet, vK.z*.8);
  a += spark*.5*vA*(dark>.5?1.:.55);
  a *= mix(1., smoothstep(.62,1.04,length((vN-holeAt)/holeSize)), hole);
  a *= smoothstep(0.,.03,vK.y)*smoothstep(1.,.97,vK.y)*.35+.65;
  o = vec4(c*a, dark>.5 ? a*.35 : a);
}`;

export function startThreads(box: HTMLElement, opt: { figures: Figure[]; loose: number[]; area?: HTMLElement; hole?: (t: number, v: View) => number; holeSize?: (v: View) => [number, number]; holeAt?: (t: number, v: View) => [number, number]; tilt?: [number, number]; gain?: number }): Threads | null {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches, area = opt.area ?? box;
  const canvas = document.createElement("canvas"), g = canvas.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true }); if (!g) return null;
  const sh = (t: number, s: string) => { const x = g.createShader(t)!; g.shaderSource(x, s); g.compileShader(x); return x; };
  const pr = g.createProgram()!; g.attachShader(pr, sh(g.VERTEX_SHADER, VS)); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(pr);
  if (!g.getProgramParameter(pr, g.LINK_STATUS)) return null;
  g.useProgram(pr); box.append(canvas);
  const U = (n: string) => g.getUniformLocation(pr, n), u = Object.fromEntries(["T", "clock", "aspect", "turn", "mouse", "pluck", "dark", "hole", "holeSize", "holeAt", "gain"].map((n) => [n, U(n)]));
  const total = LINES * STEPS, bufs = opt.figures.map(() => g.createBuffer());
  const attr = (n: string, b: WebGLBuffer | null) => { const a = g.getAttribLocation(pr, n); if (a < 0) return; g.bindBuffer(g.ARRAY_BUFFER, b); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 3, g.FLOAT, false, 0, 0); };
  const key = new Float32Array(total * 3), idx = new Uint32Array(LINES * (STEPS - 1) * 2);
  for (let i = 0, n = 0; i < LINES; i++) for (let s = 0; s < STEPS; s++) { const q = i * STEPS + s; key.set([i / LINES, s / (STEPS - 1), rnd(i + 1)], q * 3); if (s < STEPS - 1) { idx[n++] = q; idx[n++] = q + 1; } }
  const kb = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, kb); g.bufferData(g.ARRAY_BUFFER, key, g.STATIC_DRAW); attr("k", kb);
  const ib = g.createBuffer(); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, ib); g.bufferData(g.ELEMENT_ARRAY_BUFFER, idx, g.STATIC_DRAW);
  [0, 1, 2, 3].forEach((i) => attr(`a${i}`, bufs[Math.min(i, bufs.length - 1)]));
  g.uniform1fv(U("loose[0]"), new Float32Array([0, 1, 2, 3].map((i) => opt.loose[Math.min(i, opt.loose.length - 1)])));
  g.enable(g.BLEND); g.disable(g.DEPTH_TEST);

  const view: View = { hw: 3, hh: 3, rtl: document.documentElement.dir === "rtl" ? 1 : -1, phone: false };
  let goal = 0, T = 0, clock = 40, pace = 1, raf = 0, prev = 0, visible = true, until = 0, lastW = 0, lastH = 0;
  let mx = 9, my = 9, px = 0, py = 0, force = 0, yaw = 0, yawGoal = 0; const pluck = [9, 9, 9, 0];
  const layout = () => {
    const W = box.clientWidth, H = box.clientHeight; if (!W || !H) return;
    // Hairlines: more device pixels would only make them fainter.
    const r = Math.min(devicePixelRatio || 1, 1.5); canvas.width = Math.round(W * r); canvas.height = Math.round(H * r); g.viewport(0, 0, canvas.width, canvas.height);
    // A phone's address bar changes the height while scrolling; that alone does not need new figures.
    if (W === lastW && Math.abs(H - lastH) < 130) { view.hw = 3 * W / H; wake(); return; }
    lastW = W; lastH = H; view.hw = (3 * W) / H; view.phone = W < 860;
    const out = [0, 0, 0], data = new Float32Array(total * 3);
    opt.figures.forEach((f, n) => { for (let i = 0; i < LINES; i++) for (let s = 0; s < STEPS; s++) { f(i, s / (STEPS - 1), out, view); data.set(out, (i * STEPS + s) * 3); } g.bindBuffer(g.ARRAY_BUFFER, bufs[n]); g.bufferData(g.ARRAY_BUFFER, data, g.STATIC_DRAW); });
    wake();
  };
  const ac = new AbortController(), sig = { signal: ac.signal };
  const at = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2]; };
  area.addEventListener("pointermove", (e) => { if (e.pointerType === "touch" || still) return; const [x, y] = at(e); force = Math.min(1, force + Math.hypot(x - mx, y - my) * 2.2); mx = x; my = y; wake(); }, sig);
  area.addEventListener("pointerdown", (e) => { if (still || (e.target as HTMLElement).closest("a,button")) return; const [x, y] = at(e); pluck[0] = x; pluck[1] = y; pluck[2] = 0; pluck[3] = 1; wake(); }, sig);
  area.addEventListener("pointerleave", () => { force = 0; mx = my = 9; wake(); }, sig);
  const frame = (ms: number) => {
    raf = 0; const dt = Math.min(0.04, prev ? (ms - prev) / 1000 : 0.016); prev = ms;
    const rest = ms > until; pace += ((rest || still ? 0 : 1) - pace) * Math.min(1, dt * (rest ? 1.1 : 3)); clock += dt * pace;
    T = still ? goal : T + (goal - T) * Math.min(1, dt * 4.2); if (Math.abs(goal - T) < 0.0006) T = goal;
    const inside = mx < 2; px += ((inside ? mx : 0) - px) * Math.min(1, dt * 3); py += ((inside ? my : 0) - py) * Math.min(1, dt * 3); force *= Math.exp(-dt * 1.6); pluck[2] += dt; yaw += (yawGoal - yaw) * Math.min(1, dt * 6);
    const dark = document.documentElement.dataset.theme !== "light", tilt = opt.tilt ?? [0, 0];
    g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); if (dark) g.blendFunc(g.ONE, g.ONE); else g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
    g.uniform1f(u.T, T); g.uniform1f(u.clock, clock); g.uniform1f(u.aspect, view.hw / 3); g.uniform2f(u.turn, tilt[0] + yaw + px * 0.13, tilt[1] - py * 0.07);
    g.uniform3f(u.mouse, mx, my, force); g.uniform4f(u.pluck, pluck[0], pluck[1], pluck[2], pluck[3]); g.uniform1f(u.dark, dark ? 1 : 0); g.uniform1f(u.hole, opt.hole?.(T, view) ?? 0); g.uniform2fv(u.holeSize, opt.holeSize?.(view) ?? [1, 1]); g.uniform2fv(u.holeAt, opt.holeAt?.(T, view) ?? [0, 0]); g.uniform1f(u.gain, opt.gain ?? 1);
    g.drawElements(g.LINES, idx.length, g.UNSIGNED_INT, 0); if (!box.hasAttribute("data-ready")) box.setAttribute("data-ready", "");
    const busy = T !== goal || pluck[2] < 2.5 || force > 0.01 || Math.abs(yawGoal - yaw) > 0.002;
    if (visible && !still && (busy || pace > 0.01)) raf = requestAnimationFrame(frame); else prev = 0;
  };
  function wake() { until = performance.now() + 4000; if (!raf && visible) raf = requestAnimationFrame(frame); }
  const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) wake(); else if (raf) { cancelAnimationFrame(raf); raf = 0; prev = 0; } }); io.observe(box);
  const ro = new ResizeObserver(layout); ro.observe(box);
  const mo = new MutationObserver(wake); mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  layout();
  return {
    set: (t, jump) => { goal = t; if (jump) T = t; wake(); }, spin: (x) => { yawGoal = x; wake(); },
    stop: () => { ac.abort(); io.disconnect(); ro.disconnect(); mo.disconnect(); visible = false; if (raf) cancelAnimationFrame(raf); g.getExtension("WEBGL_lose_context")?.loseContext(); canvas.remove(); },
  };
}

/* ---- Figures. Each says where a given thread is at a given point of its length. ---- */
function rect(u: number, w: number, h: number, r: number, out: number[]) {
  r = Math.max(0.001, Math.min(r, w / 2, h / 2)); const a = w - 2 * r, b = h - 2 * r, q = (Math.PI / 2) * r, L = 2 * (a + b) + 4 * q; let s = u * L;
  const arc = (cx: number, cy: number, from: number) => { const t = from - s / r; out[0] = cx + Math.cos(t) * r; out[1] = cy + Math.sin(t) * r; };
  if (s < a) { out[0] = -a / 2 + s; out[1] = h / 2; return; } s -= a; if (s < q) return arc(a / 2, b / 2, Math.PI / 2); s -= q;
  if (s < b) { out[0] = w / 2; out[1] = b / 2 - s; return; } s -= b; if (s < q) return arc(a / 2, -b / 2, 0); s -= q;
  if (s < a) { out[0] = a / 2 - s; out[1] = -h / 2; return; } s -= a; if (s < q) return arc(-a / 2, -b / 2, -Math.PI / 2); s -= q;
  if (s < b) { out[0] = -w / 2; out[1] = -b / 2 + s; return; } s -= b; arc(-a / 2, b / 2, Math.PI);
}
// The finished product: an interface drawn in contour lines. [share of threads, x, y, width, height, radius, z, filled inward]
const UI: [number, number, number, number, number, number, number, number][] = [
  [52, 0, 0, 2.36, 4.5, 0.34, 0, 0], [34, 0, 0.98, 1.96, 1.5, 0.2, 0.3, 0.66], [20, 0.52, -0.33, 0.92, 0.8, 0.16, 0.3, 0.34], [20, -0.52, -0.33, 0.92, 0.8, 0.4, 0.3, 0.38],
  [7, 0.3, -1.04, 1.36, 0.1, 0.05, 0.3, 0.05], [7, 0.5, -1.3, 0.96, 0.1, 0.05, 0.3, 0.05], [20, 0, -1.76, 1.96, 0.42, 0.21, 0.42, 0.2], [8, 0.62, 1.96, 0.62, 0.1, 0.05, 0.3, 0.05], [22, 0, 0, 2.2, 4.34, 0.27, -0.5, 0],
];
const starts = UI.map((_, i) => UI.slice(0, i).reduce((a, b) => a + b[0], 0));
export function product(scale: number, at: (v: View) => [number, number], yaw = 0.52, pitch = -0.1): Figure {
  return (line, u, out, v) => {
    let n = UI.length - 1; while (n > 0 && line < starts[n]) n--; const [c, x, y, w, h, r, z, fill] = UI[n], q = (line - starts[n]) / Math.max(1, c - 1);
    const inset = fill * q * 2; rect((u + rnd(line) * 0) % 1, Math.max(0.02, w - inset), Math.max(0.02, h - inset), Math.max(0.01, r - inset * 0.3), out);
    let X = out[0] + x * v.rtl, Y = out[1] + y, Z = z + (fill ? q * 0.2 : (q - 0.5) * 0.62);
    const a = yaw * v.rtl, s = scale * (v.phone ? 0.82 : 1), cx = Math.cos(a), sx = Math.sin(a); [X, Z] = [X * cx + Z * sx, -X * sx + Z * cx]; [Y, Z] = [Y * Math.cos(pitch) - Z * Math.sin(pitch), Y * Math.sin(pitch) + Z * Math.cos(pitch)];
    const o = at(v); out[0] = X * s + o[0]; out[1] = Y * s + o[1]; out[2] = Z * s;
  };
}
// Tangled: every thread circles the words on its own path.
export const tangle: Figure = (i, u, out, v) => {
  const a = rnd(i + 3), b = rnd(i + 57), c = rnd(i + 91), t = (u * (0.8 + a * 0.9) + b) * TAU;
  const k = 0.98 + 0.2 * Math.sin(t * 2 + c * TAU) + 0.13 * Math.sin(t * 5 + a * 9) + (c - 0.5) * 0.34;
  out[0] = Math.cos(t) * v.hw * (v.phone ? 1.05 : 0.9) * k; out[1] = Math.sin(t) * v.hh * (v.phone ? 0.96 : 0.9) * (k + 0.1 * Math.sin(t * 3 + b * 8)); out[2] = Math.sin(t * 2 + b * TAU) * 1.5 + (a - 0.5) * 1.4;
};
// Followed: the same threads, combed into one current that runs toward where the product will stand.
export const current = (at: (v: View) => [number, number]): Figure => (i, u, out, v) => {
  const q = i / LINES - 0.5, x = (u * 2 - 1) * (v.hw + 0.8), o = at(v), d = (x - o[0]) / 1.9, tight = 1 - 0.55 * Math.exp(-d * d), tw = q * Math.PI * 1.5 + x * 0.5;
  out[0] = x; out[1] = o[1] + Math.sin(tw) * 1.75 * tight + Math.sin(x * 0.75) * 0.34; out[2] = Math.cos(tw) * 1.5 * tight;
};
// 1. Many starting points, one place where they are all heard.
export const gather: Figure = (i, u, out, v) => {
  const r = Math.sqrt((i + 0.5) / LINES) * 2.75, a = i * 2.399963, e = u * u * (3 - 2 * u), w = (1 - e) ** 1.7, y = -1.75 + u * 3.7, k = u > 0.72 ? ((u - 0.72) / 0.28) ** 2 : 0, t = a + u * 2.3;
  const R = r * w + 0.1 + k * (0.35 + 0.75 * (i / LINES)); out[0] = Math.cos(t) * R * (v.phone ? 0.86 : 1); out[1] = y; out[2] = Math.sin(t) * R * 0.8;
};
// 2. The same threads, sorted into what matters.
export const sort: Figure = (i, u, out, v) => {
  const b = i % 3, n = Math.floor(i / 3) / (LINES / 3), a = n * TAU + u * 4.2 + b * 1.1, y = (u - 0.5) * 4, R = (0.3 + 0.3 * Math.sin(u * Math.PI)) * (0.72 + 0.28 * rnd(i));
  out[0] = (b - 1) * (v.phone ? 1.42 : 1.72) + Math.cos(a) * R; out[1] = y + (b - 1) * 0.16; out[2] = Math.sin(a) * R + (b - 1) * 0.35;
};
// 4. The end runs back into the beginning. The gap is deliberate: the work stays open.
export const again: Figure = (i, u, out, v) => {
  const t = -0.55 + u * (TAU * 0.93), n = (i / LINES) * TAU, w = n + t * 2.5, r = 0.5 * (0.75 + 0.25 * rnd(i + 9)) * Math.min(1, 0.18 + 2.2 * Math.sin(Math.PI * u)), R = (v.phone ? 1.62 : 1.85) + Math.cos(w) * r;
  out[0] = Math.cos(t) * R * v.rtl; out[1] = Math.sin(t) * R * 0.98 + 0.05; out[2] = Math.sin(w) * r * 1.3 + Math.sin(t) * 0.5;
};
