import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { geoMercator, geoOrthographic, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import world from "world-atlas/countries-110m.json";
import { GOLD, MYANMAR, NUNITO, NameTag, Sfx, ease, pop } from "../_kit/Stage";
import { rnd } from "../_kit/Widgets";

/**
 * Legacy 05 (Nikola Tesla) pieces. Frame 1080x1920; main subject around x 480; Reels UI covers x > 920, y > 1560.
 * Story devices: the lit window on the 33rd floor (HotelWin) and the glowing bulb (Bulb: lights on wins, flickers on losses).
 */

/** dark place/date/name pill with a pop sound */
export const Tag: React.FC<{ text: string; x: number; y: number; at: number; size?: number; sound?: boolean }> = ({ text, x, y, at: a, size = 62, sound = true }) => (
  <>
    <NameTag pill text={text} x={x} y={y} at={a} arrow="none" size={size} font={`${NUNITO}, ${MYANMAR}`} />
    {sound && <Sfx name="pop" at={a} vol={0.3} />}
  </>
);

/** hedge pill ("family story", "Tesla later wrote", "not confirmed"): quote marks on a dark pill, gold border */
export const Hedge: React.FC<{ text: string; x: number; y: number; at: number; size?: number }> = ({ text, x, y, at: a, size = 42 }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  return (
    <>
      <div style={{ position: "absolute", left: x, top: y, transform: `scale(${pop(f, a, 8)})`, transformOrigin: "0 50%", display: "flex", alignItems: "center", gap: size * 0.3,
        padding: `${size * 0.16}px ${size * 0.55}px`, borderRadius: size, background: "rgba(22,19,36,0.9)", border: `3px solid ${GOLD}`,
        fontFamily: `${NUNITO}, ${MYANMAR}`, fontWeight: 800, fontSize: size, color: "#FDE68A", whiteSpace: "nowrap", boxShadow: "0 8px 20px rgba(0,0,0,0.45)" }}>
        <span style={{ fontSize: size * 1.3, lineHeight: 0.8, marginTop: size * 0.25 }}>“</span>{text}
      </div>
      <Sfx name="paper" at={a} vol={0.3} />
    </>
  );
};

/** bulb level helpers: lightUp = 0→1 with a couple of flickers; flickOut = 1→0 with stutters */
export const lightUp = (f: number, a: number) => (f < a ? 0 : f < a + 4 ? 1 : f < a + 7 ? 0.2 : f < a + 10 ? 1 : f < a + 12 ? 0.5 : 1);
export const flickOut = (f: number, a: number, d = 30) => {
  if (f < a) return 1;
  if (f > a + d) return 0;
  const k = Math.floor((f - a) / 2);
  return rnd(k + Math.floor(a)) > (f - a) / d ? 1 - ((f - a) / d) * 0.5 : 0.05;
};

/** the glowing light bulb (lg_lightbulb), placed by its centre; on 0..1 */
export const Bulb: React.FC<{ x: number; y: number; w: number; on: number; rot?: number }> = ({ x, y, w, on, rot = 0 }) => (
  <>
    <div style={{ position: "absolute", left: x - w * 1.6, top: y - w * 1.9, width: w * 3.2, height: w * 3.2, borderRadius: "50%", opacity: on,
      background: "radial-gradient(circle, rgba(255,226,140,0.9) 0%, rgba(255,200,90,0.35) 35%, rgba(255,190,80,0) 70%)" }} />
    <Img src={staticFile("legacy/props/lg_lightbulb.png")} style={{ position: "absolute", left: x - w / 2, top: y - w * 0.87, width: w, transform: `rotate(${rot}deg)`,
      filter: `grayscale(${0.85 * (1 - on)}) brightness(${0.5 + 0.55 * on})` }} />
  </>
);

/** a hanging bulb on a cord (for the hotel room), swaying a little */
export const HangBulb: React.FC<{ x: number; y: number; len: number; w: number; on: number }> = ({ x, y, len, w, on }) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 40) * 2;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0, transform: `rotate(${sw}deg)`, transformOrigin: "0 0" }}>
      <div style={{ position: "absolute", left: -3, top: 0, width: 6, height: len, background: "#1A1726" }} />
      <Bulb x={0} y={len + w * 0.6} w={w} on={on} rot={180} />
    </div>
  );
};

/** a lightning bolt from (x1,y1) to (x2,y2): jagged, redrawn every 3 frames, on between a..a+d */
export const Bolt: React.FC<{ x1: number; y1: number; x2: number; y2: number; at: number; d?: number; seed?: number; w?: number; color?: string }> = ({ x1, y1, x2, y2, at: a, d = 10, seed = 1, w = 10, color = "#E0E7FF" }) => {
  const f = useCurrentFrame();
  if (f < a || f > a + d) return null;
  const n = 9, k = Math.floor(f / 3) + seed * 13;
  const len = Math.hypot(x2 - x1, y2 - y1);
  const nx = -(y2 - y1) / len, ny = (x2 - x1) / len;
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, j = i === 0 || i === n ? 0 : (rnd(k * 31 + i) - 0.5) * len * 0.18;
    return `${x1 + (x2 - x1) * t + nx * j},${y1 + (y2 - y1) * t + ny * j}`;
  }).join(" ");
  const o = 1 - ease(f, a + d - 3, a + d);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: o, overflow: "visible" }}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth={w * 2.6} strokeLinejoin="round" opacity={0.35} style={{ filter: "blur(6px)" }} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />
      <polyline points={pts} fill="none" stroke="#fff" strokeWidth={w * 0.4} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
};

/** white screen flash at the given frames */
export const Flash: React.FC<{ at: number[]; max?: number }> = ({ at, max = 0.7 }) => {
  const f = useCurrentFrame();
  let o = 0;
  for (const a of at) if (f >= a && f < a + 8) o = Math.max(o, max * (1 - (f - a) / 8));
  return o > 0 ? <AbsoluteFill style={{ background: `rgba(235,240,255,${o})` }} /> : null;
};

/** thought / dream bubble (cloud) centred at x,y; children are placed in its own w×h box. crack = frame it breaks */
export const Bubble: React.FC<{ x: number; y: number; w: number; h: number; at: number; until?: number; tail?: [number, number]; crack?: number; children?: React.ReactNode }> = ({ x, y, w, h, at: a, until, tail, crack, children }) => {
  const f = useCurrentFrame();
  if (f < a || (until !== undefined && f > until)) return null;
  const s = pop(f, a, 10);
  const br = crack !== undefined ? ease(f, crack, crack + 14) : 0;
  const bumps = 11;
  return (
    <>
      {tail && [0.25, 0.5, 0.75].map((t, i) => (
        <div key={i} style={{ position: "absolute", left: tail[0] + (x - tail[0]) * t * 0.7 - (14 + i * 10), top: tail[1] + (y + h / 2 - tail[1]) * t * 0.7 - (14 + i * 10),
          width: 28 + i * 20, height: 28 + i * 20, borderRadius: "50%", background: "#FBF7EE", border: "5px solid #1A1726", opacity: ease(f, a + i * 3, a + i * 3 + 4) * (1 - br) }} />
      ))}
      <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `scale(${s})`, opacity: 1 - br }}>
        <svg width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          {Array.from({ length: bumps }, (_, i) => {
            const t = (i / bumps) * Math.PI * 2;
            return <circle key={i} cx={w / 2 + Math.cos(t) * w * 0.42} cy={h / 2 + Math.sin(t) * h * 0.38} r={Math.min(w, h) * 0.17} fill="#FBF7EE" stroke="#1A1726" strokeWidth={6} />;
          })}
          <ellipse cx={w / 2} cy={h / 2} rx={w * 0.44} ry={h * 0.4} fill="#FBF7EE" />
          {br > 0 && <path d={`M${w * 0.5},${h * 0.05} L${w * 0.44},${h * 0.35} L${w * 0.56},${h * 0.5} L${w * 0.46},${h * 0.95}`} fill="none" stroke="#1A1726" strokeWidth={8} strokeDasharray={h * 1.2} strokeDashoffset={h * 1.2 * (1 - Math.min(1, br * 3))} />}
        </svg>
        <div style={{ position: "absolute", inset: 0, transform: br > 0 ? `translateY(${br * 80}px) rotate(${br * 10}deg)` : undefined }}>{children}</div>
      </div>
    </>
  );
};

/** a spinning gear (svg), centred */
export const Gear: React.FC<{ x: number; y: number; r: number; speed?: number; color?: string; teeth?: number }> = ({ x, y, r, speed = 2, color = "#9CA3AF", teeth = 10 }) => {
  const f = useCurrentFrame();
  const d = Array.from({ length: teeth * 2 }, (_, i) => {
    const t = (i / (teeth * 2)) * Math.PI * 2, rr = i % 2 ? r : r * 1.22;
    const t2 = ((i + 1) / (teeth * 2)) * Math.PI * 2;
    return `${i === 0 ? "M" : "L"}${Math.cos(t) * rr},${Math.sin(t) * rr} L${Math.cos(t2) * rr},${Math.sin(t2) * rr}`;
  }).join(" ") + " Z";
  return (
    <svg width={r * 3} height={r * 3} viewBox={`${-r * 1.5} ${-r * 1.5} ${r * 3} ${r * 3}`} style={{ position: "absolute", left: x - r * 1.5, top: y - r * 1.5, overflow: "visible" }}>
      <g transform={`rotate(${f * speed})`}>
        <path d={d} fill={color} stroke="#1A1726" strokeWidth={r * 0.1} strokeLinejoin="round" />
        <circle r={r * 0.35} fill="#1A1726" />
        <circle r={r * 0.16} fill={color} />
      </g>
    </svg>
  );
};

/** spark star that pops at x,y */
export const Spark: React.FC<{ x: number; y: number; at: number; size?: number; color?: string }> = ({ x, y, at: a, size = 90, color = "#FDE68A" }) => {
  const f = useCurrentFrame();
  if (f < a || f > a + 18) return null;
  const t = (f - a) / 18;
  const s = Math.sin(t * Math.PI) * size;
  return (
    <svg width={size * 2} height={size * 2} viewBox="-100 -100 200 200" style={{ position: "absolute", left: x - size, top: y - size, transform: `rotate(${t * 60}deg)`, overflow: "visible" }}>
      <path d="M0,-100 L16,-16 L100,0 L16,16 L0,100 L-16,16 L-100,0 L-16,-16 Z" fill={color} transform={`scale(${s / size})`} style={{ filter: `drop-shadow(0 0 12px ${color})` }} />
    </svg>
  );
};

/** a candle with a flickering flame */
export const Candle: React.FC<{ x: number; y: number; h?: number; on?: number }> = ({ x, y, h = 220, on = 1 }) => {
  const f = useCurrentFrame();
  const fl = 1 + Math.sin(f * 0.9) * 0.08 + Math.sin(f * 2.3) * 0.05;
  const w = h * 0.32;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h, width: w, height: h, opacity: on }}>
      <div style={{ position: "absolute", left: -w * 2.5, top: -w * 3.2, width: w * 6, height: w * 6, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,200,110,0.55), rgba(255,180,80,0) 65%)" }} />
      <div style={{ position: "absolute", left: w * 0.3, top: -w * 0.95 * fl, width: w * 0.4, height: w * 0.95 * fl, borderRadius: "50% 50% 45% 45% / 70% 70% 30% 30%", background: "linear-gradient(180deg,#FFF7D6,#FBBF24 60%,#F97316)", transform: `rotate(${Math.sin(f / 5) * 4}deg)` }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, background: "linear-gradient(90deg,#F3EBDD,#FBF7EE 40%,#D9CBB0)", border: "5px solid #1A1726", borderRadius: 10 }} />
    </div>
  );
};

/** coins falling into a pile (count grows from 0 to n between a..a+d) */
export const Coins: React.FC<{ x: number; y: number; n: number; at: number; d: number; r?: number }> = ({ x, y, n, at: a, d, r = 34 }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const shown = Math.floor(n * ease(f, a, a + d));
  return (
    <>
      {Array.from({ length: shown }, (_, k) => {
        const row = Math.floor(Math.sqrt(k * 2)), col = k - (row * (row + 1)) / 2;
        const px = x + (col - row / 2) * r * 1.9 + (rnd(k) - 0.5) * 10, py = y - row * r * 0.9;
        const landed = a + (k / n) * d;
        const drop = Math.max(0, 1 - (f - landed) / 6);
        return <div key={k} style={{ position: "absolute", left: px - r, top: py - r - drop * 300, width: r * 2, height: r * 1.4, borderRadius: "50%",
          background: "radial-gradient(ellipse at 40% 35%, #FDE68A, #E8B54A 60%, #B7791F)", border: "4px solid #1A1726" }} />;
      })}
    </>
  );
};
export const coinSfx = (a: number, d: number, n = 6) => <>{Array.from({ length: n }, (_, k) => <Sfx key={k} name="coin" at={a + (k * d) / n} vol={0.25} rate={0.9 + (k % 3) * 0.1} />)}</>;

/** big question mark that pops and wobbles */
export const BigQ: React.FC<{ x: number; y: number; at: number; size?: number; color?: string }> = ({ x, y, at: a, size = 260, color = GOLD }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${pop(f, a, 9)}) rotate(${Math.sin((f - a) / 9) * 6}deg)`, fontFamily: NUNITO, fontWeight: 900, fontSize: size,
    color, WebkitTextStroke: `${size / 22}px #1A1726`, paintOrder: "stroke fill", textShadow: "8px 10px 0 rgba(0,0,0,0.4)", lineHeight: 1 }}>?</div>;
};

/** the rotating magnetic field: a glowing ring of arrows that spins (speed in deg/frame) */
export const FieldRing: React.FC<{ x: number; y: number; r: number; at: number; speed?: number; color?: string }> = ({ x, y, r, at: a, speed = 4, color = "#7DD3FC" }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const s = ease(f, a, a + 14);
  const n = 8;
  return (
    <svg width={r * 3} height={r * 3} viewBox={`${-r * 1.5} ${-r * 1.5} ${r * 3} ${r * 3}`} style={{ position: "absolute", left: x - r * 1.5, top: y - r * 1.5, overflow: "visible", transform: `scale(${s})` }}>
      <circle r={r} fill="none" stroke={color} strokeWidth={6} opacity={0.35} style={{ filter: `drop-shadow(0 0 16px ${color})` }} />
      <g transform={`rotate(${(f - a) * speed})`}>
        {Array.from({ length: n }, (_, i) => (
          <g key={i} transform={`rotate(${(i * 360) / n}) translate(0 ${-r})`}>
            <path d={`M-38,0 L30,0 M14,-16 L32,0 L14,16`} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 10px ${color})` }} />
          </g>
        ))}
      </g>
      <circle r={r * 0.22} fill={color} opacity={0.5 + 0.3 * Math.sin(f / 4)} style={{ filter: `blur(6px)` }} />
    </svg>
  );
};

/** clip children to a horizontal band (for top/bottom split screens) */
export const Band: React.FC<{ top: number; bottom: number; children: React.ReactNode }> = ({ top, bottom, children }) => (
  <AbsoluteFill style={{ clipPath: `inset(${top}px 0 ${1920 - bottom}px 0)` }}>{children}</AbsoluteFill>
);
export const BandLine: React.FC<{ y: number }> = ({ y }) => <div style={{ position: "absolute", left: 0, right: 0, top: y - 5, height: 10, background: "#FBF7EE", boxShadow: "0 0 20px rgba(0,0,0,0.6)" }} />;

/** the one lit window of the Hotel New Yorker on bg_nt_ny_1943 (screen x,y = window centre); on 0..1; ring = attention circle */
export const HotelWin: React.FC<{ x: number; y: number; on: number; ring?: number; s?: number }> = ({ x, y, on, ring = 0, s = 1 }) => (
  <>
    <div style={{ position: "absolute", left: x - 90 * s, top: y - 90 * s, width: 180 * s, height: 180 * s, borderRadius: "50%", opacity: on, background: "radial-gradient(circle, rgba(255,214,120,0.75), rgba(255,200,90,0) 70%)" }} />
    <div style={{ position: "absolute", left: x - 15 * s, top: y - 21 * s, width: 30 * s, height: 42 * s, background: on > 0.1 ? `rgba(255,${200 + 30 * on},${110 + 60 * on},${0.3 + 0.7 * on})` : "#1C2237",
      border: `${3 * s}px solid #1A1726`, boxShadow: on > 0.1 ? `0 0 ${24 * s * on}px rgba(255,210,120,0.9)` : "none" }} />
    {ring > 0 && <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <circle cx={x} cy={y} r={70 * s} fill="none" stroke="#FDE68A" strokeWidth={6} strokeDasharray={440 * s} strokeDashoffset={440 * s * (1 - ring)} transform={`rotate(-90 ${x} ${y})`} />
    </svg>}
  </>
);

/** night city lights: small windows that switch on one by one over the picture (area box), count grows over a..a+d */
export const WindowLights: React.FC<{ box: [number, number, number, number]; n: number; at: number; d: number; seed?: number }> = ({ box, n, at: a, d, seed = 3 }) => {
  const f = useCurrentFrame();
  const shown = Math.floor(n * ease(f, a, a + d));
  return (
    <>
      {Array.from({ length: shown }, (_, k) => {
        const x = box[0] + rnd(k * 3 + seed) * (box[2] - box[0]), y = box[1] + rnd(k * 7 + seed) * (box[3] - box[1]);
        const tw = 0.75 + 0.25 * Math.sin((f + k * 13) / 9);
        return <div key={k} style={{ position: "absolute", left: x, top: y, width: 14, height: 18, background: "#FFE08A", opacity: tw, boxShadow: "0 0 12px rgba(255,214,120,0.9)" }} />;
      })}
    </>
  );
};

/** DC (dots flow one way along a wire) vs AC (dots swing back and forth on a wave); draws inside a w×h box */
export const CurrentLine: React.FC<{ kind: "dc" | "ac"; x: number; y: number; w: number; at: number; color: string }> = ({ kind, x, y, w, at: a, color }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const t = ease(f, a, a + 14);
  const amp = 60;
  const path = kind === "dc" ? `M0,0 L${w},0` : Array.from({ length: 61 }, (_, i) => `${i ? "L" : "M"}${(i / 60) * w},${-Math.sin((i / 60) * Math.PI * 4) * amp}`).join(" ");
  const dots = Array.from({ length: 7 }, (_, k) => {
    const base = (k + 0.5) / 7;
    const p = kind === "dc" ? (base + (f - a) * 0.01) % 1 : base + Math.sin((f - a) / 8) * 0.06;
    const px = p * w, py = kind === "dc" ? 0 : -Math.sin(p * Math.PI * 4) * amp;
    return <circle key={k} cx={px} cy={py} r={14} fill="#fff" stroke={color} strokeWidth={6} />;
  });
  return (
    <svg width={w} height={amp * 2 + 60} viewBox={`-10 ${-amp - 30} ${w + 20} ${amp * 2 + 60}`} style={{ position: "absolute", left: x - 10, top: y - amp - 30, overflow: "visible", opacity: t }}>
      <path d={path} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" strokeDasharray={w * 2.5} strokeDashoffset={w * 2.5 * (1 - t)} style={{ filter: `drop-shadow(0 0 10px ${color})` }} />
      {t > 0.9 && dots}
      {kind === "dc" && t > 0.9 && <path d={`M${w + 6},-26 L${w + 40},0 L${w + 6},26`} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />}
      {kind === "ac" && t > 0.9 && <><path d={`M-6,-26 L-40,0 L-6,26`} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /><path d={`M${w + 6},-26 L${w + 40},0 L${w + 6},26`} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></>}
    </svg>
  );
};

/** simple globe (ocean disc + land blobs drawn from world-atlas, orthographic-ish via mercator inside a circle) with rings going out */
type FC = { type: "FeatureCollection"; features: { id?: string | number; type: "Feature"; geometry: any; properties: any }[] };
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const COUNTRIES = feature(world as any, (world as any).objects.countries) as unknown as FC;

export const GlobeRings: React.FC<{ x: number; y: number; r: number; at: number; rings?: boolean; color?: string; spin?: number }> = ({ x, y, r, at: a, rings = true, color = "#FDE68A", spin = 0.3 }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const proj = geoOrthographic().scale(r).translate([r * 1.6, r * 1.6]).rotate([-(f - a) * spin + 60, -20]).clipAngle(90);
  const path = geoPath(proj);
  const s = pop(f, a, 10);
  return (
    <svg width={r * 3.2} height={r * 3.2} style={{ position: "absolute", left: x - r * 1.6, top: y - r * 1.6, overflow: "visible", transform: `scale(${s})` }}>
      {rings && [0, 1, 2].map((k) => {
        const t = ((f - a) / 40 + k / 3) % 1;
        return <circle key={k} cx={r * 1.6} cy={r * 1.6} r={r * (1 + t * 0.9)} fill="none" stroke={color} strokeWidth={8} opacity={(1 - t) * 0.8} style={{ filter: `drop-shadow(0 0 10px ${color})` }} />;
      })}
      <circle cx={r * 1.6} cy={r * 1.6} r={r} fill="#1E4E8C" stroke="#1A1726" strokeWidth={8} />
      {COUNTRIES.features.map((c, i) => <path key={i} d={path(c as any) ?? ""} fill="#7BC47F" stroke="#2F5E37" strokeWidth={1.5} />)}
      <circle cx={r * 1.6 - r * 0.3} cy={r * 1.6 - r * 0.35} r={r * 0.5} fill="rgba(255,255,255,0.12)" />
    </svg>
  );
};

/**
 * Europe / Atlantic map card for travels. view = [lon0, lat0, lon1, lat1]; view2 + zoomAt/zoomDur move the camera once (calm, one way).
 * Pins: {lon, lat, at, label}; routes: {from:[lon,lat], to:[lon,lat], at, d}. Country fills by ISO numeric id.
 * Shows only Europe / North Atlantic / North America (no India on screen).
 */
export type MapPin = { lon: number; lat: number; at: number; label?: string; dx?: number; dy?: number };
export type MapRoute = { from: [number, number]; to: [number, number]; at: number; d?: number; color?: string };
export const EuroMap: React.FC<{ x: number; y: number; w: number; h: number; view: [number, number, number, number]; view2?: [number, number, number, number]; zoomAt?: number; zoomDur?: number;
  fills?: Record<string, string>; pins?: MapPin[]; routes?: MapRoute[]; at?: number; mover?: string }> = ({ x, y, w, h, view, view2, zoomAt = 0, zoomDur = 40, fills = {}, pins = [], routes = [], at: a = 0, mover }) => {
  const f = useCurrentFrame();
  const t = view2 ? ease(f, zoomAt, zoomAt + zoomDur) : 0;
  const tt = t * t * (3 - 2 * t);
  const v = view.map((q, i) => (view2 ? q + (view2[i] - q) * tt : q));
  const P = geoMercator().fitExtent([[0, 0], [w, h]], { type: "MultiPoint", coordinates: [[v[0], v[1]], [v[2], v[3]]] } as any);
  const path = geoPath(P);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, opacity: ease(f, a, a + 8), borderRadius: 48, overflow: "hidden", border: "3px solid rgba(255,255,255,0.25)", boxShadow: "0 30px 70px rgba(0,0,0,0.55)" }}>
      <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
        <rect width={w} height={h} fill="#16304F" />
        {COUNTRIES.features.map((c, i) => <path key={i} d={path(c as any) ?? ""} fill={fills[String(c.id ?? "")] ?? "#E9DFC8"} stroke="#16304F" strokeWidth={1.6} />)}
        {routes.map((r, i) => {
          const p0 = P(r.from)!, p1 = P(r.to)!;
          const c = [(p0[0] + p1[0]) / 2, Math.min(p0[1], p1[1]) - Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) * 0.22];
          const len = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) * 1.15;
          const k = ease(f, r.at, r.at + (r.d ?? 30));
          if (k <= 0) return null;
          return <path key={i} d={`M${p0[0]},${p0[1]} Q${c[0]},${c[1]} ${p1[0]},${p1[1]}`} fill="none" stroke={r.color ?? GOLD} strokeWidth={8} strokeLinecap="round" strokeDasharray={`${len}`} strokeDashoffset={len * (1 - k)} style={{ filter: "drop-shadow(0 0 8px rgba(232,181,74,0.8))" }} />;
        })}
        {pins.map((p, i) => {
          if (f < p.at) return null;
          const q = P([p.lon, p.lat])!;
          const s = pop(f, p.at, 8);
          return <g key={i} transform={`translate(${q[0]} ${q[1]}) scale(${s})`}><circle r={16} fill="#EF4444" stroke="#fff" strokeWidth={5} /><circle r={30 + ((f - p.at) % 30)} fill="none" stroke="#EF4444" strokeWidth={4} opacity={1 - ((f - p.at) % 30) / 30} /></g>;
        })}
      </svg>
      {pins.map((p, i) => {
        if (!p.label || f < p.at) return null;
        const q = P([p.lon, p.lat])!;
        return <div key={`l${i}`} style={{ position: "absolute", left: q[0] + (p.dx ?? 26), top: q[1] + (p.dy ?? -40), transform: `scale(${pop(f, p.at + 4, 8)})`, transformOrigin: "0 50%",
          padding: "4px 22px", borderRadius: 30, background: "rgba(22,19,36,0.9)", border: "3px solid rgba(243,235,221,0.9)", fontFamily: `${NUNITO}, ${MYANMAR}`, fontWeight: 900, fontSize: 44, color: "#fff", whiteSpace: "nowrap" }}>{p.label}</div>;
      })}
      {mover && routes.map((r, i) => {
        const k = ease(f, r.at, r.at + (r.d ?? 30));
        if (k <= 0 || k >= 1) return null;
        const p0 = P(r.from)!, p1 = P(r.to)!;
        const c = [(p0[0] + p1[0]) / 2, Math.min(p0[1], p1[1]) - Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) * 0.22];
        const mx = (1 - k) ** 2 * p0[0] + 2 * (1 - k) * k * c[0] + k * k * p1[0], my = (1 - k) ** 2 * p0[1] + 2 * (1 - k) * k * c[1] + k * k * p1[1];
        return <Img key={`m${i}`} src={staticFile(`legacy/props/${mover}.png`)} style={{ position: "absolute", left: mx - 70, top: my - 70, width: 140 }} />;
      })}
    </div>
  );
};

/** DANGER poster (Edison's campaign against AC) */
export const Poster: React.FC<{ x: number; y: number; w: number; at: number; rot?: number }> = ({ x, y, w, at: a, rot = -4 }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const h = w * 1.3;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${rot}deg) scale(${pop(f, a, 9)})`, background: "#F6E7B8", border: "8px solid #1A1726", boxShadow: "10px 12px 0 rgba(0,0,0,0.4)", textAlign: "center" }}>
      <div style={{ background: "#DC2626", color: "#fff", fontFamily: NUNITO, fontWeight: 900, fontSize: w * 0.2, padding: "10px 0", borderBottom: "8px solid #1A1726", letterSpacing: 4 }}>DANGER</div>
      <svg width={w * 0.6} height={w * 0.6} viewBox="0 0 100 100" style={{ marginTop: w * 0.08 }}>
        <polygon points="50,6 96,92 4,92" fill="#FACC15" stroke="#1A1726" strokeWidth={6} strokeLinejoin="round" />
        <path d="M56,26 L40,58 L54,58 L44,84 L66,48 L52,48 Z" fill="#1A1726" />
      </svg>
      <div style={{ fontFamily: NUNITO, fontWeight: 900, fontSize: w * 0.16, color: "#1A1726" }}>AC</div>
    </div>
  );
};

/** balance scale: left pan vs right pan; tilt -1 (left down) … 1 (right down) */
export const Scale: React.FC<{ x: number; y: number; w: number; tilt: number; left?: React.ReactNode; right?: React.ReactNode }> = ({ x, y, w, tilt, left, right }) => {
  const ang = tilt * 16;
  const r = (ang * Math.PI) / 180;
  const lx = x - (w / 2) * Math.cos(r), ly = y - (w / 2) * Math.sin(r);
  const rx = x + (w / 2) * Math.cos(r), ry = y + (w / 2) * Math.sin(r);
  const pan = (px: number, py: number, kid: React.ReactNode) => (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <path d={`M${px},${py} L${px - 110},${py + 200} M${px},${py} L${px + 110},${py + 200}`} stroke="#1A1726" strokeWidth={6} />
        <path d={`M${px - 140},${py + 200} Q${px},${py + 270} ${px + 140},${py + 200} Z`} fill="#C08A3E" stroke="#1A1726" strokeWidth={7} />
      </svg>
      <div style={{ position: "absolute", left: px, top: py + 200, transform: "translate(-50%,-100%)" }}>{kid}</div>
    </>
  );
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <path d={`M${x},${y} L${x},${y + 560} M${x - 150},${y + 580} L${x + 150},${y + 580}`} stroke="#1A1726" strokeWidth={22} strokeLinecap="round" />
        <path d={`M${x},${y} L${x},${y + 560}`} stroke="#E8B54A" strokeWidth={12} strokeLinecap="round" />
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#1A1726" strokeWidth={22} strokeLinecap="round" />
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#E8B54A" strokeWidth={12} strokeLinecap="round" />
        <circle cx={x} cy={y} r={22} fill="#E8B54A" stroke="#1A1726" strokeWidth={7} />
      </svg>
      {pan(lx, ly, left)}
      {pan(rx, ry, right)}
    </>
  );
};

/** half-circle gauge with a needle: value 0..1 */
export const Meter: React.FC<{ x: number; y: number; r: number; value: number; label?: string }> = ({ x, y, r, value, label }) => {
  const a = Math.PI * (1 - value);
  return (
    <>
      <svg width={r * 2 + 40} height={r + 60} viewBox={`${-r - 20} ${-r - 20} ${r * 2 + 40} ${r + 60}`} style={{ position: "absolute", left: x - r - 20, top: y - r - 20, overflow: "visible" }}>
        <path d={`M${-r},0 A${r},${r} 0 0,1 ${r},0`} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={34} strokeLinecap="round" />
        <path d={`M${-r},0 A${r},${r} 0 0,1 ${Math.cos(a) * r},${-Math.sin(a) * r}`} fill="none" stroke="#22C55E" strokeWidth={34} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 12px rgba(34,197,94,0.7))" }} />
        <line x1={0} y1={0} x2={Math.cos(a) * (r - 30)} y2={-Math.sin(a) * (r - 30)} stroke="#fff" strokeWidth={12} strokeLinecap="round" />
        <circle r={20} fill="#fff" />
      </svg>
      {label && <div style={{ position: "absolute", left: x - 300, width: 600, top: y + 40, textAlign: "center", fontFamily: `${NUNITO}, ${MYANMAR}`, fontWeight: 900, fontSize: 54, color: "#fff" }}>{label}</div>}
    </>
  );
};

/** a paper (lg_file) torn in two: halves drift apart from `at` */
export const TornFile: React.FC<{ x: number; y: number; w: number; at: number; sepia?: boolean }> = ({ x, y, w, at: a, sepia }) => {
  const f = useCurrentFrame();
  const t = ease(f, a, a + 14);
  const h = w * 1.34;
  const half = (side: -1 | 1) => (
    <div style={{ position: "absolute", left: x - w / 2 + side * t * 70, top: y - h / 2 + t * 30, width: w, height: h, transform: `rotate(${side * t * 14}deg)`,
      clipPath: side < 0 ? "polygon(0 0, 52% 0, 44% 30%, 55% 55%, 46% 80%, 52% 100%, 0 100%)" : "polygon(52% 0, 100% 0, 100% 100%, 52% 100%, 46% 80%, 55% 55%, 44% 30%)" }}>
      <Img src={staticFile("legacy/props/lg_file.png")} style={{ width: w, filter: sepia ? "sepia(0.8)" : undefined }} />
    </div>
  );
  return <>{half(-1)}{half(1)}</>;
};

/** timeline arrow with two markers: others (behind) and Tesla (far ahead) */
export const TimeArrow: React.FC<{ y: number; at: number }> = ({ y, at: a }) => {
  const f = useCurrentFrame();
  const t = ease(f, a, a + 20);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <line x1={80} y1={y} x2={80 + 800 * t} y2={y} stroke="#FBF7EE" strokeWidth={14} strokeLinecap="round" />
      {t > 0.95 && <path d={`M860,${y - 34} L900,${y} L860,${y + 34}`} fill="none" stroke="#FBF7EE" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />}
      {[160, 240, 320].map((px, i) => t * 800 + 80 > px && <circle key={i} cx={px} cy={y} r={20} fill="#9CA3AF" stroke="#1A1726" strokeWidth={5} />)}
    </svg>
  );
};

/** soft blue electric haze for night lab shots */
export const Haze: React.FC<{ color?: string; o?: number }> = ({ color = "rgba(96,165,250,0.25)", o = 1 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${color}, transparent 70%)`, opacity: o }} />
);

/** a prop picture for Puppet holdL/holdR (drawn in the rig's picture units, centred on the hand at ox, oy of the picture) */
export const held = (name: string, w: number, ar: number, rot = 0, ox = 0.5, oy = 0.5) => (
  <image href={staticFile(`legacy/props/${name}.png`)} x={-w * ox} y={-w * ar * oy} width={w} height={w * ar} transform={`rotate(${rot})`} />
);

/** number tween helper */
export const tween = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
