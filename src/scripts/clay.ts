/* Shared shapes for the site's 3D scenes: soft, rounded "clay" in the identity colours. */
import { ExtrudeGeometry, Shape, Vector2, type BufferGeometry } from "three";
export function slab(w: number, h: number, r: number, d: number, bevel = 0.06): BufferGeometry {
  const s = new Shape(), x = -w / 2 + bevel, y = -h / 2 + bevel, W = w - bevel * 2, H = h - bevel * 2, R = Math.min(r, W / 2, H / 2);
  // Corner points only: a repeated point where a line meets an arc makes the bevel bulge.
  const n = Math.round(Math.min(34, 8 + R * 26)), pts: Vector2[] = []; [[x + W - R, y + R, -0.5], [x + W - R, y + H - R, 0], [x + R, y + H - R, 0.5], [x + R, y + R, 1]].forEach(([cx, cy, a]) => { for (let k = 0; k <= n; k++) { const t = (a + k / (2 * n)) * Math.PI, q = new Vector2(cx + Math.cos(t) * R, cy + Math.sin(t) * R); if (!pts.length || pts[pts.length - 1].distanceTo(q) > 0.002) pts.push(q); } });
  if (pts[0].distanceTo(pts[pts.length - 1]) < 0.002) pts.pop();
  s.setFromPoints(pts);
  const g = new ExtrudeGeometry(s, { depth: Math.max(0.01, d - bevel * 2), bevelThickness: bevel, bevelSize: bevel, bevelSegments: 5, curveSegments: 14 });
  g.translate(0, 0, -d / 2 + bevel); return g;
}
export function starShape(R: number): BufferGeometry {
  const s = new Shape(), k = 0.16 * R;
  s.moveTo(0, R); s.quadraticCurveTo(k, k, R, 0); s.quadraticCurveTo(k, -k, 0, -R); s.quadraticCurveTo(-k, -k, -R, 0); s.quadraticCurveTo(-k, k, 0, R);
  const g = new ExtrudeGeometry(s, { depth: R * 0.2, bevelThickness: R * 0.16, bevelSize: R * 0.1, bevelSegments: 5, curveSegments: 18 });
  g.translate(0, 0, -R * 0.1); return g;
}
export function bubble(w: number, h: number): BufferGeometry {
  const s = new Shape(), x = -w / 2, y = -h / 2, r = h * 0.36;
  s.moveTo(x + r, y); s.lineTo(x + w * 0.24, y); s.lineTo(x + w * 0.16, y - h * 0.26); s.lineTo(x + w * 0.44, y); s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new ExtrudeGeometry(s, { depth: 0.18, bevelThickness: 0.07, bevelSize: 0.07, bevelSegments: 5, curveSegments: 14 });
  g.translate(0, 0, -0.09); return g;
}
export function arrow(k: number): BufferGeometry {
  const s = new Shape(); s.moveTo(0, 0); s.lineTo(0.3 * k, -1 * k); s.lineTo(0.5 * k, -0.6 * k); s.lineTo(0.94 * k, -0.56 * k); s.closePath();
  const g = new ExtrudeGeometry(s, { depth: 0.14, bevelThickness: 0.07, bevelSize: 0.08, bevelSegments: 5, curveSegments: 8 });
  return g;
}

export function check(k: number): BufferGeometry {
  const s = new Shape(), w = 0.17 * k; s.moveTo(-0.5 * k, 0.02 * k); s.lineTo(-0.5 * k + w, 0.02 * k + w); s.lineTo(-0.12 * k, -0.17 * k); s.lineTo(0.36 * k, 0.42 * k); s.lineTo(0.36 * k + w, 0.42 * k - w * 0.9); s.lineTo(-0.12 * k, -0.46 * k); s.closePath();
  const g = new ExtrudeGeometry(s, { depth: 0.1 * k, bevelThickness: 0.06 * k, bevelSize: 0.05 * k, bevelSegments: 4 }); return g;
}
