import { at, type Cam } from "../../shorts/_engine/bold/maptiler";
import { T, TOTAL_FRAMES } from "./data";

/**
 * Camera for the Taiwan-rich video (same method as japan/camera.ts): a monotone cubic through keys in
 * (x, y, log zoom), so the map keeps gliding and never stops, one calm direction per shot.
 * Check with .cache/jpcam/audit_twr.ts (every 1 s moves ≥ 12 px, no frame > 45 px).
 */
export const WORLD_PX = 512 * 2 ** 6;

export const KEYS: [number, Cam][] = [
  // 1–2 · hook: Taiwan close; out to Japan (income bars); out south-west to Myanmar (19 stamps); back to the island
  [0, at(121.1, 23.1, 1.75)],
  [T.today1, at(122.6, 25.0, 1.0)],
  [T.more1, at(126.0, 27.0, 0.55)],
  [T.x19, at(108.5, 22.0, 0.32)],
  [T.oil2 + 10, at(110.5, 22.3, 0.34)],
  [T.how2, at(120.9, 23.4, 1.25)],
  // 3–4 · 1949: the Taiwan Strait with China's coast; the retreat; the crowded island
  [T.y1949, at(119.9, 24.4, 1.15)],
  [T.flee3, at(120.4, 24.0, 1.35)],
  [T.crowd4, at(120.95, 23.3, 1.75)],
  [T.landlord4, at(121.05, 23.2, 1.95)],
  // 5–7 · land reform: the western plain; savings; shares
  [T.rent5, at(120.85, 23.35, 2.05)],
  [T.farmers5, at(120.7, 23.5, 2.25)],
  [T.fam6, at(120.95, 23.3, 2.1)],
  [T.biz7, at(121.1, 23.4, 1.85)],
  // 8–9 · US aid across the Pacific (US shown east of the date line), then back
  [T.asia8, at(123.0, 27.0, 0.42)],
  [T.usa8, at(176.0, 33.0, 0.06)],
  [T.l9 - 10, at(182.0, 32.0, 0.066)],
  [T.must9, at(121.2, 23.6, 1.3)],
  // 10–14 · export zone (zoom on Kaohsiung), workshops, products, umbrellas to the world, Myanmar
  [T.world10, at(121.6, 24.0, 0.85)],
  [T.y1966, at(120.8, 23.2, 1.5)],
  [T.kao, at(120.4, 22.75, 2.5)],
  [T.ship10, at(120.25, 22.6, 2.85)],
  [T.thousands, at(120.75, 23.5, 1.9)],
  [T.y1960, at(120.95, 23.4, 1.75)],
  [T.umbmaker, at(121.6, 24.5, 0.66)],
  [T.l14, at(120.2, 23.8, 0.85)],
  [T.label14, at(111.0, 22.0, 0.42)],
  // 15–16 · wages up; factories to China across the strait; brains instead of hands
  [T.wage15, at(120.5, 23.9, 0.8)],
  [T.move15 + 12, at(118.8, 25.0, 0.92)],
  [T.realize, at(120.9, 23.6, 1.45)],
  [T.brain16 + 20, at(121.0, 23.5, 1.7)],
  // 17–21 · ITRI and Hsinchu; Silicon Valley and Texas across the Pacific; Morris Chang; TSMC
  [T.y1973, at(121.0, 24.3, 1.95)],
  [T.itri + 15, at(121.0, 24.6, 2.15)],
  [T.l18, at(121.8, 25.3, 0.8)],
  [T.hsinchu, at(179.5, 31.0, 0.072)],
  [T.home18 + 10, at(183.0, 30.5, 0.065)],
  [T.texas, at(192.0, 30.0, 0.059)],
  [T.morris + 10, at(194.0, 30.0, 0.072)],
  [T.own20, at(128.0, 27.0, 0.42)],
  [T.others20 + 10, at(121.0, 24.4, 1.45)],
  [T.y1987, at(121.0, 24.6, 1.9)],
  [T.tsmc21 + 20, at(120.95, 24.75, 2.2)],
  // 22–25 · the industry changes: designs from everywhere; 9 in 10 chips; Asia's most valuable; past Japan
  [T.industry22, at(121.6, 24.6, 0.62)],
  [T.design22 + 10, at(122.4, 24.0, 0.42)],
  [T.apple, at(122.6, 23.8, 0.62)],
  [T.ninety, at(121.2, 24.0, 1.15)],
  [T.asia24, at(114.0, 28.0, 0.3)],
  [T.y2024, at(123.0, 26.5, 0.48)],
  [T.japan25, at(127.0, 28.5, 0.55)],
  // 26–27 · the staircase on Taiwan; umbrella to phone; slow pull back
  [T.l26 + 10, at(121.1, 23.6, 1.45)],
  [T.step26, at(121.0, 23.4, 1.8)],
  [T.all27, at(121.0, 23.5, 1.25)],
  [TOTAL_FRAMES, at(121.0, 23.7, 0.85)],
];

const KX = KEYS.map(([fr, c]) => [fr, c.x, c.y, Math.log(c.s)] as const);

/** Monotone cubic (Fritsch–Carlson) slopes for one channel. */
const slopes = (t: number[], v: number[]) => {
  const n = t.length;
  const d = t.slice(1).map((ti, i) => (v[i + 1] - v[i]) / (ti - t[i]));
  const m = new Array(n).fill(0);
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] > 0 ? 2 / (1 / d[i - 1] + 1 / d[i]) : 0;
  return m;
};
const TT = KX.map((k) => k[0]);
const CH = [1, 2, 3].map((j) => KX.map((k) => k[j]));
const M = CH.map((v) => slopes(TT, v));

const herm = (j: number, f: number) => {
  const t = TT; const v = CH[j]; const m = M[j];
  if (f <= t[0]) return v[0];
  if (f >= t[t.length - 1]) return v[v.length - 1];
  let i = 0;
  while (f > t[i + 1]) i++;
  const h = t[i + 1] - t[i]; const u = (f - t[i]) / h;
  const h00 = 2 * u ** 3 - 3 * u ** 2 + 1, h10 = u ** 3 - 2 * u ** 2 + u, h01 = -2 * u ** 3 + 3 * u ** 2, h11 = u ** 3 - u ** 2;
  return h00 * v[i] + h10 * h * m[i] + h01 * v[i + 1] + h11 * h * m[i + 1];
};

export const camAtTwr = (f: number): Cam => {
  const s = Math.exp(herm(2, f));
  // keep the camera inside what the base map can show (it stops at ±85°), or fills slide off the land
  const yMin = 1000 / s + 2, yMax = WORLD_PX - 920 / s - 2;
  const y = yMin < yMax ? Math.min(yMax, Math.max(yMin, herm(1, f))) : WORLD_PX / 2;
  // close shots of a small island leave the spline nearly still for seconds: add a slow screen-space drift
  // (±110 px, about 14 px a second) so the map never stops; it fades out on wide shots
  const close = Math.min(1, Math.max(0, (Math.log(s) - Math.log(0.3)) / Math.log(2)));
  const dx = (220 * Math.sin(f / 240) * close) / s, dy = (120 * Math.sin(f / 330 + 1) * close) / s;
  // wide Pacific shots: a small sideways drift too (about 18 px a second at most), so they never sit still
  const wx = (90 * Math.sin(f / 150 + 0.7) * (1 - close)) / s;
  return { x: herm(0, f) + dx + wx, y: y + dy, s };
};
