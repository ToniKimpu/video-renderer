import { Img, interpolate, useCurrentFrame } from "remotion";
import type { WordCue } from "../types";
import { NUNITO, PAPER } from "../paper/theme";
import { isLocalStyle, MAPTILER_KEY, tileUrl, toScreen, ZREF, type Cam, type View } from "./maptiler";

/**
 * "Bold" map engine, part 2: the pieces drawn on top of MapTiler tiles — the tile layer,
 * pop-in text, name tags, pins, flag fills, captions for dark/colourful maps, the
 * MapTiler credit and the brand header. Used by the Kaliningrad bold short; the 3D
 * (MapLibre) pieces live in src/shorts/bolddemo/ until a real video needs them.
 */

/** MapTiler tiles covering the view at the zoom that matches the camera (+ a coarser layer under it). */
export const TileLayer: React.FC<{ cam: Cam; view: View; style?: string }> = ({ cam, view, style = "satellite-v2" }) => {
  const zf = ZREF + Math.log2(cam.s);
  const z = Math.max(1, Math.min(style === "hillshade" ? 12 : style === "satellite-v2" ? 18 : 14, Math.ceil(zf))); // hillshade tiles stop at z12
  // Fade the finer level in over the first half of its zoom range, so a level change never pops
  // (labels halve in size and line widths change between levels).
  const t = z === Math.ceil(zf) ? Math.min(1, Math.max(0, (zf - (z - 1)) / 0.5)) : 1;
  const fadeIn = t * t * (3 - 2 * t);
  const layer = (zz: number, opacity = 1) => {
    const size = 512 * 2 ** (ZREF - zz);
    const left = cam.x - view.cx / cam.s;
    const top = cam.y - view.cy / cam.s;
    const n = 2 ** zz;
    const out: React.ReactNode[] = [];
    for (let ty = Math.max(0, Math.floor(top / size)); ty <= Math.min(n - 1, Math.floor((top + view.h / cam.s) / size)); ty++) {
      for (let tx = Math.floor(left / size); tx <= Math.floor((left + view.w / cam.s) / size); tx++) {
        const [sx, sy] = toScreen(cam, view, tx * size, ty * size);
        const px = size * cam.s;
        out.push(<Img key={`${zz}-${tx}-${ty}`} src={tileUrl(style, zz, ((tx % n) + n) % n, ty)} style={{ position: "absolute", left: sx, top: sy, width: px + 1, height: px + 1, opacity }} />);
      }
    }
    return out;
  };
  return <>{layer(z - 1)}{layer(z, fadeIn)}</>;
};

/** Big white pop-in text with an ink edge; `hi` lines go yellow. `k` is the 0–1(+overshoot) scale. */
export const PopText: React.FC<{ x: number; y: number; k: number; lines: { text: string; hi?: boolean; size: number }[] }> = ({ x, y, k, lines }) => {
  if (k <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${k})`, textAlign: "center", whiteSpace: "nowrap", pointerEvents: "none" }}>
      {lines.map((l, i) => (
        <div key={i} style={{ fontFamily: NUNITO, fontWeight: 900, fontSize: l.size, lineHeight: 1.05, letterSpacing: 1, color: l.hi ? "#FFD84A" : "#FFFFFF",
          WebkitTextStroke: `${Math.max(3, l.size / 22)}px ${PAPER.ink}`, paintOrder: "stroke fill", textShadow: `0 ${l.size / 14}px 0 ${PAPER.ink}, 0 8px 22px rgba(0,0,0,0.35)` }}>{l.text}</div>
      ))}
    </div>
  );
};

/** Small black name tag (country / city), anchored above a point. */
export const NameTag: React.FC<{ x: number; y: number; t: number; text: string; size?: number }> = ({ x, y, t, text, size = 30 }) => {
  if (t <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${t})`, background: "#111", color: "#FFF",
      fontFamily: NUNITO, fontWeight: 800, fontSize: size, padding: "4px 14px", borderRadius: 7, whiteSpace: "nowrap", boxShadow: "0 4px 10px rgba(0,0,0,0.35)" }}>{text}</div>
  );
};

/** Red dot with a white rim and a ripple ring. */
export const RippleDot: React.FC<{ x: number; y: number; t: number; f: number; color?: string; size?: number }> = ({ x, y, t, f, color = "#D7261E", size = 22 }) => {
  if (t <= 0) return null;
  const p = (f % 40) / 40;
  return (
    <div style={{ position: "absolute", left: x - 100, top: y - 100, opacity: Math.min(1, t * 1.5), width: 200, height: 200, overflow: "visible" }}><svg width={200} height={200} style={{ display: "block", overflow: "visible" }}>
      <circle cx={100} cy={100} r={size + 50 * p} fill="none" stroke="#FFF" strokeWidth={4} opacity={1 - p} />
      <circle cx={100} cy={100} r={size * t} fill={color} stroke="#FFF" strokeWidth={5} />
    </svg></div>
  );
};

/** Captions for colourful maps: up to 3 words, white with an ink edge, the spoken word yellow. */
export const BoldCaptions: React.FC<{ words: WordCue[]; y: number; size?: number }> = ({ words, y, size = 58 }) => {
  const f = useCurrentFrame();
  let i = -1;
  for (let k = 0; k < words.length; k++) if (words[k].frame <= f) i = k;
  if (i < 0) return null;
  // Group words into chunks of 3 (break early after punctuation) and show the chunk holding word i.
  const chunks: number[][] = [];
  let cur: number[] = [];
  words.forEach((w, k) => {
    cur.push(k);
    if (cur.length === 3 || /[.,?!:;]$/.test(w.word)) {
      chunks.push(cur);
      cur = [];
    }
  });
  if (cur.length) chunks.push(cur);
  const chunk = chunks.find((c) => c.includes(i)) ?? [];
  const last = words[chunk[chunk.length - 1]];
  if (f > last.frame + 30) return null;
  const k = interpolate(f - words[chunk[0]].frame, [0, 4], [0.9, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", transform: `scale(${k})`, pointerEvents: "none" }}>
      {chunk.map((idx) => (
        <span key={idx} style={{ fontFamily: NUNITO, fontWeight: 900, fontSize: size, margin: "0 10px", color: idx === i ? "#FFD84A" : "#FFFFFF",
          WebkitTextStroke: `${size / 14}px ${PAPER.ink}`, paintOrder: "stroke fill", textShadow: "0 4px 0 rgba(0,0,0,0.5)" }}>{words[idx].word.replace(/[.,?!:;]$/, "")}</span>
      ))}
    </div>
  );
};

/** Required by MapTiler's terms while the map is on screen (free plan: logo too). */
export const MapTilerCredit: React.FC<{ bottom?: number; style?: string }> = ({ bottom = 30, style }) => style && isLocalStyle(style) ? null : (
  <div style={{ position: "absolute", left: 30, bottom, display: "flex", alignItems: "center", gap: 14 }}>
    <div style={{ background: "rgba(255,255,255,0.85)", borderRadius: 8, padding: "6px 10px", display: "flex" }}>
      <Img src="https://api.maptiler.com/resources/logo.svg" style={{ height: 30 }} />
    </div>
    <div style={{ fontFamily: NUNITO, fontWeight: 700, fontSize: 20, color: "#FFF", background: "rgba(0,0,0,0.55)", borderRadius: 6, padding: "4px 10px" }}>
      © MapTiler © OpenStreetMap contributors
    </div>
  </div>
);

export const BrandHeader: React.FC = () => (
  <div style={{ position: "absolute", top: 60, left: 0, right: 0, textAlign: "center", fontFamily: NUNITO, fontWeight: 900, fontSize: 30, letterSpacing: 8, color: "#FFF",
    textShadow: "0 2px 6px rgba(0,0,0,0.6)" }}>ATLAS BRIEF</div>
);

export const MissingMapTilerKey: React.FC = () =>
  MAPTILER_KEY ? null : (
    <div style={{ position: "absolute", inset: 0, background: "#222", color: "#fff", fontFamily: NUNITO, fontSize: 44, padding: 80 }}>
      MAPTILER_KEY is missing from .env (restart Studio after adding it).
    </div>
  );

/**
 * A border line that draws itself along a path (the reference channels' white outline):
 * `k` 0→1 is how much of the path is drawn, from its first point. Uses pathLength=1 so the
 * dash maths is independent of the <g> scale; pass `px` (= 1 / cam.s) for screen-constant
 * widths. A wide dark stroke underneath stands in for a shadow (no SVG filters).
 */
export const DrawOnOutline: React.FC<{ d: string; k: number; px: (n: number) => number; width?: number; color?: string; shadow?: number }> = ({ d, k, px, width = 5, color = "#FFFFFF", shadow = 0.45 }) => {
  if (k <= 0) return null;
  const kk = Math.min(1, k);
  return (
    <g>
      <path d={d} fill="none" stroke="#000" strokeOpacity={shadow} strokeWidth={px(width + 5)} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - kk} />
      <path d={d} fill="none" stroke={color} strokeWidth={px(width)} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - kk} />
    </g>
  );
};
