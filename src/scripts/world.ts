/* The home opening: loose pieces of what people say and need gather, as the visitor scrolls,
   into one working product. It shows the job (listen, arrange, design) instead of describing it.
   Real-time 3D in the identity colours. Everything here is an extra: the text, links and order of the
   page work without it, nothing in the scene navigates, and reduced motion gets a still frame. */
import {
  ACESFilmicToneMapping, AmbientLight, CapsuleGeometry, Color, CylinderGeometry, DirectionalLight, ExtrudeGeometry, Group, Mesh, MeshStandardMaterial,
  PCFSoftShadowMap, PerspectiveCamera, Plane, PMREMGenerator, Quaternion, Raycaster, Scene, Shape, SphereGeometry, SRGBColorSpace, TorusGeometry,
  Vector2, Vector3, WebGLRenderer, Euler, type BufferGeometry, type Object3D,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

type Role = "sky" | "sky3" | "violet" | "deep" | "white" | "ink" | "mark" | "panel";
type Piece = {
  o: Group; home: Vector3; homeQ: Quaternion; loose: Vector3; looseQ: Quaternion; vel: Vector3; spin: Vector3;
  delay: number; size: number; seed: number; act?: "toggle" | "press"; push: number; grow: number;
};
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (x: number) => x * x * (3 - 2 * x);

function slab(w: number, h: number, r: number, d: number, bevel = 0.06): BufferGeometry {
  const s = new Shape(), x = -w / 2 + bevel, y = -h / 2 + bevel, W = w - bevel * 2, H = h - bevel * 2, R = Math.min(r, W / 2, H / 2);
  s.moveTo(x + R, y); s.lineTo(x + W - R, y); s.absarc(x + W - R, y + R, R, -Math.PI / 2, 0, false);
  s.lineTo(x + W, y + H - R); s.absarc(x + W - R, y + H - R, R, 0, Math.PI / 2, false);
  s.lineTo(x + R, y + H); s.absarc(x + R, y + H - R, R, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + R); s.absarc(x + R, y + R, R, Math.PI, Math.PI * 1.5 - 0.06, false); // stops short: a doubled end point makes the bevel bulge
  const g = new ExtrudeGeometry(s, { depth: Math.max(0.01, d - bevel * 2), bevelThickness: bevel, bevelSize: bevel, bevelSegments: 5, curveSegments: 14 });
  g.translate(0, 0, -d / 2 + bevel); return g;
}
function starShape(R: number): BufferGeometry {
  const s = new Shape(), k = 0.16 * R;
  s.moveTo(0, R); s.quadraticCurveTo(k, k, R, 0); s.quadraticCurveTo(k, -k, 0, -R); s.quadraticCurveTo(-k, -k, -R, 0); s.quadraticCurveTo(-k, k, 0, R);
  const g = new ExtrudeGeometry(s, { depth: R * 0.2, bevelThickness: R * 0.16, bevelSize: R * 0.1, bevelSegments: 5, curveSegments: 18 });
  g.translate(0, 0, -R * 0.1); return g;
}
function bubble(w: number, h: number): BufferGeometry {
  const s = new Shape(), x = -w / 2, y = -h / 2, r = h * 0.36;
  s.moveTo(x + r, y); s.lineTo(x + w * 0.24, y); s.lineTo(x + w * 0.16, y - h * 0.26); s.lineTo(x + w * 0.44, y); s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new ExtrudeGeometry(s, { depth: 0.18, bevelThickness: 0.07, bevelSize: 0.07, bevelSegments: 5, curveSegments: 14 });
  g.translate(0, 0, -0.09); return g;
}
function arrow(k: number): BufferGeometry {
  const s = new Shape(); s.moveTo(0, 0); s.lineTo(0.3 * k, -1 * k); s.lineTo(0.5 * k, -0.6 * k); s.lineTo(0.94 * k, -0.56 * k); s.closePath();
  const g = new ExtrudeGeometry(s, { depth: 0.14, bevelThickness: 0.07, bevelSize: 0.08, bevelSegments: 5, curveSegments: 8 });
  return g;
}

export function startWorld(section: HTMLElement): (() => void) | null {
  const stage = section.querySelector<HTMLElement>("[data-world]");
  const words = section.querySelector<HTMLElement>("[data-hero-words]");
  const steps = [...section.querySelectorAll<HTMLElement>("[data-step]")];
  if (!stage || !words) return null;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.createElement("canvas");
  let renderer: WebGLRenderer;
  try { renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" }); } catch { return null; }
  stage.append(canvas);
  renderer.outputColorSpace = SRGBColorSpace; renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.3;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFSoftShadowMap;
  const scene = new Scene(), cam = new PerspectiveCamera(28, 1, 1, 60); cam.position.z = 22;
  const pm = new PMREMGenerator(renderer), room = new RoomEnvironment(), env = pm.fromScene(room, 0.05);
  scene.environment = env.texture; scene.environmentIntensity = 0.5;
  const sun = new DirectionalLight("#ffffff", 2.1); sun.position.set(-5, 9, 12); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 7; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 8, bottom: -8, near: 1, far: 34 });
  const rim = new DirectionalLight("#9BC4EE", 1.5); rim.position.set(8, -3, -5);
  scene.add(sun, rim, new AmbientLight("#BEDAF7", 0.35));

  const mats = {} as Record<Role, MeshStandardMaterial>;
  (["sky", "sky3", "violet", "deep", "white", "ink", "mark", "panel"] as Role[]).forEach((k) => { mats[k] = new MeshStandardMaterial({ roughness: 0.42, metalness: 0.02 }); });
  const root = document.documentElement;
  let night = false; // the product's own switch
  const goal = {} as Record<Role, Color>;
  const paint = (now = false) => {
    const dark = root.dataset.theme !== "light";
    const c: Record<Role, string> = { sky: "#BEDAF7", sky3: "#9BC4EE", violet: "#6172B5", deep: dark ? "#3D4877" : "#2B3358", white: "#ffffff", ink: night ? "#ffffff" : "#1b2136", mark: "#1b2136", panel: night ? "#1b2340" : "#F4F7FC" };
    (Object.keys(c) as Role[]).forEach((k) => { goal[k] = new Color(c[k]); if (now) mats[k].color.copy(goal[k]); });
  };
  paint(true);
  const seen = new MutationObserver(() => { paint(); wake(); }); seen.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

  const product = new Group(); scene.add(product);
  const mesh = (g: BufferGeometry, r: Role, x = 0, y = 0, z = 0) => { const m = new Mesh(g, mats[r]); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; };
  const pieces: Piece[] = [];
  let n = 0;
  const add = (kids: Object3D[], x: number, y: number, z: number, size: number, opt: Partial<Pick<Piece, "act">> & { q?: Euler; delay?: number } = {}) => {
    const o = new Group(); o.add(...kids); scene.add(o);
    const seed = n++ * 2.399963;
    const p: Piece = { o, home: new Vector3(x, y, z), homeQ: new Quaternion().setFromEuler(opt.q ?? new Euler()), loose: new Vector3(), looseQ: new Quaternion(),
      vel: new Vector3(), spin: new Vector3(), delay: opt.delay ?? clamp((n % 13) / 13) * 0.4, size, seed, act: opt.act, push: 0, grow: 0 };
    kids.forEach((k) => k.traverse((m) => { m.userData.p = p; })); pieces.push(p); return p;
  };
  const line = (w: number, r: Role, h = 0.2) => mesh(slab(w, h, h / 2, 0.14, 0.05), r);

  // The product, front to back. RTL layout: the avatar and titles sit on the right in Arabic.
  const d = root.dir === "rtl" ? 1 : -1;
  const body = add([mesh(slab(4.7, 8.5, 0.75, 0.42, 0.1), "deep"), mesh(slab(4.25, 8.05, 0.58, 0.16, 0.05), "panel", 0, 0, 0.2)], 0, 0, 0, 4.4, { delay: 0 });
  const face = (r: number, skin: Role, ink: Role) => {
    const disc = mesh(new CylinderGeometry(r, r, 0.2, 48), skin); disc.rotation.x = Math.PI / 2;
    const smile = mesh(new TorusGeometry(r * 0.46, r * 0.085, 12, 30, Math.PI * 0.8), ink, 0, -r * 0.04, 0.13); smile.rotation.z = Math.PI * 1.1;
    const eye = () => mesh(new SphereGeometry(r * 0.1, 16, 12), ink);
    const a = eye(), b = eye(); a.position.set(-r * 0.34, r * 0.24, 0.12); b.position.set(r * 0.34, r * 0.24, 0.12);
    return [disc, smile, a, b];
  };
  add(face(0.4, "sky3", "mark"), 1.55 * d, 3.3, 0.52, 0.5);
  add([line(1.35, "ink", 0.24)], 0.3 * d, 3.45, 0.46, 0.8); add([line(0.9, "sky3")], 0.52 * d, 3.1, 0.44, 0.6);
  add([mesh(starShape(0.34), "violet")], -1.55 * d, 3.28, 0.52, 0.4);
  add([mesh(slab(3.7, 2.35, 0.42, 0.3), "violet")], 0, 1.45, 0.48, 2);
  add(face(0.72, "white", "mark"), 0.95 * d, 1.5, 0.86, 0.9);
  add([line(1.3, "white", 0.26)], -0.75 * d, 1.85, 0.76, 0.8); add([line(1.0, "sky")], -0.6 * d, 1.45, 0.74, 0.6); add([line(0.65, "sky")], -0.42 * d, 1.1, 0.74, 0.45);
  add([mesh(slab(1.76, 1.6, 0.36, 0.28), "sky")], 0.97 * d, -0.75, 0.48, 1.1);
  const ring = mesh(new TorusGeometry(0.42, 0.13, 18, 44), "violet"); add([ring], 0.97 * d, -0.75, 0.8, 0.6);
  add([mesh(slab(1.76, 1.6, 0.36, 0.28), "sky3")], -0.97 * d, -0.75, 0.48, 1.1);
  [0.45, 0.72, 1.0].forEach((h, i) => add([mesh(slab(0.28, h, 0.12, 0.2, 0.05), i === 2 ? "white" : "deep")], (-1.37 + i * 0.4) * d, -1.25 + h / 2, 0.78, 0.5));
  add([mesh(slab(3.7, 0.84, 0.36, 0.22), "white")], 0, -2.14, 0.44, 1.8); add([line(1.3, "mark")], 0.85 * d, -2.14, 0.66, 0.8);
  add([mesh(slab(0.96, 0.5, 0.25, 0.2, 0.05), "violet")], -1.2 * d, -2.14, 0.66, 0.6, { act: "toggle" });
  const knob = add([mesh(new SphereGeometry(0.21, 28, 20), "white")], -1.42 * d, -2.14, 0.84, 0.3, { act: "toggle" });
  add([mesh(slab(3.7, 0.86, 0.43, 0.34, 0.1), "deep"), line(1.15, "white", 0.22)], 0, -3.32, 0.5, 1.8, { act: "press" }).o.children[1].position.z = 0.2;
  // What people said, and the tools: they stay around the finished product.
  const dots = [-0.42, 0, 0.42].map((x) => mesh(new SphereGeometry(0.13, 18, 14), "mark", x, 0.02, 0.2));
  add([mesh(bubble(1.9, 1.15), "sky"), ...dots], -2.75 * d, 3.35, 1.1, 1.2, { q: new Euler(0, 0.25 * d, 0.1 * d) });
  add([mesh(bubble(1.5, 0.95), "white"), mesh(slab(0.9, 0.15, 0.07, 0.08, 0.03), "violet", 0, 0.14, 0.18), mesh(slab(0.6, 0.15, 0.07, 0.08, 0.03), "sky3", -0.15, -0.14, 0.18)], 2.95 * d, 0.5, 1.2, 1, { q: new Euler(0, -0.3 * d, -0.08 * d) });
  const lens = mesh(new TorusGeometry(0.62, 0.13, 18, 44), "violet"), grip = mesh(new CapsuleGeometry(0.13, 0.85, 8, 16), "deep", 0.82, -0.82, 0); grip.rotation.z = Math.PI / 4;
  add([lens, grip], -2.75 * d, -1.5, 1.3, 1.2, { q: new Euler(0.1, 0.3 * d, 0) });
  add([mesh(arrow(1.25), "white")], 0.7 * d, -3.25, 1.15, 0.9, { q: new Euler(0, 0, 0.1) });
  add([mesh(starShape(0.5), "sky")], 2.7 * d, -2.6, 0.9, 0.6); add([mesh(starShape(0.28), "white")], 3.15 * d, -1.7, 1.2, 0.35); add([mesh(starShape(0.34), "sky3")], -3.1 * d, 1.5, 0.5, 0.4);
  const extra = new Set(pieces.slice(-7));

  let W = 1, H = 1, hw = 1, hh = 1, phone = false, scale = 1;
  const centre = new Vector3(), turnQ = new Quaternion();
  const rand = (s: number) => { const v = Math.sin(s * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
  const layout = () => {
    W = stage.clientWidth; H = stage.clientHeight; if (!W || !H) return;
    phone = W < 860; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, phone ? 1.5 : 1.75)); renderer.setSize(W, H, false);
    cam.aspect = W / H; cam.updateProjectionMatrix(); hh = Math.tan((cam.fov * Math.PI) / 360) * cam.position.z; hw = hh * cam.aspect;
    scale = phone ? Math.min(0.8, (hw * 2) / 7.7) : Math.min(0.98, (hw * 0.92) / 7.4);
    centre.set(phone ? 0 : -hw * 0.46 * d, phone ? 0.25 : -0.3, 0);
    // Loose: a wide ring around the words on a desktop; a pile under them on a phone.
    pieces.forEach((p, i) => {
      const a = p.seed, r1 = rand(i + 1), r2 = rand(i + 41);
      if (p === body) p.loose.set(phone ? hw * 1.9 : -hw * 1.02 * d, phone ? -hh : -hh * 0.35, -5);
      else if (phone) p.loose.set((r1 * 2 - 1) * hw * 0.92, -hh * (0.77 + r2 * 0.24), -1 + r2 * 2);
      else { const c = Math.cos(a), s = Math.sin(a); p.loose.set(c * hw * (0.74 + r1 * 0.2), s * hh * (0.72 + r2 * 0.2), -2.5 + r2 * 4); if (Math.abs(p.loose.x) < hw * 0.5) p.loose.y = Math.sign(s || 1) * hh * (0.84 + r2 * 0.12); }
      p.looseQ.setFromEuler(new Euler((r1 - 0.5) * 1.5, (r2 - 0.5) * 1.7, (rand(i + 90) - 0.5) * 2.4));
    });
    wake();
  };

  // Pointer: pieces make way for the cursor and can be picked up and thrown; on touch a tap gives them a nudge.
  const ray = new Raycaster(), ndc = new Vector2(9, 9), at = new Vector3(0, 0, -99), pl = new Plane(new Vector3(0, 0, 1), 0), last = new Vector3();
  let held: Piece | null = null, over: Piece | null = null, near = false, speed = 0;
  const was = new Vector3();
  const place = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, cam); ray.ray.intersectPlane(pl, at); };
  const hit = () => { const h = ray.intersectObjects(pieces.map((p) => p.o), true)[0]; return h ? (h.object.userData.p as Piece) : null; };
  const isUi = (e: Event) => !!(e.target as HTMLElement).closest("a,button");
  const onMove = (e: PointerEvent) => { if (e.pointerType === "touch") return; was.copy(at); place(e); if (near) speed = Math.min(1, speed + was.distanceTo(at) * 0.55); near = true;
    if (!held) { over = isUi(e) ? null : hit(); section.style.cursor = over ? (over.act && prog > 0.8 ? "pointer" : "grab") : ""; } wake(); };
  const onDown = (e: PointerEvent) => {
    if (isUi(e) || e.button) return; place(e); const p = hit(); if (!p) return;
    if (p.act === "toggle" && prog > 0.8) { night = !night; paint(); knob.push = 1; wake(); return; }
    if (p.act === "press" && prog > 0.8) { p.push = 1; pieces.forEach((q) => { if (extra.has(q)) { q.spin.set(0, 9, 4); q.vel.y += 7; } }); wake(); return; }
    if (e.pointerType === "touch") { p.vel.add(new Vector3((rand(p.seed + prog) - 0.5) * 9, 9, 5)); p.spin.set(5, 7, 3); wake(); return; }
    if (p === body) return;
    held = p; last.copy(at); section.style.cursor = "grabbing"; e.preventDefault();
  };
  const onUp = () => { if (!held) return; held = null; section.style.cursor = ""; wake(); };
  const onLeave = () => { near = false; over = null; at.set(0, 0, -99); onUp(); };
  const ac = new AbortController(), sig = { signal: ac.signal };
  section.addEventListener("pointermove", onMove, sig); section.addEventListener("pointerdown", onDown, sig); section.addEventListener("pointerleave", onLeave, sig);
  addEventListener("pointerup", onUp, sig); addEventListener("pointercancel", onUp, sig);

  let prog = 0, shown = 0, raf = 0, visible = true, t = 0, prev = 0, idleSince = 0;
  const readScroll = () => { const r = section.getBoundingClientRect(), span = r.height - innerHeight; prog = still || span < 40 ? 0 : clamp(-r.top / (span * 0.86)); wake(); };
  addEventListener("scroll", readScroll, { passive: true, signal: ac.signal });
  const tmp = new Vector3(), want = new Vector3(), q1 = new Quaternion(), q2 = new Quaternion(), e1 = new Euler();
  const frame = (ms: number) => {
    raf = 0; const dt = Math.min(0.033, prev ? (ms - prev) / 1000 : 0.016); prev = ms; t += dt;
    shown += (prog - shown) * Math.min(1, dt * 9);
    const s = shown;
    section.style.setProperty("--p", s.toFixed(4));
    const k = s < 0.3 ? 0 : s < 0.68 ? 1 : 2; steps.forEach((el, i) => el.toggleAttribute("data-on", i === k));
    let moving = Math.abs(prog - shown) > 0.0005;
    (Object.keys(goal) as Role[]).forEach((r) => mats[r].color.lerp(goal[r], Math.min(1, dt * 7)));
    const px = near ? ndc.x : 0, py = near ? ndc.y : 0;
    e1.set(-0.1 - py * 0.1, (phone ? 0.34 : 0.42) * d + px * 0.16, 0.035 * d); turnQ.slerp(q1.setFromEuler(e1), Math.min(1, dt * 5));
    for (const p of pieces) {
      // The reading side clears first, before the words arrive there.
      const aside = !phone && p !== body && p.loose.x * d > -hw * 0.2;
      const g = smooth(clamp((s - 0.03 - (aside ? p.delay * 0.2 : p === body ? 0 : 0.1 + p.delay * 0.8)) / 0.46));
      p.grow = Math.min(1, p.grow + dt * 1.5);
      // where it belongs now
      want.copy(p.home); if (p === knob && night) want.x = -0.98 * d;
      if (p.push > 0.001) { want.z -= p.push * 0.22; p.push *= Math.exp(-dt * 6); }
      want.multiplyScalar(scale).applyQuaternion(turnQ).add(centre);
      if (extra.has(p)) want.y += Math.sin(t * 1.1 + p.seed) * 0.09 * g;
      tmp.copy(p.loose); tmp.x += Math.sin(t * 0.5 + p.seed) * 0.22; tmp.y += Math.cos(t * 0.6 + p.seed * 1.7) * 0.26;
      tmp.lerp(want, g); tmp.z += Math.sin(g * Math.PI) * 3.2; tmp.y += Math.sin(g * Math.PI) * 0.7;
      // Pieces that start on the reading side travel around the words, never across them.
      if (aside) tmp.y += Math.sin(g * Math.PI) * hh * 0.95 * (p.loose.y < -hh * 0.2 ? -1 : 1);
      if (p === held) { tmp.set(at.x, at.y, 2); p.vel.addScaledVector(tmp.sub(p.o.position), dt * 130); p.vel.multiplyScalar(Math.exp(-dt * 14)); }
      else {
        p.vel.addScaledVector(tmp.sub(p.o.position), dt * (26 + g * 70)); p.vel.multiplyScalar(Math.exp(-dt * (6 + g * 7)));
        if (near && p !== body && p !== over && speed > 0.02) { const dx = p.o.position.x - at.x, dy = p.o.position.y - at.y, r = Math.hypot(dx, dy), R = 2.4; if (r < R) { const f = (1 - r / R) ** 2 * 190 * speed * (1 - g * 0.86) * dt; p.vel.x += (dx / (r + 0.1)) * f; p.vel.y += (dy / (r + 0.1)) * f; p.spin.z += dx * f * 0.05; p.spin.x -= dy * f * 0.05; } }
      }
      p.o.position.addScaledVector(p.vel, dt);
      q1.copy(turnQ).multiply(p.homeQ); q2.copy(p.looseQ);
      if (!still) q2.premultiply(new Quaternion().setFromEuler(e1.set(Math.sin(t * 0.4 + p.seed) * 0.3, Math.cos(t * 0.35 + p.seed) * 0.35, 0)));
      q2.slerp(q1, g);
      p.spin.multiplyScalar(Math.exp(-dt * 2.6));
      const sp = p.spin.length(); if (sp > 0.02) q2.premultiply(new Quaternion().setFromAxisAngle(tmp.copy(p.spin).normalize(), Math.min(sp, 6) * 0.5));
      p.o.quaternion.slerp(q2, Math.min(1, dt * (5 + g * 9)));
      const size = (phone ? 0.5 : 0.82) * (1 - g) + g; p.o.scale.setScalar(scale * size * (still ? 1 : 1 - (1 - p.grow) ** 4) + 0.0001);
      if (p.vel.lengthSq() > 0.0004) moving = true;
    }
    speed *= Math.exp(-dt * 7);
    renderer.render(scene, cam);
    if (!stage.hasAttribute("data-ready")) stage.setAttribute("data-ready", "");
    // Ambient drift rests after a while without input, so an idle page costs nothing (and WCAG 2.2.2 holds).
    if (moving || near || held) idleSince = ms;
    if (visible && !still && (ms - idleSince < 5000)) raf = requestAnimationFrame(frame); else prev = 0;
    if (still && (moving || p0++ < 90)) raf = requestAnimationFrame(frame);
  };
  let p0 = 0;
  function wake() { idleSince = performance.now(); if (!raf && visible) raf = requestAnimationFrame(frame); }
  const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) wake(); else if (raf) { cancelAnimationFrame(raf); raf = 0; prev = 0; } }); io.observe(stage);
  const ro = new ResizeObserver(layout); ro.observe(stage);
  layout(); pieces.forEach((p) => { p.o.position.copy(p.loose); p.o.quaternion.copy(p.looseQ); }); readScroll(); shown = prog;
  return () => {
    ac.abort(); io.disconnect(); ro.disconnect(); seen.disconnect(); if (raf) cancelAnimationFrame(raf); raf = 0; visible = false;
    scene.traverse((m) => { if (m instanceof Mesh) m.geometry.dispose(); }); Object.values(mats).forEach((m) => m.dispose()); env.dispose(); room.dispose(); pm.dispose(); renderer.dispose(); canvas.remove();
  };
}
