// Project archive as an interactive React island (JavaScript + Motion).
// Rendered on the server by Astro (full HTML without JS), hydrated when it
// comes into view. Files stick with CSS (native scroll); Motion links each
// file to the scroll: the arriving file lands flat from a slight tilt and its
// paper slides out, the files underneath step back. Tabs jump to their file.
// Reduced motion: no transforms, the stack stays static.
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, useMotionValue, useSpring } from "motion/react";
import { iconSvg } from "../../lib/icons";
const Ic = ({ n, s = 18, d }) => <span className="ic" aria-hidden="true" dangerouslySetInnerHTML={{ __html: iconSvg(n, s, d ? "icon-dir" : "") }} />;

function FileCard({ f, i, n, progress, reduce, rtl, labels, onTab }) {
  const ref = useRef(null);
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start end", "start 30%"] });
  const tilt = (i % 2 ? 1.8 : -1.8) * (rtl ? -1 : 1);
  const back = 1 - (n - 1 - i) * 0.035;
  const scale = useTransform(progress, [i / n, 1], [1, back]);
  const rotate = useTransform(enter, [0, 1], [i === 0 ? 0 : tilt, 0]);
  // Depth: the arriving file lies back and stands up as it lands; on a fine pointer it tilts toward the cursor.
  const lean = useTransform(enter, [0, 1], [i === 0 ? 0 : 14, 0]);
  const px = useMotionValue(0), py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 180, damping: 18 }), sy = useSpring(py, { stiffness: 180, damping: 18 });
  const rotateX = useTransform([lean, sy], ([a, b]) => a - b * 7);
  const rotateY = useTransform(sx, (v) => v * 9);
  const fine = typeof window !== "undefined" && matchMedia("(hover: hover) and (pointer: fine)").matches;
  const onMove = (e) => {
    if (reduce || !fine) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5); py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { px.set(0); py.set(0); };
  const sheetY = useTransform(enter, [0.15, 1], [i === 0 ? "0%" : "32%", "0%"]);
  const num = String(i + 1).padStart(2, "0");

  return (
    <li ref={ref} className="arc-item" style={{ "--i": i }} data-tone={f.tone} id={`file-item-${f.slug}`}>
      <motion.article
        className="file"
        aria-labelledby={`file-${f.slug}`}
        style={reduce ? undefined : { scale, rotate, rotateX, rotateY, transformPerspective: 1400 }}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        whileHover={reduce ? undefined : { y: -8 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
      >
        <div className="file-back" aria-hidden="true">
          <button type="button" className="file-tab" tabIndex={-1} onClick={() => onTab(i)}>
            <b dir="ltr">{num}</b>
            <span>{f.title}</span>
          </button>
        </div>
        <motion.figure className={`file-sheet file-sheet-${f.kind}`} style={reduce ? undefined : { y: sheetY, z: 36 }}>
          <svg className="file-clip" viewBox="0 0 24 56" aria-hidden="true" focusable="false">
            <path d="M7 14V8a5 5 0 0 1 10 0v38a7 7 0 0 1-14 0V16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
          <img src={f.img} alt={f.alt} width={f.w} height={f.h} loading="lazy" decoding="async" />
        </motion.figure>
        <div className="file-front">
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
                  {labels.live}<Ic n="external" s={17} /><span className="sr-only">{labels.newTab}</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </motion.article>
    </li>
  );
}

export default function ArchiveStack({ files, labels, rtl }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const onTab = (i) => {
    const el = ref.current?.children?.[i];
    if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };
  return (
    <ol ref={ref} className="arc" role="list" style={{ "--n": files.length }}>
      {files.map((f, i) => (
        <FileCard key={f.slug} f={f} i={i} n={files.length} progress={scrollYProgress} reduce={reduce} rtl={rtl} labels={labels} onTab={onTab} />
      ))}
    </ol>
  );
}
