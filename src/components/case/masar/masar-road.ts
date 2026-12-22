// Behaviour of the Masar road page. Listeners and loops stop when the visitor leaves the page.
import R from "./road.json";

const FRAMES = 22; // hero pictures per screen size
const CARS = 56; // car positions in each sheet, 8 across
const STOP_AT = [0.1, 0.26, 0.42, 0.58, 0.73, 0.812].map((t) => ((t - 0.02) / 0.792) * (CARS - 1));

export function initMasarRoad() {
  const root = document.querySelector<HTMLElement>("[data-masar-road]");
  if (!root || root.dataset.ready === "1") return;
  root.dataset.ready = "1";
  root.classList.add("is-on");
  const ar = root.dataset.locale === "ar";
  const say = (a: string, e: string) => (ar ? a : e);
  const img = root.dataset.img!;
  const off = new AbortController();
  const on = (el: EventTarget, ev: string, fn: (e: Event) => void, o: AddEventListenerOptions = {}) => el.addEventListener(ev, fn, { ...o, signal: off.signal });
  const $ = <T extends Element = HTMLElement>(s: string, el: ParentNode = root) => el.querySelector<T>(s)!;
  const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = root) => Array.from(el.querySelectorAll<T>(s));
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const wide = matchMedia("(min-width: 700px)");
  const timers = new Set<number>();
  const later = (fn: () => void, ms: number) => { const id = window.setTimeout(() => { timers.delete(id); fn(); }, calm.matches ? 0 : ms); timers.add(id); };
  const watchers: IntersectionObserver[] = [];
  const seen = (el: Element, fn: () => void, threshold = 0.45) => {
    if (!("IntersectionObserver" in window)) return fn();
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); fn(); } }, { threshold });
    io.observe(el); watchers.push(io);
  };
  document.addEventListener("astro:before-swap", () => { off.abort(); timers.forEach(clearTimeout); watchers.forEach((w) => w.disconnect()); }, { once: true });

  drive(); quiz(); decisions(); journey(); checks();

  /* 1. Scrolling through the first screen drives forward */
  function drive() {
    const canvas = $<HTMLCanvasElement>("[data-drive]"), hero = $("[data-hero]"), text = $("[data-hero-text]");
    const ctx = canvas.getContext?.("2d");
    const thrifty = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!ctx || calm.matches || thrifty) return;
    root!.classList.add("is-drive");
    let set: HTMLImageElement[] = [], size = "", asked = false, queued = false, last = -1;
    const load = () => {
      const now = wide.matches ? "d" : "p";
      if (now === size) return;
      size = now; last = -1; canvas.classList.remove("is-ready");
      set = Array.from({ length: FRAMES }, (_, i) => { const im = new Image(); im.decoding = "async"; im.onload = paint; im.src = `${img}/drive/${now}-${root!.dataset.locale}-${String(i).padStart(2, "0")}.webp`; return im; });
    };
    const draw = () => {
      queued = false;
      const room = hero.offsetHeight - innerHeight, p = Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / Math.max(1, room)));
      const fade = Math.max(0, 1 - p * 2.4);
      text.style.opacity = String(fade); text.style.visibility = fade === 0 ? "hidden" : "";
      if (p > 0 && !asked) { asked = true; load(); }
      let i = Math.round(p * (FRAMES - 1));
      while (i > 0 && !(set[i]?.complete && set[i].naturalWidth)) i--;
      const im = set[i];
      if (!im?.complete || !im.naturalWidth || (p === 0 && i === 0)) { canvas.classList.toggle("is-ready", false); last = -1; return; }
      const dpr = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; last = -1; }
      if (last === i) return;
      last = i;
      // Same crop as the still picture under it (object-fit: cover with its object-position)
      const k = Math.max(w / im.naturalWidth, h / im.naturalHeight), ox = wide.matches ? 0.72 : 0.5, oy = wide.matches ? 0.5 : 0.45;
      ctx.drawImage(im, (w - im.naturalWidth * k) * ox, (h - im.naturalHeight * k) * oy, im.naturalWidth * k, im.naturalHeight * k);
      canvas.classList.add("is-ready");
    };
    const paint = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
    on(window, "scroll", paint, { passive: true });
    on(window, "resize", () => { last = -1; if (asked) load(); paint(); });
    const early = () => { if (!asked) { asked = true; load(); } };
    if (document.readyState === "complete") later(early, 400); else on(window, "load", () => later(early, 400));
    paint();
  }

  /* 2. A lane is an answer; a missed question waits in the mirror and comes back */
  function quiz() {
    const box = $("[data-quiz]"), qs = $$("[data-q]", box), panel = $("[data-say]", box), line = $("[data-say-t]", box), next = $<HTMLButtonElement>("[data-next]", box);
    const mirror = $("[data-mirror]", box), live = $("[data-live]", box), ring = $<SVGCircleElement>("[data-ring]", box), count = $("[data-count]", box), of = $("[data-of]", box);
    const lanes = (i: number) => $$<SVGPolygonElement>(`[data-lane="${i}"]`, box);
    let queue = [0, 1, 2], right = 0, asking = false, finished = false;
    const score = () => { ring.style.strokeDasharray = `${right} 3`; ring.style.opacity = right ? "1" : "0"; count.textContent = `${right}/3`; };
    const waiting = () => { const i = queue.slice(1).find((k) => qs[k].dataset.missed); const text = i === undefined ? "" : $("[data-qt]", qs[i]).textContent!; if (text) mirror.textContent = text; mirror.parentElement!.classList.toggle("has", !!text); };
    const clear = () => { $$("polygon", box).forEach((p) => p.classList.remove("is-right", "is-wrong", "is-over")); $$<HTMLButtonElement>(".mr-opt", box).forEach((b) => { b.disabled = false; b.classList.remove("is-right", "is-wrong"); }); };
    const ask = (focus: boolean) => {
      clear(); panel.hidden = true; panel.classList.remove("is-wrong"); live.textContent = "";
      qs.forEach((q, i) => { q.classList.toggle("is-now", i === queue[0]); q.classList.remove("to-mirror"); });
      delete qs[queue[0]].dataset.missed; waiting();
      of.textContent = say(`السؤال ${right + 1} من 3`, `Question ${right + 1} of 3`);
      asking = true; box.classList.add("is-asking");
      if (focus) $("[data-qt]", qs[queue[0]]).focus({ preventScroll: true });
    };
    const answer = (k: number) => {
      if (!asking) return;
      asking = false; box.classList.remove("is-asking");
      const i = queue[0], q = qs[i], good = k === Number(q.dataset.c), opts = $$<HTMLButtonElement>(".mr-opt", q);
      opts.forEach((b) => (b.disabled = true));
      opts[k].classList.add(good ? "is-right" : "is-wrong"); lanes(k).forEach((p) => p.classList.add(good ? "is-right" : "is-wrong"));
      const why = $("[data-w]", q).textContent!;
      const head = document.createElement("strong"), body = document.createElement("span");
      if (good) { right++; queue.shift(); head.textContent = say("إجابة صحيحة", "Right answer"); body.textContent = why; }
      else { queue.push(queue.shift()!); q.dataset.missed = "1"; head.textContent = say("إجابة غير صحيحة", "Not this lane"); body.textContent = queue.length > 1 ? say("السؤال ينتقل إلى المرآة، ويعود بعد قليل.", "The question moves to the mirror and comes back shortly.") : say("السؤال يعود مرة ثانية.", "The question comes back once more."); }
      finished = queue.length === 0;
      if (finished) body.textContent += " " + say("انتهت الأسئلة. في مِسار يُحفظ التقدّم على الجهاز، وتعود الأسئلة التي أُجيبت خطأ في المراجعة.", "That was the last one. In Masar, progress is saved on the device and missed questions come back in review.");
      line.replaceChildren(head, body); live.textContent = `${head.textContent}. ${body.textContent}`; score();
      next.textContent = finished ? say("محاولة جديدة", "Try again") : say("السؤال التالي", "Next question");
      later(() => {
        panel.classList.toggle("is-wrong", !good); panel.hidden = false; next.focus({ preventScroll: true });
        if (!good && queue.length > 1) { q.classList.add("to-mirror"); mirror.textContent = $("[data-qt]", q).textContent; mirror.parentElement!.classList.add("has"); }
      }, 350);
    };
    qs.forEach((q) => $$<HTMLButtonElement>(".mr-opt", q).forEach((b) => on(b, "click", () => answer(Number(b.dataset.k)))));
    $$<SVGPolygonElement>("[data-lane]", box).forEach((p) => on(p, "click", () => answer(Number(p.dataset.lane))));
    qs.forEach((q) => $$<HTMLButtonElement>(".mr-opt", q).forEach((b) => ["pointerenter", "focus", "pointerleave", "blur"].forEach((ev, n) => on(b, ev, () => lanes(Number(b.dataset.k)).forEach((p) => p.classList.toggle("is-over", asking && n < 2))))));
    on(next, "click", () => { if (finished) { queue = [0, 1, 2]; right = 0; finished = false; qs.forEach((q) => delete q.dataset.missed); score(); } ask(true); });
    score(); ask(false); // never moves focus on load
  }

  /* 3. Decision signs turn to show the reason */
  function decisions() {
    const box = $("[data-dec]"), items = $$("[data-turn]", box), cap = $("[data-cap]", box);
    const turn = (li: HTMLElement, back: boolean) => { li.classList.toggle("is-back", back); $("button", li).setAttribute("aria-pressed", String(back)); };
    let touched = false;
    const show = (li: HTMLElement) => { const open = li.classList.contains("is-back"); cap.hidden = !open; if (open) cap.textContent = $(".mr-rear p", li).textContent; };
    items.forEach((li) => { const b = $("button", li); b.hidden = false; on(b, "click", () => { touched = true; const back = !li.classList.contains("is-back"); if (!wide.matches) items.forEach((x) => x !== li && turn(x, false)); turn(li, back); show(li); }); });
    seen($(".mr-signs", box), () => later(() => { if (!touched) { turn(items[1], true); show(items[1]); } }, 500), 0.6); // one turns by itself, so it is clear that they do
  }

  /* 4. The car and its six stops */
  function journey() {
    const box = $("[data-road]"), car = $("[data-car]", box), stops = $$<HTMLButtonElement>("[data-go]", box), panels = $$("[data-panel]", box);
    const prev = $<HTMLButtonElement>("[data-prev]", box), fwd = $<HTMLButtonElement>("[data-fwd]", box), at = $("[data-at]", box);
    let now = 0, pos = 0, raf = 0, sheet = "", touched = false;
    $("[data-stops]", box).hidden = false; $("[data-ctrl]", box).hidden = false;
    const place = () => {
      const v = wide.matches ? "d" : "p", C = (R.cars as Record<string, number[][]>)[v], i = Math.min(CARS - 1, Math.floor(pos)), j = Math.min(CARS - 1, i + 1), t = pos - i;
      if (sheet !== v) { sheet = v; car.style.backgroundImage = `url(${img}/car-${v}.webp)`; car.classList.add("is-ready"); }
      const f = (k: number) => C[i][k] + (C[j][k] - C[i][k]) * t, n = t < 0.5 ? i : j;
      car.style.left = `${f(0)}%`; car.style.top = `${f(1)}%`; car.style.width = `${f(2)}%`;
      car.style.backgroundPosition = `${((n % 8) / 7) * 100}% ${(Math.floor(n / 8) / 6) * 100}%`;
    };
    const roll = (to: number) => {
      cancelAnimationFrame(raf);
      if (calm.matches) { pos = to; return place(); }
      const from = pos, t0 = performance.now(), ms = 500 + Math.min(1500, Math.abs(to - from) * 55);
      const step = (t: number) => { if (off.signal.aborted) return; const x = Math.max(0, Math.min(1, (t - t0) / ms)), e = x * x * (3 - 2 * x); pos = from + (to - from) * e; place(); if (x < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    };
    const enter: Record<number, () => void> = { 2: () => rename(), 4: () => run() };
    const go = (i: number, focus: boolean) => {
      touched = true; now = i; stops.forEach((b, k) => (k === i ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current")));
      panels.forEach((p, k) => p.classList.toggle("is-now", k === i));
      prev.disabled = i === 0; fwd.disabled = i === stops.length - 1; at.textContent = `${i + 1} / ${stops.length}`;
      roll(STOP_AT[i]); enter[i]?.();
      if (focus) $("h3", panels[i]).focus({ preventScroll: true });
    };
    stops.forEach((b, i) => on(b, "click", () => { go(i, true); if (!matchMedia("(min-width: 1360px)").matches) panels[i].scrollIntoView({ block: "nearest", behavior: calm.matches ? "auto" : "smooth" }); }));
    on(prev, "click", () => { go(now - 1, false); if (prev.disabled) fwd.focus(); });
    on(fwd, "click", () => { go(now + 1, false); if (fwd.disabled) prev.focus(); });
    on(wide, "change", place);
    prev.disabled = true; seen(box, () => { if (!touched) go(0, false); }, 0.15); // a stop chosen before the road was seen keeps its place

    // Stop 1: weeks and their lessons
    const weeks = $$<HTMLButtonElement>("[data-w]", panels[0]).filter((b) => b.tagName === "BUTTON"), lists = $$("[data-wl]", panels[0]);
    weeks.forEach((b, k) => on(b, "click", () => { weeks.forEach((x, n) => x.setAttribute("aria-pressed", String(n === k))); lists.forEach((l, n) => (l.hidden = n !== k)); }));

    // Stop 2: the site's own review rule. A right answer moves to the next gap, a wrong one comes back today.
    const days = $$("[data-day]", panels[1]), dayText = $("[data-day-t]", panels[1]), gaps = days.map((d) => Number(d.textContent));
    let streak = 1;
    const review = () => {
      days.forEach((d, k) => d.classList.toggle("on", k === streak - 1));
      const n = gaps[streak - 1];
      dayText.textContent = streak === 0 ? say("تعود للمراجعة اليوم.", "It comes back for review today.") : ar ? `تعود بعد ${n === 1 ? "يوم واحد" : n <= 10 ? `${n} أيام` : `${n} يومًا`}.` : `It comes back after ${n} ${n === 1 ? "day" : "days"}.`;
    };
    $("[data-review-btns]", panels[1]).hidden = false;
    on($("[data-right]", panels[1]), "click", () => { streak = Math.min(gaps.length, streak + 1); review(); });
    on($("[data-wrong]", panels[1]), "click", () => { streak = 0; review(); });

    // Stop 3: the label that changed
    const ren = $("[data-ren]", panels[2]), renBtn = $("[data-ren-btn]", ren);
    function rename() { ren.classList.remove("is-play"); void ren.offsetWidth; ren.classList.add("is-play"); }
    renBtn.hidden = false; on(renBtn, "click", rename);

    // Stop 4: cutting the internet, the lesson stays
    const net = $("[data-net-btn]", panels[3]), netText = $("[data-net-t]", panels[3]), netIcon = $("[data-net-i]", panels[3]), offIcon = netIcon.innerHTML;
    const setNet = (yes: boolean) => { net.setAttribute("aria-checked", String(yes)); netText.textContent = yes ? say("متصل", "On") : say("مقطوع، والدرس مفتوح", "Off, and the lesson stays open"); netIcon.innerHTML = yes ? '<path d="M8.500 15.500a5 5 0 0 1 7 0M5.500 12.300a9.200 9.200 0 0 1 13 0M3 9a13 13 0 0 1 18 0M12 19v.1"/>' : offIcon; };
    net.hidden = false; setNet(true); on(net, "click", () => setNet(net.getAttribute("aria-checked") !== "true"));

    // Stop 5: the recorded checks, counted again
    const runBox = $("[data-run]", panels[4]), runBtn = $("[data-run-btn]", runBox), rows = $$(".mr-run", runBox);
    let turnNo = 0;
    function run() {
      const mine = ++turnNo;
      let wait = 250;
      rows.forEach((r) => {
        const tiles = $$("i", r), n = $("[data-n]", r);
        if (calm.matches) { tiles.forEach((x) => x.classList.add("on")); n.textContent = String(tiles.length); return; }
        tiles.forEach((x) => x.classList.remove("on")); n.textContent = "0";
        tiles.forEach((x, k) => later(() => { if (mine !== turnNo) return; x.classList.add("on"); n.textContent = String(k + 1); }, (wait += tiles.length > 10 ? 45 : 90)));
      });
    }
    runBtn.hidden = false; on(runBtn, "click", run);
  }

  /* 5. Lights turn green one after the other */
  function checks() {
    const box = $("[data-chk]"), parts = [0, 1, 2].map((i) => [$(`[data-light="${i}"]`, box), $(`[data-res="${i}"]`, box)]);
    if (calm.matches || !("IntersectionObserver" in window)) return;
    parts.flat().forEach((x) => x.classList.remove("is-go"));
    seen($(".mr-res", box), () => parts.forEach((p, i) => later(() => p.forEach((x) => x.classList.add("is-go")), 500 + i * 650)), 0.5);
  }
}
