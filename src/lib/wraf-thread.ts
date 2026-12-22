// Geometry of the WRAF process thread. Every shape is drawn on a right-to-left canvas
// (1440 units wide on desktop, 390 on a phone); English mirrors the whole drawing in CSS.
// `from`/`to` are the canvas heights between which a stroke draws itself while the page scrolls.
export type Pt = [number, number];
export interface Stroke { d: string; tone: "violet" | "sky" | "band"; w: number; from: number; to: number; dotted?: boolean }
export interface Dot { x: number; y: number; r: number; group: boolean; at: number }
export interface Knot { steps: { d: string; cut: string }[]; straight: string; from: number; to: number }
export interface Canvas { w: number; h: number; strokes: Stroke[]; dots: Dot[]; knots: Knot[]; band: [number, number] }

const n = (v: number) => Number(v.toFixed(1));

/** Smooth line through points (Catmull-Rom to Bézier). */
export function curve(p: Pt[]): string {
  let d = `M${n(p[0][0])} ${n(p[0][1])}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(i - 1, 0)], b = p[i], c = p[i + 1], e = p[Math.min(i + 2, p.length - 1)];
    d += `C${n(b[0] + (c[0] - a[0]) / 6)} ${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (e[0] - b[0]) / 6)} ${n(c[1] - (e[1] - b[1]) / 6)} ${n(c[0])} ${n(c[1])}`;
  }
  return d;
}

/** A tangle: the thread enters one side of a circle, loops, and leaves the other side. */
function tangle(cx: number, cy: number, r: number, loops: number, seed: number, vertical: boolean): Pt[] {
  const count = Math.floor(26 * loops + 24), out: Pt[] = [];
  for (let i = 0; i <= count; i++) {
    const t = i / count, env = Math.sin(Math.PI * t) ** 0.7, a = 2 * Math.PI * loops * t + Math.PI / 2;
    const turn = seed + 2.1 * Math.PI * t * (loops <= 3 ? 1 : 1.35);
    const u = Math.cos(a) * 0.98, v = Math.sin(a) * (0.62 + 0.14 * Math.sin(3 * a * 0.31 + seed));
    const x = r * 1.15 * (1 - 2 * t) * (0.55 + 0.45 * Math.abs(1 - 2 * t)) + env * r * 0.86 * (u * Math.cos(turn) - v * Math.sin(turn));
    const y = env * r * 0.86 * (u * Math.sin(turn) + v * Math.cos(turn));
    out.push(vertical ? [cx + y, cy - x] : [cx + x, cy + y]);
  }
  return out;
}
function knot(p: Pt[], from: number, to: number): Knot {
  const steps: Knot["steps"] = [], k = 5;
  for (let i = 0; i < p.length - 1; i += k) {
    const over = i > 0 && i < p.length - k - 1;
    steps.push({ d: curve(p.slice(Math.max(i - 1, 0), i + k + 2)), cut: over ? curve(p.slice(i, i + k + 1)) : "" });
  }
  return { steps, straight: curve([p[0], p[p.length - 1]]), from, to };
}

/** The 24 people: 4 from the focus group (indexes in `fg`), 20 from the survey. */
function people(x0: number, dx: number, shift: number, y0: number, dy: number, jx: number, jy: number, fg: number[], rs: [number, number]): Dot[] {
  return Array.from({ length: 24 }, (_, i) => {
    const c = i % 8, r = Math.floor(i / 8), g = fg.includes(i);
    // fixed scatter, so the drawing is the same on every build
    const a = Math.sin(i * 12.9898 + 4.1) * 43758.5453, b = Math.sin(i * 78.233 + 1.7) * 12543.853;
    const rx = (a - Math.floor(a)) * 2 - 1, ry = (b - Math.floor(b)) * 2 - 1;
    const y = n(y0 + r * dy + ry * jy);
    return { x: n(x0 + c * dx + (r % 2) * shift + rx * jx), y, r: g ? rs[0] : rs[1], group: g, at: y };
  });
}
function strands(dots: Dot[], end: Pt, half: number, drop: number, pull: number, spread: number, ws: [number, number]): Stroke[] {
  return dots.map((p) => {
    const k = (p.x - end[0]) / half;
    return { d: `M${p.x} ${p.y}C${n(p.x + k * 20)} ${n(p.y + drop)} ${n(end[0] + k * spread)} ${end[1] - pull} ${end[0]} ${end[1]}`, tone: p.group ? "violet" : "sky", w: p.group ? ws[0] : ws[1], from: p.y, to: end[1] } satisfies Stroke;
  });
}
const S = (d: string, tone: Stroke["tone"], w: number, from: number, to: number, dotted = false): Stroke => ({ d, tone, w, from, to, dotted });

const SEEDS = [1.1, 2.2, 0.6, 1.9];

/* ---------- desktop ---------- */
export const D = { ideas: [[1160, 1180], [790, 1240], [400, 1180]] as Pt[], y3: 1650, b0: 2560, b1: 3300, knotX: [1170, 865, 565, 265], knotY: 2990, phoneY: 3630, phoneW: 236, phoneH: 498, tileY: 4370, tileH: 287, end: 4807 };
export function desktop(): Canvas {
  const dots = people(150, 66, 24, 350, 70, 15, 14, [3, 9, 14, 20], [13, 10]);
  const { y3: Y, b0, b1, knotX: X, knotY: ky, phoneY: py, end } = D, rail = py - 34;
  const r = [122, 84, 54, 54], loops = [8, 5, 3, 3], span: Pt[] = [[2985, 3070], [3090, 3140], [3160, 3195], [3215, 3250]];
  const pts = X.map((x, i) => tangle(x, ky, r[i], loops[i], SEEDS[i], false));
  const strokes: Stroke[] = [
    ...strands(dots, [430, 900], 270, 190, 190, 70, [2.6, 2]),
    S("M430 890C432 960 520 985 620 1010", "violet", 5, 880, 1010),
    S("M620 1010C760 1060 1160 1030 1160 1180C1160 1330 1180 1420 1180 1560", "violet", 4, 1010, 1560),
    S("M620 1010C700 1050 790 1100 790 1240C790 1440 1120 1400 1180 1560", "violet", 4, 1010, 1560),
    S("M620 1010C560 1050 400 1060 400 1180C400 1500 1090 1390 1180 1560", "violet", 4, 1010, 1560),
    S(`M1180 1560C1180 1600 1360 1590 1374 1720C1392 1960 1240 ${Y + 500} 870 ${Y + 500}`, "violet", 5, 1560, Y + 490, true),
    S(`M700 ${Y + 500}C670 ${Y + 500} 640 ${Y + 470} 600 ${Y + 470}`, "violet", 3, Y + 490, Y + 530),
    S(`M410 ${Y + 440}C380 ${Y + 440} 360 ${Y + 410} 320 ${Y + 410}`, "violet", 5, Y + 530, Y + 570),
    S(`M90 ${Y + 400}C20 ${Y + 420} 10 ${Y + 790} 180 ${Y + 800}C520 ${Y + 812} 1290 ${Y + 730} 1300 ${b0}`, "violet", 7, Y + 570, b0),
    S(`M1300 ${b0}C1306 ${b0 + 70} 1392 ${b0 + 130} 1392 ${b0 + 290}C1392 ${ky - 30} 1372 ${ky} ${n(pts[0][0][0])} ${n(pts[0][0][1])}`, "band", 6, b0, 2985),
  ];
  for (let i = 1; i < 4; i++) {
    const a = pts[i - 1][pts[i - 1].length - 1], b = pts[i][0];
    strokes.push(S(curve([a, [(a[0] + b[0]) / 2, ky + (i % 2 ? -10 : 10)], b]), "band", 5, span[i - 1][1], span[i][0]));
  }
  const last = pts[3][pts[3].length - 1];
  strokes.push(
    S(`M${n(last[0])} ${n(last[1])}C110 ${ky} 62 ${ky + 60} 62 ${ky + 190}L62 ${b1}`, "band", 5, 3250, b1 + 20),
    S(`M62 ${b1}L62 ${rail - 120}C62 ${rail - 20} 110 ${rail} 190 ${rail}L1290 ${rail}C1372 ${rail} 1384 ${rail + 60} 1384 ${rail + 150}`, "violet", 6, b1 + 20, rail + 20),
    ...X.map((x, i) => S(`M${x} ${rail}L${x} ${py + 6}`, "violet", 6, rail - 40 + (3 - i) * 14, rail + 10 + (3 - i) * 14)),
    S(`M1384 ${rail + 150}L1384 ${end - 10}C1384 ${end + 70} 1320 ${end + 88} 1220 ${end + 88}L560 ${end + 88}`, "violet", 6, rail + 150, end + 88),
  );
  return { w: 1440, h: 5040, strokes, dots, band: [b0, b1], knots: pts.map((p, i) => knot(p, span[i][0], span[i][1])) };
}

/* ---------- phone ---------- */
const y1 = 272, y2 = 1152, y3 = 1900, rowY = y3 + 196, sliderY = rowY + 566, mb0 = sliderY + 140, mb1 = mb0 + 1000;
const mr1 = mb1 + 292, mph = 317, mr2 = mr1 + mph + 140, ask = mr2 + mph + 130, mend = ask + 700;
export const M = { y1, y2, y3, rowY, sliderY, b0: mb0, b1: mb1, knotX: 300, knotY: [mb0 + 330, mb0 + 490, mb0 + 620, mb0 + 740], ideas: [[290, y2 + 130], [100, y2 + 246], [250, y2 + 362]] as Pt[], phoneX: [283, 107], phoneY: [mr1, mr2], phoneW: 150, phoneH: mph, ask, end: mend };
export function phone(): Canvas {
  const dots = people(36, 43, 14, y1 + 150, 44, 7, 8, [2, 9, 15, 20], [10, 7.5]);
  const E = y1 + 470, J = y2 + 520, F = y2 - 30, b0 = mb0, b1 = mb1;
  const r = [58, 42, 28, 28], loops = [7, 4.4, 2.6, 2.6], ky = M.knotY;
  const pts = ky.map((y, i) => {
    const p = tangle(M.knotX, y, r[i], loops[i], SEEDS[i], true);
    return p[0][1] < p[p.length - 1][1] ? p : p.reverse();
  });
  const span = ky.map((y, i): Pt => [y - r[i] * 1.15, y + r[i] * 1.15]);
  const top = pts[0][0], bottom = pts[3][pts[3].length - 1];
  const side = [[384, 386, 386], [10, 10, 10], [18, 26, 40]];
  const strokes: Stroke[] = [
    ...strands(dots, [195, E], 170, 130, 130, 44, [2.2, 1.6]),
    S(`M195 ${E - 4}C195 ${y1 + 520} 40 ${y1 + 500} 30 ${y1 + 570}L30 ${y1 + 720}C30 ${y1 + 800} 60 ${y1 + 830} 195 ${F}`, "violet", 4, E, F),
    ...M.ideas.map(([x, y], k) => S(`M195 ${F}C195 ${y2} ${side[k][0]} ${y2 - 10} ${side[k][1]} ${y2 + 50}C${side[k][2]} ${y - 60} ${x} ${y - 50} ${x} ${y + 40}C${x} ${y + 130} 195 ${J - 90} 195 ${J}`, "violet", 3, F, J)),
    S(`M195 ${J}C195 ${J + 30} 379 ${J + 2} 380 ${J + 90}L380 ${y3 + 188}`, "violet", 4, J, y3 + 188, true),
    S(`M346 ${sliderY}L205 ${sliderY}`, "violet", 4, sliderY - 20, sliderY, true),
    S(`M185 ${sliderY}L46 ${sliderY}`, "violet", 3, sliderY, sliderY + 20),
    S(`M46 ${sliderY}C-4 ${sliderY} 0 ${sliderY + 96} 90 ${sliderY + 100}C200 ${sliderY + 104} 300 ${sliderY + 90} 304 ${b0}`, "violet", 6, sliderY + 20, b0),
    S(`M304 ${b0}C306 ${b0 + 30} 382 ${b0 + 20} 382 ${b0 + 90}L382 ${b0 + 190}C382 ${b0 + 250} 300 ${b0 + 226} ${n(top[0])} ${n(top[1])}`, "band", 4, b0, span[0][0]),
  ];
  for (let i = 1; i < 4; i++) {
    const a = pts[i - 1][pts[i - 1].length - 1], b = pts[i][0];
    strokes.push(S(curve([a, [(a[0] + b[0]) / 2 + (i % 2 ? 7 : -7), (a[1] + b[1]) / 2], b]), "band", 4, a[1], b[1]));
  }
  const g1 = mr1 - 24, g2 = mr2 - 24;
  strokes.push(
    S(`M${n(bottom[0])} ${n(bottom[1])}C${n(bottom[0])} ${n(bottom[1] + 60)} 12 ${n(bottom[1] - 20)} 12 ${n(bottom[1] + 90)}L12 ${b1}`, "band", 4, bottom[1], b1),
    S(`M12 ${b1}L12 ${g1 - 40}C12 ${g1 - 6} 22 ${g1} 60 ${g1}L340 ${g1}C374 ${g1} 380 ${g1 + 8} 380 ${g1 + 44}L380 ${g2 - 46}C380 ${g2 - 6} 372 ${g2} 340 ${g2}L50 ${g2}C16 ${g2} 10 ${g2 + 14} 10 ${g2 + 44}L10 ${ask + 600}C10 ${ask + 650} 40 ${ask + 650} 90 ${ask + 650}C170 ${ask + 650} 195 ${ask + 650} 195 ${mend}`, "violet", 4, b1, mend),
    ...[mr1, mr1, mr2, mr2].map((y, i) => S(`M${M.phoneX[i % 2]} ${y - 24}L${M.phoneX[i % 2]} ${y + 6}`, "violet", 4, y - 24, y + 20)),
  );
  return { w: 390, h: mend + 170, strokes, dots, band: [b0, b1], knots: pts.map((p, i) => knot(p, span[i][0], span[i][1])) };
}

/** Hand-drawn loop around one spot of a 428×926 app screen. */
export function lasso(x0: number, y0: number, x1: number, y1: number): string {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = (x1 - x0) / 2, ry = (y1 - y0) / 2;
  return curve(Array.from({ length: 21 }, (_, j): Pt => {
    const t = j / 20, a = 2 * Math.PI * t * 1.08 - 2.2;
    return [cx + rx * (1 + 0.05 * t) * Math.cos(a), cy + ry * (1 + 0.14 * t) * Math.sin(a)];
  }));
}
