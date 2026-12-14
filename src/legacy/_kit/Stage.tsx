import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadMyanmar } from "@remotion/google-fonts/NotoSansMyanmar";
import { loadFont as loadCaveat } from "@remotion/google-fonts/Caveat";
import { loadFont as loadNunito } from "@remotion/google-fonts/Nunito";

/**
 * Legacy Tales page stage kit (9:16, 1080x1920). Reels safe area: keep text/faces above y 1560 and left of x 920.
 *   Bg          full-frame Flow scene, slow one-way push-in (calm camera)
 *   Speech      a character's own line: white box, black border, pops in near the speaker
 *   Sub         narrator subtitle (Burmese, white with dark outline, no box)
 *   TypeCard    black card, text types itself out (graphemes, so Burmese stacks never split)
 *   NameTag     handwritten label + little curved arrow, types on
 *   Spotlight   dark stage with a soft light cone
 */
const { fontFamily: MM } = loadMyanmar("normal", { weights: ["700", "900"] });
const { fontFamily: HAND } = loadCaveat("normal", { weights: ["700"] });
const { fontFamily: NUN } = loadNunito("normal", { weights: ["900"], subsets: ["latin"] });
export const MYANMAR = `${NUN}, ${MM}`;
export const HANDWRITE = HAND;
export const NUNITO = NUN;
export const GOLD = "#E8B54A";

export const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const seg = (s: string) => Array.from(new Intl.Segmenter("my", { granularity: "grapheme" }).segment(s), (x) => x.segment);

export const Bg: React.FC<{ src: string; dur: number; from?: number; to?: number; ox?: string; filter?: string; start?: number }> = ({ src, dur, from = 1.0, to = 1.07, ox = "50% 60%", filter, start = 0 }) => {
  const f = useCurrentFrame() - start; // start: frame the zoom begins (for a cut inside a shot)
  const s = interpolate(f, [0, dur], [from, to], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${s})`, transformOrigin: ox, filter }} />
    </AbsoluteFill>
  );
};

export const Plain: React.FC<{ color: string }> = ({ color }) => <AbsoluteFill style={{ background: color }} />;

export const Speech: React.FC<{ text: string; x: number; y: number; at: number; until: number; size?: number; maxW?: number }> = ({ text, x, y, at, until, size = 46, maxW = 640 }) => {
  const f = useCurrentFrame();
  if (f < at || f > until) return null;
  const p = ease(f, at, at + 6);
  const out = ease(f, until - 5, until);
  const sc = 0.6 + 0.4 * p + Math.sin(p * Math.PI) * 0.08;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-100%) scale(${sc})`, transformOrigin: "50% 100%", opacity: 1 - out,
      background: "#fff", border: "5px solid #111", borderRadius: 14, padding: "14px 26px 18px", maxWidth: maxW, boxShadow: "6px 6px 0 rgba(0,0,0,0.35)" }}>
      <div style={{ fontFamily: MYANMAR, fontWeight: 900, fontSize: size, lineHeight: 1.65, color: "#111", textAlign: "center", wordBreak: "keep-all" }}>{text}</div>
    </div>
  );
};

export const Sub: React.FC<{ text: string; at: number; until: number; y?: number }> = ({ text, at, until, y = 1330 }) => {
  const f = useCurrentFrame();
  if (f < at || f > until) return null;
  const o = Math.min(ease(f, at, at + 4), 1 - ease(f, until - 4, until));
  return (
    <div style={{ position: "absolute", left: 60, width: 840, top: y, textAlign: "center", opacity: o, fontFamily: MYANMAR, fontWeight: 900, fontSize: 50,
      lineHeight: 1.7, color: "#fff", wordBreak: "keep-all",
      textShadow: "0 0 6px #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000, -3px -3px 0 #000" }}>{text}</div>
  );
};

export const TypeCard: React.FC<{ text: string; dur: number; size?: number; color?: string }> = ({ text, dur, size = 64, color = "#F3EBDD" }) => {
  const f = useCurrentFrame();
  const g = seg(text);
  const n = Math.round(interpolate(f, [4, Math.max(10, dur * 0.6)], [0, g.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const caret = f % 16 < 9 ? 1 : 0;
  return (
    <AbsoluteFill style={{ background: "#0B0B0C", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 860, marginLeft: -60, textAlign: "center", fontFamily: MYANMAR, fontWeight: 700, fontSize: size, lineHeight: 1.8, color, wordBreak: "keep-all" }}>
        {g.slice(0, n).join("")}<span style={{ opacity: caret, color: GOLD }}>|</span>
      </div>
    </AbsoluteFill>
  );
};

export const NameTag: React.FC<{ text: string; x: number; y: number; at: number; size?: number; arrow?: "left" | "right" | "none"; font?: string; color?: string; pill?: boolean }> = ({ text, x, y, at, size = 64, arrow = "left", font, color = "#fff", pill }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const g = seg(text);
  const n = Math.round(interpolate(f, [at, at + Math.max(8, g.length * 1.3)], [0, g.length], { extrapolateRight: "clamp" }));
  const ap = ease(f, at, at + 8);
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", alignItems: "center", gap: 10 }}>
      {arrow === "left" && (
        <svg width={70} height={60} viewBox="0 0 70 60" style={{ overflow: "visible" }}>
          <path d="M66,14 Q30,10 10,46" fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" strokeDasharray={90} strokeDashoffset={90 * (1 - ap)} />
          {ap > 0.9 && <path d="M4,32 L10,48 L24,40" fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />}
        </svg>
      )}
      <div style={{ fontFamily: font ?? HANDWRITE, fontWeight: 700, fontSize: size, color, whiteSpace: "nowrap", textShadow: "2px 3px 0 rgba(0,0,0,0.55)",
        ...(pill ? { background: "rgba(22,19,36,0.86)", border: "4px solid rgba(243,235,221,0.9)", borderRadius: size * 0.35, padding: `${size * 0.04}px ${size * 0.32}px`, lineHeight: 1.25, opacity: n > 0 ? 1 : 0 } : {}) }}>{g.slice(0, n).join("")}</div>
    </div>
  );
};

export const Spotlight: React.FC<{ x?: number; floorY?: number; on?: number }> = ({ x = 470, floorY = 1180, on = 1 }) => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #2A2442 0%, #16131F 75%)" }}>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: on }}>
      <defs>
        <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6dc" stopOpacity="0.02" />
          <stop offset="1" stopColor="#fff6dc" stopOpacity="0.22" />
        </linearGradient>
        <radialGradient id="pool"><stop offset="0" stopColor="#fff3d0" stopOpacity="0.35" /><stop offset="1" stopColor="#fff3d0" stopOpacity="0" /></radialGradient>
      </defs>
      <polygon points={`${x - 60},0 ${x + 60},0 ${x + 330},${floorY} ${x - 330},${floorY}`} fill="url(#cone)" />
      <ellipse cx={x} cy={floorY} rx={340} ry={70} fill="url(#pool)" />
    </svg>
  </AbsoluteFill>
);

/** a prop picture (public/legacy/props) placed by its centre */
export const Prop: React.FC<{ name: string; x: number; y: number; w: number; rot?: number; opacity?: number; scale?: number }> = ({ name, x, y, w, rot = 0, opacity = 1, scale = 1 }) => (
  <Img src={staticFile(`legacy/props/${name}.png`)} style={{ position: "absolute", left: x, top: y, width: w, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${scale})`, opacity }} />
);

/** pop-in factor with a small overshoot */
export const pop = (f: number, at: number, d = 8) => {
  const t = ease(f, at, at + d);
  return t <= 0 ? 0 : t + Math.sin(t * Math.PI) * 0.15;
};

/** Scene behind diagrams (user 2026-12-08: no plain colour): a story scene blurred, darkened and tinted night purple-navy. */
export const Backdrop: React.FC<{ src: string; dur: number; tint?: string; ox?: string; start?: number }> = ({ src, dur, tint = "rgba(38,32,68,0.62)", ox, start }) => (
  <>
    <Bg src={src} dur={dur} from={1.12} to={1.17} ox={ox} start={start} filter="blur(7px) brightness(0.7) saturate(0.75)" />
    <AbsoluteFill style={{ background: tint }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(10,8,22,0.65) 100%)" }} />
  </>
);

/** cream board with a dark frame for charts / icons on a Backdrop */
export const Board: React.FC<{ x: number; y: number; w: number; h: number; at?: number; children?: React.ReactNode }> = ({ x, y, w, h, at: a = 0, children }) => {
  const f = useCurrentFrame();
  const s = pop(f, a, 9);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `scale(${s})`, transformOrigin: "50% 50%",
      background: "#F4EEE1", border: "8px solid #1A1726", borderRadius: 22, boxShadow: "10px 12px 0 rgba(0,0,0,0.35)", overflow: "hidden" }}>{children}</div>
  );
};

/** one sound effect (public/legacy/sfx/<name>.wav) at a local frame */
/** set true around a copy of a shot that is only fading out, so its sounds don't play twice */
export const SfxMute = React.createContext(false);
export const Sfx: React.FC<{ name: string; at: number; vol?: number; rate?: number }> = ({ name, at: a, vol = 0.35, rate = 1 }) => React.useContext(SfxMute) ? null : (
  <Sequence from={Math.max(0, Math.round(a))} durationInFrames={90}>
    <Audio src={staticFile(`legacy/sfx/${name}.wav`)} volume={vol} playbackRate={rate} />
  </Sequence>
);
/** keyboard ticks while text types on (count = graphemes, same speed as NameTag) */
export const TypeTicks: React.FC<{ text: string; at: number; every?: number; vol?: number; frames?: number }> = ({ text, at: a, every = 3, vol = 0.22, frames }) => {
  const n = seg(text).length;
  const len = frames ?? Math.max(8, n * 1.3);
  return <>{Array.from({ length: Math.ceil(len / every) }, (_, k) => <Sfx key={k} name="type" at={a + k * every} vol={vol * (0.8 + 0.4 * ((k * 7) % 5) / 5)} rate={0.9 + ((k * 3) % 4) * 0.07} />)}</>;
};
/** footsteps while walking from f0 to f1 (steps/sec like walkX) */
export const Steps: React.FC<{ f0: number; f1: number; rate?: number; vol?: number }> = ({ f0, f1, rate = 2.2, vol = 0.25 }) => {
  const gap = 30 / rate;
  return <>{Array.from({ length: Math.floor((f1 - f0) / gap) + 1 }, (_, k) => <Sfx key={k} name="step" at={f0 + k * gap} vol={vol} rate={0.9 + (k % 3) * 0.08} />)}</>;
};
