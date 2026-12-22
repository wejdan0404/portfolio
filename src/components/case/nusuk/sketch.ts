// One simplified sketch of the Nusuk home page as audited in 2024. Every station of the case shows this same page.
// It is a drawing, not a capture. Wide = 676 × 568 units, small (phones) = 372 × 450.
export type Lang = "ar" | "en";
export const WIDE = { w: 676, h: 568 }, SMALL = { w: 372, h: 450 };
const INK = "#0e121c", VIO = "#6172b5", IRIS = "#7587cf", SKY = "#bedaf7", SKY2 = "#9bc4ee", SIDE = "#8d99bd";
const P0 = "#eef1f6", P1 = "#dfe4ec", P2 = "#c9d0db";
const T = {
  book: { ar: "الحجز", en: "Book" }, link: { ar: "الخدمات", en: "Services" }, btn: { ar: "زر", en: "btn" }, alt: { ar: "وصف الصورة", en: "Image described" },
};

/** Draws the page. `fixed` applies the recommendations. English mirrors the Arabic layout. */
export function sketch(lang: Lang, fixed: boolean, small = false): string {
  const { w: W, h: H } = small ? SMALL : WIDE;
  const k = small ? 0.58 : 0.9, m = 26 * k, R = W - m, L = m, h = small ? 440 : 558;
  const r1 = (n: number) => +n.toFixed(1);
  const X = (x: number, w = 0) => r1(lang === "en" ? W - x - w : x);
  const box = (x: number, y: number, w: number, hh: number, fill: string, r: number, extra = "") =>
    `<rect x="${X(x, w)}" y="${r1(y)}" width="${r1(w)}" height="${r1(hh)}" rx="${r1(Math.min(r, hh / 2))}" fill="${fill}"${extra}/>`;
  const slab = (x: number, y: number, w: number, hh: number, r: number, d: number, top: string, side: string, extra = "") =>
    box(x, y + d, w, hh, side, r) + box(x, y, w, hh, top, r, extra);
  const text = (x: number, y: number, s: string, size: number, fill: string) =>
    `<text x="${X(x)}" y="${r1(y)}" text-anchor="middle" font-size="${r1(size)}" font-weight="600" fill="${fill}">${s}</text>`;
  const tag = (x: number, y: number, n: number, s: number) =>
    slab(x, y, s, s - 3, 5, 3, [VIO, SKY2, SKY][n - 1], ["#3d4877", "#5e93d6", "#7faae3"][n - 1]) + text(x + s / 2, y + s * 0.62, String(n), s * 0.62, n === 1 ? "#fff" : INK);
  const down = (cx: number, cy: number, s: number) => {
    const c = X(cx);
    return `<path d="M${c} ${r1(cy - s)}v${r1(2 * s)}M${r1(c - s * 0.85)} ${r1(cy + s * 0.15)}l${r1(s * 0.85)} ${r1(s * 0.85)} ${r1(s * 0.85)} ${r1(-s * 0.85)}" stroke="#fff" stroke-width="${small ? 1.8 : 2.2}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  };
  let o = slab(1, 1, W - 2, h, small ? 18 : 22, small ? 8 : 9, "#fff", SIDE, ` stroke="#cfd8e8" stroke-width="1.5"`);
  // navigation
  o += `<circle cx="${X(R - 15 * k)}" cy="${r1(44 * k)}" r="${r1(15 * k)}" fill="${P2}"/>`;
  const iw = (W - 2 * m - 44 * k) / 6;
  for (let i = 0; i < 6; i++) o += slab(R - 44 * k - iw * (i + 1) + iw * 0.16, 34 * k, iw * 0.68, 17 * k, 7 * k, 4 * k, P1, P2);
  // hero: picture, words, booking
  const hy = 84 * k, cw = small ? 128 : 330 * k, hh = small ? 142 : 206 * k, wx = L + cw + 24 * k, ww = R - wx;
  o += slab(L, hy, cw, hh, 16 * k, 6 * k, P0, P2);
  const mx = (f: number) => X(L + 18 * k + cw * f), my = (f: number) => r1(hy + hh - 16 * k - hh * f);
  o += `<path d="M${mx(0)} ${my(0)}L${mx(0.26)} ${my(0.42)} ${mx(0.46)} ${my(0.18)} ${mx(0.62)} ${my(0.38)} ${mx(0.86)} ${my(0)}z" fill="${P1}"/>`;
  if (fixed) {
    const aw = small ? 104 : cw * 0.62, ah = small ? 24 : 30 * k, ax = L + (cw - aw) / 2, ay = hy + hh * 0.46 - ah / 2;
    o += slab(ax, ay, aw, ah, 9 * k, 4, INK, VIO) + text(ax + aw / 2, ay + ah / 2 + 4.5, T.alt[lang], small ? 11.5 : 14, "#fff");
  }
  o += box(wx + ww * 0.12, hy + 6 * k, ww * 0.88 - (fixed ? (small ? 20 : 27) : 0), 22 * k, P2, 8 * k);
  if (fixed) o += tag(R - (small ? 15 : 20), hy + 5 * k, 1, small ? 15 : 20);
  o += box(R - ww * 0.86, hy + 48 * k, ww * 0.86, 10 * k, P1, 5 * k) + box(R - ww * 0.62, hy + 69 * k, ww * 0.62, 10 * k, P1, 5 * k);
  const gy = hy + hh - (small ? 52 : 76 * k), gw = small ? 92 : 150 * k, gh = small ? 36 : 50 * k;
  o += slab(R - gw, gy, gw, gh, gh / 2, 6 * k, fixed ? "#8c714e" : "#b49164", fixed ? "#6b5538" : "#86693f") + text(R - gw / 2, gy + gh / 2 + 5, T.book[lang], small ? 15.5 : 17, "#fff");
  if (small) {
    o += text(wx + 32, gy + 23, T.link[lang], 12.5, "#6b4f2c") + box(L + 10, hy + hh - 34, 34, 22, INK, 5) + down(L + 27, hy + hh - 23, 5);
  } else {
    const lx = R - gw - 112 * k;
    if (fixed) o += slab(lx - 4 * k, gy + 4 * k, 100 * k, 40 * k, 10 * k, 4 * k, P0, P2);
    o += text(lx + 46 * k, gy + 28 * k, T.link[lang], 14, "#6b4f2c") + box(wx, gy + 6 * k, 64 * k, 36 * k, INK, 8 * k) + down(wx + 32 * k, gy + 24 * k, 7);
  }
  // thirty buttons
  const by = hy + hh + 26 * k, cols = small ? 10 : 15, rows = 30 / cols, pg = (W - 2 * m) / cols, tw = pg - 6 * k, th = small ? 25 : 36 * k, rp = th + (small ? 9 : 14 * k);
  for (let i = 0; i < 30; i++) {
    const bx = R - (i % cols) * pg - tw, yy = by + Math.floor(i / cols) * rp;
    o += slab(bx, yy, tw, th, 9 * k, 5 * k, fixed ? "#fff" : "#323849", fixed ? SIDE : INK, fixed ? ` stroke="${P1}"` : "");
    o += fixed ? box(bx + tw * 0.22, yy + th / 2 - 2.5, tw * 0.56, 5, IRIS, 3) : text(bx + tw / 2, yy + th / 2 + 4, T.btn[lang], small ? 11 : 12, "#fff");
  }
  // section heading and twelve cards: with the page title, fourteen headings
  const sy = by + rows * rp + 14 * k, sw = W * 0.36, ts = small ? 15 : 20;
  o += box(R - sw - (fixed ? ts + 7 : 0), sy, sw, 16 * k, P2, 7 * k);
  if (fixed) o += tag(R - ts, sy - 3 * k, 2, ts);
  const mc = small ? 4 : 6, mr = 12 / mc, mg = 10 * k, mw = (W - 2 * m - mg * (mc - 1)) / mc, cy = sy + 34 * k, mh = (h - 20 * k - cy - mg * (mr - 1)) / mr - 5 * k;
  for (let i = 0; i < 12; i++) {
    const bx = R - ((i % mc) + 1) * mw - (i % mc) * mg, yy = cy + Math.floor(i / mc) * (mh + mg + 4 * k), t0 = fixed ? ts + 6 : 8 * k;
    o += slab(bx, yy, mw, mh, 9 * k, 4 * k, P0, P2) + box(bx + 10 * k, yy + mh * 0.3, mw - t0 - 12 * k, 8 * k, P2, 4 * k) + box(bx + mw * 0.42, yy + mh * 0.62, mw * 0.58 - 10 * k, 6 * k, P1, 3 * k);
    if (fixed) o += tag(bx + mw - ts - 3, yy + 4 * k, 3, ts * 0.9);
  }
  return o;
}

/** The two-tone focus ring, around a box in the sketch's own units. */
export function focusRing(lang: Lang, x: number, y: number, w: number, h: number, r: number, small = false, s = 4): string {
  const W = small ? SMALL.w : WIDE.w, at = `x="${lang === "en" ? W - x - w : x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none"`;
  return `<rect ${at} stroke="${SKY}" stroke-width="${s + 12}" opacity=".35"/><rect ${at} stroke="${INK}" stroke-width="${s + 5}"/><rect ${at} stroke="${SKY}" stroke-width="${s}"/>`;
}

/** What is heard, as a waveform: silence, one word, separate letters, or a sentence. */
export function wave(kind: "none" | "one" | "spell" | "full", n = 17): string {
  let o = "";
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const a = { none: 0.05, one: 0.72 * Math.exp(-(((t - 0.5) / 0.08) ** 2)) + 0.05, full: 0.2 + 0.6 * Math.abs(Math.sin(i * 0.9) * Math.sin(i * 0.31 + 1)), spell: i % 5 === 2 ? 0.62 : 0.05 }[kind];
    const h = Math.max(2.4, 30 * a);
    o += `<rect x="${i * 6}" y="${(15 - h / 2).toFixed(1)}" width="3" height="${h.toFixed(1)}" rx="1.5"/>`;
  }
  return `<svg class="nk-wave" viewBox="0 0 ${n * 6 - 3} 30" aria-hidden="true" focusable="false">${o}</svg>`;
}
