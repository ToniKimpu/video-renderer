import { Easing, interpolate } from "remotion";
import type { PaperKey } from "../../shorts/_engine/paper/paperCamera";
import type { WordCue } from "../../shorts/_engine/types";
import { PaperCard } from "../../shorts/_engine/paper/PaperWidgets";
import { CINZEL, NUNITO, PAPER } from "../../shorts/_engine/paper/theme";

/**
 * Shared building blocks for paper-style long-form videos (16:9): fade helpers,
 * per-chapter camera shots, chapter word lookup, and a few long-form widgets.
 * Used by WhyTheyCome (and new long-form videos going forward).
 */

export const ramp = (f: number, start: number, dur = 12, ease = Easing.out(Easing.cubic)) =>
  interpolate(f, [start, start + dur], [0, 1], { easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
export const span = (f: number, a: number, b: number, fade = 10) => Math.min(ramp(f, a, fade), 1 - ramp(f, b - fade, fade));

export type Cam = { x: number; y: number; s: number };

/** One shot per beat: glide there in `travel` frames, then keep slowly pushing in. */
export const cameraKeys = (shots: [number, Cam][], end: number, travel = 30, push = 1.08): PaperKey[] =>
  shots.flatMap(([start, cam], i) => {
    const next = i + 1 < shots.length ? shots[i + 1][0] : end;
    const k = (frame: number, c: Cam): PaperKey => ({ frame, ...c });
    if (i === 0) return [k(0, cam), k(Math.max(1, next), { ...cam, s: cam.s * push })];
    const arrive = Math.min(start + travel, next - 1);
    return [k(arrive, cam), k(Math.max(arrive + 1, next), { ...cam, s: cam.s * push })];
  });

/** World-px point at fraction `p` (0–1) of a polyline's length (matches how route lines draw on). */
export const pointAlong = (coords: number[][], project: (lng: number, lat: number) => [number, number], p: number): [number, number] => {
  const pts = coords.map(([lng, lat]) => project(lng, lat));
  const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  let d = Math.max(0, Math.min(1, p)) * seg.reduce((a, b) => a + b, 0);
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) {
      const k = seg[i] ? Math.min(1, d / seg[i]) : 0;
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
    }
    d -= seg[i];
  }
  return pts[pts.length - 1];
};

/** Blend two camera positions (zoom blended in log space, like paperCamera). */
export const mixCam = (a: Cam, b: Cam, k: number): Cam => ({
  x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, s: Math.exp(Math.log(a.s) + (Math.log(b.s) - Math.log(a.s)) * k),
});

/** A traveller walking a route: ink dot with a pulsing ring (screen px). */
export const Traveller: React.FC<{ x: number; y: number; t: number; f: number; color?: string }> = ({ x, y, t, f, color = PAPER.crimson }) => {
  if (t <= 0) return null;
  const pulse = (f % 36) / 36;
  return (
    <svg width={120} height={120} style={{ position: "absolute", left: x - 60, top: y - 60, opacity: t, overflow: "visible" }}>
      <circle cx={60} cy={60} r={14 + pulse * 34} fill="none" stroke={color} strokeWidth={4} opacity={1 - pulse} />
      <circle cx={60} cy={60} r={15} fill={color} stroke={PAPER.ink} strokeWidth={4} />
      <circle cx={60} cy={60} r={5} fill="#FBF3E2" />
    </svg>
  );
};

export type LongChapter = { n: number; title: string; words: WordCue[]; from: number; duration: number };

type Timings = { wordTimings: WordCue[]; scenes: { _totalFrames: number } };

/** Lay chapters end to end (with a short pause between them). */
export const layoutChapters = (raw: Timings[], titles: string[], gap = 12): LongChapter[] => {
  let from = 0;
  return raw.map((t, n) => {
    const duration = t.scenes._totalFrames + gap;
    const c = { n, title: titles[n], words: t.wordTimings, from, duration };
    from += duration;
    return c;
  });
};

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9-]/g, "");

/** Frame (relative to the chapter) of the nth spoken word starting with `word`. */
export const chapterWord = (slug: string) => (c: LongChapter, word: string, nth = 1): number => {
  const target = norm(word);
  let seen = 0;
  for (const w of c.words) {
    if (norm(w.word).startsWith(target) && ++seen === nth) return w.frame;
  }
  throw new Error(`${slug} ch${c.n}: word "${word}" #${nth} not found`);
};

/** Rough rendered width of Cinzel 900 capitals, in em (narrow glyphs count less). */
const capsWidth = (s: string) => [...s].reduce((n, ch) => n + (" .,'1I|".includes(ch) ? 0.36 : "MW".includes(ch) ? 1.0 : 0.78), 0);

/** A torn calendar page: band on top, big text, small line under it. The big text shrinks to fit the card. */
export const Calendar: React.FC<{ x: number; y: number; t: number; top: string; big: string; sub?: string; color?: string; w?: number }> = ({
  x, y, t, top, big, sub, color = PAPER.crimson, w = 420,
}) => (
  <PaperCard x={x} y={y} w={w} t={t} rotate={-2}>
    <div style={{ margin: "-26px -30px 16px", padding: "10px 0", background: color, color: "#FBF3E2", textAlign: "center",
      fontFamily: CINZEL, fontWeight: 900, fontSize: 30, letterSpacing: 6, borderRadius: "12px 12px 0 0" }}>{top}</div>
    <div style={{ textAlign: "center", fontFamily: CINZEL, fontWeight: 900, fontSize: Math.min(84, Math.floor((w - 70) / capsWidth(big))), lineHeight: 1, whiteSpace: "nowrap" }}>{big}</div>
    {sub && <div style={{ textAlign: "center", fontWeight: 800, fontSize: 26, opacity: 0.7, marginTop: 10 }}>{sub}</div>}
  </PaperCard>
);

/** Big title block in the left column. */
export const TitleCard: React.FC<{ t: number; kicker: string; title: string; sub?: string }> = ({ t, kicker, title, sub }) => {
  if (t <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 80, top: 330, width: 1000, opacity: Math.min(1, t * 1.4), transform: `translateY(${(1 - t) * 20}px)` }}>
      <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 34, letterSpacing: 8, color: PAPER.crimson }}>{kicker}</div>
      <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 96, lineHeight: 1.02, color: PAPER.ink, marginTop: 14, textShadow: "0 0 18px #FBF3E2, 0 0 30px #FBF3E2" }}>{title}</div>
      {sub && <div style={{ fontFamily: NUNITO, fontWeight: 800, fontSize: 38, color: PAPER.ink, opacity: 0.75, marginTop: 18 }}>{sub}</div>}
    </div>
  );
};
