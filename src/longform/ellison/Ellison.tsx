import React from "react";
import { loadFont as loadLuckiest } from "@remotion/google-fonts/LuckiestGuy";
import { loadFont as loadNunito } from "@remotion/google-fonts/Nunito";
import { AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { SfxTrack, type SfxCue } from "../../shorts/_engine/sfx";
import { pop, ramp } from "../../shorts/_engine/bold/maptiler";
import { AtlasSubscribe, atlasSubscribeDim, ATLAS_SUBSCRIBE_FRAMES, ATLAS_SUBSCRIBE_TAP } from "../../brand/AtlasSubscribe";
import { c, CHAPTERS, SUBSCRIBE_AT, TOTAL_FRAMES, w } from "./data";

const { fontFamily: NUNITO } = loadNunito("normal", { weights: ["800", "900"], subsets: ["latin"] });
const { fontFamily: LUCKIEST } = loadLuckiest();

/**
 * AtlasBrief long-form 11 (16:9, English, Gemini Fenrir): How Larry Ellison became the richest man alive. Twice.
 * Our own look for this person story (no globe, no data-centers layout): full-screen Google Flow scenes era by era,
 * the cartoon Ellison (public/paper/props/el_*.png) in nearly every line, a dark "board" for charts, and three story
 * devices: the FORTUNE LINE (Oracle's stock, log scale, Ellison clinging to it), the BILL envelope at every crash, and
 * postcard place cards instead of a map. Three 5 s Flow clips (start frames in out/AtlasBrief/longform/11_ellison/clip_frames).
 * Plan + label table: out/AtlasBrief/longform/11_ellison/shots.md · facts: facts.md.
 */

export const ellisonTotalFrames = TOTAL_FRAMES;

/** Flow clips: "_star" = Flow's original files (✦ kept); "" = the cleaned copies. */
const CLIP_SUFFIX = "_star";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const vis = (f: number, a: number, b: number, d = 10) => (f < a || f >= b ? 0 : Math.min(ramp(f, a, d), 1 - ramp(f, b - d, d)));
const popv = (f: number, a: number, b: number) => (f < a || f >= b ? 0 : pop(f, a) * (1 - ramp(f, b - 8, 8)));
const lerp = (f: number, a: number, b: number, v0: number, v1: number, e = Easing.inOut(Easing.cubic)) =>
  b <= a ? (f >= a ? v1 : v0) : interpolate(f, [a, b], [v0, v1], { ...clamp, easing: e });

const INK = "#14302C";
const RED = "#E63946";
const YELLOW = "#F4C430";
const GOLD = "#D99A00";
const GREEN = "#2E9E44";
const BLUE = "#4C8DFF";
const GREY = "#8A8F98";
const ORACLE_RED = "#C74634";
const SHADOW = "drop-shadow(0 8px 10px rgba(0,0,0,0.4))";

// ── backgrounds ─────────────────────────────────────────────────────────────────────────────────────

/** bg: "board", a scene id, "clip:<name>" (Flow video) or "frame:<name>_first|_last" (that clip's own first/last frame).
 *  push: slow zoom "in" (default for scenes) or "out" (ends at 1.0 so it meets a clip exactly); cut: no crossfade. */
type Shot = { a: number; b: number; bg: string; push?: "in" | "out"; cut?: boolean; zoom?: boolean };

/** Opening pull-back: the trading floor and Ellison start close (1.35) and pull back to the cheer clip's exact framing. */
const openZoom = (f: number) => lerp(f, 0, w(1, "jumps"), 1.35, 1, Easing.inOut(Easing.cubic));
const SHOTS: Shot[] = [
  // 1 · Richest for an afternoon
  { a: 0, b: w(1, "jumps"), bg: "bg_trading_floor", zoom: true },
  { a: w(1, "jumps"), b: w(1, "jumps") + 150, bg: "clip:clip_cheer", cut: true },
  { a: w(1, "jumps") + 150, b: w(1, "By", 2), bg: "board" },
  { a: w(1, "By", 2), b: w(1, "Twenty-five"), bg: "bg_trading_floor" },
  { a: w(1, "Twenty-five"), b: c(2), bg: "board" },
  // 2 · The CIA's database
  { a: c(2), b: w(2, "There"), bg: "board" },
  { a: w(2, "There"), b: w(2, "1977"), bg: "bg_computer_room_70s" },
  { a: w(2, "1977"), b: w(2, "famous"), bg: "bg_office_1977" },
  { a: w(2, "famous"), b: c(3), bg: "board" },
  // 3 · Selling tomorrow
  { a: c(3), b: w(3, "engine"), bg: "board" },
  { a: w(3, "engine"), b: w(3, "Oracle's"), bg: "bg_sales_floor_80s" },
  { a: w(3, "Oracle's"), b: c(4), bg: "board" },
  // 4 · The man he wanted to beat
  { a: c(4), b: w(4, "So"), bg: "board" },
  { a: w(4, "So"), b: w(4, "tells"), bg: "frame:clip_paris_first", push: "out" },
  { a: w(4, "tells"), b: w(4, "tells") + 150, bg: "clip:clip_paris", cut: true },
  { a: w(4, "tells") + 150, b: w(4, "Gates", 3), bg: "frame:clip_paris_last", cut: true },
  { a: w(4, "Gates", 3), b: c(5), bg: "board" },
  // 5 · The customer who's afraid
  { a: c(5), b: w(5, "Ten"), bg: "board" },
  { a: w(5, "Ten"), b: w(5, "Twenty"), bg: "bg_tv_studio" },
  { a: w(5, "Twenty"), b: w(5, "January", 2), bg: "board" },
  { a: w(5, "January", 2), b: w(5, "Its", 2), bg: "bg_formal_room" },
  { a: w(5, "Its", 2), b: w(5, "Look"), bg: "bg_abilene_dusk" },
  { a: w(5, "Look"), b: c(6), bg: "board" },
  // 6 · The bill
  { a: c(6), b: w(6, "biggest"), bg: "bg_trading_floor" },
  { a: w(6, "biggest"), b: w(6, "Somewhere"), bg: "board" },
  { a: w(6, "Somewhere") - 14, b: w(6, "Somewhere") + 6, bg: "frame:clip_abilene_first" },
  { a: w(6, "Somewhere") + 6, b: w(6, "Somewhere") + 156, bg: "clip:clip_abilene", cut: true },
  { a: w(6, "Somewhere") + 156, b: TOTAL_FRAMES, bg: "frame:clip_abilene_last", cut: true },
];

const Board: React.FC<{ f: number }> = ({ f }) => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #1F3B57 0%, #13263A 55%, #0B1724 100%)" }}>
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      {Array.from({ length: 13 }, (_, i) => <line key={"v" + i} x1={i * 160 + ((f * 0.3) % 160)} y1={0} x2={i * 160 + ((f * 0.3) % 160)} y2={1080} stroke="#FFFFFF" strokeOpacity={0.035} strokeWidth={2} />)}
      {Array.from({ length: 8 }, (_, i) => <line key={"h" + i} x1={0} y1={i * 160} x2={1920} y2={i * 160} stroke="#FFFFFF" strokeOpacity={0.035} strokeWidth={2} />)}
      {Array.from({ length: 50 }, (_, i) => {
        const x = random(`ex${i}`) * 1920;
        const y = (random(`ey${i}`) * 1160 - f * (0.25 + random(`es${i}`) * 0.5)) % 1160;
        return <circle key={i} cx={x} cy={y < 0 ? y + 1160 : y} r={2 + random(`er${i}`) * 4} fill="#FFFFFF" opacity={0.06 + random(`eo${i}`) * 0.1} />;
      })}
    </svg>
  </AbsoluteFill>
);

const ShotLayer: React.FC<{ s: Shot }> = ({ s }) => {
  const f = useCurrentFrame();
  // clips mount 90 frames early (hidden) so the video is loaded and playing frame-exact when it appears
  if (f < s.a - (s.bg.startsWith("clip:") ? 90 : 8) || f >= s.b + 8) return null;
  const o = s.a === 0 ? 1 : s.cut ? (f >= s.a ? 1 : 0) : ramp(f, s.a - 8, 16);
  const k = Math.min(1, Math.max(0, (f - s.a) / Math.max(1, s.b - s.a)));
  const push = s.zoom ? openZoom(f) : s.push === "out" ? 1.05 - 0.05 * k : 1 + 0.06 * k;
  if (s.bg === "board") return <AbsoluteFill style={{ opacity: o }}><Board f={f} /></AbsoluteFill>;
  if (s.bg.startsWith("clip:")) {
    return (
      <AbsoluteFill style={{ opacity: o }}>
        <Sequence from={s.a} durationInFrames={s.b - s.a + 8} premountFor={90}>
          <OffthreadVideo src={staticFile(`ellison/clips/${s.bg.slice(5)}${CLIP_SUFFIX}.mp4`)} muted style={{ width: 1920, height: 1080, objectFit: "cover" }} />
        </Sequence>
      </AbsoluteFill>
    );
  }
  const src = s.bg.startsWith("frame:") ? `ellison/clips/${s.bg.slice(6)}${CLIP_SUFFIX}.png` : `ellison/scenes/${s.bg}.png`;
  return (
    <AbsoluteFill style={{ opacity: o, overflow: "hidden" }}>
      <Img src={staticFile(src)} style={{ width: 1920, height: 1080, objectFit: "cover", transform: `scale(${push})` }} />
    </AbsoluteFill>
  );
};

// ── building blocks (each reads the frame itself) ───────────────────────────────────────────────────

type Enter = "pop" | "left" | "right";
/** Cartoon Ellison (or any cut-out) standing on the floor at (x, y = feet). */
const Pose: React.FC<{ p: string; a: number; b: number; x: number; y?: number; h?: number; flip?: boolean; enter?: Enter; walk?: number; glow?: boolean }> = ({ p, a, b, x, y = 1050, h = 620, flip, enter = "pop", walk = 0, glow }) => {
  const f = useCurrentFrame();
  if (f < a || f >= b) return null;
  const slide = enter === "left" ? -1 : enter === "right" ? 1 : 0;
  const s = slide ? 1 : popv(f, a, b);
  const o = slide ? Math.min(ramp(f, a, 8), 1 - ramp(f, b - 8, 8)) : 1;
  const dx = slide * ((1 - ramp(f, a, 18)) * 900 + ramp(f, b - 14, 14) * 900) + walk * (f - a);
  const breathe = 1 + Math.sin((f - a) / 20) * 0.012;
  const sway = Math.sin((f - a) / 26) * 1.2;
  return (
    <Img src={staticFile(`paper/props/${p}.png`)} style={{ position: "absolute", left: x + dx, top: y, height: h, opacity: o,
      transform: `translate(-50%, -100%) scale(${(flip ? -1 : 1) * s * breathe}, ${s * breathe}) rotate(${sway}deg)`, transformOrigin: "50% 100%",
      filter: glow ? `drop-shadow(0 0 ${18 + 8 * Math.sin(f / 6)}px rgba(255,212,59,0.9)) ${SHADOW}` : SHADOW }} />
  );
};

type Anim = "pop" | "swing" | "shake" | "fall" | "fly" | "grow" | "shrink" | "float";
/** A Flow prop, centred at (x, y), with a small looping motion. */
const Prop: React.FC<{ p: string; a: number; b: number; x: number; y: number; h: number; anim?: Anim; rot?: number; glowAt?: number; at2?: number }> = ({ p, a, b, x, y, h, anim = "float", rot = 0, glowAt, at2 }) => {
  const f = useCurrentFrame();
  if (f < a || f >= b) return null;
  const t = f - a;
  let s = popv(f, a, b);
  let r = rot;
  let dx = 0;
  let dy = 0;
  let sy = 1;
  if (anim === "float") dy = Math.sin(t / 14) * 8;
  if (anim === "swing") r += Math.sin(t / 5) * 16 * Math.max(0.25, 1 - t / 90);
  if (anim === "shake") { dx = Math.sin(t * 1.7) * 6; r += Math.sin(t * 1.3) * 2.5; }
  if (anim === "fall" && at2 !== undefined) { dy = f > at2 ? Math.pow(f - at2, 2) * 0.6 : Math.sin(t / 14) * 8; r += f > at2 ? (f - at2) * 1.5 : 0; }
  if (anim === "fly") { const k = 1 - ramp(f, a, 26); dx = k * 1100; dy = -Math.sin(k * Math.PI) * 160; r += k * 200 + Math.sin(t / 9) * 6; s = Math.min(1, ramp(f, a, 6)) * (1 - ramp(f, b - 8, 8)); }
  if (anim === "grow") { sy = lerp(f, a, a + 50, 0.15, 1, Easing.out(Easing.cubic)); s = Math.min(1, ramp(f, a, 6)) * (1 - ramp(f, b - 8, 8)); }
  if (anim === "shrink" && at2 !== undefined) sy = lerp(f, at2, at2 + 70, 1, 0.55);
  const glow = glowAt !== undefined && f >= glowAt ? `drop-shadow(0 0 ${16 + 10 * Math.sin(f / 5)}px rgba(255,212,59,0.95)) ` : "";
  const origin = anim === "grow" || anim === "shrink" ? "50% 100%" : "50% 50%";
  const ty = anim === "grow" || anim === "shrink" ? "-100%" : "-50%";
  return (
    <Img src={staticFile(`paper/props/${p}.png`)} style={{ position: "absolute", left: x + dx, top: y + dy, height: h, transform: `translate(-50%, ${ty}) scale(${s}, ${s * sy}) rotate(${r}deg)`,
      transformOrigin: origin, filter: glow + SHADOW }} />
  );
};

/** A real photo (Wikimedia Commons) in a white frame with a slow Ken Burns push; the name plate can arrive later. */
const Photo: React.FC<{ src: string; a: number; b: number; x: number; y: number; w: number; h: number; name?: string; role?: string; nameAt?: number; rot?: number; pos?: string }> = ({ src, a, b, x, y, w: pw, h, name, role, nameAt, rot = -2, pos = "50% 25%" }) => {
  const f = useCurrentFrame();
  const t = popv(f, a, b);
  if (t <= 0) return null;
  const showName = name && f >= (nameAt ?? a);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * Math.min(1, t)}) rotate(${rot}deg)`, opacity: Math.min(1, t),
      background: "#FFFFFF", padding: 12, paddingBottom: 0, borderRadius: 18, boxShadow: "0 16px 36px rgba(0,0,0,0.5)", width: pw }}>
      <div style={{ width: pw - 24, height: h, overflow: "hidden", borderRadius: 10, background: "#ddd" }}>
        <Img src={staticFile(`ellison/photos/${src}`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${1.04 + 0.0009 * (f - a)})` }} />
      </div>
      <div style={{ padding: "10px 6px 12px", textAlign: "center", minHeight: 30 }}>
        {showName ? <div style={{ fontFamily: LUCKIEST, fontSize: 34, lineHeight: 1, paddingTop: 6, color: INK, whiteSpace: "nowrap", transform: `scale(${pop(f, nameAt ?? a)})` }}>{name}</div> : null}
        {role ? <div style={{ fontFamily: NUNITO, fontWeight: 900, fontSize: 22, color: "#5C6B68", marginTop: 4, whiteSpace: "nowrap" }}>{role}</div> : null}
      </div>
    </div>
  );
};

const Pill: React.FC<{ text: string; a: number; b: number; x: number; y: number; color?: string; size?: number; rot?: number; ink?: string }> = ({ text, a, b, x, y, color = YELLOW, size = 54, rot = -2, ink = INK }) => {
  const f = useCurrentFrame();
  const t = popv(f, a, b);
  if (t <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${t}) rotate(${rot}deg)`, fontFamily: LUCKIEST, fontSize: size, lineHeight: 1, color: ink,
      background: color, border: `5px solid ${INK}`, borderRadius: 999, padding: `${Math.round(size * 0.24)}px ${Math.round(size * 0.45)}px ${Math.round(size * 0.08)}px`, whiteSpace: "nowrap",
      boxShadow: "0 8px 18px rgba(0,0,0,0.4)" }}>{text}</div>
  );
};

/** Slams in, holds, fades. */
const Stamp: React.FC<{ text: string; a: number; b: number; x: number; y: number; size?: number; color?: string; rot?: number }> = ({ text, a, b, x, y, size = 110, color = RED, rot = -6 }) => {
  const f = useCurrentFrame();
  if (f < a || f >= b) return null;
  const s = interpolate(f, [a, a + 6], [2.3, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const o = Math.min(ramp(f, a, 3), 1 - ramp(f, b - 8, 8));
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${s}) rotate(${rot}deg)`, opacity: o, fontFamily: LUCKIEST, fontSize: size, lineHeight: 1,
      color, border: `9px solid ${color}`, borderRadius: 22, padding: `${size * 0.14}px ${size * 0.3}px ${size * 0.02}px`, whiteSpace: "nowrap", background: "rgba(255,250,240,0.92)",
      boxShadow: "0 14px 30px rgba(0,0,0,0.45)" }}>{text}</div>
  );
};

/** Postcard place card (top right): this video's stand-in for a map pin. */
const Postcard: React.FC<{ place: string; a: number; b: number; x?: number; y?: number; rot?: number }> = ({ place, a, b, x = 1650, y = 150, rot = 4 }) => {
  const f = useCurrentFrame();
  const t = popv(f, a, b);
  if (t <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y + Math.sin((f - a) / 16) * 4, transform: `translate(-50%, -50%) scale(${t}) rotate(${rot + Math.sin((f - a) / 22)}deg)`,
      background: "#FFF8E8", padding: "14px 18px", borderRadius: 10, boxShadow: "0 12px 26px rgba(0,0,0,0.45)", border: "3px dashed #C9B48A" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 54, height: 64, background: ORACLE_RED, borderRadius: 6, border: "4px dotted #FFF8E8", outline: `3px solid ${ORACLE_RED}` }} />
        <div>
          <div style={{ fontFamily: NUNITO, fontWeight: 900, fontSize: 18, color: "#8A7A5A", letterSpacing: 4 }}>GREETINGS FROM</div>
          <div style={{ fontFamily: LUCKIEST, fontSize: 50, lineHeight: 1, paddingTop: 6, color: INK, whiteSpace: "nowrap" }}>{place}</div>
        </div>
      </div>
    </div>
  );
};

/** Date card (top centre); `spin` counts a year down/up into `big`. */
const DateCard: React.FC<{ big: string; small?: string; a: number; b: number; spin?: [number, number, number] }> = ({ big, small, a, b, spin }) => {
  const f = useCurrentFrame();
  const t = popv(f, a, b);
  if (t <= 0) return null;
  const txt = spin && f < spin[2] ? String(Math.round(lerp(f, a, spin[2], spin[0], spin[1], Easing.inOut(Easing.quad)))) : big;
  return (
    <div style={{ position: "absolute", left: 960, top: 110, transform: `translate(-50%, -50%) scale(${t})`, background: "#FFFFFF", borderRadius: 18, overflow: "hidden",
      boxShadow: "0 12px 28px rgba(0,0,0,0.45)", minWidth: 280, textAlign: "center" }}>
      <div style={{ background: ORACLE_RED, height: 22 }} />
      <div style={{ fontFamily: LUCKIEST, fontSize: 64, lineHeight: 1, padding: "16px 30px 4px", color: INK, whiteSpace: "nowrap" }}>{txt}</div>
      {small ? <div style={{ fontFamily: NUNITO, fontWeight: 900, fontSize: 22, color: "#6B7775", paddingBottom: 10, letterSpacing: 3 }}>{small}</div> : <div style={{ height: 10 }} />}
    </div>
  );
};

/** A quote that types on; `hot` words in yellow. */
const Quote: React.FC<{ text: string; a: number; b: number; x: number; y: number; w?: number; size?: number; by?: string; dur?: number }> = ({ text, a, b, x, y, w: qw = 900, size = 56, by, dur = 30 }) => {
  const f = useCurrentFrame();
  const t = vis(f, a, b, 8);
  if (t <= 0) return null;
  const n = Math.floor(lerp(f, a + 4, a + 4 + dur, 0, text.length, Easing.linear));
  return (
    <div style={{ position: "absolute", left: x, top: y, width: qw, transform: `translate(-50%, -50%) scale(${0.8 + 0.2 * t})`, opacity: t,
      background: "rgba(10,18,24,0.92)", border: "4px solid rgba(255,255,255,0.25)", borderRadius: 28, padding: "30px 44px", boxShadow: "0 18px 40px rgba(0,0,0,0.5)" }}>
      <div style={{ position: "absolute", left: 20, top: -46, fontFamily: LUCKIEST, fontSize: 140, color: YELLOW, lineHeight: 1 }}>“</div>
      <div style={{ fontFamily: NUNITO, fontWeight: 900, fontSize: size, lineHeight: 1.2, color: "#FFFFFF" }}>
        {text.slice(0, n)}{n < text.length ? <span style={{ opacity: Math.floor(f / 6) % 2 ? 1 : 0, color: YELLOW }}>|</span> : null}
      </div>
      {by ? <div style={{ fontFamily: NUNITO, fontWeight: 800, fontSize: 26, color: "#A9B7BD", marginTop: 12, textAlign: "right" }}>{by}</div> : null}
    </div>
  );
};

/** Big counting number. */
const Counter: React.FC<{ a: number; b: number; x: number; y: number; v0: number; v1: number; dur?: number; fmt: (v: number) => string; size?: number; color?: string }> = ({ a, b, x, y, v0, v1, dur = 40, fmt, size = 130, color = YELLOW }) => {
  const f = useCurrentFrame();
  const t = popv(f, a, b);
  if (t <= 0) return null;
  const v = lerp(f, a, a + dur, v0, v1, Easing.out(Easing.cubic));
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${t})`, fontFamily: LUCKIEST, fontSize: size, lineHeight: 1, paddingTop: size * 0.1,
      color, whiteSpace: "nowrap", WebkitTextStroke: `6px ${INK}`, paintOrder: "stroke", textShadow: "0 8px 0 rgba(0,0,0,0.35)" }}>{fmt(v)}</div>
  );
};

const Cross: React.FC<{ a: number; b: number; x: number; y: number; size?: number }> = ({ a, b, x, y, size = 120 }) => {
  const f = useCurrentFrame();
  const t = popv(f, a, b);
  if (t <= 0) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 260 260" style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${t})`, overflow: "visible" }}>
      <path d="M40 40 L220 220 M220 40 L40 220" stroke="#FFFFFF" strokeWidth={62} strokeLinecap="round" />
      <path d="M40 40 L220 220 M220 40 L40 220" stroke={RED} strokeWidth={40} strokeLinecap="round" />
    </svg>
  );
};

const Tick: React.FC<{ a: number; b: number; x: number; y: number; size?: number }> = ({ a, b, x, y, size = 110 }) => {
  const f = useCurrentFrame();
  const t = popv(f, a, b);
  if (t <= 0) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 260 260" style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${t})`, overflow: "visible" }}>
      <path d="M40 140 L105 205 L225 60" fill="none" stroke="#FFFFFF" strokeWidth={62} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M40 140 L105 205 L225 60" fill="none" stroke={GREEN} strokeWidth={40} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

/** Donut with a highlighted share. */
const Donut: React.FC<{ a: number; b: number; x: number; y: number; share: number; label: string; color?: string; size?: number }> = ({ a, b, x, y, share, label, color = ORACLE_RED, size = 260 }) => {
  const f = useCurrentFrame();
  const t = popv(f, a, b);
  if (t <= 0) return null;
  const k = lerp(f, a + 6, a + 36, 0, share);
  const R = 100;
  const C = 2 * Math.PI * R;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${t})`, width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 260 260">
        <circle cx={130} cy={130} r={R} fill="none" stroke="#E8E2D2" strokeWidth={46} />
        <circle cx={130} cy={130} r={R} fill="none" stroke={color} strokeWidth={46} strokeDasharray={`${C * k} ${C}`} transform="rotate(-90 130 130)" />
        <circle cx={130} cy={130} r={R + 25} fill="none" stroke={INK} strokeWidth={5} />
        <circle cx={130} cy={130} r={R - 25} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: LUCKIEST, fontSize: size * 0.2, paddingTop: 10, color: INK }}>{label}</div>
    </div>
  );
};

const Panel: React.FC<{ a: number; b: number; x: number; y: number; w: number; h: number; children: React.ReactNode }> = ({ a, b, x, y, w: pw, h, children }) => {
  const f = useCurrentFrame();
  const t = vis(f, a, b, 10);
  if (t <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: pw, height: h, transform: `translate(-50%, -50%) scale(${0.9 + 0.1 * t})`, opacity: t,
      background: "rgba(8,18,28,0.82)", borderRadius: 30, border: "3px solid rgba(255,255,255,0.18)", boxShadow: "0 18px 40px rgba(0,0,0,0.45)" }}>{children}</div>
  );
};

// ── the fortune line: Oracle's share price (split-adjusted, rounded; log scale) ─────────────────────

const SERIES: [number, number][] = [
  [1986.2, 0.1], [1987.5, 0.25], [1989, 0.4], [1990.2, 0.62], [1990.9, 0.12], [1991.6, 0.3], [1993, 0.8], [1995, 1.6], [1997, 3], [1999, 8], [2000.6, 45],
  [2001.5, 15], [2002.7, 8], [2005, 12], [2008, 20], [2011, 30], [2014, 40], [2016, 40], [2017.5, 48], [2020, 50], [2021.5, 90], [2024, 130], [2025.4, 200],
  [2025.68, 242], [2025.69, 330], [2025.9, 250], [2026.1, 210], [2026.45, 300], [2026.7, 220], [2026.9, 155],
];
const valAt = (yr: number) => {
  const i = SERIES.findIndex((p) => p[0] >= yr);
  if (i <= 0) return SERIES[Math.max(0, i)][1];
  const [y0, v0] = SERIES[i - 1];
  const [y1, v1] = SERIES[i];
  return Math.exp(Math.log(v0) + ((yr - y0) / (y1 - y0)) * (Math.log(v1) - Math.log(v0)));
};

/** keys: [frame, year] — the line draws to that year by that frame; the rider clings to the tip. */
const FortuneLine: React.FC<{ a: number; b: number; keys: [number, number][]; view: [number, number]; ticks: number[]; rider?: boolean; x?: number; y?: number; w?: number; h?: number }> = ({ a, b, keys, view, ticks, rider = true, x = 720, y = 560, w: cw = 1180, h = 700 }) => {
  const f = useCurrentFrame();
  const t = vis(f, a, b, 12);
  if (t <= 0) return null;
  const cur = interpolate(f, keys.map((k) => k[0]), keys.map((k) => k[1]), { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const inView = SERIES.filter((p) => p[0] >= view[0] && p[0] <= view[1]).map((p) => p[1]);
  const lo = Math.log(Math.min(...inView) * 0.7);
  const hi = Math.log(Math.max(...inView) * 1.25);
  const L = 70, R = cw - 40, T = 40, B = h - 70;
  const X = (yr: number) => L + ((yr - view[0]) / (view[1] - view[0])) * (R - L);
  const Y = (v: number) => B - ((Math.log(v) - lo) / (hi - lo)) * (B - T);
  const pts = [...SERIES.filter((p) => p[0] >= view[0] && p[0] < cur), [cur, valAt(cur)] as [number, number]];
  const start: [number, number] = [view[0], valAt(view[0])];
  const all = [start, ...pts.filter((p) => p[0] > view[0])];
  const d = all.map((p, i) => `${i ? "L" : "M"}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(" ");
  const tip = all[all.length - 1];
  const tx = X(tip[0]);
  const ty = Y(tip[1]);
  return (
    <div style={{ position: "absolute", left: x - cw / 2, top: y - h / 2, width: cw, height: h, opacity: t, transform: `scale(${0.92 + 0.08 * t})` }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(8,18,28,0.82)", borderRadius: 30, border: "3px solid rgba(255,255,255,0.18)" }} />
      <svg width={cw} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {ticks.map((yr) => (
          <g key={yr}>
            <line x1={X(yr)} y1={T} x2={X(yr)} y2={B} stroke="#FFFFFF" strokeOpacity={0.12} strokeWidth={2} strokeDasharray="6 8" />
            <text x={X(yr)} y={B + 46} fill="#C9D3D8" fontFamily={LUCKIEST} fontSize={34} textAnchor="middle">{yr}</text>
          </g>
        ))}
        <path d={`${d} L${tx},${B} L${X(view[0])},${B} Z`} fill={YELLOW} opacity={0.12} />
        <path d={d} fill="none" stroke="#000000" strokeOpacity={0.35} strokeWidth={16} strokeLinejoin="round" strokeLinecap="round" transform="translate(0,5)" />
        <path d={d} fill="none" stroke={YELLOW} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={tx} cy={ty} r={13 + Math.sin(f / 4) * 2} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
        <text x={L - 6} y={T + 20} fill="#C9D3D8" fontFamily={NUNITO} fontWeight={900} fontSize={22}>ORACLE SHARE PRICE</text>
      </svg>
      {rider ? (
        <Img src={staticFile("paper/props/el_cling.png")} style={{ position: "absolute", left: tx, top: ty - 26, height: 250, transform: `translate(-50%, 0) rotate(${Math.sin(f / 9) * 5}deg)`, transformOrigin: "50% 0%", filter: SHADOW }} />
      ) : null}
    </div>
  );
};

// ── one-off pieces ──────────────────────────────────────────────────────────────────────────────────

/** Two money towers (Bloomberg index, 10 Sept 2025): Ellison's passes Musk's, then slips back at the close. */
const Race: React.FC<{ a: number; b: number; passAt: number; dropAt?: number; x?: number }> = ({ a, b, passAt, dropAt, x = 700 }) => {
  const f = useCurrentFrame();
  const t = vis(f, a, b, 10);
  if (t <= 0) return null;
  let ve = lerp(f, a, passAt, 300, 393);
  if (dropAt !== undefined) ve = lerp(f, a, dropAt, 393, 383);
  const vm = 384;
  const H = (v: number) => ((v - 230) / 170) * 520;
  const face = (src: string, pos: string, lead: boolean) => (
    <div style={{ width: 170, height: 170, borderRadius: 999, overflow: "hidden", border: `7px solid ${lead ? YELLOW : "#FFFFFF"}`, boxShadow: lead ? "0 0 24px rgba(255,212,59,0.9)" : "0 6px 14px rgba(0,0,0,0.4)", marginBottom: 10 }}>
      <Img src={staticFile(`ellison/photos/${src}`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos }} />
    </div>
  );
  const tower = (v: number, cx: number, color: string, label: string, top: React.ReactNode) => (
    <div style={{ position: "absolute", left: cx - 120, bottom: 160, width: 240 }}>
      <div style={{ position: "absolute", bottom: H(v), left: 0, width: 240, display: "flex", flexDirection: "column", alignItems: "center" }}>
        {top}
        <div style={{ fontFamily: LUCKIEST, fontSize: 50, color: YELLOW, paddingTop: 6, marginBottom: 8, WebkitTextStroke: `4px ${INK}`, paintOrder: "stroke" }}>${Math.round(v)}B</div>
      </div>
      <div style={{ height: H(v), background: `repeating-linear-gradient(0deg, ${color} 0 26px, rgba(0,0,0,0.18) 26px 30px)`, border: `5px solid ${INK}`, borderRadius: "16px 16px 0 0" }} />
      <div style={{ position: "absolute", top: "100%", width: 240, textAlign: "center", fontFamily: LUCKIEST, fontSize: 42, color: "#FFFFFF", paddingTop: 16 }}>{label}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: x - 400, top: 0, width: 800, height: 1080, opacity: t }}>
      {tower(vm, 210, "#9AA4AE", "MUSK", face("musk.jpg", "50% 30%", vm > ve))}
      {tower(ve, 590, GOLD, "ELLISON", face("ellison2.png", "50% 18%", ve > vm))}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 158, height: 6, background: "#FFFFFF", opacity: 0.6 }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 70, textAlign: "center", fontFamily: NUNITO, fontWeight: 900, fontSize: 24, color: "#A9B7BD" }}>NET WORTH · BLOOMBERG BILLIONAIRES INDEX</div>
    </div>
  );
};

/** A grid of little people, each with a coin ($1,300 for every American). */
const Crowd: React.FC<{ a: number; b: number; x: number; y: number }> = ({ a, b, x, y }) => {
  const f = useCurrentFrame();
  const t = vis(f, a, b, 8);
  if (t <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%, -50%)", opacity: t, display: "grid", gridTemplateColumns: "repeat(10, 74px)", gap: 14 }}>
      {Array.from({ length: 40 }, (_, i) => (
        <div key={i} style={{ position: "relative", transform: `scale(${f >= a + i ? pop(f, a + i) : 0})` }}>
          <svg width={74} height={96} viewBox="0 0 40 52" style={{ display: "block" }}>
            <circle cx={20} cy={12} r={9} fill="#FFFFFF" stroke={INK} strokeWidth={3.5} />
            <path d="M5 50 Q5 26 20 26 Q35 26 35 50 Z" fill={["#4C8DFF", "#FF9F1C", "#2E9E44", "#9B5DE5", "#E63946"][i % 5]} stroke={INK} strokeWidth={3.5} />
          </svg>
          <div style={{ position: "absolute", right: -6, top: 30 + Math.sin((f + i * 7) / 8) * 4, width: 30, height: 30, borderRadius: 99, background: YELLOW, border: `3px solid ${INK}`,
            fontFamily: LUCKIEST, fontSize: 18, lineHeight: "32px", textAlign: "center", color: INK, opacity: f >= a + 20 + i ? 1 : 0 }}>$</div>
        </div>
      ))}
    </div>
  );
};

/** Stock ticker strip along the bottom of the trading floor. */
const Ticker: React.FC<{ a: number; b: number; upAt: number }> = ({ a, b, upAt }) => {
  const f = useCurrentFrame();
  const t = vis(f, a, b, 10);
  if (t <= 0) return null;
  const pct = lerp(f, upAt - 120, upAt + 20, 0.4, 12, Easing.in(Easing.quad));
  const item = `ORCL ▲ +${pct.toFixed(1)}%`;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 40, height: 74, background: "rgba(5,12,18,0.92)", borderTop: `4px solid ${GREEN}`, borderBottom: `4px solid ${GREEN}`, opacity: t, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -((f * 6) % 520), top: 12, whiteSpace: "nowrap", fontFamily: LUCKIEST, fontSize: 46, color: "#7CF29A" }}>
        {Array.from({ length: 8 }, (_, i) => <span key={i} style={{ marginRight: 120 }}>{item}</span>)}
      </div>
    </div>
  );
};

/** "Rewind": the year spins back with VHS lines. */
const Rewind: React.FC<{ a: number; b: number; end: number; up: number }> = ({ a, b, end, up }) => {
  const f = useCurrentFrame();
  const t = vis(f, a, b, 6);
  if (t <= 0) return null;
  const yr = Math.round(lerp(f, a, end, 2025, 1944, Easing.inOut(Easing.quad)));
  const jitter = f < end ? Math.sin(f * 3.1) * 6 : 0;
  return (
    <AbsoluteFill style={{ opacity: t }}>
      {f < end ? Array.from({ length: 9 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: ((i * 137 + f * 40) % 1080), height: 6 + (i % 3) * 4, background: "rgba(255,255,255,0.18)" }} />
      )) : null}
      <div style={{ position: "absolute", left: 960 + jitter, top: lerp(f, up, up + 24, 470, 120), transform: `translate(-50%, -50%) scale(${lerp(f, up, up + 24, 1, 0.42)})`, fontFamily: LUCKIEST, fontSize: 260, lineHeight: 1, paddingTop: 30, color: YELLOW,
        WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke", textShadow: "0 12px 0 rgba(0,0,0,0.35)" }}>{yr}</div>
      {f < end ? <div style={{ position: "absolute", left: 960, top: 700, transform: "translate(-50%, -50%)", fontFamily: LUCKIEST, fontSize: 80, color: "#FFFFFF", opacity: Math.floor(f / 8) % 2 ? 1 : 0.3 }}>◀◀</div> : null}
    </AbsoluteFill>
  );
};

/** New York → Chicago: two postcards and a dashed trip line. */
const Trip: React.FC<{ a: number; b: number; second: number }> = ({ a, b, second }) => {
  const f = useCurrentFrame();
  const t = vis(f, a, b, 8);
  if (t <= 0) return null;
  const k = lerp(f, second - 110, second, 0, 1);
  const P0 = [1280, 640], P1 = [560, 560];
  const d = `M${P0[0]},${P0[1]} Q920,330 ${P1[0]},${P1[1]}`;
  return (
    <AbsoluteFill style={{ opacity: t }}>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d={d} fill="none" stroke="#FFFFFF" strokeWidth={8} strokeDasharray="22 18" pathLength={1000} opacity={0.8 * k} />
      </svg>
    </AbsoluteFill>
  );
};

/** Sales loop: SIGNED → COUNTED → GREAT QUARTER → BIGGER TARGET, spinning faster. */
const Loop: React.FC<{ a: number; b: number; lights: number[]; fastAt: number; x?: number; y?: number }> = ({ a, b, lights, fastAt, x = 700, y = 560 }) => {
  const f = useCurrentFrame();
  const t = vis(f, a, b, 10);
  if (t <= 0) return null;
  const words = ["SIGNED", "COUNTED", "GREAT QUARTER", "BIGGER TARGET"];
  const R = 260;
  let ang = 0;
  for (let g = a; g < f; g++) ang += g < fastAt ? 0.025 : 0.025 + Math.min(0.12, (g - fastAt) * 0.002);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: t }}>
      <svg width={800} height={800} style={{ position: "absolute", left: -400, top: -400, overflow: "visible" }}>
        <circle cx={400} cy={400} r={R} fill="none" stroke="#FFFFFF" strokeOpacity={0.25} strokeWidth={10} strokeDasharray="30 22" transform={`rotate(${(ang * 180) / Math.PI} 400 400)`} />
        <circle cx={400 + R * Math.cos(ang - Math.PI / 2)} cy={400 + R * Math.sin(ang - Math.PI / 2)} r={22} fill={YELLOW} stroke={INK} strokeWidth={5} />
      </svg>
      {words.map((wd, i) => {
        const th = (i / 4) * Math.PI * 2 - Math.PI / 2;
        const lit = f >= lights[i];
        return (
          <div key={wd} style={{ position: "absolute", left: R * Math.cos(th), top: R * Math.sin(th), transform: `translate(-50%, -50%) scale(${lit ? pop(f, lights[i]) : 0.85})`,
            fontFamily: LUCKIEST, fontSize: 42, lineHeight: 1, padding: "14px 22px 6px", borderRadius: 999, whiteSpace: "nowrap", border: `5px solid ${INK}`,
            background: lit ? (i === 3 ? RED : YELLOW) : "#3A4A58", color: lit ? (i === 3 ? "#FFFFFF" : INK) : "#8A99A6", boxShadow: "0 8px 16px rgba(0,0,0,0.35)" }}>{wd}</div>
        );
      })}
    </div>
  );
};

/** A paper card (the IBM research paper). */
const DocCard: React.FC<{ a: number; b: number; x: number; y: number; head: string; title: string; sub: string }> = ({ a, b, x, y, head, title, sub }) => {
  const f = useCurrentFrame();
  const t = popv(f, a, b);
  if (t <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y + Math.sin((f - a) / 15) * 5, width: 520, transform: `translate(-50%, -50%) scale(${t}) rotate(-3deg)`, background: "#FFFDF6",
      borderRadius: 8, padding: "26px 30px", boxShadow: "0 16px 32px rgba(0,0,0,0.45)", borderTop: `16px solid ${BLUE}` }}>
      <div style={{ fontFamily: NUNITO, fontWeight: 900, fontSize: 24, letterSpacing: 4, color: BLUE }}>{head}</div>
      <div style={{ fontFamily: LUCKIEST, fontSize: 40, lineHeight: 1.1, color: INK, marginTop: 12 }}>{title}</div>
      <div style={{ fontFamily: NUNITO, fontWeight: 800, fontSize: 24, color: "#6B7775", marginTop: 10 }}>{sub}</div>
      {Array.from({ length: 6 }, (_, i) => <div key={i} style={{ height: 10, background: "#E3DED0", borderRadius: 5, marginTop: 14, width: `${92 - (i % 3) * 14}%` }} />)}
    </div>
  );
};

/** Version boxes: "V1" (crossed) and "V2". */
const VBox: React.FC<{ a: number; b: number; x: number; y: number; label: string; dim?: boolean }> = ({ a, b, x, y, label, dim }) => {
  const f = useCurrentFrame();
  const t = popv(f, a, b);
  if (t <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y + Math.sin((f - a) / 14) * 6, transform: `translate(-50%, -50%) scale(${t})`, width: 250, height: 250, borderRadius: 26,
      background: dim ? "#5A6672" : ORACLE_RED, border: `7px solid ${INK}`, boxShadow: "0 14px 28px rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: LUCKIEST, fontSize: 130, color: "#FFFFFF", paddingTop: 20, WebkitTextStroke: `5px ${INK}`, paintOrder: "stroke" }}>{label}</div>
    </div>
  );
};

/** PCs popping up everywhere (Windows on every desk). */
const PCGrid: React.FC<{ a: number; b: number; x: number; y: number }> = ({ a, b, x, y }) => {
  const f = useCurrentFrame();
  const t = vis(f, a, b, 8);
  if (t <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%, -50%)", opacity: t, display: "grid", gridTemplateColumns: "repeat(7, 120px)", gap: 22 }}>
      {Array.from({ length: 28 }, (_, i) => {
        const at = a + Math.floor(random(`pc${i}`) * 50);
        return (
          <svg key={i} width={120} height={104} viewBox="0 0 60 52" style={{ transform: `scale(${f >= at ? pop(f, at) : 0})` }}>
            <rect x={4} y={3} width={52} height={36} rx={4} fill="#E8E2D2" stroke={INK} strokeWidth={3} />
            <rect x={9} y={8} width={42} height={26} rx={2} fill={BLUE} />
            {[0, 1, 2, 3].map((q) => <rect key={q} x={22 + (q % 2) * 9} y={13 + Math.floor(q / 2) * 8} width={8} height={7} fill={["#F25022", "#7FBA00", "#00A4EF", "#FFB900"][q]} opacity={0.9} />)}
            <rect x={22} y={40} width={16} height={6} fill="#B9B2A2" stroke={INK} strokeWidth={2.5} />
            <rect x={14} y={46} width={32} height={4} rx={2} fill="#B9B2A2" stroke={INK} strokeWidth={2.5} />
          </svg>
        );
      })}
    </div>
  );
};

/** Little icons flying from a phone up to a cloud. */
const ToCloud: React.FC<{ a: number; b: number; from: [number, number]; to: [number, number] }> = ({ a, b, from, to }) => {
  const f = useCurrentFrame();
  const t = vis(f, a, b, 8);
  if (t <= 0) return null;
  const icons = ["📷", "✉", "♫", "▶", "★"];
  return (
    <AbsoluteFill style={{ opacity: t }}>
      <svg width={260} height={160} viewBox="0 0 64 40" style={{ position: "absolute", left: to[0] - 130, top: to[1] - 80, overflow: "visible", filter: SHADOW }}>
        <path d="M14 34 C4 34 4 22 13 21 C13 12 26 9 30 16 C34 8 48 10 47 20 C58 20 58 34 48 34 Z" fill="#FFFFFF" stroke={INK} strokeWidth={2.5} />
      </svg>
      {Array.from({ length: 10 }, (_, i) => {
        const q = (((f - a) + i * 13) % 65) / 65;
        const px = from[0] + (to[0] - from[0]) * q + Math.sin(q * 6 + i) * 30;
        const py = from[1] + (to[1] - from[1]) * q;
        return (
          <div key={i} style={{ position: "absolute", left: px, top: py, transform: "translate(-50%, -50%)", width: 60, height: 60, borderRadius: 14, background: ["#4C8DFF", "#FF9F1C", "#2E9E44", "#9B5DE5", "#E63946"][i % 5],
            border: `4px solid ${INK}`, color: "#FFFFFF", fontSize: 30, lineHeight: "54px", textAlign: "center", opacity: Math.min(1, q * 6) * Math.min(1, (1 - q) * 6), fontFamily: NUNITO, fontWeight: 900 }}>{icons[i % 5]}</div>
        );
      })}
    </AbsoluteFill>
  );
};

/** Two horizontal money bars (April 2000: Ellison $50B vs Gates $49.4B). */
const HBars: React.FC<{ a: number; b: number; x: number; y: number; rows: { label: string; v: number; txt: string; color: string; at: number }[]; max: number; w?: number }> = ({ a, b, x, y, rows, max, w: bw = 760 }) => {
  const f = useCurrentFrame();
  const t = vis(f, a, b, 8);
  if (t <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%, -50%)", opacity: t, width: bw }}>
      {rows.map((r) => (
        <div key={r.label} style={{ marginBottom: 34 }}>
          <div style={{ fontFamily: LUCKIEST, fontSize: 40, color: "#FFFFFF", marginBottom: 8 }}>{r.label}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ height: 70, width: (bw - 200) * (r.v / max) * lerp(f, r.at, r.at + 30, 0, 1, Easing.out(Easing.cubic)), background: r.color, border: `5px solid ${INK}`, borderRadius: 14 }} />
            <div style={{ fontFamily: LUCKIEST, fontSize: 52, color: YELLOW, paddingTop: 8, opacity: f >= r.at + 20 ? 1 : 0 }}>{r.txt}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

/** Storm cloud with a lightning flash. */
const Storm: React.FC<{ a: number; b: number; x: number; y: number }> = ({ a, b, x, y }) => {
  const f = useCurrentFrame();
  const t = vis(f, a, b, 8);
  if (t <= 0) return null;
  const flash = (f - a) % 40 < 4;
  return (
    <div style={{ position: "absolute", left: x + Math.sin((f - a) / 10) * 12, top: y, transform: "translate(-50%, -50%)", opacity: t }}>
      <svg width={460} height={300} viewBox="0 0 64 42" style={{ overflow: "visible", filter: SHADOW }}>
        {flash ? <path d="M30 26 L24 38 L31 36 L27 48" fill="none" stroke={YELLOW} strokeWidth={3} strokeLinejoin="round" /> : null}
        <path d="M14 30 C4 30 4 18 13 17 C13 8 26 5 30 12 C34 4 48 6 47 16 C58 16 58 30 48 30 Z" fill={flash ? "#9AA6B2" : "#5E6B78"} stroke={INK} strokeWidth={2.5} />
      </svg>
    </div>
  );
};

/** A timeline bar 2027 → 2031 that fills. */
const Years: React.FC<{ a: number; b: number; x: number; y: number; from: number; to: number; w?: number }> = ({ a, b, x, y, from, to, w: yw = 760 }) => {
  const f = useCurrentFrame();
  const t = vis(f, a, b, 8);
  if (t <= 0) return null;
  const k = lerp(f, a + 6, a + 60, 0, 1);
  const n = to - from;
  return (
    <div style={{ position: "absolute", left: x - yw / 2, top: y, width: yw, opacity: t }}>
      <div style={{ height: 34, borderRadius: 17, background: "#2E3E4C", border: `4px solid ${INK}`, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${k * 100}%`, background: `repeating-linear-gradient(45deg, ${YELLOW} 0 18px, ${GOLD} 18px 36px)` }} />
      </div>
      {Array.from({ length: n + 1 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: (i / n) * yw, top: 44, transform: "translateX(-50%)", fontFamily: LUCKIEST, fontSize: 34, color: k >= i / n ? "#FFFFFF" : "#6E7E8C" }}>{from + i}</div>
      ))}
    </div>
  );
};

/** Houses lighting up (4.5 GW = about four million homes). */
const Houses: React.FC<{ a: number; b: number; x: number; y: number; litBy: number }> = ({ a, b, x, y, litBy }) => {
  const f = useCurrentFrame();
  const t = vis(f, a, b, 8);
  if (t <= 0) return null;
  const N = 40;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%, -50%)", opacity: t, display: "grid", gridTemplateColumns: "repeat(10, 90px)", gap: 16 }}>
      {Array.from({ length: N }, (_, i) => {
        const lit = f >= a + ((litBy - a) * i) / N;
        return (
          <svg key={i} width={90} height={86} viewBox="0 0 44 42" style={{ transform: `scale(${f >= a + i * 0.6 ? pop(f, a + i * 0.6) : 0})` }}>
            <path d="M4 20 L22 5 L40 20 Z" fill={RED} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
            <rect x={8} y={19} width={28} height={20} fill="#E8E2D2" stroke={INK} strokeWidth={2.5} />
            <rect x={13} y={24} width={8} height={7} fill={lit ? YELLOW : "#4A5866"} stroke={INK} strokeWidth={1.5} />
            <rect x={25} y={24} width={7} height={15} fill={lit ? "#FFE58A" : "#4A5866"} stroke={INK} strokeWidth={1.5} />
          </svg>
        );
      })}
    </div>
  );
};

/** Two vertical bars: a $300B contract against $10B of yearly revenue. */
const TwoTowers: React.FC<{ a: number; b: number; x: number; second: number }> = ({ a, b, x, second }) => {
  const f = useCurrentFrame();
  const t = vis(f, a, b, 8);
  if (t <= 0) return null;
  const k1 = lerp(f, a + 4, a + 40, 0, 1, Easing.out(Easing.cubic));
  const k2 = lerp(f, second, second + 24, 0, 1, Easing.out(Easing.cubic));
  const bar = (h: number, cx: number, color: string, top: string, lab: string, k: number) => (
    <div style={{ position: "absolute", left: cx - 120, bottom: 170, width: 240 }}>
      <div style={{ position: "absolute", bottom: h * k + 14, width: 240, textAlign: "center", fontFamily: LUCKIEST, fontSize: 56, color: YELLOW, opacity: k > 0.5 ? 1 : 0 }}>{top}</div>
      <div style={{ height: Math.max(6, h * k), background: color, border: `5px solid ${INK}`, borderRadius: "14px 14px 0 0" }} />
      <div style={{ position: "absolute", top: "100%", width: 240, textAlign: "center", fontFamily: LUCKIEST, fontSize: 34, color: "#FFFFFF", paddingTop: 14 }}>{lab}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: x - 360, top: 0, width: 720, height: 1080, opacity: t }}>
      {bar(620, 200, ORACLE_RED, "$300B", "OPENAI'S DEAL", k1)}
      {bar(21, 520, GREEN, "$10B", "OPENAI SALES / YEAR", k2)}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 168, height: 6, background: "#FFFFFF", opacity: 0.6 }} />
    </div>
  );
};

/** Richest-people leaderboard: Ellison's row slides from #1 to #12 (other rows unnamed). */
const Leaderboard: React.FC<{ a: number; b: number; x: number; slideA: number; slideB: number }> = ({ a, b, x, slideA, slideB }) => {
  const f = useCurrentFrame();
  const t = vis(f, a, b, 8);
  if (t <= 0) return null;
  const pos = lerp(f, slideA, slideB, 0, 11, Easing.inOut(Easing.quad));
  const RH = 58;
  return (
    <div style={{ position: "absolute", left: x - 330, top: 230, width: 660, height: 12 * RH + 20, opacity: t }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 10 * RH - 4, height: 8, background: RED, borderRadius: 4, boxShadow: "0 0 12px rgba(230,57,70,0.8)" }} />
      <div style={{ position: "absolute", right: -12, top: 10 * RH - 46, fontFamily: LUCKIEST, fontSize: 32, color: RED }}>TOP 10</div>
      {Array.from({ length: 12 }, (_, i) => {
        // rows the highlighted one has passed move up one place
        const up = i > 0 && pos >= i ? Math.min(1, pos - i + 1) : 0;
        return (
          <div key={i} style={{ position: "absolute", left: 0, top: (i - up) * RH, width: 560, height: RH - 12, display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 80, fontFamily: LUCKIEST, fontSize: 36, color: "#C9D3D8", paddingTop: 6 }}>#{i + 1}</div>
            <div style={{ flex: 1, height: 30, borderRadius: 15, background: "#3A4A58", width: 400 - i * 18 }} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, top: pos * RH, width: 640, height: RH - 6, display: "flex", alignItems: "center", gap: 16, background: YELLOW, borderRadius: 18, border: `5px solid ${INK}`, padding: "0 14px" }}>
        <div style={{ fontFamily: LUCKIEST, fontSize: 36, color: INK, paddingTop: 6, width: 70 }}>#{Math.round(pos) + 1}</div>
        <div style={{ width: 44, height: 44, borderRadius: 999, overflow: "hidden", border: `3px solid ${INK}`, flexShrink: 0 }}>
          <Img src={staticFile("ellison/photos/ellison2.png")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }} />
        </div>
        <div style={{ fontFamily: LUCKIEST, fontSize: 38, color: INK, paddingTop: 6 }}>LARRY ELLISON</div>
      </div>
    </div>
  );
};

/** Green code typing on a dark screen panel (1970s programming). */
const CodePanel: React.FC<{ a: number; b: number; x: number; y: number }> = ({ a, b, x, y }) => {
  const f = useCurrentFrame();
  const t = popv(f, a, b);
  if (t <= 0) return null;
  const lines = ["LOAD  CUSTOMER-FILE", "SORT  BY ACCOUNT", "FIND  RECORD 4512", "PRINT REPORT", "LOOP  NEXT-RECORD", "SAVE  TAPE-02"];
  const n = (f - a) / 9;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 520, transform: `translate(-50%, -50%) scale(${t}) rotate(-2deg)`, background: "#0B140E", border: `6px solid #4A5A4E`, borderRadius: 18,
      padding: "18px 24px", boxShadow: "0 16px 32px rgba(0,0,0,0.5)", fontFamily: "Consolas, monospace", fontSize: 30, lineHeight: 1.35, color: "#7CF29A" }}>
      {lines.map((l, i) => (n > i ? <div key={i}>{l.slice(0, Math.max(0, Math.floor((n - i) * 8)))}{n - i < 2 && Math.floor(f / 6) % 2 ? "█" : ""}</div> : null))}
    </div>
  );
};

/** Red "LIVE" badge for the TV studio. */
const LiveBadge: React.FC<{ a: number; b: number }> = ({ a, b }) => {
  const f = useCurrentFrame();
  const t = popv(f, a, b);
  if (t <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 1730, top: 110, transform: `translate(-50%, -50%) scale(${t})`, display: "flex", alignItems: "center", gap: 14, background: RED, borderRadius: 14,
      padding: "12px 24px 6px", fontFamily: LUCKIEST, fontSize: 52, color: "#FFFFFF", boxShadow: "0 10px 22px rgba(0,0,0,0.45)" }}>
      <div style={{ width: 24, height: 24, borderRadius: 99, background: "#FFFFFF", opacity: Math.floor(f / 15) % 2 ? 1 : 0.3, marginTop: -6 }} />LIVE
    </div>
  );
};

/** Chapter card (top left). */
const ChapterCard: React.FC = () => {
  const f = useCurrentFrame();
  const ch = CHAPTERS.find((k) => f >= k.from && f < k.from + 140);
  if (!ch) return null;
  const t = vis(f, ch.from, ch.from + 140, 10);
  return (
    <div style={{ position: "absolute", left: 50, top: 40, transform: `scale(${0.85 + 0.15 * t})`, transformOrigin: "0% 0%", opacity: t, background: "#FFFFFF", borderRadius: 26,
      padding: "12px 26px 10px", boxShadow: "0 14px 34px rgba(0,0,0,0.4)", borderBottom: `9px solid ${ORACLE_RED}`, display: "flex", alignItems: "center", gap: 16 }}>
      <div style={{ fontFamily: LUCKIEST, fontSize: 56, color: ORACLE_RED, lineHeight: 1, paddingTop: 8 }}>{ch.n + 1}</div>
      <div style={{ fontFamily: LUCKIEST, fontSize: 40, lineHeight: 1, paddingTop: 8, color: INK, whiteSpace: "nowrap" }}>{ch.title}</div>
    </div>
  );
};

// ── chapters ────────────────────────────────────────────────────────────────────────────────────────

const B = (s: number) => `$${Math.round(s)}B`;

const Ch1: React.FC = () => (
  <>
    <DateCard big="SEPT 10, 2025" small="WEDNESDAY" a={4} b={w(1, "jumps")} />
    <Postcard place="NEW YORK" a={w(1, "New")} b={w(1, "jumps")} />
    {/* big Ellison from frame 0, pulled back with the room; ends exactly where the cheer clip has him (x 963, feet 1060, h 656) */}
    <AbsoluteFill style={{ transform: `scale(${openZoom(useCurrentFrame())})`, transformOrigin: "960px 540px" }}>
      <Pose p="el_armsfold" a={0} b={w(1, "jumps")} x={963} y={1060} h={656} />
    </AbsoluteFill>
    <Ticker a={w(1, "market")} b={w(1, "jumps")} upAt={w(1, "jumps")} />
    <Pill text="ORACLE · SINCE 1977" a={w(1, "forty")} b={w(1, "jumps")} x={1500} y={330} size={50} color="#FFFFFF" />
    <Pill text="ORACLE +36%" a={w(1, "jumps") + 14} b={w(1, "Larry")} x={960} y={130} color={GREEN} ink="#FFFFFF" size={80} />
    <Photo src="ellison2.png" a={w(1, "man")} b={w(1, "richer") - 4} x={480} y={500} w={420} h={460} name="LARRY ELLISON" nameAt={w(1, "Larry")} />
    <Donut a={w(1, "forty", 2)} b={w(1, "richer") - 4} share={0.4} label="≈40%" x={1560} y={400} />
    <Pill text="OWNED BY HIM" a={w(1, "forty", 2) + 14} b={w(1, "richer") - 4} x={1560} y={580} size={44} color="#FFFFFF" />
    <Pill text="AGE 81" a={w(1, "eighty-one")} b={w(1, "richer") - 4} x={480} y={830} size={52} color={YELLOW} />
    <Pose p="el_present" a={w(1, "His")} b={w(1, "richer") - 4} x={980} h={600} />
    <Race a={w(1, "richer")} b={w(1, "Oracle")} passAt={w(1, "richer", 2)} />
    <Pose p="el_armsfold" a={w(1, "richer")} b={w(1, "richer", 2)} x={1450} h={600} />
    <Pill text="#1" a={w(1, "richer", 2) + 6} b={w(1, "Oracle")} x={1110} y={300} size={90} color={YELLOW} rot={-6} />
    <Pose p="el_crown" a={w(1, "richer", 2)} b={w(1, "Oracle")} x={1450} h={640} />
    <Pose p="el_shrug" a={w(1, "Oracle")} b={w(1, "contracts")} x={1260} h={620} />
    <DateCard big="SEPT 9" small="THE NIGHT BEFORE" a={w(1, "night")} b={w(1, "four")} />
    <Prop p="el_contract_pile" a={w(1, "contracts")} b={w(1, "That's")} x={640} y={1030} h={760} anim="grow" />
    <Pose p="el_sign" a={w(1, "signed")} b={w(1, "That's")} x={1400} h={640} />
    <Counter a={w(1, "four")} b={w(1, "That's")} x={1000} y={200} v0={0} v1={455} fmt={B} size={150} />
    <Crowd a={w(1, "That's")} b={w(1, "computing")} x={760} y={560} />
    <Pill text="$1,300 PER AMERICAN" a={w(1, "thirteen")} b={w(1, "computing")} x={760} y={180} size={64} />
    <Pose p="el_cheer" a={w(1, "That's") + 10} b={w(1, "computing")} x={1620} h={520} />
    <Prop p="el_contract_pile" a={w(1, "computing")} b={w(1, "By", 2)} x={560} y={1030} h={700} anim="float" />
    <Prop p="el_empty_box" a={w(1, "capacity") - 30} b={w(1, "By", 2)} x={1000} y={820} h={330} />
    <Stamp text="NOT BUILT YET" a={w(1, "capacity")} b={w(1, "By", 2)} x={900} y={330} />
    <Pose p="el_shrug" a={w(1, "computing")} b={w(1, "By", 2)} x={1560} h={560} />
    <Prop p="el_bell" a={w(1, "By", 2)} b={w(1, "hardly")} x={1640} y={420} h={480} anim="swing" />
    <Race a={w(1, "bell")} b={w(1, "hardly")} passAt={w(1, "bell")} dropAt={w(1, "Musk", 2)} x={620} />
    <Pill text="MUSK +$1B" a={w(1, "billion", 2)} b={w(1, "hardly")} x={1130} y={330} size={60} color="#FFFFFF" />
    <Pose p="el_present" a={w(1, "hardly")} b={w(1, "nobody")} x={1450} h={620} />
    <Pose p="el_armsfold" a={w(1, "nobody")} b={w(1, "Gates")} x={1450} h={620} />
    <Pose p="el_armsfold" a={w(1, "Gates")} b={w(1, "both")} x={1440} h={620} />
    <Pill text="#1 FOR AN AFTERNOON" a={w(1, "point")} b={w(1, "Twenty-five")} x={700} y={480} size={64} color={YELLOW} />
    <DateCard big="2000" a={w(1, "Twenty-five")} b={w(1, "both")} spin={[2025, 2000, w(1, "Twenty-five") + 40]} />
    {/* "both times": the two rivals he passed, 2000 (Gates) and 2025 (Musk), Ellison between them; then the bill lands on each */}
    <Photo src="gates.jpg" a={w(1, "Gates")} b={c(2) + 4} x={480} y={500} w={400} h={440} name="BILL GATES" rot={-3} />
    <Pill text="2000" a={w(1, "both")} b={c(2) + 4} x={480} y={210} size={70} />
    <Photo src="musk.jpg" a={w(1, "both")} b={c(2) + 4} x={1440} y={500} w={400} h={440} name="ELON MUSK" rot={3} pos="50% 30%" />
    <Pill text="2025" a={w(1, "both") + 6} b={c(2) + 4} x={1440} y={210} size={70} />
    <Pose p="el_crown" a={w(1, "both")} b={w(1, "next")} x={960} h={600} glow />
    <Pose p="el_nervous" a={w(1, "next")} b={c(2) + 4} x={960} h={600} />
    <Prop p="el_bill" a={w(1, "next")} b={c(2) + 4} x={560} y={640} h={240} rot={-12} />
    <Prop p="el_bill" a={w(1, "next") + 8} b={c(2) + 4} x={1360} y={640} h={240} rot={10} />
    <Pill text="WHAT CAME NEXT?" a={w(1, "part")} b={c(2) + 4} x={960} y={150} size={60} color="#FFFFFF" />
  </>
);

const Ch2: React.FC = () => (
  <>
    <Rewind a={c(2)} b={w(2, "college")} end={w(2, "born")} up={w(2, "1944") + 16} />
    <Trip a={w(2, "York")} b={w(2, "college")} second={w(2, "Chicago")} />
    <Postcard place="NEW YORK" a={w(2, "York")} b={w(2, "college")} x={1280} y={760} rot={-4} />
    <Postcard place="CHICAGO" a={w(2, "Chicago")} b={w(2, "college")} x={560} y={680} rot={3} />
    <Pill text="UNIV. OF ILLINOIS" a={w(2, "Illinois")} b={w(2, "There")} x={620} y={400} size={50} color="#FFFFFF" />
    <Cross a={w(2, "dies")} b={w(2, "There")} x={980} y={400} size={100} />
    <Pill text="UNIV. OF CHICAGO" a={w(2, "Chicago", 2)} b={w(2, "There")} x={620} y={560} size={50} color="#FFFFFF" />
    <Cross a={w(2, "Chicago", 2) + 30} b={w(2, "There")} x={980} y={560} size={100} />
    <Pose p="el_young" a={w(2, "college")} b={w(2, "There")} x={1400} h={660} />
    <Postcard place="CALIFORNIA" a={w(2, "west")} b={w(2, "There") + 20} x={620} y={780} rot={-3} />
    <Pose p="el_young_terminal" a={w(2, "There")} b={w(2, "1977")} x={1280} y={1060} h={620} />
    <CodePanel a={w(2, "writes")} b={w(2, "Ampex")} x={560} y={420} />
    <Pill text="AMPEX" a={w(2, "Ampex")} b={w(2, "CIA")} x={560} y={260} size={70} color="#FFFFFF" />
    <Prop p="el_oracle_folder" a={w(2, "CIA")} b={w(2, "1977")} x={560} y={620} h={520} glowAt={w(2, "Remember")} />
    <Stamp text="PROJECT ORACLE" a={w(2, "Oracle")} b={w(2, "1977")} x={560} y={300} size={72} />
    <DateCard big="1977" a={w(2, "1977")} b={w(2, "telling")} />
    <Pose p="el_young" a={w(2, "1977")} b={w(2, "used")} x={980} h={600} />
    <Photo src="miner.png" a={w(2, "Bob")} b={w(2, "telling")} x={480} y={460} w={250} h={260} name="BOB MINER" role="CO-FOUNDER" rot={-4} pos="50% 30%" />
    <Photo src="oates.jpg" a={w(2, "Ed")} b={w(2, "telling")} x={1440} y={480} w={250} h={260} name="ED OATES" role="CO-FOUNDER (2024 PHOTO)" rot={4} pos="60% 30%" />
    <Postcard place="SANTA CLARA" a={w(2, "Santa")} b={w(2, "used")} />
    <Counter a={w(2, "two", 2)} b={w(2, "idea")} x={700} y={330} v0={0} v1={2000} fmt={(v) => `$${Math.round(v).toLocaleString("en-US")}`} />
    <Prop p="el_used_car" a={w(2, "used")} b={w(2, "idea")} x={1200} y={760} h={330} anim="float" />
    <Pose p="el_young" a={w(2, "used")} b={w(2, "very")} x={1650} h={520} />
    <DocCard a={w(2, "research")} b={w(2, "first")} x={700} y={560} head="IBM RESEARCH · 1970" title="A RELATIONAL MODEL OF DATA…" sub="E. F. Codd" />
    <Pill text="IBM" a={w(2, "IBM", 2)} b={w(2, "first")} x={700} y={190} size={70} color={BLUE} ink="#FFFFFF" />
    <Pill text="RELATIONAL DATABASE" a={w(2, "relational")} b={w(2, "IBM", 2)} x={700} y={190} size={50} color="#FFFFFF" />
    <Pose p="el_young" a={w(2, "very")} b={w(2, "first")} x={-200} h={600} walk={26} />
    <Prop p="el_oracle_folder" a={w(2, "first")} b={w(2, "ship")} x={700} y={600} h={480} glowAt={w(2, "CIA", 2)} />
    <Pill text="FIRST CUSTOMER" a={w(2, "CIA", 2)} b={w(2, "ship")} x={700} y={220} size={60} />
    <Pose p="el_young" a={w(2, "first")} b={w(2, "famous")} x={1500} h={600} />
    <DateCard big="1979" a={w(2, "1979")} b={w(2, "famous")} />
    <Prop p="el_empty_box" a={w(2, "ship")} b={w(2, "rename")} x={700} y={640} h={380} anim="float" />
    <Stamp text="ORACLE" a={w(2, "Oracle", 2)} b={w(2, "famous")} x={720} y={560} size={140} color={ORACLE_RED} rot={-4} />
    <VBox label="V2" a={w(2, "Version")} b={w(2, "Nobody")} x={860} y={560} />
    <VBox label="V1" a={w(2, "Version", 2)} b={w(2, "Nobody")} x={480} y={560} dim />
    <Cross a={w(2, "skipped")} b={w(2, "Nobody")} x={480} y={560} size={200} />
    <Pill text="SOURCE? NONE FOUND" a={w(2, "couldn't")} b={w(2, "legend")} x={680} y={300} size={46} color="#C9D3D8" />
    <Pose p="el_young" a={w(2, "famous")} b={w(2, "salesmen")} x={1480} h={600} />
    <Stamp text="LEGEND?" a={w(2, "legend")} b={w(2, "salesmen")} x={680} y={300} size={110} color={GOLD} />
    <Pose p="el_sell" a={w(2, "salesmen")} b={c(3) + 4} x={1150} h={680} glow />
    <Prop p="ab_moneybag" a={w(2, "sell", 2)} b={c(3) + 4} x={600} y={620} h={360} />
  </>
);

const Ch3: React.FC = () => (
  <>
    <FortuneLine a={c(3)} b={w(3, "engine")} keys={[[c(3) + 10, 1986.2], [w(3, "1990"), 1990.2]]} view={[1985.8, 1992]} ticks={[1986, 1988, 1990, 1992]} x={760} />
    <Pill text="$2,000" a={w(3, "two")} b={w(3, "engine")} x={1560} y={300} size={64} color="#FFFFFF" />
    <Pill text="→ ~$1B A YEAR" a={w(3, "billion")} b={w(3, "engine")} x={1560} y={440} size={56} color={YELLOW} />
    <Pose p="el_present" a={w(3, "engine")} b={w(3, "fast")} x={1180} h={640} />
    <Pose p="el_sign" a={w(3, "fast")} b={w(3, "Oracle's")} x={1180} h={640} />
    <Prop p="el_bell" a={w(3, "closing")} b={w(3, "Oracle's")} x={1620} y={420} h={430} anim="swing" />
    <Loop a={w(3, "Oracle's")} b={w(3, "reputation")} lights={[w(3, "signed"), w(3, "money"), w(3, "great"), w(3, "raises")]} fastAt={w(3, "pushes")} />
    <Pose p="el_sign" a={w(3, "count")} b={w(3, "reputation")} x={1560} h={600} />
    <Prop p="el_empty_box" a={w(3, "reputation")} b={w(3, "1988")} x={700} y={620} h={380} glowAt={w(3, "announcing")} />
    <Pose p="el_present" a={w(3, "reputation")} b={w(3, "1988")} x={1450} h={620} />
    <Prop p="el_bug_computer" a={w(3, "1988")} b={w(3, "1990", 2)} x={760} y={620} h={540} anim="shake" />
    <Pill text="V6 · 1988" a={w(3, "1988")} b={w(3, "1990", 2)} x={760} y={230} size={64} color={RED} ink="#FFFFFF" />
    <Pose p="el_nervous" a={w(3, "bugs")} b={w(3, "1990", 2)} x={1500} h={560} />
    <DateCard big="1990" a={w(3, "1990", 2)} b={w(3, "first")} />
    <Prop p="el_contract_pile" a={w(3, "1990", 2)} b={w(3, "first")} x={700} y={1030} h={740} anim="shrink" at2={w(3, "rewrite")} />
    <Counter a={w(3, "fifty")} b={w(3, "first")} x={1100} y={420} v0={0} v1={50} fmt={(v) => `–$${Math.round(v)}M+`} color={RED} size={110} />
    <Pose p="el_nervous" a={w(3, "auditors")} b={w(3, "survives")} x={1600} h={560} />
    <Stamp text="FIRST LOSS" a={w(3, "loss")} b={w(3, "stock")} x={900} y={500} size={130} />
    <FortuneLine a={w(3, "stock")} b={w(3, "keep")} keys={[[w(3, "stock"), 1990.2], [w(3, "four-fifths") + 20, 1990.9], [w(3, "survives"), 1990.9], [w(3, "recovers") + 20, 1991.6]]}
      view={[1985.8, 1992]} ticks={[1986, 1988, 1990, 1992]} x={760} />
    <Pill text="–80%" a={w(3, "four-fifths")} b={w(3, "survives")} x={1600} y={300} size={110} color={RED} ink="#FFFFFF" />
    <Pose p="el_armsfold" a={w(3, "survives")} b={w(3, "keep")} x={1600} h={560} />
    <DateCard big="1990" small="REMEMBER THIS YEAR" a={w(3, "keep")} b={w(3, "Selling", 2)} />
    <Pose p="el_shrug" a={w(3, "keep")} b={w(3, "Selling", 2)} x={960} h={600} />
    <Pose p="el_sell" a={w(3, "Selling", 2)} b={w(3, "Right")} x={1100} h={660} glow />
    <Pose p="el_nervous" a={w(3, "Right")} b={c(4) + 4} x={1450} h={580} />
    <Prop p="el_bill" a={w(3, "sends")} b={c(4) + 4} x={700} y={600} h={360} anim="fly" rot={-8} />
  </>
);

const Ch4: React.FC = () => (
  <>
    <Photo src="gates.jpg" a={w(4, "Bill")} b={w(4, "Windows")} x={560} y={520} w={440} h={480} name="BILL GATES" rot={-3} />
    <Pill text="VS" a={w(4, "Bill") + 10} b={w(4, "Windows")} x={980} y={520} size={110} color={RED} ink="#FFFFFF" />
    <Pose p="el_armsfold" a={w(4, "one")} b={w(4, "So")} x={1420} h={620} />
    <Pill text="MICROSOFT" a={w(4, "Microsoft's")} b={w(4, "So")} x={600} y={180} size={64} color="#FFFFFF" />
    <PCGrid a={w(4, "Windows")} b={w(4, "So")} x={640} y={600} />
    <DateCard big="SEPT 1995" a={w(4, "September")} b={w(4, "tells")} />
    <Postcard place="PARIS" a={w(4, "Paris")} b={w(4, "Gates", 3)} />
    <Quote text="A ridiculous device." a={w(4, "ridiculous") - 6} b={w(4, "place")} x={1060} y={880} w={700} size={60} by="ELLISON ON THE PC, 1995" dur={20} />
    <Prop p="el_netcomputer" a={w(4, "simple")} b={w(4, "Gates", 3)} x={1300} y={720} h={520} />
    <Pill text="$500" a={w(4, "five")} b={w(4, "Gates", 3)} x={1650} y={560} size={90} color={YELLOW} />
    <Pill text="NO HARD DRIVE" a={w(4, "drive")} b={w(4, "programs")} x={1300} y={300} size={48} color="#FFFFFF" />
    <ToCloud a={w(4, "programs")} b={w(4, "Gates", 3)} from={[1300, 620]} to={[1300, 210]} />
    <Photo src="gates.jpg" a={w(4, "Gates", 3)} b={w(4, "short")} x={480} y={520} w={420} h={460} name="BILL GATES" rot={-3} />
    <Quote text="PCs won't turn into dumb terminals." a={w(4, "PCs")} b={w(4, "short")} x={1240} y={520} w={860} size={58} by="BILL GATES, 1995" dur={30} />
    <Prop p="el_netcomputer" a={w(4, "short")} b={w(4, "disappears") + 40} x={800} y={600} h={480} anim="fall" at2={w(4, "disappears")} />
    <Pose p="el_shrug" a={w(4, "short")} b={w(4, "wrong")} x={1450} h={600} />
    <Prop p="ab_smartphone" a={w(4, "whatever")} b={w(4, "April")} x={640} y={680} h={520} />
    <ToCloud a={w(4, "screen")} b={w(4, "looks")} from={[640, 600]} to={[960, 200]} />
    <Prop p="el_netcomputer" a={w(4, "looks")} b={w(4, "April")} x={1200} y={680} h={460} glowAt={w(4, "box", 2)} />
    <Pill text="=" a={w(4, "looks") + 10} b={w(4, "April")} x={920} y={680} size={100} color="#FFFFFF" />
    <Pose p="el_present" a={w(4, "wrong")} b={w(4, "April")} x={1660} h={520} />
    <DateCard big="APRIL 2000" a={w(4, "April")} b={w(4, "Two")} />
    {/* April 2000: Ellison left, Gates right, the money bars between them */}
    <Pose p="el_armsfold" a={w(4, "April")} b={w(4, "richest")} x={300} h={600} enter="left" />
    <Pose p="el_crown" a={w(4, "richest")} b={w(4, "Two")} x={300} h={640} glow />
    <Photo src="gates.jpg" a={w(4, "Microsoft's", 2)} b={w(4, "Two")} x={1620} y={470} w={380} h={420} name="BILL GATES" rot={3} />
    <Pill text="MSFT ▼" a={w(4, "sinking")} b={w(4, "Two")} x={1620} y={760} size={64} color={RED} ink="#FFFFFF" />
    <Pill text="ANTITRUST CASE" a={w(4, "antitrust")} b={w(4, "Two")} x={1620} y={860} size={44} color="#FFFFFF" />
    <HBars a={w(4, "evening")} b={w(4, "Two")} x={960} y={600} max={52} w={700}
      rows={[{ label: "ELLISON'S ORACLE SHARES", v: 50, txt: "$50B", color: ORACLE_RED, at: w(4, "fifty") }, { label: "GATES'S MICROSOFT SHARES", v: 49.4, txt: "$49.4B", color: BLUE, at: w(4, "forty-nine") }]} />
    <Pill text="#1 ON PAPER" a={w(4, "paper")} b={w(4, "Two")} x={960} y={320} size={70} />
    <Pose p="el_nervous" a={w(4, "Two")} b={w(4, "apologise")} x={1500} h={600} />
    <Pill text="JUNE 2000" a={w(4, "Two")} b={w(4, "detectives")} x={960} y={160} size={60} color="#FFFFFF" />
    <Prop p="el_detectives" a={w(4, "detectives")} b={w(4, "high")} x={700} y={640} h={560} />
    <Prop p="ab_moneybag" a={w(4, "offered")} b={w(4, "high")} x={1060} y={760} h={220} />
    <Pill text="WHO FUNDS THEM?" a={w(4, "secretly")} b={w(4, "civic")} x={700} y={220} size={56} color="#FFFFFF" />
    <Quote text="A civic duty." a={w(4, "civic")} b={w(4, "high")} x={700} y={220} w={620} size={64} by="ELLISON, 2000" dur={14} />
    <Pose p="el_armsfold" a={w(4, "apologise")} b={w(4, "dot-com")} x={1500} h={620} />
    <FortuneLine a={w(4, "dot-com") - 10} b={w(4, "Twice")} view={[1994, 2018]} ticks={[1995, 2000, 2005, 2010, 2015]}
      keys={[[w(4, "dot-com"), 1999.5], [w(4, "bursts"), 2000.6], [w(4, "three-quarters") + 20, 2002.7], [w(4, "seventeen"), 2002.7], [w(4, "back") + 10, 2017.5]]} x={760} />
    <Pill text="–80%" a={w(4, "three-quarters")} b={w(4, "seventeen")} x={1580} y={360} size={110} color={RED} ink="#FFFFFF" />
    <Pill text="17 YEARS" a={w(4, "seventeen")} b={w(4, "Twice")} x={1580} y={360} size={90} color={YELLOW} />
    <Prop p="el_bill" a={w(4, "Twice")} b={c(5) + 4} x={560} y={560} h={300} rot={-10} />
    <Pill text="1990" a={w(4, "Twice") + 6} b={c(5) + 4} x={560} y={780} size={50} color="#FFFFFF" />
    <Prop p="el_bill" a={w(4, "twice", 2)} b={c(5) + 4} x={980} y={560} h={300} rot={8} />
    <Pill text="2000" a={w(4, "twice", 2) + 6} b={c(5) + 4} x={980} y={780} size={50} color="#FFFFFF" />
    <Pose p="el_nervous" a={w(4, "Twice")} b={c(5) + 4} x={1500} h={600} />
  </>
);

const TV = { x: 1291, y: 816, h: 447 }; // el_armchair on the TV set

const Ch5: React.FC = () => (
  <>
    <Pose p="el_present" a={c(5)} b={w(5, "Ten")} x={1580} h={560} />
    <Prop p="el_oracle_folder" a={w(5, "started") - 10} b={w(5, "government")} x={700} y={600} h={460} glowAt={w(5, "started")} />
    <Prop p="dc_capitol" a={w(5, "government")} b={w(5, "Ten")} x={620} y={640} h={440} />
    <Prop p="el_fear_meter" a={w(5, "afraid") - 10} b={w(5, "Ten")} x={1080} y={600} h={360} anim="shake" />
    <Pill text="FEAR" a={w(5, "afraid")} b={w(5, "Ten")} x={1080} y={360} size={60} color={RED} ink="#FFFFFF" />
    <DateCard big="SEPT 2001" small="10 DAYS AFTER 9/11" a={w(5, "Ten")} b={w(5, "national")} />
    <Pose p="el_armchair" a={w(5, "Ten")} b={w(5, "backs") + 6} x={TV.x} y={TV.y} h={TV.h} />
    <LiveBadge a={w(5, "television")} b={w(5, "Twenty")} />
    <Prop p="el_id_card" a={w(5, "ID")} b={w(5, "Twenty")} x={560} y={560} h={320} glowAt={w(5, "fingerprints")} />
    <Quote text="Absolutely free." a={w(5, "absolutely")} b={w(5, "idea")} x={960} y={190} w={640} size={64} by="ELLISON, 2001" dur={14} />
    <Prop p="el_oracle_folder" a={w(5, "first")} b={w(5, "idea")} x={980} y={560} h={360} glowAt={w(5, "first")} />
    <Storm a={w(5, "storm")} b={w(5, "Twenty")} x={560} y={300} />
    <Pose p="el_shrug" a={w(5, "backs") + 6} b={w(5, "Twenty")} x={1500} h={520} enter="right" />
    <Prop p="el_fear_meter" a={w(5, "Twenty")} b={w(5, "lawmakers")} x={960} y={600} h={420} anim="shake" />
    <Pill text="FEAR" a={w(5, "fear")} b={w(5, "China")} x={960} y={330} size={64} color={RED} ink="#FFFFFF" />
    <Pill text="CHINA" a={w(5, "China")} b={w(5, "lawmakers")} x={960} y={330} size={80} color={RED} ink="#FFFFFF" />
    {/* TikTok's US data → Oracle's servers, locked: phone left, rack centre, Ellison right */}
    <Prop p="ab_smartphone" a={w(5, "lawmakers")} b={w(5, "split")} x={420} y={620} h={440} />
    <Pill text="TIKTOK" a={w(5, "TikTok's")} b={w(5, "split")} x={420} y={330} size={60} color="#FFFFFF" />
    <Pill text="AMERICANS' DATA" a={w(5, "Americans'")} b={w(5, "split")} x={420} y={900} size={44} color={YELLOW} />
    <ToCloud a={w(5, "Oracle's")} b={w(5, "computers") + 40} from={[560, 600]} to={[880, 600]} />
    <Prop p="el_server_rack" a={w(5, "Oracle's")} b={w(5, "split")} x={1060} y={640} h={480} />
    <Prop p="dc_padlock" a={w(5, "computers")} b={w(5, "split")} x={1060} y={880} h={170} />
    <Pill text="ORACLE" a={w(5, "Oracle's")} b={w(5, "split")} x={1060} y={330} size={60} color={ORACLE_RED} ink="#FFFFFF" />
    <Pose p="el_armsfold" a={w(5, "keep", 2)} b={w(5, "Then")} x={1620} h={540} />
    <DateCard big="JAN 2026" a={w(5, "January")} b={w(5, "Then")} />
    <Donut a={w(5, "fifteen")} b={w(5, "Then")} x={620} y={560} share={0.15} label="15%" size={320} />
    <Pill text="TIKTOK U.S." a={w(5, "fifteen") + 10} b={w(5, "Then")} x={620} y={780} size={44} color="#FFFFFF" />
    <Pill text="SECURITY CHECKS" a={w(5, "checking")} b={w(5, "Then")} x={1100} y={560} size={48} color="#FFFFFF" />
    <Tick a={w(5, "security")} b={w(5, "Then")} x={1100} y={420} />
    <Prop p="el_fear_meter" a={w(5, "Then")} b={w(5, "January", 2)} x={760} y={600} h={420} anim="shake" />
    <Pill text="AI" a={w(5, "artificial")} b={w(5, "January", 2)} x={760} y={330} size={90} color={RED} ink="#FFFFFF" />
    <Pose p="el_present" a={w(5, "Then")} b={w(5, "January", 2)} x={1450} h={600} />
    <DateCard big="JAN 2025" a={w(5, "January", 2)} b={w(5, "Stargate")} />
    <Photo src="el_wh2.png" a={w(5, "White")} b={w(5, "president")} x={700} y={540} w={820} h={480} name="THE WHITE HOUSE" role="21 JANUARY 2025" rot={-2} pos="50% 40%" />
    <Photo src="trump.jpg" a={w(5, "president")} b={w(5, "Its", 2)} x={300} y={560} w={300} h={340} name="TRUMP" rot={-3} />
    <Photo src="altman.jpg" a={w(5, "Sam")} b={w(5, "Its", 2)} x={650} y={580} w={300} h={340} name="ALTMAN" rot={2} />
    <Photo src="son.jpg" a={w(5, "Masayoshi")} b={w(5, "Its", 2)} x={1000} y={560} w={300} h={340} name="SON" rot={-2} />
    <Pill text="STARGATE" a={w(5, "Stargate")} b={w(5, "Its", 2)} x={650} y={200} size={80} color={YELLOW} />
    <Pill text="UP TO $500B" a={w(5, "five")} b={w(5, "Its", 2)} x={650} y={900} size={60} color="#FFFFFF" />
    <Pill text="AI DATA CENTERS" a={w(5, "centers")} b={w(5, "Its", 2)} x={650} y={800} size={44} color={YELLOW} />
    <Pose p="el_present" a={w(5, "January", 2)} b={w(5, "Its", 2)} x={1500} h={600} />
    <Postcard place="ABILENE, TEXAS" a={w(5, "Abilene")} b={w(5, "Look")} />
    <Pill text="RUN BY ORACLE" a={w(5, "Oracle", 4)} b={w(5, "Look")} x={960} y={300} size={56} color={ORACLE_RED} ink="#FFFFFF" />
    <Pose p="el_sell" a={w(5, "Look")} b={c(6) + 4} x={1150} h={660} glow />
    <Pill text="SAFETY (LATER)" a={w(5, "safety")} b={c(6) + 4} x={1180} y={300} size={60} color={YELLOW} />
    <Prop p="el_bill" a={w(5, "always")} b={c(6) + 4} x={560} y={600} h={300} anim="fly" />
  </>
);

const Ch6: React.FC = () => (
  <>
    <DateCard big="SEPT 10, 2025" a={c(6) + 4} b={w(6, "biggest")} />
    <Prop p="el_contract_pile" a={c(6) + 10} b={w(6, "biggest") + 4} x={640} y={1030} h={720} anim="grow" />
    <Pill text="$455B" a={w(6, "four")} b={w(6, "biggest") + 4} x={640} y={250} size={90} />
    <Pose p="el_armsfold" a={c(6) + 20} b={w(6, "biggest") + 4} x={1500} h={600} enter="right" />
    <Pose p="el_present" a={w(6, "biggest")} b={w(6, "agreed")} x={1660} h={540} />
    <Prop p="el_contract_pile" a={w(6, "biggest")} b={w(6, "OpenAI")} x={760} y={1000} h={640} anim="float" />
    <Photo src="altman.jpg" a={w(6, "OpenAI")} b={w(6, "gigawatts")} x={460} y={480} w={380} h={420} name="SAM ALTMAN" role="OPENAI" />
    <Pill text="$300B" a={w(6, "billion", 2)} b={w(6, "gigawatts")} x={1060} y={330} size={110} color={YELLOW} />
    <Years a={w(6, "2027")} b={w(6, "gigawatts")} x={1060} y={560} from={2027} to={2031} w={640} />
    <Pose p="el_sign" a={w(6, "agreed")} b={w(6, "gigawatts")} x={1660} h={540} />
    <Houses a={w(6, "gigawatts")} b={w(6, "Analysts")} x={760} y={620} litBy={w(6, "homes") + 10} />
    <Pill text="4.5 GW" a={w(6, "gigawatts")} b={w(6, "Analysts")} x={760} y={240} size={90} color={YELLOW} />
    <Pill text="≈ 4 MILLION HOMES" a={w(6, "homes")} b={w(6, "Analysts")} x={760} y={380} size={56} color="#FFFFFF" />
    <Pose p="el_cheer" a={w(6, "gigawatts") + 20} b={w(6, "Analysts")} x={1640} h={520} />
    <TwoTowers a={w(6, "Analysts")} b={w(6, "borrows")} x={720} second={w(6, "ten")} />
    <Pose p="el_nervous" a={w(6, "promise")} b={w(6, "June")} x={1560} h={600} />
    <DateCard big="2026" a={w(6, "2026")} b={w(6, "July")} />
    <DateCard big="JULY 2026" a={w(6, "July")} b={w(6, "June")} />
    <Prop p="cast_sz_tower_crane" a={w(6, "borrows")} b={w(6, "June")} x={520} y={600} h={600} />
    <Prop p="dc_chain" a={w(6, "heavily")} b={w(6, "June")} x={980} y={760} h={260} anim="swing" />
    <Pill text="S&P" a={w(6, "ratings")} b={w(6, "June")} x={980} y={260} size={56} color="#FFFFFF" />
    <Stamp text="BBB–" a={w(6, "cuts")} b={w(6, "June")} x={980} y={430} size={120} />
    <Pill text="ONE STEP ABOVE JUNK" a={w(6, "junk")} b={w(6, "June")} x={980} y={590} size={46} color={RED} ink="#FFFFFF" />
    <FortuneLine a={w(6, "June")} b={w(6, "November")} view={[2024.8, 2027]} ticks={[2025, 2026, 2027]}
      keys={[[w(6, "June"), 2026.3], [w(6, "falls"), 2026.45], [w(6, "half", 2) + 30, 2026.9]]} x={760} />
    <Pill text="–50%" a={w(6, "half", 2)} b={w(6, "November")} x={1580} y={360} size={110} color={RED} ink="#FFFFFF" />
    <DateCard big="NOV 2026" a={w(6, "November")} b={w(6, "raising")} />
    <Leaderboard a={w(6, "November")} b={w(6, "raising")} x={720} slideA={w(6, "afternoon")} slideB={w(6, "ten", 2) + 20} />
    <Pill text="–$250B" a={w(6, "fifty", 2)} b={w(6, "raising")} x={1480} y={300} size={100} color={RED} ink="#FFFFFF" />
    <Pose p="el_crown" a={w(6, "November")} b={w(6, "afternoon")} x={1520} h={600} glow />
    <Pose p="el_shrug" a={w(6, "afternoon")} b={w(6, "raising")} x={1520} h={560} />
    <Pose p="el_present" a={w(6, "raising")} b={w(6, "personally")} x={1480} h={620} />
    <DateCard big="OCT 2026" a={w(6, "October")} b={w(6, "fair")} />
    <Pill text="SON: DAVID ELLISON" a={w(6, "David")} b={w(6, "Paramount")} x={700} y={560} size={56} color="#FFFFFF" />
    <Prop p="el_studio_gates" a={w(6, "Paramount")} b={w(6, "fair")} x={700} y={700} h={500} />
    <Pill text="PARAMOUNT" a={w(6, "Paramount")} b={w(6, "fair")} x={700} y={250} size={56} color="#FFFFFF" rot={-3} />
    <Pill text="+ WARNER BROS." a={w(6, "Warner")} b={w(6, "fair")} x={700} y={350} size={56} color="#FFFFFF" rot={2} />
    <Pose p="el_sign" a={w(6, "personally")} b={w(6, "fair")} x={1480} h={620} />
    <Counter a={w(6, "forty")} b={w(6, "fair")} x={1480} y={300} v0={0} v1={40.4} fmt={(v) => `$${v.toFixed(1)}B`} size={110} />
    <Prop p="balance_scale" a={w(6, "fair")} b={w(6, "CIA")} x={960} y={640} h={560} anim="swing" rot={0} />
    <Tick a={w(6, "signed")} b={w(6, "Nobody")} x={960} y={250} />
    <Pill text="1990?" a={w(6, "1990")} b={w(6, "pattern")} x={640} y={330} size={70} color={RED} ink="#FFFFFF" />
    <Pill text="NETWORK COMPUTER?" a={w(6, "network")} b={w(6, "pattern")} x={1300} y={330} size={50} color={YELLOW} />
    <Prop p="el_oracle_folder" a={w(6, "CIA")} b={w(6, "seller")} x={330} y={640} h={330} />
    <Prop p="el_bell" a={w(6, "Sales")} b={w(6, "seller")} x={750} y={640} h={330} anim="swing" />
    <Prop p="el_netcomputer" a={w(6, "network", 2)} b={w(6, "seller")} x={1170} y={640} h={330} />
    <Prop p="el_contract_pile" a={w(6, "fortune", 2)} b={w(6, "seller")} x={1590} y={640} h={380} />
    <Pose p="el_sell" a={w(6, "seller")} b={w(6, "Twice")} x={960} h={680} glow />
    <Prop p="el_bill" a={w(6, "arrives")} b={w(6, "Somewhere") - 6} x={520} y={880} h={220} rot={-14} />
    <Prop p="el_bill" a={w(6, "Twice") + 12} b={w(6, "Somewhere") - 6} x={820} y={900} h={220} rot={10} />
    <Prop p="el_bill" a={w(6, "already")} b={w(6, "Somewhere") - 6} x={1100} y={420} h={300} anim="fly" />
    <Pose p="el_nervous" a={w(6, "Twice")} b={w(6, "Somewhere") - 6} x={1560} h={600} />
    <Pill text="AGE 82" a={w(6, "eighty-two")} b={w(6, "Somewhere") - 6} x={1560} y={300} size={64} />
    <Prop p="el_bill" a={w(6, "bill", 8) - 20} b={SUBSCRIBE_AT + 20} x={1300} y={760} h={160} anim="fly" />
  </>
);

// ── sound ───────────────────────────────────────────────────────────────────────────────────────────

const SFX: SfxCue[] = [
  { at: 4, name: "pop" },
  { at: w(1, "jumps"), name: "riser", volume: 0.5 },
  { at: w(1, "jumps") + 14, name: "cash", volume: 0.6 },
  { at: w(1, "forty", 2), name: "pop" },
  { at: w(1, "richer", 2), name: "fanfare", volume: 0.4 },
  { at: w(1, "four"), name: "coin", volume: 0.6 },
  { at: w(1, "thirteen"), name: "pop_hi" },
  { at: w(1, "capacity"), name: "stamp" },
  { at: w(1, "bell"), name: "ding" },
  { at: w(1, "Twenty-five"), name: "rewind", volume: 0.5 },
  { at: c(2), name: "rewind", volume: 0.7 },
  { at: w(2, "Chicago"), name: "whoosh", volume: 0.5 },
  { at: w(2, "dies"), name: "oops", volume: 0.4 },
  { at: w(2, "writes"), name: "typing", volume: 0.4 },
  { at: w(2, "CIA"), name: "paper" },
  { at: w(2, "Oracle"), name: "stamp" },
  { at: w(2, "thousand"), name: "coin", volume: 0.6 },
  { at: w(2, "very"), name: "whoosh_long", volume: 0.6 },
  { at: w(2, "Oracle", 2), name: "stamp" },
  { at: w(2, "skipped"), name: "boing", volume: 0.5 },
  { at: w(2, "legend"), name: "stamp" },
  { at: w(2, "salesmen"), name: "sparkle", volume: 0.6 },
  { at: w(3, "billion"), name: "cash", volume: 0.5 },
  { at: w(3, "closing"), name: "ding" },
  { at: w(3, "signed"), name: "click" },
  { at: w(3, "faster"), name: "whoosh", volume: 0.5 },
  { at: w(3, "bugs"), name: "oops", volume: 0.5 },
  { at: w(3, "fifty"), name: "impact", volume: 0.5 },
  { at: w(3, "loss"), name: "stamp" },
  { at: w(3, "four-fifths"), name: "bomb_whistle", volume: 0.4 },
  { at: w(3, "sends"), name: "swipe" },
  { at: w(4, "Bill"), name: "impact", volume: 0.5 },
  { at: w(4, "Windows"), name: "pop" },
  { at: w(4, "ridiculous") - 6, name: "typing", volume: 0.4 },
  { at: w(4, "five"), name: "coin", volume: 0.6 },
  { at: w(4, "PCs"), name: "typing", volume: 0.4 },
  { at: w(4, "disappears"), name: "oops", volume: 0.4 },
  { at: w(4, "screen"), name: "sparkle", volume: 0.5 },
  { at: w(4, "richest"), name: "fanfare", volume: 0.4 },
  { at: w(4, "detectives"), name: "paper" },
  { at: w(4, "bursts"), name: "bomb_whistle", volume: 0.4 },
  { at: w(4, "Twice"), name: "paper" },
  { at: w(4, "twice", 2), name: "paper" },
  { at: w(5, "afraid"), name: "thud", volume: 0.6 },
  { at: w(5, "absolutely"), name: "typing", volume: 0.4 },
  { at: w(5, "storm"), name: "impact", volume: 0.4 },
  { at: w(5, "China"), name: "stamp" },
  { at: w(5, "computers"), name: "click" },
  { at: w(5, "Stargate"), name: "sparkle", volume: 0.5 },
  { at: w(5, "safety"), name: "pop_hi" },
  { at: w(6, "billion", 2), name: "cash", volume: 0.5 },
  { at: w(6, "homes"), name: "sparkle", volume: 0.5 },
  { at: w(6, "ten"), name: "boing", volume: 0.5 },
  { at: w(6, "cuts"), name: "stamp" },
  { at: w(6, "half", 2), name: "bomb_whistle", volume: 0.4 },
  { at: w(6, "fifty", 2), name: "impact", volume: 0.5 },
  { at: w(6, "forty"), name: "coin", volume: 0.6 },
  { at: w(6, "signed"), name: "ding" },
  { at: w(6, "CIA"), name: "pop" },
  { at: w(6, "Sales"), name: "pop" },
  { at: w(6, "network", 2), name: "pop" },
  { at: w(6, "fortune", 2), name: "pop" },
  { at: w(6, "already"), name: "swipe" },
  { at: SUBSCRIBE_AT, name: "pop_hi" },
  { at: SUBSCRIBE_AT + ATLAS_SUBSCRIBE_TAP, name: "click" },
];

export type MusicPart = { src: string; from: number; to: number; offset?: number };
/** YouTube Audio Library beds (none used by 10_datacenters). */
const YT_MUSIC: MusicPart[] = [
  { src: "koreaunite/audio/music_standoff.mp3", from: 0, to: c(3) },
  { src: "chokepoints/music/chokepoints-bed.mp3", from: c(3), to: c(5) },
  { src: "alaska/audio/music_risen.mp3", from: c(5), to: TOTAL_FRAMES },
];
export const MusicBed: React.FC<{ parts: MusicPart[]; base?: number }> = ({ parts, base = 0.07 }) => (
  <>
    {parts.map((m, i) => {
      const last = i === parts.length - 1;
      const start = Math.max(0, m.from - 12);
      const end = last ? m.to : m.to + 24;
      const vol = (lf: number) => {
        const g = lf + start;
        return base * interpolate(g, [m.from - 12, m.from + 18, end - (last ? 40 : 30), end], [0, 1, 1, 0], clamp);
      };
      return (
        <Sequence key={i} from={start} durationInFrames={end - start}>
          <Audio src={staticFile(m.src)} volume={vol} loop startFrom={Math.round((m.offset ?? 0) * 30)} />
        </Sequence>
      );
    })}
  </>
);

const Narration: React.FC = () => (
  <>
    {CHAPTERS.map((ch) => (
      <Sequence key={ch.n} from={ch.from} durationInFrames={ch.duration}>
        <Audio src={staticFile(`ellison/ch${ch.n + 1}/narration.mp3`)} />
      </Sequence>
    ))}
  </>
);

const EndDim: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ background: `rgba(6,26,20,${atlasSubscribeDim(f)})` }} />;
};

// ── the video ───────────────────────────────────────────────────────────────────────────────────────

export const Ellison: React.FC<{ music?: MusicPart[] }> = ({ music = YT_MUSIC }) => (
  <AbsoluteFill style={{ background: "#0B1724", overflow: "hidden" }}>
    {SHOTS.map((s, i) => <ShotLayer key={i} s={s} />)}
    <Ch1 />
    <Ch2 />
    <Ch3 />
    <Ch4 />
    <Ch5 />
    <Ch6 />
    <ChapterCard />
    <Sequence from={SUBSCRIBE_AT} durationInFrames={ATLAS_SUBSCRIBE_FRAMES}>
      <EndDim />
      <div style={{ position: "absolute", left: 420, top: -440, width: 1080, height: 1920 }}><AtlasSubscribe sound={false} noDim /></div>
    </Sequence>
    <Narration />
    <MusicBed parts={music} />
    <SfxTrack cues={SFX} />
  </AbsoluteFill>
);

// ── Facebook copy: the same sound with Meta Sound Collection music, rendered as audio only ────────

const FB_MUSIC: MusicPart[] = [
  { src: "thingsworthknowing/music/long_distance.m4a", from: 0, to: c(3) },
  { src: "thingsworthknowing/music/olympic.m4a", from: c(3), to: c(5) },
  { src: "thingsworthknowing/music/anthropy.m4a", from: c(5), to: TOTAL_FRAMES },
];
export const EllisonFBAudio: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Narration />
    <MusicBed parts={FB_MUSIC} base={0.05} />
    <SfxTrack cues={SFX} />
  </AbsoluteFill>
);
