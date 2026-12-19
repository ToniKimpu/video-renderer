import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { GOLD, HANDWRITE, MYANMAR, NUNITO, Sfx, ease, pop } from "./Stage";
import { RIGS, RigName } from "./Puppet";

/** Shared Legacy Tales widgets (moved from jackma/kit.tsx, 2026-12-10). Frame 1080x1920; main subject centre x 480 (Reels UI covers x > 920, y > 1560). */
export const CX = 480;

/** feet y for a close-up whose head top lands at screen y `top` (h = picture height passed to <Puppet>) */
export const closeY = (rig: RigName, h: number, top: number) => {
  const r = RIGS[rig];
  return top + (r.hips[0].y + r.leg - 55) * (h / r.h);
};

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

/** number that counts up from 0 to `to` between local frames at..at+d */
export const Counter: React.FC<{ to: number; at: number; d: number; x: number; y: number; prefix?: string; suffix?: string; size?: number; color?: string; from?: number }> = ({
  to, at: a, d, x, y, prefix = "", suffix = "", size = 120, color = GOLD, from = 0 }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const t = ease(f, a, a + d);
  const v = from + (to - from) * (1 - Math.pow(1 - t, 3));
  const s = pop(f, a, 8);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, fontFamily: NUNITO, fontWeight: 900, fontSize: size, color,
      whiteSpace: "nowrap", WebkitTextStroke: `${Math.max(4, size / 18)}px #1A1726`, paintOrder: "stroke fill", textShadow: "6px 8px 0 rgba(0,0,0,0.4)" }}>
      {prefix}{fmt(v)}{suffix}
    </div>
  );
};
/** ticking sound while a Counter runs */
export const CountTicks: React.FC<{ at: number; d: number; every?: number; vol?: number }> = ({ at: a, d, every = 3, vol = 0.18 }) => (
  <>{Array.from({ length: Math.floor(d / every) }, (_, k) => <Sfx key={k} name="tick" at={a + k * every} vol={vol} rate={1 + (k % 4) * 0.05} />)}</>
);

/** rubber stamp (NO, STOP, FREE…) that slams down */
export const Stamp: React.FC<{ text: string; x: number; y: number; at: number; size?: number; rot?: number; color?: string; sound?: boolean }> = ({
  text, x, y, at: a, size = 150, rot = -12, color = "#D7261E", sound = true }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const t = ease(f, a, a + 5);
  const sc = 2.2 - 1.2 * t;
  return (
    <>
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${sc})`, opacity: Math.min(1, 0.4 + t),
        background: "#FBF7EE", border: `${Math.max(6, size / 22)}px solid #1A1726`, borderRadius: size / 5, padding: size * 0.06,
        boxShadow: `${size / 14}px ${size / 11}px 0 rgba(0,0,0,0.5)` }}>
        <div style={{ border: `${size / 11}px solid ${color}`, borderRadius: size / 7, padding: `${size * 0.01}px ${size * 0.2}px`, color, fontFamily: NUNITO, fontWeight: 900,
          fontSize: size, lineHeight: 1.1, letterSpacing: size * 0.04, whiteSpace: "nowrap" }}>{text}</div>
      </div>
      {sound && <Sfx name="stamp" at={a + 4} vol={0.55} />}
    </>
  );
};

/** hand-drawn tick or cross that draws itself */
export const Mark: React.FC<{ ok: boolean; x: number; y: number; at: number; size?: number }> = ({ ok, x, y, at: a, size = 110 }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const t = ease(f, a, a + 7), t2 = ease(f, a + 4, a + 11);
  const c = ok ? "#2E9E44" : "#D7261E";
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", left: x - size / 2, top: y - size / 2, overflow: "visible" }}>
      {ok
        ? <path d="M12,55 L40,82 L90,18" fill="none" stroke={c} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={130} strokeDashoffset={130 * (1 - t)} />
        : <>
          <path d="M18,18 L82,82" fill="none" stroke={c} strokeWidth={16} strokeLinecap="round" strokeDasharray={92} strokeDashoffset={92 * (1 - t)} />
          <path d="M82,18 L18,82" fill="none" stroke={c} strokeWidth={16} strokeLinecap="round" strokeDasharray={92} strokeDashoffset={92 * (1 - t2)} />
        </>}
    </svg>
  );
};

/** simple person icon (head + shoulders) */
export const PersonIcon: React.FC<{ x: number; y: number; size?: number; fill?: string; scale?: number }> = ({ x, y, size = 120, fill = "#8A8FA0", scale = 1 }) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 100 130" style={{ position: "absolute", left: x - size / 2, top: y - size * 0.65, transform: `scale(${scale})`, overflow: "visible" }}>
    <circle cx={50} cy={32} r={26} fill={fill} stroke="#1A1726" strokeWidth={6} />
    <path d="M8,126 Q8,66 50,66 Q92,66 92,126 Z" fill={fill} stroke="#1A1726" strokeWidth={6} strokeLinejoin="round" />
  </svg>
);

/** deterministic pseudo-random */
export const rnd = (k: number) => {
  const s = Math.sin(k * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

export const Confetti: React.FC<{ n?: number; on?: number }> = ({ n = 70, on = 1 }) => {
  const f = useCurrentFrame();
  const cols = ["#E8B54A", "#D7261E", "#2E9E44", "#2F6FD6", "#F3EBDD", "#C04BD0"];
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: on }}>
      {Array.from({ length: n }, (_, k) => {
        const sp = 4 + rnd(k) * 6;
        const y = ((f * sp + rnd(k + 9) * 2100) % 2100) - 100;
        const x = rnd(k + 3) * 1080 + Math.sin((f + k * 20) / 18) * 30;
        return <rect key={k} x={x} y={y} width={14} height={24} rx={3} fill={cols[k % cols.length]} transform={`rotate(${(f * (3 + (k % 5)) + k * 40) % 360} ${x + 7} ${y + 12})`} />;
      })}
    </svg>
  );
};

export const Rain: React.FC<{ n?: number; opacity?: number }> = ({ n = 90, opacity = 0.35 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity }}>
      {Array.from({ length: n }, (_, k) => {
        const y = ((f * (38 + rnd(k) * 20) + rnd(k + 5) * 2000) % 2000) - 80;
        const x = rnd(k + 2) * 1140 - 30 - y * 0.08;
        return <line key={k} x1={x} y1={y} x2={x - 6} y2={y + 60} stroke="#CFE2FF" strokeWidth={3} strokeLinecap="round" />;
      })}
    </svg>
  );
};

/** camera flashes in a crowd at the given local frames */
export const Flashes: React.FC<{ at: number[]; area?: [number, number, number, number] }> = ({ at, area = [60, 1350, 900, 1850] }) => {
  const f = useCurrentFrame();
  return (
    <>
      {at.map((a, k) => {
        if (f < a || f > a + 8) return null;
        const o = 1 - (f - a) / 8;
        const x = area[0] + rnd(k + 1) * (area[2] - area[0]), y = area[1] + rnd(k + 7) * (area[3] - area[1]);
        return (
          <svg key={k} width={260} height={260} viewBox="-130 -130 260 260" style={{ position: "absolute", left: x - 130, top: y - 130, opacity: o }}>
            <circle r={36} fill="#fff" />
            <path d="M0,-120 L12,-12 L120,0 L12,12 L0,120 L-12,12 L-120,0 L-12,-12 Z" fill="#fff" />
          </svg>
        );
      })}
    </>
  );
};
export const flashSfx = (at: number[]) => at.map((a, k) => <Sfx key={k} name="click" at={a} vol={0.3} rate={0.8} />);

/** white-framed photo of a scene (or any picture), tilted */
export const Polaroid: React.FC<{ src: string; x: number; y: number; w: number; at: number; rot?: number; ox?: string; caption?: React.ReactNode; filter?: string }> = ({
  src, x, y, w, at: a, rot = -4, ox = "50% 50%", caption, filter }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const s = pop(f, a, 9);
  const h = w * 0.82;
  return (
    <div style={{ position: "absolute", left: x - w / 2 - 18, top: y - h / 2 - 18, width: w + 36, transform: `rotate(${rot}deg) scale(${s})`, background: "#FBF7EE",
      padding: "18px 18px 60px", boxShadow: "10px 14px 0 rgba(0,0,0,0.4)", border: "4px solid #1A1726" }}>
      <div style={{ width: w, height: h, overflow: "hidden", border: "3px solid #1A1726" }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: ox, filter }} />
      </div>
      {caption && <div style={{ position: "absolute", left: 0, right: 0, bottom: 6, textAlign: "center", fontFamily: HANDWRITE, fontWeight: 700, fontSize: 46, color: "#1A1726" }}>{caption}</div>}
    </div>
  );
};

/** tear-off calendar page; changes from `from` to `to` day at `flip` */
export const Calendar: React.FC<{ x: number; y: number; month: string; day: number; at: number; nextDay?: number; flip?: number; w?: number }> = ({ x, y, month, day, at: a, nextDay, flip, w = 360 }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const s = pop(f, a, 9);
  const flipped = flip !== undefined && nextDay !== undefined && f >= flip;
  const ft = flip !== undefined ? ease(f, flip, flip + 10) : 0;
  const page = (d: number, extra?: React.CSSProperties) => (
    <div style={{ position: "absolute", inset: 0, background: "#FBF7EE", border: "6px solid #1A1726", borderRadius: 18, overflow: "hidden", ...extra }}>
      <div style={{ height: w * 0.28, background: "#D7261E", borderBottom: "6px solid #1A1726", color: "#fff", fontFamily: NUNITO, fontWeight: 900, fontSize: w * 0.17,
        display: "flex", alignItems: "center", justifyContent: "center", letterSpacing: 4 }}>{month}</div>
      <div style={{ textAlign: "center", fontFamily: NUNITO, fontWeight: 900, fontSize: w * 0.5, color: "#1A1726", lineHeight: 1.25 }}>{d}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - w * 0.55, width: w, height: w * 1.1, transform: `scale(${s})` }}>
      {flipped && page(nextDay!)}
      {(!flipped || ft < 1) && page(day, flipped ? { transform: `translateY(${ft * 500}px) rotate(${ft * 25}deg)`, opacity: 1 - ft } : undefined)}
    </div>
  );
};

/** wall clock whose minute hand sweeps `turns` times between a..a+d */
export const Clock: React.FC<{ x: number; y: number; r?: number; at: number; d: number; turns?: number }> = ({ x, y, r = 170, at: a, d, turns = 1 }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const s = pop(f, a, 9);
  const t = ease(f, a + 6, a + d);
  const mA = t * 360 * turns, hA = 300 + t * 30 * turns;
  return (
    <svg width={r * 2 + 40} height={r * 2 + 40} viewBox={`${-r - 20} ${-r - 20} ${r * 2 + 40} ${r * 2 + 40}`}
      style={{ position: "absolute", left: x - r - 20, top: y - r - 20, transform: `scale(${s})` }}>
      <circle r={r} fill="#F6EEDC" stroke="#1A1726" strokeWidth={12} />
      {Array.from({ length: 12 }, (_, k) => <line key={k} x1={0} y1={-r + 22} x2={0} y2={-r + 44} stroke="#1A1726" strokeWidth={9} transform={`rotate(${k * 30})`} strokeLinecap="round" />)}
      <path d={`M0,0 L0,${-r + 30} A${r - 30},${r - 30} 0 ${mA > 180 ? 1 : 0},1 ${Math.sin((mA * Math.PI) / 180) * (r - 30)},${-Math.cos((mA * Math.PI) / 180) * (r - 30)} Z`}
        fill="rgba(215,38,30,0.25)" />
      <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke="#1A1726" strokeWidth={14} strokeLinecap="round" transform={`rotate(${hA})`} />
      <line x1={0} y1={0} x2={0} y2={-r * 0.78} stroke="#1A1726" strokeWidth={9} strokeLinecap="round" transform={`rotate(${mA})`} />
      <circle r={13} fill="#1A1726" />
    </svg>
  );
};

/** vertical bar that grows to height h (bottom at y) */
export const Bar: React.FC<{ x: number; y: number; w: number; h: number; at: number; d?: number; color: string; label?: React.ReactNode }> = ({ x, y, w, h, at: a, d = 20, color, label }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const t = ease(f, a, a + d);
  const hh = Math.max(8, h * (1 - Math.pow(1 - t, 2)));
  return (
    <>
      <div style={{ position: "absolute", left: x - w / 2, top: y - hh, width: w, height: hh, background: color, border: "6px solid #1A1726", borderRadius: "14px 14px 4px 4px" }} />
      {label && <div style={{ position: "absolute", left: x - 150, width: 300, top: y + 14, textAlign: "center" }}>{label}</div>}
    </>
  );
};

/** plain text label (Nunito), centred at x */
export const Label: React.FC<{ text: string; x: number; y: number; at: number; size?: number; color?: string; font?: string }> = ({ text, x, y, at: a, size = 60, color = "#1A1726", font }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${pop(f, a, 8)})`, fontFamily: font ?? NUNITO, fontWeight: 900, fontSize: size,
      color, whiteSpace: "nowrap" }}>{text}</div>
  );
};

/** dark vignette that slowly closes in */
export const Vignette: React.FC<{ strength?: number }> = ({ strength = 0.7 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, transparent 40%, rgba(5,4,12,${strength}) 100%)` }} />
);

/** Meta Sound Collection music under the whole video (Facebook-only page), crossfaded parts */
export type MusicPart = { src: string; from: number; to: number; vol?: number; offset?: number };
export const MusicBed: React.FC<{ parts: MusicPart[]; fade?: number }> = ({ parts, fade = 30 }) => (
  <>
    {parts.map((p, i) => (
      <Sequence key={i} from={p.from} durationInFrames={p.to - p.from}>
        <Audio src={staticFile(p.src)} startFrom={p.offset ?? 0}
          volume={(fr) => (p.vol ?? 0.09) * interpolate(fr, [0, fade, p.to - p.from - fade, p.to - p.from], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
      </Sequence>
    ))}
  </>
);

/** Burmese subtitle broken into short chunks (spaces / ။), each shown for its share of the line */
export const chunks = (text: string, max = 64): string[] => {
  const toks = text.split(/(?<=[ ။၊])/);
  const out: string[] = [];
  let cur = "";
  for (const t of toks) {
    if (cur && (cur + t).trim().length > max) { out.push(cur.trim()); cur = t; } else cur += t;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
};

export { MYANMAR };
