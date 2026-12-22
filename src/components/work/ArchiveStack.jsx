// Project archive as an interactive React island (JavaScript + Motion).
// Each project is a real folder: a back with its tab, three screens kept INSIDE
// as papers, and the front pocket carrying the brief. As a file lands, it stands
// up from a slight lean and its papers rise out of the pocket one after another.
// On a fine pointer the folder opens: the pocket tips forward, the papers lift
// evenly, and the whole file tilts toward the cursor. Papers never leave the folder.
// `flat` (work page): the files sit one after another with natural scrolling, no sticky stacking.
// Reduced motion: no transforms; the papers rest in their row, fully visible.
// Scroll-linked styles are attached only after mount (`live`), so the server HTML is the
// finished, static layout: right for no-JS and reduced motion, and hydration stays clean.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion, useMotionValue, useSpring } from "motion/react";
import { iconSvg } from "../../lib/icons";

const Ic = ({ n, s = 18, d }) => <span className="ic" aria-hidden="true" dangerouslySetInnerHTML={{ __html: iconSvg(n, s, d ? "icon-dir" : "") }} />;
// Rendered width of a paper (see --pw in archive.css), so phones get the small copy of each screenshot.
const SIZES = { phone: "(max-width: 720px) calc((100vw - 48px) * .28), 200px", browser: "(max-width: 720px) calc((100vw - 48px) * .29), 360px" };
const SPRING = { type: "spring", stiffness: 240, damping: 22 };

function Paper({ shot, k, enter, open, reduce, live, rtl, kind, dx }) {
  const side = rtl ? -1 : 1;
  // An even row: same size, same gap, the same top line; only a slight, symmetric lean.
  const rest = [-1.5, 0, 1.5][k] * side;
  // Arrival: the three screens rise out of the pocket as one stack (the middle on top),
  // then grow and spread into their places in the row.
  const rise = useTransform(enter, [0.02, 0.42], ["80%", "0%"]);
  const spread = useTransform(enter, [0.42, 0.86], [0, 1]);
  const x = useTransform(spread, (v) => (1 - v) * dx);
  const scale = useTransform(spread, [0, 1], [0.86, 1]);
  const turn = useTransform(spread, [0, 1], [[-5, 0, 5][k] * side, 0]);
  const lift = 14;
  return (
    <motion.div className={`paper-slot paper-slot-${k}`} style={live ? { y: rise, x, scale, rotate: turn } : undefined}>
      <motion.figure
        className={`paper paper-${kind}`}
        initial={false}
        animate={reduce ? { rotate: rest } : { rotate: open ? rest * 2 : rest, y: open ? -lift : 0, x: open ? (k - 1) * 10 * side : 0 }}
        transition={SPRING}
      >
        {k === 1 ? (
          <svg className="paper-clip" viewBox="0 0 24 56" aria-hidden="true" focusable="false">
            <path d="M7 14V8a5 5 0 0 1 10 0v38a7 7 0 0 1-14 0V16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        ) : null}
        <img src={shot.img} srcSet={shot.set} sizes={shot.set ? SIZES[kind] : undefined} alt={shot.alt} width={shot.w} height={shot.h} loading="lazy" decoding="async" />
      </motion.figure>
    </motion.div>
  );
}

function FileCard({ f, i, n, progress, reduce, rtl, labels, onTab, flat }) {
  const ref = useRef(null);
  const papersRef = useRef(null);
  const [live, setLive] = useState(false);
  useEffect(() => { setLive(!reduce); }, [reduce]);
  const [open, setOpen] = useState(false);
  // Distance from each paper to the middle one, for the stacked start (layout offsets ignore transforms).
  const [dx, setDx] = useState([0, 0, 0]);
  useLayoutEffect(() => {
    const box = papersRef.current;
    if (!box) return;
    const measure = () => {
      const slots = [...box.children];
      if (slots.length < 2) return;
      const c = (el) => el.offsetLeft + el.offsetWidth / 2;
      const mid = c(slots[1]);
      setDx(slots.map((el) => mid - c(el)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start end", "start 30%"] });
  const tilt = (i % 2 ? 1.6 : -1.6) * (rtl ? -1 : 1);
  const back = 1 - (n - 1 - i) * 0.035;
  const scale = useTransform(progress, [i / n, 1], [1, back]);
  const rotate = useTransform(enter, [0, 1], [i === 0 ? 0 : tilt, 0]);
  // Depth: the arriving file lies back and stands up as it lands; on a fine pointer it tilts toward the cursor.
  const lean = useTransform(enter, [0, 1], [i === 0 ? 0 : 14, 0]);
  const px = useMotionValue(0), py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 180, damping: 18 }), sy = useSpring(py, { stiffness: 180, damping: 18 });
  const rotateX = useTransform([lean, sy], ([a, b]) => a - b * 6);
  const rotateY = useTransform(sx, (v) => v * 8);
  const fine = typeof window !== "undefined" && matchMedia("(hover: hover) and (pointer: fine)").matches;
  const onMove = (e) => {
    if (reduce || !fine) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5); py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onEnter = () => { if (fine && !reduce) setOpen(true); };
  const onLeave = () => { px.set(0); py.set(0); setOpen(false); };
  const num = String(i + 1).padStart(2, "0");

  return (
    <li ref={ref} className="arc-item" style={{ "--i": i }} data-tone={f.tone} data-open={open || undefined} id={`file-item-${f.slug}`}>
      <motion.article
        className="file"
        aria-labelledby={`file-${f.slug}`}
        style={live ? (flat ? { rotateX, rotateY, transformPerspective: 1400 } : { scale, rotate, rotateX, rotateY, transformPerspective: 1400 }) : undefined}
        onPointerEnter={onEnter}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onFocus={() => setOpen(true)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      >
        <div className="file-back" aria-hidden="true">
          <button type="button" className="file-tab" tabIndex={-1} onClick={() => onTab(i)}>
            <b dir="ltr">{num}</b>
            <span>{f.title}</span>
          </button>
        </div>
        <div ref={papersRef} className={`file-papers file-papers-${f.kind}`}>
          {f.shots.slice(0, 3).map((shot, k) => (
            <Paper key={shot.img} shot={shot} k={k} enter={enter} open={open} reduce={reduce} live={live} rtl={rtl} kind={f.kind} dx={dx[k] ?? 0} />
          ))}
        </div>
        <motion.div
          className="file-front"
          style={{ z: 18, transformOrigin: "50% 100%" }}
          initial={false}
          animate={reduce ? undefined : { rotateX: open ? -10 : 0, y: open ? 8 : 0 }}
          transition={SPRING}
        >
          <p className="file-cat">{f.cat}</p>
          <h3 id={`file-${f.slug}`} className="file-title" style={f.href ? { viewTransitionName: `title-${f.slug}` } : undefined}>
            {f.title}
          </h3>
          <p className="file-role">{f.role}</p>
          <div className="file-foot">
            <p className="file-proof"><Ic n="star" s={14} />{f.proof}</p>
            <div className="file-actions">
              {f.href ? (
                <a className="file-more" href={f.href}>
                  {labels.more}<span className="sr-only">: {f.title}</span><Ic n="arrow" d />
                </a>
              ) : null}
              {f.live ? (
                <a className={f.href ? "file-live" : "file-more"} href={f.live} target="_blank" rel="noopener">
                  {labels.live}<span className="sr-only">: {f.title}</span><Ic n="external" s={17} /><span className="sr-only">{labels.newTab}</span>
                </a>
              ) : null}
            </div>
          </div>
        </motion.div>
      </motion.article>
    </li>
  );
}

export default function ArchiveStack({ files, labels, rtl, flat: flatProp = false }) {
  const ref = useRef(null);
  // On a phone the files never stack: a stacked file covered the buttons of the one before it,
  // and its lean pushed the page 14px wider than the screen.
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(max-width: 720px)");
    const set = () => setNarrow(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  const flat = flatProp || narrow;
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const onTab = (i) => {
    const el = ref.current?.children?.[i];
    if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };
  return (
    <ol ref={ref} className={flat ? "arc arc-flat" : "arc"} role="list" style={{ "--n": files.length }}>
      {files.map((f, i) => (
        <FileCard key={f.slug} f={f} i={i} n={files.length} progress={scrollYProgress} reduce={reduce} rtl={rtl} labels={labels} onTab={onTab} flat={flat} />
      ))}
    </ol>
  );
}
