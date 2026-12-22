/** Logic of the Mishkat opening story (MishkatStory.astro): six scenes that follow the scroll, all acting on the same 15 papers. */
type Mood = [key: string, name: string, colour: string, activity: string];
type App = { round: string; phases: string[]; pause: string; resume: string; steps: string[]; where: string; parts: string[]; strong: string; scale: string; of5: string; need: string; sum: string; sumx: string; needs: string[]; next: string; done: string; faces: Record<string, string> };
type Data = { ar: boolean; moods: Mood[]; app: App; rounds: string; won: string; ask: string; img: string };

const NIGHT = "#0e121c", DAY = "#eef4fc", N = 15, LAST = 5;
const FACES = ["red", "green", "orange", "blue", "purple"];
const PHASES: [seconds: number, full: 0 | 1][] = [[4, 1], [2, 1], [6, 0]]; // in, hold, out: the app's own counts
const SPOT = [[50, 14], [50, 34], [50, 48], [50, 62], [50, 92], [18, 104], [50, 70]]; // body parts on the drawn figure
const T = (x: number, y: number, z: number, rx: number, ry: number, rz: number, k = 1) =>
  `translate3d(${x}px,${y}px,${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${k})`;
/** Colour mixed towards white by p (0 to 1). */
const tint = (c: string, p: number) => "#" + [1, 3, 5].map((k) => { const v = parseInt(c.slice(k, k + 2), 16); return Math.round(v + (255 - v) * p).toString(16).padStart(2, "0"); }).join("");

export function initStory() {
  const root = document.querySelector<HTMLElement>("[data-ms]");
  if (!root || root.dataset.bound) return;
  root.dataset.bound = "1";
  const $ = <E extends HTMLElement = HTMLElement>(k: string) => root.querySelector<E>(`[data-ms-${k}]`)!;
  const all = <E extends HTMLElement = HTMLElement>(q: string) => [...root.querySelectorAll<E>(q)];
  const d = JSON.parse($("data").textContent || "{}") as Data, { moods, app } = d;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)"), upright = matchMedia("(max-width: 860px) and (orientation: portrait)");
  const still = () => reduce.matches;
  const stop = new AbortController(), on = { signal: stop.signal };
  document.addEventListener("astro:before-swap", () => { stop.abort(); clearTimeout(bt); clearTimeout(ft); }, { once: true });

  const stage = $("stage"), flood = $("flood"), cam = $("cam"), book = $("book"), phone = $("phone"), sheets = all("[data-ms-sheet]"), steps = all("[data-ms-step]"), says = all(".ms-say");
  const side = d.ar ? 1 : -1; // the phone leans towards the words
  let mood = moods[7], scene = -1, small = false, level = 3, refocus = false;

  /* Each paper keeps the same "random" character every time. */
  const rnd = sheets.map((_, i) => (n: number) => ((Math.sin(i * 97.3 + n * 41.7) * 1e4) % 1 + 1) % 1);
  sheets.forEach((e, i) => {
    const r = rnd[i];
    for (const [k, v] of [["--d", `${2.6 + r(1) * 2.4}s`], ["--ax", `${r(2) * 36 - 18}px`], ["--ay", `${-14 - r(3) * 26}px`], ["--ar", `${r(4) * 14 - 7}deg`]]) e.style.setProperty(k, v);
    e.addEventListener("click", () => tap(i), on);
    e.addEventListener("keydown", (k) => { if (k.key === "Enter" || k.key === " ") { k.preventDefault(); tap(i); } }, on);
  });

  /* Where everything stands in each scene. */
  function place() {
    const m = small, atBook = scene === 0 || scene === LAST;
    book.style.transform = scene === 0 ? T(0, m ? 175 : 225, -40, 63, 0, m ? -8 : -16, m ? .9 : 1.12) : scene === LAST ? T(side * (m ? -60 : -70), m ? 95 : 205, 0, 63, 0, -16, m ? .9 : 1.12) : T(0, 760, -300, 63, 0, -16);
    book.style.opacity = atBook ? "1" : "0";
    phone.style.transform = [
      T(0, m ? -20 : -45, -60, 6, side * (m ? -14 : -20), side * 3, m ? .74 : .8), T(0, 0, 40, 4, side * (m ? -6 : -16), side), T(0, 0, 0, 3, side * (m ? -5 : -12), 0, .92),
      T(0, 60, -520, 0, 0, 0, .7), T(m ? side * 48 : side * 165, 0, 30, 4, side * (m ? -7 : -17), side, 1), T(side * (m ? 150 : 225), m ? -40 : -60, -90, 4, side * -24, side * 2, m ? .56 : .74),
    ][scene];
    phone.style.opacity = scene === 3 ? "0" : "1";
    /* Safari can ignore the depth and paint in page order, so the order is also said plainly: a paper goes over the phone only where it should. */
    phone.style.zIndex = scene === LAST ? "0" : "2"; book.style.zIndex = "1";
    sheets.forEach((e, i) => {
      const r = rnd[i], a = i / N * Math.PI * 2; let t = "", o = 1;
      if (scene === 0) { const R = (m ? 200 : 330) + r(5) * (m ? 50 : 90); t = T(side * Math.cos(a) * R, (m ? -30 : -70) + Math.sin(a) * (m ? 165 : 255) + r(6) * 40, -140 + r(7) * 330, r(8) * 70 - 35, side * (r(9) * 90 - 45), side * (r(10) * 70 - 35), m ? .74 : .86); }
      if (scene === 1) { const R = m ? 225 : 370; t = T(side * Math.cos(a) * R, Math.sin(a) * (m ? 240 : 300), -220 + r(7) * 120, r(8) * 30 - 15, side * (r(9) * 40 - 20), side * (r(10) * 40 - 20), .78); }
      if (scene === 2) { const R = (m ? 180 : 225) + inhale * (m ? 35 : 135); t = T(Math.cos(a - 1.57) * R * (m ? .95 : 1.08), Math.sin(a - 1.57) * R * (m ? 1.3 : 1), -40, 0, 0, a * 57.3, m ? .5 : .62 + inhale * .12); }
      if (scene === 3) { const c = m ? 3 : 5, w = m ? 112 : 146, h = m ? 108 : 184; t = T((i % c - (c - 1) / 2) * w, (Math.floor(i / c) - (N / c - 1) / 2) * h, 60, 0, 180, 0, m ? .67 : 1.16); }
      if (scene === 4) { let c = 0, n = i; while (n > c) { n -= c + 1; c++; } const lit = c < level; t = T(side * ((m ? -188 : -392) + c * (m ? 23 : 75)), (m ? 170 : 195) - n * (m ? 30 : 95), lit ? 30 : -50, 0, side * 14, 0, m ? .17 : .57); o = lit ? 1 : .35; }
      if (scene === LAST) { const h = 8 + i * 7; t = T(side * (m ? -60 : -70), (m ? 95 : 205) - h * .89, h * .45, 63, 0, -16 + (r(3) * 5 - 2.5), m ? 1 : 1.24); }
      const tied = scene === 2 && breathing;
      e.style.transform = t; e.style.opacity = String(o); e.style.zIndex = scene === 1 || scene === 2 || (!scene && r(7) < .25) ? "1" : "3";
      e.style.transitionDuration = tied ? `${breathing}s` : ""; e.style.transitionTimingFunction = tied ? "ease-in-out" : ""; e.style.transitionDelay = tied || still() ? "0s" : `${i * 28}ms`;
    });
  }

  /* The colour of the place spreads from the phone. */
  let bg = NIGHT, ft = 0;
  function paint() {
    const c = [NIGHT, mood[2], tint(mood[2], .12), tint(mood[2], .4), tint(mood[2], .68), DAY][scene], night = scene === 0;
    for (const [k, a, b] of [["--ink", "#fff", NIGHT], ["--soft", "#c9cfdd", "#20263a"], ["--btn", "#bedaf7", NIGHT], ["--btnink", NIGHT, "#fff"]]) stage.style.setProperty(k, night ? a : b);
    if (c === bg) return;
    bg = c; flood.classList.remove("run"); flood.style.setProperty("--next", c); void flood.offsetWidth; flood.classList.add("run");
    clearTimeout(ft); ft = window.setTimeout(() => { stage.style.setProperty("--bg", c); flood.classList.remove("run"); }, still() ? 30 : 1120);
  }

  /* Scene 2: feelings. */
  const pick = $("pick");
  pick.addEventListener("click", (e) => { const b = (e.target as Element).closest<HTMLElement>("[data-m]"); if (b) setMood(moods[Number(b.dataset.m)]); }, on);
  function setMood(m: Mood) {
    mood = m;
    all("[data-m]").forEach((b, i) => b.setAttribute("aria-pressed", String(moods[i] === m)));
    phone.style.setProperty("--mood", m[2]);
    const face = $<HTMLImageElement>("mface");
    for (const f of [face, $<HTMLImageElement>("lface")]) f.src = `${d.img}f-${m[0]}.webp`;
    face.classList.remove("pop"); void face.offsetWidth; face.classList.add("pop");
    $("mname").textContent = $("lname").textContent = m[1]; $("lact").textContent = m[3];
    if (scene !== 1) return;
    paint();
    if (still()) return;
    sheets.forEach((e) => { e.style.transitionDuration = ".35s"; e.style.transitionDelay = "0s"; e.style.transform = e.style.transform.replace(/translate3d\(([-\d.e]+)px, ?([-\d.e]+)px/, (_, x, y) => `translate3d(${x * 1.14}px,${y * 1.14}px`); });
    setTimeout(() => { if (scene === 1) place(); }, 330);
  }

  /* Scene 3: breathing. */
  let bt = 0, pi = 0, cnt = 4, round = 1, paused = false, breathing = 0, inhale: number = 0;
  const circle = $("bcirc"), setRound = () => { $("bround").textContent = app.round.replace("{n}", String(round)); };
  function phase() {
    const [sec, full] = PHASES[pi];
    $("bname").textContent = app.phases[pi]; cnt = sec;
    if (pi === 1) return;
    breathing = still() ? .01 : sec; inhale = full;
    circle.style.transition = `scale ${breathing}s ease-in-out`; circle.style.scale = full ? "1" : ".4"; place();
  }
  function beat() {
    if (scene !== 2) return;
    if (!paused) {
      if (cnt < 1) { pi = (pi + 1) % 3; if (!pi) { round = round % 4 + 1; setRound(); } phase(); }
      $("bnum").textContent = String(cnt--);
    }
    bt = window.setTimeout(beat, 1000);
  }
  function breathe(go: boolean) {
    clearTimeout(bt); breathing = 0;
    if (!go) return;
    pi = 0; round = 1; paused = false; inhale = 0; cnt = PHASES[0][0]; setRound();
    $("bbtn").textContent = app.pause; $("bname").textContent = app.phases[0]; $("bnum").textContent = String(cnt);
    circle.style.transition = "none"; circle.style.scale = ".4";
    bt = window.setTimeout(() => { phase(); beat(); }, still() ? 50 : 1500);
  }
  $("bbtn").addEventListener("click", () => { paused = !paused; $("bbtn").textContent = paused ? app.resume : app.pause; }, on);

  /* Scene 4: the smiling face, three rounds, no losing. */
  let smile = -1, won = 0, lock = false;
  function deal() {
    const before = smile; do smile = Math.floor(Math.random() * N); while (smile === before);
    sheets.forEach((e, i) => {
      const f = i === smile ? "yellow" : FACES[Math.floor(Math.random() * FACES.length)];
      e.classList.remove("yes", "no"); e.querySelector("img")!.src = `${d.img}c-${f}.webp`; e.setAttribute("aria-label", app.faces[f]);
    });
  }
  function score() {
    all("[data-ms-dots] i").forEach((e, i) => e.classList.toggle("on", i < won));
    $("dots").setAttribute("aria-label", d.rounds.replace("{n}", String(won)));
    $("gh").textContent = won > 2 ? d.won : d.ask; $("again").hidden = won < 3;
  }
  function tap(i: number) {
    if (scene !== 3 || lock || won > 2) return;
    const e = sheets[i];
    if (i !== smile) { e.classList.remove("no"); void e.offsetWidth; e.classList.add("no"); return; }
    e.classList.add("yes"); won++; score();
    if (won > 2) return;
    lock = true;
    setTimeout(() => {
      if (scene !== 3) { lock = false; return; }
      root!.classList.add("turn");
      sheets.forEach((q, k) => { q.style.transitionDuration = ".45s"; q.style.transitionDelay = still() ? "0s" : `${k * 12}ms`; q.style.transform = q.style.transform.replace("rotateY(180deg)", "rotateY(0deg)"); });
      setTimeout(() => { lock = false; root!.classList.remove("turn"); if (scene === 3) { deal(); place(); } }, still() ? 20 : 680);
    }, still() ? 200 : 800);
  }
  $("again").addEventListener("click", () => { won = 0; score(); deal(); place(); }, on);

  /* Scene 5: understand the feeling. */
  let fs = 0, part = 3, need = -1;
  const card = $("fcard"), press = (k: string, i: number, sel: boolean, text: string, label = "") => `<button type="button" data-${k}="${i}" aria-pressed="${sel}"${label ? ` aria-label="${label}"` : ""}>${text}</button>`;
  function feel() {
    $("fbar").innerHTML = app.steps.map((s, i) => `<span class="${i === fs ? "on" : ""}"><i>${i < fs ? "✓" : i + 1}</i>${s}</span>`).join("");
    const body = '<circle cx="50" cy="16" r="15"/>' + [[28, 36, 44, 78, 19], [11, 40, 13, 68, 6], [76, 40, 13, 68, 6], [31, 119, 15, 66, 7], [54, 119, 15, 66, 7]].map(([x, y, w, h, r]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`).join("");
    const unsure = part === 6;
    if (fs === 0) card.innerHTML = `<p class="ms-t">${app.where}</p><div class="ms-where"><div class="ms-opts">${app.parts.map((p, i) => press("p", i, i === part, p)).join("")}</div><svg viewBox="0 0 100 190" fill="#dcd8f2" aria-hidden="true">${body}<circle cx="${SPOT[part][0]}" cy="${SPOT[part][1]}" r="${unsure ? 46 : 17}" fill="#8279c255" stroke="#5a5299" stroke-width="2.5"${unsure ? ' stroke-dasharray="5 6"' : ""}/></svg></div>`;
    if (fs === 1) card.innerHTML = `<p class="ms-t">${app.strong}</p><p class="ms-p">${app.scale}</p><div class="ms-num" aria-hidden="true" style="scale:${.72 + level * .07}">${level}</div><div class="ms-lvl">${[1, 2, 3, 4, 5].map((n) => press("l", n, n === level, String(n), app.of5.replace("{n}", String(n)))).join("")}</div>`;
    if (fs === 2) card.innerHTML = `<p class="ms-t">${app.need}</p><p class="ms-p">${(unsure ? app.sumx : app.sum).replace("{p}", app.parts[part]).replace("{n}", String(level))}</p><div class="ms-opts big">${app.needs.map((n, i) => press("n", i, i === need, n)).join("")}</div>`;
    $("fbtn").textContent = fs < 2 ? app.next : app.done;
  }
  card.addEventListener("click", (e) => {
    const b = (e.target as Element).closest<HTMLElement>("button"); if (!b) return;
    const [k, v] = Object.entries(b.dataset)[0] as [string, string];
    if (k === "p") part = Number(v); else if (k === "l") { level = Number(v); place(); } else need = Number(v);
    feel(); card.querySelector<HTMLElement>(`[data-${k}="${v}"]`)?.focus({ preventScroll: true });
  }, on);
  $("fbtn").addEventListener("click", () => { if (fs < 2) { fs++; feel(); } else { refocus = true; go(LAST); } }, on);

  /* Scenes follow the scroll. */
  const topOf = (e: HTMLElement) => e.getBoundingClientRect().top + scrollY;
  function go(i: number) {
    const k = Math.max(0, Math.min(i, LAST));
    scrollTo({ top: k === 0 ? topOf(root!) : topOf(steps[k]), behavior: still() ? "instant" : "smooth" });
  }
  $("nav").addEventListener("click", (e) => { const b = (e.target as Element).closest<HTMLElement>("[data-g]"); if (b) go(Number(b.dataset.g)); }, on);
  all("[data-next]").forEach((b) => b.addEventListener("click", () => { refocus = true; go(scene + 1); }, on));
  $("restart").addEventListener("click", () => { refocus = true; go(0); }, on);
  function show(i: number) {
    if (i === scene) return;
    scene = i;
    root!.classList.toggle("chaos", i < 2); root!.classList.toggle("play", i === 3); root!.classList.toggle("end", i === LAST); root!.classList.remove("turn");
    says.forEach((e) => e.classList.toggle("on", Number(e.dataset.s) === i));
    all(".ms-app").forEach((e) => e.classList.toggle("on", (e.dataset.app || "").split(" ").includes(String(i))));
    all("[data-g]").forEach((b, k) => k === i ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"));
    sheets.forEach((e) => { e.tabIndex = i === 3 ? 0 : -1; if (i === 3) e.removeAttribute("aria-hidden"); else e.setAttribute("aria-hidden", "true"); e.classList.remove("yes", "no"); });
    breathe(i === 2);
    if (i === 3) { won = 0; lock = false; score(); deal(); }
    if (i === 4) { fs = 0; feel(); }
    paint(); fit(); place();
    if (refocus) { refocus = false; setTimeout(() => says[i]?.querySelector<HTMLElement>("h1,h2,[data-next]")?.focus({ preventScroll: true }), 60); }
  }
  /** Size the 3D scene to the room it has: beside the words, or under them on an upright phone. */
  function fit() {
    small = upright.matches;
    const w = stage.clientWidth, h = stage.clientHeight, head = parseFloat(getComputedStyle(root!).getPropertyValue("--header-h")) || 64;
    let x: number, y: number, k: number;
    if (small) {
      const say = says[Math.max(0, scene)], top = (say.offsetParent as HTMLElement | null ?? stage).offsetTop + say.offsetTop + say.offsetHeight + 14, room = h - top - (d.ar ? 8 : 28);
      k = Math.min(w / (scene === LAST ? 520 : scene === 4 ? 420 : scene === 3 ? 330 : 390), room / [630, 550, 630, 560, 540, 420][Math.max(0, scene)]); x = w / 2; y = top + room / 2;
      if (room < 235) k = 0; // no space left under the words: words alone
    } else {
      const words = root!.querySelector<HTMLElement>(".ms-words")!.offsetWidth, edge = Math.max(24, w / 2 - 620), room = w - edge - words - 70;
      k = Math.min(room / 950, (h - head) / (h < 560 ? [720, 550, 770, 600, 540, 700][Math.max(0, scene)] : 720)); x = d.ar ? 70 + room / 2 : w - 70 - room / 2; y = head + (h - head) / 2;
    }
    for (const [n, v] of [["--wx", `${x}px`], ["--fx", `${x}px`], ["--wy", `${y}px`], ["--k", String(k)]]) stage.style.setProperty(n, v);
  }
  function read() {
    const y = innerHeight * .45; let i = steps.findIndex((e) => e.getBoundingClientRect().bottom > y);
    if (i < 0) i = LAST;
    show(i);
  }
  addEventListener("scroll", read, { passive: true, signal: stop.signal });
  addEventListener("resize", () => { fit(); place(); }, on);
  root.querySelector("details")?.addEventListener("toggle", fit, on);
  addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch" || still() || scene < 0) return;
    const g = scene === 3 ? .45 : 1;
    cam.style.transform = `rotateY(${(e.clientX / innerWidth - .5) * 14 * g}deg) rotateX(${(.5 - e.clientY / innerHeight) * 8 * g}deg)`;
  }, { passive: true, signal: stop.signal });
  document.fonts?.ready.then(() => { if (!stop.signal.aborted) { fit(); } });
  read(); fit(); place();
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add("ready")));
}
