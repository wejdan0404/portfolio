// Home glimpse: one project at a time, one real screen inside one shared phone mockup.
// The visitor scrolls and the file in front changes by itself (down and back up); nothing to press.
// Scroll is never captured: the stage is `position: sticky` inside a tall track, so the page scrolls
// natively and the active file is simply read from the scroll position.
// No JS / reduced motion: the server HTML is a plain list, one project per row, with no pinning.
// Motion styles attach only after mount (`live`), so hydration stays clean.
import { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent, useReducedMotion } from "motion/react";
import { iconSvg } from "../../lib/icons";

const Ic = ({ n, s = 18, d }) => <span className="ic" aria-hidden="true" dangerouslySetInnerHTML={{ __html: iconSvg(n, s, d ? "icon-dir" : "") }} />;
const rel = (i, active) => (i < active ? -1 : i - active > 1 ? 2 : i - active);

export default function Glimpse({ files, labels, rtl }) {
  const trackRef = useRef(null);
  const reduce = useReducedMotion();
  const [live, setLive] = useState(false);
  const [active, setActive] = useState(0);
  const n = files.length;
  useEffect(() => { setLive(!reduce); }, [reduce]);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (!live) return;
    setActive(Math.min(n - 1, Math.max(0, Math.floor(v * n))));
  });
  const jump = (i) => {
    const el = trackRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const run = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / n) * run, behavior: reduce ? "auto" : "smooth" });
  };
  const status = labels.status.replace("{i}", String(active + 1)).replace("{n}", String(n)).replace("{title}", files[active].title);

  return (
    <div ref={trackRef} className="gl" data-live={live || undefined} style={{ "--n": n }}>
      <div className="gl-stage">
        <ol className="gl-list" role="list">
          {files.map((f, i) => {
            const r = rel(i, active);
            const hidden = live && r !== 0;
            return (
              <li
                key={f.slug}
                className="gl-item"
                data-tone={f.tone}
                data-rel={live ? r : undefined}
                style={{ "--w": f.w, "--h": f.h }}
                {...(hidden ? { inert: "", "aria-hidden": "true" } : {})}
              >
                <div className="gl-copy">
                  <p className="gl-cat">{f.cat}</p>
                  <h3 className="gl-title" id={`gl-${f.slug}`}>{f.title}</h3>
                  <p className="gl-role">{f.role}</p>
                  {f.href ? (
                    <a className="gl-more" href={f.href} aria-describedby={`gl-${f.slug}`}>
                      {labels.more}<Ic n="arrow" d />
                    </a>
                  ) : null}
                </div>
                <div className="gl-visual" aria-hidden={undefined}>
                  <span className="gl-sheet gl-sheet-b" aria-hidden="true" />
                  <span className="gl-sheet gl-sheet-a" aria-hidden="true"><b dir="ltr">{String(i + 1).padStart(2, "0")}</b>{f.title}</span>
                  <figure className="gl-phone">
                    <img src={f.shots[0].img} alt={f.shots[0].alt} width={f.w} height={f.h} loading="lazy" decoding="async" />
                  </figure>
                </div>
              </li>
            );
          })}
        </ol>
        <nav className="gl-nav" aria-label={labels.nav}>
          <ol role="list">
            {files.map((f, i) => (
              <li key={f.slug}>
                <button type="button" onClick={() => jump(i)} aria-current={i === active ? "true" : undefined}>
                  <b dir="ltr">{String(i + 1).padStart(2, "0")}</b>{f.title}
                </button>
              </li>
            ))}
          </ol>
        </nav>
        <p className="sr-only" aria-live="polite">{live ? status : ""}</p>
      </div>
    </div>
  );
}
