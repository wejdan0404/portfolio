/* «طريقة عملي»: four small stations on a turning ring. The ring is the message: after the last one the work
   comes back to the first. Turned by dragging, by the step buttons or the arrow keys; each station plays when it
   reaches the front. The words live in the HTML, so the scene can be missing without losing anything. */
import {
  ACESFilmicToneMapping, AmbientLight, CapsuleGeometry, Color, ConeGeometry, CylinderGeometry, DirectionalLight, Euler, Group, Mesh, MeshStandardMaterial,
  PCFSoftShadowMap, PerspectiveCamera, PMREMGenerator, Quaternion, Raycaster, Scene, SphereGeometry, SRGBColorSpace, TorusGeometry, Vector2, Vector3, WebGLRenderer,
  type BufferGeometry, type Object3D,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { arrow, bubble, check, slab, starShape } from "./clay";

type Role = "sky" | "sky3" | "violet" | "deep" | "white" | "mark";
type Pose = { p: [number, number, number]; r?: [number, number, number]; s?: number };
type Part = { o: Group; a: Pose; b: Pose; delay: number; hop: number; bob: number };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const back = (x: number) => { const c = 1.5, y = x - 1; return 1 + (c + 1) * y ** 3 + c * y ** 2; };

export function startCycle(box: HTMLElement, onTurn: (i: number) => void): { to: (i: number) => void; stop: () => void } | null {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.createElement("canvas"); let renderer: WebGLRenderer;
  try { renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch { return null; }
  box.append(canvas);
  renderer.outputColorSpace = SRGBColorSpace; renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.3; renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFSoftShadowMap;
  const scene = new Scene(), cam = new PerspectiveCamera(30, 1, 1, 80);
  const pm = new PMREMGenerator(renderer), room = new RoomEnvironment(), env = pm.fromScene(room, 0.05); scene.environment = env.texture; scene.environmentIntensity = 0.5;
  const sun = new DirectionalLight("#ffffff", 2.1); sun.position.set(-7, 14, 12); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 7; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 44 });
  const rim = new DirectionalLight("#9BC4EE", 1.4); rim.position.set(9, 2, -8); scene.add(sun, rim, new AmbientLight("#BEDAF7", 0.35));
  const mats = {} as Record<Role, MeshStandardMaterial>;
  (["sky", "sky3", "violet", "deep", "white", "mark"] as Role[]).forEach((k) => { mats[k] = new MeshStandardMaterial({ roughness: 0.42, metalness: 0.02 }); });
  const root = document.documentElement;
  const paint = () => { const dark = root.dataset.theme !== "light"; const c: Record<Role, string> = { sky: "#BEDAF7", sky3: "#9BC4EE", violet: "#6172B5", deep: dark ? "#3D4877" : "#2B3358", white: "#ffffff", mark: "#1b2136" }; (Object.keys(c) as Role[]).forEach((k) => mats[k].color.copy(new Color(c[k]))); };
  paint(); const seen = new MutationObserver(() => { paint(); wake(); }); seen.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

  const mesh = (g: BufferGeometry, r: Role, x = 0, y = 0, z = 0) => { const m = new Mesh(g, mats[r]); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; };
  const d = root.dir === "rtl" ? 1 : -1;
  const person = (body: Role, skin: Role, mood: "smile" | "flat" = "smile") => {
    const g = new Group(), b = mesh(new CapsuleGeometry(0.44, 0.5, 10, 28), body, 0, 0.62, 0), h = mesh(new SphereGeometry(0.43, 32, 24), skin, 0, 1.72, 0);
    const eye = (x: number) => mesh(new SphereGeometry(0.052, 14, 10), "mark", x, 1.78, 0.4);
    const mouth = mood === "smile" ? mesh(new TorusGeometry(0.17, 0.034, 10, 24, Math.PI * 0.8), "mark", 0, 1.68, 0.39) : mesh(slab(0.24, 0.06, 0.03, 0.06, 0.02), "mark", 0, 1.56, 0.41);
    if (mood === "smile") mouth.rotation.z = Math.PI * 1.1; g.add(b, h, eye(-0.15), eye(0.15), mouth); return g;
  };
  const parts: Part[][] = [[], [], [], []], isles: Group[] = [], wheel = new Group(); scene.add(wheel);
  const R = 4.4;
  const track = mesh(new TorusGeometry(R, 0.09, 12, 120), "sky3"); track.rotation.x = Math.PI / 2; track.position.y = -0.42; wheel.add(track);
  // Arrowheads on the track: the direction of the work.
  for (let i = 0; i < 4; i++) { const a = (i + 0.5) * (Math.PI / 2), c = mesh(new ConeGeometry(0.26, 0.55, 24), "sky"); c.position.set(Math.sin(a) * R, -0.42, Math.cos(a) * R); c.rotation.set(0, a, -Math.PI / 2 * d, "YXZ"); wheel.add(c); }
  (["violet", "sky", "deep", "sky3"] as Role[]).forEach((c, i) => { const g = new Group(), b = mesh(slab(4.5, 3.3, 0.95, 0.62, 0.16), c); b.rotation.x = -Math.PI / 2; b.position.y = -0.31; g.add(b); wheel.add(g); isles[i] = g; g.userData.i = i; });
  const add = (i: number, kids: Object3D[], a: Pose, b: Pose, delay = 0, bob = 0) => { const o = new Group(); o.add(...kids); isles[i].add(o); const p: Part = { o, a, b, delay, hop: 0, bob }; o.traverse((m) => { m.userData.p = p; }); parts[i].push(p); return p; };
  const X = (x: number) => x * d;

  // 1 · Listen: people first, then what they say.
  add(0, [person("sky", "white")], { p: [X(1.2), 0, 0.1], r: [0, -0.25 * d, 0] }, { p: [X(1.2), 0, 0.1], r: [0, -0.25 * d, 0] });
  add(0, [person("white", "sky")], { p: [X(-0.05), 0, -0.45] }, { p: [X(-0.05), 0, -0.45] }, 0.05);
  add(0, [person("deep", "sky3", "flat")], { p: [X(-1.25), 0, 0.25], r: [0, 0.3 * d, 0] }, { p: [X(-1.25), 0, 0.25], r: [0, 0.3 * d, 0] }, 0.1);
  const talk = (c: Role, dots: Role) => [mesh(bubble(1.35, 0.85), c), ...[-0.3, 0, 0.3].map((x) => mesh(new SphereGeometry(0.095, 14, 10), dots, x, 0.01, 0.19))];
  add(0, talk("white", "violet"), { p: [X(1.5), 2.2, 0.1], s: 0.01 }, { p: [X(1.6), 3.1, 0.1], r: [0, 0, -0.08 * d] }, 0.1, 1);
  add(0, talk("sky3", "mark"), { p: [X(0), 2.2, -0.3], s: 0.01 }, { p: [X(-0.05), 3.35, -0.4], r: [0, 0, 0.05 * d] }, 0.25, 1.7);
  add(0, [mesh(bubble(1.25, 0.85), "sky"), mesh(slab(0.7, 0.12, 0.06, 0.08, 0.03), "violet", 0, 0.13, 0.19), mesh(slab(0.44, 0.12, 0.06, 0.08, 0.03), "violet", -0.1, -0.1, 0.19)], { p: [X(-1.4), 2, 0.3], s: 0.01 }, { p: [X(-1.65), 2.95, 0.3], r: [0, 0, 0.1 * d] }, 0.4, 2.4);

  // 2 · Define: loose notes find their groups on the board.
  add(1, [mesh(slab(3.7, 2.7, 0.3, 0.2), "white")], { p: [0, 1.55, -0.75], r: [-0.1, 0, 0] }, { p: [0, 1.55, -0.75], r: [-0.1, 0, 0] });
  (["violet", "sky3", "deep"] as Role[]).forEach((c, col) => [0, 1, 2].forEach((row) => {
    if (row === 2 && col === 2) return; const k = col * 3 + row, rnd = (n: number) => { const v = Math.sin((k + 1) * n) * 1000; return v - Math.floor(v); };
    add(1, [mesh(slab(0.8, 0.58, 0.1, 0.12, 0.04), c), mesh(slab(0.44, 0.08, 0.04, 0.05, 0.02), c === "sky3" ? "violet" : "white", 0, 0, 0.08)],
      { p: [(rnd(12.9) - 0.5) * 3.6, 0.12 + rnd(4.7) * 0.25, 0.25 + rnd(7.3) * 0.95], r: [-Math.PI / 2, 0, (rnd(3.1) - 0.5) * 2.6] }, { p: [X(1.1 - col * 1.1), 2.35 - row * 0.74, -0.52 + row * 0.07], r: [-0.1, 0, 0] }, 0.05 + k * 0.055);
  }));
  const lens = mesh(new TorusGeometry(0.44, 0.1, 16, 40), "violet"), grip = mesh(new CapsuleGeometry(0.1, 0.62, 8, 14), "deep", 0.58, -0.58); grip.rotation.z = Math.PI / 4;
  add(1, [lens, grip], { p: [X(-1.5), 0.6, 1.1], r: [-0.9, 0, 0.4] }, { p: [X(-0.15), 1.5, 0.75], r: [-0.1, 0.25 * d, 0] }, 0.5, 1);

  // 3 · Design: the screen is built piece by piece.
  add(2, [mesh(slab(1.95, 3.5, 0.36, 0.26, 0.08), "violet"), mesh(slab(1.7, 3.24, 0.26, 0.1, 0.04), "white", 0, 0, 0.14)], { p: [0, 1.75, -0.4] }, { p: [0, 1.75, -0.4], r: [0, 0.16 * d, 0] });
  const tile = (w: number, h: number, c: Role, x: number, y: number, fx: number, fy: number, dl: number) => add(2, [mesh(slab(w, h, Math.min(w, h) * 0.3, 0.18, 0.05), c)], { p: [fx, fy, 0.95], r: [-1.35, 0.2, fx] }, { p: [X(x) + 0.02, y, -0.12], r: [0, 0.16 * d, 0] }, dl);
  tile(1.4, 0.95, "sky3", 0, 2.55, -1.6, 0.2, 0.05); tile(0.64, 0.62, "violet", 0.38, 1.62, 1.55, 0.2, 0.16); tile(0.64, 0.62, "sky", -0.38, 1.62, 1.1, 0.2, 0.25); tile(1.4, 0.3, "sky", 0, 1.02, -1.3, 0.2, 0.34); tile(1.4, 0.36, "deep", 0, 0.56, 0.3, 0.2, 0.43);
  const wood = mesh(new CylinderGeometry(0.15, 0.15, 1.5, 20), "sky"), tip = mesh(new ConeGeometry(0.15, 0.36, 20), "white", 0, -0.93), lead = mesh(new ConeGeometry(0.055, 0.14, 12), "mark", 0, -1.06), cap = mesh(new CylinderGeometry(0.155, 0.155, 0.22, 20), "white", 0, 0.84);
  add(2, [wood, tip, lead, cap], { p: [X(-1.7), 0.2, 0.9], r: [Math.PI / 2, 0, 1] }, { p: [X(-1.45), 2.25, 0.5], r: [0.15, 0, 0.6 * d] }, 0.1, 1);
  add(2, [mesh(arrow(0.75), "white")], { p: [X(1.5), 0.25, 1], r: [-1.4, 0, 0] }, { p: [X(1.25), 1.35, 0.5], r: [0, 0, 0.1] }, 0.45, 2);

  // 4 · Evaluate: someone tries it; what works is marked and what does not goes round again.
  add(3, [person("violet", "white")], { p: [X(1.15), 0, 0.35], r: [0, -0.5 * d, 0] }, { p: [X(1.15), 0, 0.35], r: [0, -0.3 * d, 0] });
  add(3, [mesh(slab(1.7, 3, 0.34, 0.26, 0.08), "deep"), mesh(slab(1.46, 2.76, 0.24, 0.1, 0.04), "white", 0, 0, 0.14), mesh(slab(1.1, 0.7, 0.16, 0.12, 0.04), "sky", 0, 0.85, 0.22), mesh(slab(1.1, 0.24, 0.12, 0.1, 0.04), "sky3", 0, 0.2, 0.22), mesh(slab(1.1, 0.24, 0.12, 0.1, 0.04), "sky3", 0, -0.16, 0.22), mesh(slab(1.1, 0.34, 0.16, 0.12, 0.04), "violet", 0, -0.9, 0.22)], { p: [X(-0.85), 1.5, -0.35], r: [0, 0.2 * d, 0] }, { p: [X(-0.85), 1.5, -0.35], r: [0, 0.22 * d, 0] }, 0);
  const disc = mesh(new CylinderGeometry(0.6, 0.6, 0.2, 44), "violet"); disc.rotation.x = Math.PI / 2; add(3, [disc, mesh(check(0.78), "white", 0.03, 0.02, 0.12)], { p: [X(-1.5), 2.6, 0.2], s: 0.01, r: [0, 2.6, 0] }, { p: [X(-1.6), 2.85, 0.45] }, 0.3, 1);
  add(3, [mesh(starShape(0.42), "white")], { p: [X(0.3), 1.6, 0.4], s: 0.01 }, { p: [X(0.5), 3.05, 0] }, 0.45, 2); add(3, [mesh(starShape(0.26), "sky")], { p: [X(1.4), 2, 0.4], s: 0.01 }, { p: [X(1.85), 2.75, 0.2] }, 0.55, 3);

  let turn = 0, goal = 0, now = 0, raf = 0, prev = 0, t = 0, visible = true, until = 0, drag: { x: number; g: number; moved: number } | null = null, tx = 0, ty = 0;
  const act = [1, 0, 0, 0].map((v) => (still ? 1 : v * 0));
  const front = () => ((Math.round(goal) % 4) + 4) % 4;
  const layout = () => {
    const W = box.clientWidth, H = box.clientHeight; if (!W || !H) return; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); renderer.setSize(W, H, false);
    cam.aspect = W / H; const far = W > 480 ? (20.5 * 1.4) / Math.min(1.4, cam.aspect) : Math.max(17.5, 14.5 / Math.min(1, cam.aspect * 0.86)); cam.position.set(0, far * 0.34, far); cam.lookAt(0, 0.95, 1.2); cam.updateProjectionMatrix(); wake();
  };
  const setFront = () => { const i = front(); if (i !== now) { now = i; onTurn(i); } };
  const ray = new Raycaster(), ndc = new Vector2();
  const ac = new AbortController(), sig = { signal: ac.signal };
  canvas.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, g: goal, moved: 0 }; canvas.setPointerCapture(e.pointerId); }, sig);
  canvas.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect(); if (e.pointerType !== "touch") { tx = ((e.clientX - r.left) / r.width) * 2 - 1; ty = ((e.clientY - r.top) / r.height) * 2 - 1; }
    if (drag) { const dx = e.clientX - drag.x; drag.moved = Math.max(drag.moved, Math.abs(dx)); goal = drag.g + (dx * d) / (r.width * 0.5); } wake();
  }, sig);
  const drop = (e: PointerEvent) => {
    if (!drag) return; const tap = drag.moved < 6, was = Math.round(drag.g); const q = goal - drag.g; drag = null;
    if (tap && e.type === "pointerup") {
      const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, cam);
      const h = ray.intersectObjects(isles, true)[0]; let o: Object3D | null = h?.object ?? null; const p = o?.userData.p as Part | undefined; while (o && o.userData.i === undefined) o = o.parent;
      if (o) { const i = o.userData.i as number; if (i === front()) { if (p) p.hop = 1; else parts[i].forEach((x, n) => { x.hop = Math.max(0, 1 - n * 0.06); }); } else to(i); }
    } else goal = Math.abs(q) > 0.16 ? was + Math.sign(q) * Math.max(1, Math.round(Math.abs(q))) : was;
    setFront(); wake();
  };
  canvas.addEventListener("pointerup", drop, sig); canvas.addEventListener("pointercancel", drop, sig); canvas.addEventListener("pointerleave", () => { tx = ty = 0; wake(); }, sig);
  function to(i: number) { let k = i - front(); if (k > 2) k -= 4; if (k < -1) k += 4; if (k === 3) k = -1; goal = Math.round(goal) + k; setFront(); wake(); }

  const q0 = new Quaternion(), q1 = new Quaternion(), e0 = new Euler(), v0 = new Vector3(), v1 = new Vector3();
  const frame = (ms: number) => {
    raf = 0; const dt = Math.min(0.033, prev ? (ms - prev) / 1000 : 0.016); prev = ms; t += dt;
    turn = still ? goal : turn + (goal - turn) * Math.min(1, dt * (drag ? 16 : 5.5));
    wheel.rotation.y += ((tx * 0.07) - wheel.rotation.y) * Math.min(1, dt * 4); wheel.rotation.x += ((ty * 0.035) - wheel.rotation.x) * Math.min(1, dt * 4);
    let busy = Math.abs(goal - turn) > 0.001 || !!drag;
    isles.forEach((g, i) => {
      const a = (i - turn) * (Math.PI / 2) * d, c = Math.cos(a), near = clamp((c + 1) / 2);
      g.position.set(-Math.sin(a) * R, 0, c * R); g.rotation.y = -Math.sin(a) * 0.32; g.scale.setScalar(0.62 + near ** 2 * 0.5);
      const want = c > 0.8 ? 1 : 0; if (!still) act[i] = clamp(act[i] + (want ? dt / 1.25 : -dt / 0.5)); if (!still && act[i] !== want) busy = true;
      for (const p of parts[i]) {
        const k = still ? 1 : back(clamp((act[i] - p.delay * 0.75) / 0.5)), A = p.a, B = p.b;
        v0.set(...A.p).lerp(v1.set(...B.p), k); if (p.hop > 0.002) { v0.y += Math.sin((1 - p.hop) * Math.PI * 2) * p.hop * 0.9 * (p.hop > 0.5 ? 1 : 0.3); p.hop *= Math.exp(-dt * 3.2); busy = true; }
        if (p.bob && !still) v0.y += Math.sin(t * 1.5 + p.bob * 2) * 0.07 * clamp(k); p.o.position.copy(v0);
        q0.setFromEuler(e0.set(...(A.r ?? [0, 0, 0]))); q1.setFromEuler(e0.set(...(B.r ?? [0, 0, 0]))); q0.slerp(q1, clamp(k)); if (p.hop > 0.01) q0.multiply(q1.setFromEuler(e0.set(0, p.hop * p.hop * Math.PI * 2, 0))); p.o.quaternion.copy(q0);
        p.o.scale.setScalar(Math.max(0.001, (A.s ?? 1) + ((B.s ?? 1) - (A.s ?? 1)) * k));
      }
    });
    track.rotation.z = -turn * (Math.PI / 2) * d;
    for (let i = 5 - 4; i < 5; i++) { const c = wheel.children[i], a = (i - 1 + 0.5 - turn) * (Math.PI / 2) * d; c.position.set(-Math.sin(a) * R, -0.42, Math.cos(a) * R); c.rotation.set(0, -a, (Math.PI / 2) * d, "YXZ"); }
    renderer.render(scene, cam); box.setAttribute("data-ready", "");
    if (busy) until = ms + 5000; // at rest it stops after five seconds (WCAG 2.2.2)
    if (visible && (still ? busy : ms < until)) raf = requestAnimationFrame(frame); else prev = 0;
  };
  function wake() { until = performance.now() + 5000; if (!raf && visible) raf = requestAnimationFrame(frame); }
  const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) wake(); else if (raf) { cancelAnimationFrame(raf); raf = 0; prev = 0; } }); io.observe(box);
  const ro = new ResizeObserver(layout); ro.observe(box); layout();
  return { to, stop: () => { ac.abort(); io.disconnect(); ro.disconnect(); seen.disconnect(); visible = false; if (raf) cancelAnimationFrame(raf); scene.traverse((m) => { if (m instanceof Mesh) m.geometry.dispose(); }); Object.values(mats).forEach((m) => m.dispose()); env.dispose(); room.dispose(); pm.dispose(); renderer.dispose(); canvas.remove(); } };
}
