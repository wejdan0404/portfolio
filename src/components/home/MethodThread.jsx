// "My method": five steps on one thread (identity guide §07, Open Thread).
// Each step carries a star, and per the guide a star marks evidence only, so
// every star points to the project where that step was applied.
// React + JavaScript (Motion). Server-rendered by Astro; once hydrated, the
// thread draws itself with the scroll and each star lights when its step
// reaches the middle of the screen. Text is never hidden: only the thread and
// the stars animate. Reduced motion: thread drawn, stars lit.
import { useRef } from "react";
import { motion, useScroll, useSpring, useInView, useReducedMotion } from "motion/react";
import { iconSvg } from "../../lib/icons";

const STAR = "M12 0C12.55 7.1 16.9 11.45 24 12C16.9 12.55 12.55 16.9 12 24C11.45 16.9 7.1 12.55 0 12C7.1 11.45 11.45 7.1 12 0Z";

function Step({ s, i, reduce, labels }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "-45% 0px -45% 0px" });
  const lit = reduce || seen;
  const side = i % 2 === 0 ? "start" : "end";
  return (
    <li ref={ref} className={`mt-step mt-${side}`} data-lit={lit ? "true" : "false"}>
      <span className="mt-node" aria-hidden="true">
        <motion.span
          className="mt-glow"
          initial={false}
          animate={{ opacity: lit ? 1 : 0, scale: lit ? 1 : 0.4 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.svg
          viewBox="0 0 24 24"
          className="mt-star"
          initial={false}
          animate={{ scale: lit ? 1 : 0.72, rotate: lit ? 0 : -45 }}
          transition={{ type: "spring", stiffness: 220, damping: 16 }}
        >
          <path d={STAR} />
        </motion.svg>
      </span>
      <div className="mt-card">
        <p className="mt-num" dir="ltr">{String(i + 1).padStart(2, "0")}</p>
        <h3 className="mt-title">{s.title}</h3>
        <p className="mt-desc">{s.desc}</p>
        <a className="mt-proof" href={s.href}>
          <span className="mt-proof-k">{labels.applied}</span><span className="sr-only">{"\u00a0"}</span>
          <span className="mt-proof-v">{s.proof}</span>
          <span aria-hidden="true" className="mt-arrow" dangerouslySetInnerHTML={{ __html: iconSvg("arrow", 18, "icon-dir") }} />
        </a>
      </div>
    </li>
  );
}

export default function MethodThread({ steps, labels }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const draw = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <div className="mt" ref={ref}>
      <svg className="mt-thread" viewBox="0 0 60 1000" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path className="mt-thread-base" d="M30 0 C 52 100, 8 200, 30 300 S 52 500, 30 600 S 8 800, 30 1000" />
        <motion.path
          className="mt-thread-ink"
          d="M30 0 C 52 100, 8 200, 30 300 S 52 500, 30 600 S 8 800, 30 1000"
          style={{ pathLength: reduce ? 1 : draw }}
        />
      </svg>
      <ol className="mt-list" role="list">
        {steps.map((s, i) => <Step key={s.title} s={s} i={i} reduce={reduce} labels={labels} />)}
      </ol>
    </div>
  );
}
