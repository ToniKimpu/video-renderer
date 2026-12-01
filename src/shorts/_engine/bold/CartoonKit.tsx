import { loadFont as loadRoboto } from "@remotion/google-fonts/Roboto";
import { loadFont as loadTinos } from "@remotion/google-fonts/Tinos";
import { Img, interpolate, staticFile } from "remotion";
import { TileLayer } from "./BoldKit";
import { merc, type Cam, type View } from "./maptiler";

/**
 * "Cartoon atlas" look (from the private GeoGlobeTales study, Oct 2026): a vintage relief map with
 * our own cut-paper cast (Codex sprites in public/paper/props/), serif map labels, tiny 1–4 word
 * captions and short sound effects (../sfx.tsx). First used by src/shorts/enclaves/.
 */
const MYANMAR_FALLBACK = '"Noto Sans Myanmar"';
export const TINOS = `${loadTinos("normal", { weights: ["400", "700"], subsets: ["latin"] }).fontFamily}, ${MYANMAR_FALLBACK}`;
export const ROBOTO = `${loadRoboto("normal", { weights: ["500", "700", "900"], subsets: ["latin"] }).fontFamily}, ${MYANMAR_FALLBACK}`;

/** lng/lat rings → Mercator SVG path (world px). Build once at module level, not per frame. */
export const ringsPath = (rings: number[][][]) =>
  rings.map((r) => r.map(([lng, lat], i) => `${i ? "L" : "M"}${merc(lng, lat).map((v) => v.toFixed(2)).join(" ")}`).join(" ") + " Z").join(" ");

/** Overshooting pop 0 → 1.15 → 1. */
export const popIn = (f: number, a: number, d = 10) => interpolate(f, [a, a + d * 0.6, a + d], [0, 1.15, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/** Tiny white caption, 1–4 words, soft shadow, no box. */
export const Caption: React.FC<{ text: string; y?: number }> = ({ text, y = 1350 }) =>
  text ? (
    <div style={{ position: "absolute", left: 40, right: 40, top: y, textAlign: "center", fontFamily: ROBOTO, fontWeight: 700, fontSize: 54, color: "#FFF",
      textShadow: "0 2px 6px rgba(0,0,0,0.7), 0 0 2px rgba(0,0,0,0.85)" }}>{text}</div>
  ) : null;

/** Word timings → caption chunks of up to `max` words, breaking at punctuation. */
export const captionChunks = (words: { word: string; frame: number; durationSec?: number }[], max = 3) => {
  const out: { text: string; a: number; b: number }[] = [];
  let cur: typeof words = [];
  const flush = () => {
    if (!cur.length) return;
    const last = cur[cur.length - 1];
    out.push({ text: cur.map((w) => w.word).join(" ").replace(/[.,:;]$/, ""), a: cur[0].frame, b: last.frame + Math.round((last.durationSec ?? 0.3) * 30) });
    cur = [];
  };
  for (const w of words) { cur.push(w); if (cur.length >= max || /[.,?:;!]$/.test(w.word)) flush(); }
  flush();
  return out;
};

/** Serif map label (Times-like), light with a dark soft edge. `t` scales it in. */
export const MapLabel: React.FC<{ x: number; y: number; text: string; size?: number; rotate?: number; color?: string; t?: number; italic?: boolean }> = ({
  x, y, text, size = 46, rotate = 0, color = "#F4F0E6", t = 1, italic = false,
}) =>
  t <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${t})`, fontFamily: TINOS, fontSize: size, color,
      fontStyle: italic ? "italic" : "normal", whiteSpace: "nowrap", textShadow: "0 1px 3px rgba(0,0,0,0.6), 0 0 8px rgba(0,0,0,0.25)" }}>{text}</div>
  );

/** A Codex sprite (public/paper/props/<name>.png), placed by its feet unless anchor="center". */
export const Sprite: React.FC<{ name: string; x: number; y: number; h: number; t?: number; flip?: boolean; rotate?: number; anchor?: "feet" | "center"; opacity?: number; bob?: number }> = ({
  name, x, y, h, t = 1, flip = false, rotate = 0, anchor = "feet", opacity = 1, bob = 0,
}) =>
  t <= 0 ? null : (
    <Img src={staticFile(`paper/props/${name}.png`)} style={{ position: "absolute", left: x, top: y + bob, height: h, width: "auto", opacity,
      transform: `translate(-50%, ${anchor === "feet" ? "-100%" : "-50%"}) scale(${flip ? -t : t}, ${t}) rotate(${rotate}deg)`, transformOrigin: anchor === "feet" ? "50% 100%" : "50% 50%",
      filter: "drop-shadow(0 6px 6px rgba(0,0,0,0.35))" }} />
  );

/** Big serif year/number in the middle of the screen. */
export const BigYear: React.FC<{ text: string; t: number; y?: number; size?: number; color?: string }> = ({ text, t, y = 640, size = 200, color = "#F6F2E8" }) =>
  t <= 0 ? null : (
    <div style={{ position: "absolute", left: 540, top: y, transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * Math.min(1, t)})`, opacity: Math.min(1, t), fontFamily: TINOS, fontWeight: 700,
      fontSize: size, color, whiteSpace: "nowrap", textShadow: "0 4px 14px rgba(0,0,0,0.55)" }}>{text}</div>
  );

/** Vintage atlas base map: muted sea, tan land, MapTiler hillshade relief, generated paper grain. */
export const VINTAGE = { SEA: "#6A9298", LAND: "#BEAD86", INK: "#1A1A1A" };
export const VintageMap: React.FC<{ cam: Cam; view: View; land: string; relief?: number; children?: React.ReactNode }> = ({ cam, view, land, relief = 0.8, children }) => {
  const g = `translate(${view.cx - cam.x * cam.s} ${view.cy - cam.y * cam.s}) scale(${cam.s})`;
  return (
    <div style={{ position: "absolute", inset: 0, background: VINTAGE.SEA, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}><svg width={1080} height={1920} style={{ display: "block" }}>
        <g transform={g}><path d={land} fill={VINTAGE.LAND} /></g>
      </svg></div>
      <div style={{ position: "absolute", inset: 0, mixBlendMode: "multiply", filter: "grayscale(1) contrast(1.3) brightness(1.12)", opacity: relief }}>
        <TileLayer cam={cam} view={view} style="hillshade" />
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}><svg width={1080} height={1920} style={{ display: "block", overflow: "visible" }}>
        <g transform={g}>{children}</g>
      </svg></div>
      <div style={{ position: "absolute", inset: 0, mixBlendMode: "multiply" }}><svg width={1080} height={1920} style={{ display: "block" }}>
        <filter id="vm-mottle"><feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves={4} seed={7} /><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.9 0 0 0 0.75" /></filter>
        <filter id="vm-grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={3} /><feColorMatrix type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.32  0 0 0 0 0.28  0 0 0 0.12 0" /></filter>
        <rect width={1080} height={1920} fill="#7A6F5A" filter="url(#vm-mottle)" opacity={0.35} />
        <rect width={1080} height={1920} filter="url(#vm-grain)" />
      </svg></div>
    </div>
  );
};
