import React from "react";
import { useCurrentFrame } from "remotion";
import { NUNITO, Sfx, ease, pop } from "../_kit/Stage";
import { rnd } from "../_kit/Widgets";
import { BLUE, CYAN, FONT, GOLD, GREEN, INK, RED, Svg, WHITE, glide, tween } from "./kit";
import { USA, WORLD } from "./geo";

/**
 * Legacy 08 story devices: app tiles and the big phone, price tag, the application sheet that flips into the deal,
 * network dots, USA / world maps, glass towers, balance scale, line chart, profile cards, vote tokens.
 * App tiles are drawn in brand colours with simple generic symbols (no official logos).
 */

// ── app tiles ──
export type App = "fb" | "ig" | "wa" | "ms" | "meta" | "new" | "sms" | "vr" | "ai";
const TILE: Record<App, { bg: string; name: string }> = {
  fb: { bg: `linear-gradient(160deg,#4C9BFF,${BLUE} 60%,#0E58C8)`, name: "Facebook" },
  ig: { bg: "linear-gradient(45deg,#F9C440,#F77737 25%,#E1306C 55%,#9B35C2 85%)", name: "Instagram" },
  wa: { bg: "linear-gradient(160deg,#5BEA8E,#25D366 55%,#139D4C)", name: "WhatsApp" },
  ms: { bg: "linear-gradient(160deg,#3DA2FF,#7A3CFF 90%)", name: "Messenger" },
  meta: { bg: "linear-gradient(160deg,rgba(220,230,255,0.55),rgba(140,160,220,0.45))", name: "Meta" },
  new: { bg: "linear-gradient(160deg,#9AA3C7,#5D668E)", name: "" },
  sms: { bg: "linear-gradient(160deg,#8EE59E,#3FAF56)", name: "SMS" },
  vr: { bg: "linear-gradient(160deg,#5A6CFF,#2B2F8F)", name: "VR" },
  ai: { bg: "linear-gradient(160deg,#28E0D0,#1C64F2)", name: "AI" },
};
const Glyph: React.FC<{ app: App }> = ({ app }) => {
  const W = "#fff";
  const s = { fill: "none", stroke: W, strokeWidth: 7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (app === "fb") return <g fill={W}><circle cx={38} cy={38} r={11} /><circle cx={64} cy={42} r={9} opacity={0.85} /><path d="M18,76 Q20,54 38,54 Q56,54 58,76Z" /><path d="M52,74 Q54,58 64,58 Q80,58 82,74Z" opacity={0.85} /></g>;
  if (app === "ig") return <g {...s}><rect x={22} y={22} width={56} height={56} rx={17} /><circle cx={50} cy={50} r={13} /><circle cx={66} cy={34} r={2.5} fill={W} /></g>;
  if (app === "wa" || app === "ms" || app === "sms") return <g><path d="M50,22 C70,22 82,34 82,49 C82,64 70,76 50,76 C45,76 40,75 36,73 L22,79 L26,66 C21,61 18,55 18,49 C18,34 30,22 50,22Z" fill={W} />
    {[38, 50, 62].map((x) => <circle key={x} cx={x} cy={49} r={4.5} fill={app === "wa" ? "#25D366" : app === "ms" ? "#5A6CFF" : "#3FAF56"} />)}</g>;
  if (app === "new") return <g fill={W}><path d="M50,24 L56,44 L76,50 L56,56 L50,76 L44,56 L24,50 L44,44Z" /></g>;
  if (app === "vr") return <g><rect x={20} y={38} width={60} height={28} rx={12} fill={W} /><rect x={28} y={44} width={44} height={14} rx={7} fill="#2B2F8F" /></g>;
  if (app === "ai") return <g {...s}><rect x={30} y={30} width={40} height={40} rx={6} />{[38, 50, 62].map((v) => <React.Fragment key={v}><line x1={v} y1={22} x2={v} y2={30} /><line x1={v} y1={70} x2={v} y2={78} /><line x1={22} y1={v} x2={30} y2={v} /><line x1={70} y1={v} x2={78} y2={v} /></React.Fragment>)}</g>;
  return null;
};
/** one app tile (centre x,y, size w). `name` under it; `glow` pulses it; `o` fades */
export const Tile: React.FC<{ app: App; x: number; y: number; w: number; at?: number; name?: boolean; glow?: boolean; o?: number; rot?: number; label?: string; dark?: number }> = ({
  app, x, y, w, at: a = -20, name = true, glow, o = 1, rot = 0, label, dark = 0 }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const T = TILE[app], g = glow ? 0.5 + 0.5 * Math.sin(f / 7) : 0;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - w / 2, width: w, transform: `rotate(${rot}deg) scale(${pop(f, a, 9)})`, opacity: o }}>
      <div style={{ width: w, height: w, borderRadius: w * 0.24, background: T.bg, boxShadow: `0 ${w * 0.08}px ${w * 0.16}px rgba(0,0,0,0.45), inset 0 ${w * 0.04}px 0 rgba(255,255,255,0.35)${g ? `, 0 0 ${w * 0.45 * g}px ${CYAN}` : ""}`,
        border: app === "meta" ? "3px solid rgba(255,255,255,0.7)" : undefined, position: "relative", overflow: "hidden", filter: dark ? `brightness(${1 - dark * 0.6}) saturate(${1 - dark * 0.7})` : undefined }}>
        {app === "meta"
          ? <div style={{ position: "absolute", inset: w * 0.1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: w * 0.06 }}>
            {(["fb", "ig", "wa"] as App[]).map((k) => <div key={k} style={{ borderRadius: w * 0.08, background: TILE[k].bg }} />)}</div>
          : <svg viewBox="0 0 100 100" width={w} height={w}><Glyph app={app} /></svg>}
      </div>
      {name && (label ?? T.name) && <div style={{ position: "absolute", left: -w, width: w * 3, top: w * 1.06, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: Math.max(22, w * 0.2), lineHeight: 1.4, color: WHITE,
        textShadow: "0 3px 8px rgba(0,0,0,0.8)", whiteSpace: "nowrap" }}>{label ?? T.name}</div>}
    </div>
  );
};

// ── big phone ──
/** big phone drawn in code; x,y = centre, h = height. children get the screen size (draw in screen px, 0,0 = screen top left) */
export const Phone: React.FC<{ x: number; y: number; h: number; at?: number; rot?: number; glow?: string; children?: (sw: number, sh: number) => React.ReactNode; o?: number }> = ({ x, y, h, at: a = -20, rot = 0, glow = "#141A4A", children, o = 1 }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const w = h * 0.5, b = h * 0.03, sw = w - b * 2, sh = h - b * 2;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${rot}deg) scale(${pop(f, a, 10)})`, opacity: o, borderRadius: w * 0.16, background: "#05060F",
      boxShadow: `0 30px 70px rgba(0,0,0,0.6), 0 0 80px rgba(63,208,255,0.3), inset 0 0 0 3px #3A4070` }}>
      <div style={{ position: "absolute", left: b, top: b, width: sw, height: sh, borderRadius: w * 0.12, overflow: "hidden", background: `linear-gradient(170deg, ${glow}, #070920)` }}>
        {children?.(sw, sh)}
        <div style={{ position: "absolute", left: sw / 2 - sw * 0.17, top: sh * 0.015, width: sw * 0.34, height: sh * 0.03, borderRadius: 20, background: "#05060F" }} />
      </div>
    </div>
  );
};
/** home screen grid for Phone children: apps in a 3-wide grid; each [app, at] */
export const HomeGrid: React.FC<{ sw: number; sh: number; apps: [App, number][]; hi?: App; dim?: App[]; size?: number }> = ({ sw, sh, apps, hi, dim = [], size = 0.24 }) => {
  const w = sw * size, gx = sw / 3;
  return <>{apps.map(([app, a], i) => <Tile key={app + i} app={app} at={a} x={gx * (i % 3) + gx / 2} y={sh * 0.17 + Math.floor(i / 3) * w * 1.75} w={w} glow={hi === app} dark={dim.includes(app) ? 1 : 0} />)}</>;
};
/** feed of posts scrolling up inside a Phone */
export const Feed: React.FC<{ sw: number; sh: number; speed?: number; top?: number; kind?: "fb" | "ig" }> = ({ sw, sh, speed = 2.2, top = 0, kind = "fb" }) => {
  const f = useCurrentFrame(), ph = kind === "ig" ? sw * 1.18 : sw * 0.86, off = (f * speed) % ph;
  return <div style={{ position: "absolute", left: 0, top, width: sw, height: sh - top, overflow: "hidden" }}>{Array.from({ length: Math.ceil(sh / ph) + 2 }, (_, k) => {
    const y = k * ph - off, hue = (k * 67 + 200) % 360;
    return <div key={k} style={{ position: "absolute", left: sw * 0.06, top: y + sw * 0.04, width: sw * 0.88, height: ph - sw * 0.08, borderRadius: 18, background: "rgba(255,255,255,0.1)" }}>
      <div style={{ position: "absolute", left: sw * 0.04, top: sw * 0.04, width: sw * 0.1, height: sw * 0.1, borderRadius: "50%", background: `hsl(${hue},55%,62%)` }} />
      <div style={{ position: "absolute", left: sw * 0.17, top: sw * 0.06, width: sw * 0.4, height: sw * 0.035, borderRadius: 8, background: "rgba(255,255,255,0.5)" }} />
      <div style={{ position: "absolute", left: sw * 0.04, right: sw * 0.04, top: sw * 0.18, bottom: sw * (kind === "ig" ? 0.12 : 0.18), borderRadius: 12, background: `linear-gradient(160deg, hsl(${hue},60%,62%), hsl(${(hue + 50) % 360},60%,42%))` }} />
      {kind === "fb" && <div style={{ position: "absolute", left: sw * 0.04, bottom: sw * 0.06, width: sw * 0.5, height: sw * 0.035, borderRadius: 8, background: "rgba(255,255,255,0.4)" }} />}
      {kind === "ig" && <div style={{ position: "absolute", left: sw * 0.05, bottom: sw * 0.02, fontSize: sw * 0.07, color: "#FF5577" }}>♥</div>}
    </div>;
  })}</div>;
};

// ── money ──
/** gold price tag on a string, swinging; `text` can change (pass the current text) */
export const PriceTag: React.FC<{ x: number; y: number; text: string; at: number; size?: number; rot?: number }> = ({ x, y, text, at: a, size = 90, rot = 0 }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const sw = Math.sin((f - a) / 9) * 7 * Math.exp(-(f - a) / 60) + rot;
  return (
    <>
      <div style={{ position: "absolute", left: x, top: y, transformOrigin: "0 0", transform: `rotate(${sw}deg) scale(${pop(f, a, 9)})` }}>
        <div style={{ position: "absolute", left: -3, top: 0, width: 6, height: size * 0.9, background: "#E9E2C8" }} />
        <div style={{ position: "absolute", left: 0, top: size * 0.9, transform: "translateX(-50%)", background: "linear-gradient(180deg,#FFE08A,#E3A126)", border: `${Math.max(4, size / 18)}px solid ${INK}`, borderRadius: size * 0.22,
          padding: `${size * 0.1}px ${size * 0.36}px`, fontFamily: NUNITO, fontWeight: 900, fontSize: size, lineHeight: 1.15, color: INK, whiteSpace: "nowrap", boxShadow: "8px 10px 0 rgba(0,0,0,0.4)" }}>
          <div style={{ position: "absolute", left: "50%", top: size * 0.08, width: size * 0.16, height: size * 0.16, marginLeft: -size * 0.08, borderRadius: "50%", background: INK }} />
          <div style={{ paddingTop: size * 0.16 }}>{text}</div>
        </div>
      </div>
      <Sfx name="cash" at={a + 3} vol={0.4} />
    </>
  );
};

// ── the application sheet (Brian Acton, 2009) that flips into the $19B deal ──
/** `flip` = frame it turns over to the deal side; `stamp` = frame the NOT HIRED stamp lands */
export const Sheet: React.FC<{ x: number; y: number; w: number; at: number; stamp?: number; flip?: number; rot?: number; back?: string; backSub?: string }> = ({ x, y, w, at: a, stamp, flip, rot = -3, back = "$19B", backSub = "Facebook × WhatsApp" }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const t = flip === undefined ? 0 : glide(f, flip, flip + 14), sx = Math.cos(t * Math.PI), h = w * 1.3;
  const front = sx >= 0, st = stamp !== undefined && f >= stamp ? ease(f, stamp, stamp + 5) : 0;
  return (
    <>
      <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${rot}deg) scale(${pop(f, a, 9)}) scaleX(${Math.max(0.02, Math.abs(sx))})` }}>
        {front ? (
          <div style={{ position: "absolute", inset: 0, background: "#F7F8FC", borderRadius: 14, border: `5px solid ${INK}`, boxShadow: "14px 18px 0 rgba(0,0,0,0.4)", padding: w * 0.08, boxSizing: "border-box" }}>
            <div style={{ fontFamily: NUNITO, fontWeight: 900, fontSize: w * 0.085, color: INK, letterSpacing: 2 }}>JOB APPLICATION</div>
            <div style={{ display: "flex", gap: w * 0.05, marginTop: w * 0.06 }}>
              <div style={{ width: w * 0.24, height: w * 0.28, borderRadius: 10, background: "#CBD2E6", display: "flex", alignItems: "flex-end", justifyContent: "center", overflow: "hidden" }}>
                <div style={{ width: w * 0.16, height: w * 0.22, borderRadius: `${w * 0.08}px ${w * 0.08}px 0 0`, background: "#7C86A8" }} /></div>
              <div style={{ flex: 1 }}>{[0.9, 0.7, 0.8, 0.5].map((v, k) => <div key={k} style={{ height: w * 0.028, width: `${v * 100}%`, background: "#AEB6CF", borderRadius: 6, marginTop: w * 0.035 }} />)}</div>
            </div>
            {Array.from({ length: 7 }, (_, k) => <div key={k} style={{ height: w * 0.026, width: `${70 + rnd(k + 3) * 30}%`, background: "#C9CFE0", borderRadius: 6, marginTop: w * 0.045 }} />)}
            {st > 0 && <div style={{ position: "absolute", left: "50%", top: "60%", transform: `translate(-50%,-50%) rotate(-14deg) scale(${2.2 - 1.2 * st})`, opacity: Math.min(1, 0.4 + st), background: "#FBF7EE",
              border: `${w * 0.014}px solid ${INK}`, borderRadius: w * 0.04, padding: w * 0.012, boxShadow: "6px 8px 0 rgba(0,0,0,0.45)" }}>
              <div style={{ border: `${w * 0.02}px solid ${RED}`, borderRadius: w * 0.03, padding: `${w * 0.005}px ${w * 0.05}px`, color: RED, fontFamily: NUNITO, fontWeight: 900, fontSize: w * 0.11, lineHeight: 1.1, whiteSpace: "nowrap", textAlign: "center" }}>
                NOT HIRED<div style={{ fontSize: w * 0.075 }}>2009</div></div>
            </div>}
          </div>
        ) : (
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(170deg,#FFF6D8,#F3D58A)", borderRadius: 14, border: `5px solid ${INK}`, boxShadow: "14px 18px 0 rgba(0,0,0,0.4)",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: w * 0.04 }}>
            <div style={{ fontFamily: NUNITO, fontWeight: 900, fontSize: w * 0.075, color: "#6B4713", letterSpacing: 2 }}>AGREEMENT</div>
            <div style={{ fontFamily: NUNITO, fontWeight: 900, fontSize: w * 0.3, lineHeight: 1, color: "#1E6B3A", WebkitTextStroke: `${w * 0.008}px ${INK}`, paintOrder: "stroke fill" }}>{back}</div>
            <div style={{ fontFamily: NUNITO, fontWeight: 900, fontSize: w * 0.075, color: INK }}>{backSub}</div>
            <svg width={w * 0.6} height={w * 0.16} viewBox="0 0 120 30"><path d="M5,20 C20,2 28,28 42,12 S62,24 74,10 S98,26 115,8" fill="none" stroke="#1C2E66" strokeWidth={3.5} strokeLinecap="round" /></svg>
          </div>
        )}
      </div>
      {stamp !== undefined && <Sfx name="stamp" at={stamp + 4} vol={0.55} />}
      {flip !== undefined && <Sfx name="paper" at={flip} vol={0.5} />}
    </>
  );
};

// ── network of people ──
/** glowing dots joined by lines inside a box; p = 0..1 how many are joined */
export const Network: React.FC<{ x: number; y: number; w: number; h: number; n?: number; p: number; seed?: number; color?: string; dots?: number }> = ({ x, y, w, h, n = 34, p, seed = 1, color = CYAN, dots = 1 }) => {
  const f = useCurrentFrame();
  const pts = Array.from({ length: n }, (_, k) => [x + 30 + rnd(k * 3 + seed) * (w - 60), y + 30 + rnd(k * 7 + seed + 1) * (h - 60)]);
  const links: [number, number][] = [];
  pts.forEach((a, i) => { const near = pts.map((b, j) => [Math.hypot(a[0] - b[0], a[1] - b[1]), j]).filter(([, j]) => j !== i).sort((u, v) => u[0] - v[0]).slice(0, 2); near.forEach(([, j]) => i < j && links.push([i, j])); });
  return (
    <Svg>
      {links.map(([i, j], k) => {
        const t = Math.max(0, Math.min(1, p * links.length * 1.2 - k * 1.2 * 0.95));
        return t > 0 ? <line key={k} x1={pts[i][0]} y1={pts[i][1]} x2={pts[i][0] + (pts[j][0] - pts[i][0]) * t} y2={pts[i][1] + (pts[j][1] - pts[i][1]) * t} stroke={color} strokeWidth={4} strokeOpacity={0.7} /> : null;
      })}
      {pts.map(([px, py], k) => k / n <= dots ? <circle key={k} cx={px} cy={py} r={11 + 3 * Math.sin((f + k * 11) / 9)} fill={WHITE} stroke={color} strokeWidth={5} style={{ filter: `drop-shadow(0 0 8px ${color})` }} /> : null)}
    </Svg>
  );
};

// ── maps ──
type UsaPt = keyof typeof USA.pts;
/** USA map; `lit` = [point, frame, tag?]; lines fly from `hub` to each lit point */
export const UsaMap: React.FC<{ x: number; y: number; w: number; lit: [UsaPt, number, string?][]; hub?: UsaPt; at?: number }> = ({ x, y, w, lit, hub = "harvard", at: a = -20 }) => {
  const f = useCurrentFrame(), k = w / 1000, H = USA.pts[hub];
  if (f < a) return null;
  return (
    <>
      <Svg o={ease(f, a, a + 10)}>
        <g transform={`translate(${x},${y}) scale(${k})`}>
          <path d={USA.land} transform="translate(8,11)" fill="rgba(0,0,0,0.45)" />
          <path d={USA.land} fill="#26306E" stroke={CYAN} strokeWidth={4} strokeLinejoin="round" />
          <path d={USA.states} fill="none" stroke="rgba(160,220,255,0.25)" strokeWidth={1.4} />
          {lit.map(([pt, t0]) => {
            const P = USA.pts[pt], t = glide(f, t0, t0 + 14), d = Math.hypot(P[0] - H[0], P[1] - H[1]);
            if (t <= 0 || pt === hub) return null;
            const q = `M${H[0]},${H[1]} Q${(P[0] + H[0]) / 2},${(P[1] + H[1]) / 2 - d * 0.25} ${P[0]},${P[1]}`;
            return <path key={pt} d={q} fill="none" stroke={CYAN} strokeWidth={4} pathLength={1} strokeDasharray={`${t} 2`} />;
          })}
          {lit.map(([pt, t0]) => f >= t0 + (pt === hub ? 0 : 12) ? <circle key={pt} cx={USA.pts[pt][0]} cy={USA.pts[pt][1]} r={(13 + 3 * Math.sin(f / 6)) * pop(f, t0 + (pt === hub ? 0 : 12), 8)} fill={WHITE} stroke={BLUE} strokeWidth={6} /> : null)}
        </g>
      </Svg>
      {lit.map(([pt, t0, tag]) => tag && f >= t0 + 14 ? <Pin key={pt} x={x + USA.pts[pt][0] * k} y={y + USA.pts[pt][1] * k - 44} at={t0 + 14} text={tag} /> : null)}
      {lit.map(([pt, t0]) => <Sfx key={pt} name="pop" at={t0 + 12} vol={0.22} rate={1.2} />)}
    </>
  );
};
const Pin: React.FC<{ x: number; y: number; at: number; text: string }> = ({ x, y, at: a, text }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${pop(f, a, 8)})`, background: "rgba(244,247,255,0.95)", borderRadius: 22, padding: "2px 16px", fontFamily: FONT, fontWeight: 900, fontSize: 28, lineHeight: 1.5, color: INK, whiteSpace: "nowrap", boxShadow: "0 6px 14px rgba(0,0,0,0.45)" }}>{text}</div>;
};
type WPt = keyof typeof WORLD.pts;
/** world land outline; dots light up at each point (spread from `from` in order, p 0..1); `arcs` = message lines that fly between points */
export const WorldMap: React.FC<{ x: number; y: number; w: number; p: number; from?: WPt; arcs?: [WPt, WPt][]; color?: string; dotColor?: string; land?: string; question?: number }> = ({
  x, y, w, p, from = "menlopark", arcs = [], color = CYAN, dotColor = WHITE, land = "#1F2864", question }) => {
  const f = useCurrentFrame(), k = w / 1000, F = WORLD.pts[from];
  const pts = (Object.keys(WORLD.pts) as WPt[]).map((n) => ({ n, P: WORLD.pts[n], d: Math.hypot(WORLD.pts[n][0] - F[0], WORLD.pts[n][1] - F[1]) })).sort((a, b) => a.d - b.d);
  return (
    <Svg>
      <g transform={`translate(${x},${y}) scale(${k})`}>
        <path d={WORLD.land} fill={land} stroke="rgba(160,220,255,0.55)" strokeWidth={1.6} strokeLinejoin="round" />
        {pts.map(({ n, P, d }, i) => {
          if (i === 0 || p * pts.length < i) return null;
          const t = Math.min(1, p * pts.length - i), q = `M${F[0]},${F[1]} Q${(P[0] + F[0]) / 2},${(P[1] + F[1]) / 2 - d * 0.3} ${P[0]},${P[1]}`;
          return <path key={n} d={q} fill="none" stroke={color} strokeWidth={1.8} strokeOpacity={0.55} pathLength={1} strokeDasharray={`${t} 2`} />;
        })}
        {arcs.map(([a, b], i) => {
          const A = WORLD.pts[a], B = WORLD.pts[b], d = Math.hypot(A[0] - B[0], A[1] - B[1]), u = ((f + i * 23) % 70) / 70;
          const q = `M${A[0]},${A[1]} Q${(A[0] + B[0]) / 2},${(A[1] + B[1]) / 2 - d * 0.35} ${B[0]},${B[1]}`;
          return <g key={i}><path d={q} fill="none" stroke={color} strokeWidth={2.2} strokeOpacity={0.6} /><path d={q} fill="none" stroke={WHITE} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray="0.04 2" strokeDashoffset={-u} /></g>;
        })}
        {pts.map(({ n, P }, i) => p * pts.length >= i ? <circle key={n} cx={P[0]} cy={P[1]} r={5 + 1.5 * Math.sin((f + i * 13) / 8)} fill={dotColor} style={{ filter: `drop-shadow(0 0 4px ${color})` }} /> : null)}
        {question !== undefined && pts.map(({ n, P }, i) => f >= question + i * 2 && i % 3 === 0 ? <text key={`q${n}`} x={P[0]} y={P[1] - 10} textAnchor="middle" fontFamily={NUNITO} fontWeight={900} fontSize={26 * pop(f, question + i * 2, 8)} fill={RED} stroke={INK} strokeWidth={3} paintOrder="stroke">?</text> : null)}
      </g>
    </Svg>
  );
};

// ── glass towers (the three apps as buildings) ──
/** tower per app; h = full height; grow 0..1 */
export const Towers: React.FC<{ x: number; base: number; apps: App[]; h: number[]; grow: number; w?: number; gap?: number }> = ({ x, base, apps, h, grow, w = 170, gap = 60 }) => {
  const f = useCurrentFrame(), tot = apps.length * w + (apps.length - 1) * gap;
  return <>{apps.map((app, i) => {
    const hh = h[i] * Math.min(1, Math.max(0, grow * 1.4 - i * 0.2)), left = x - tot / 2 + i * (w + gap);
    if (hh < 4) return null;
    return <div key={app} style={{ position: "absolute", left, top: base - hh, width: w, height: hh }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "14px 14px 0 0", background: TILE[app].bg, opacity: 0.9, boxShadow: `0 0 40px rgba(63,208,255,0.35)`, border: "3px solid rgba(255,255,255,0.6)", overflow: "hidden" }}>
        {Array.from({ length: Math.floor(hh / 46) }, (_, r) => <div key={r} style={{ position: "absolute", left: 14, right: 14, top: 18 + r * 46, height: 22, display: "flex", gap: 10 }}>
          {[0, 1, 2].map((c) => <div key={c} style={{ flex: 1, borderRadius: 4, background: `rgba(255,255,255,${0.25 + 0.5 * (rnd(r * 3 + c + i * 50 + Math.floor(f / 20)) > 0.6 ? 1 : 0)})` }} />)}
        </div>)}
      </div>
      <Tile app={app} x={w / 2} y={-w * 0.45} w={w * 0.55} name={false} />
    </div>;
  })}</>;
};

// ── balance scale ──
/** tilt -1..1 (+ = right pan down); left / right = what sits on each pan */
export const Scale: React.FC<{ x: number; y: number; w: number; tilt: number; left?: React.ReactNode; right?: React.ReactNode; at?: number }> = ({ x, y, w, tilt, left, right, at: a = -20 }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const ang = tilt * 14, r = (ang * Math.PI) / 180, half = w / 2, dy = Math.sin(r) * half;
  const pan = (side: -1 | 1, node: React.ReactNode) => {
    const px = x + side * Math.cos(r) * half, py = y + side * dy;
    return <React.Fragment key={side}>
      <Svg><line x1={px} y1={py} x2={px - 70} y2={py + 150} stroke={GOLD} strokeWidth={5} /><line x1={px} y1={py} x2={px + 70} y2={py + 150} stroke={GOLD} strokeWidth={5} />
        <path d={`M${px - 110},${py + 150} Q${px},${py + 215} ${px + 110},${py + 150}Z`} fill="#D99C2B" stroke={INK} strokeWidth={6} /></Svg>
      <div style={{ position: "absolute", left: px, top: py + 140, transform: "translate(-50%,-100%)" }}>{node}</div>
    </React.Fragment>;
  };
  return (
    <div style={{ position: "absolute", inset: 0, transform: `scale(${pop(f, a, 10)})`, transformOrigin: `${x}px ${y}px` }}>
      <Svg>
        <rect x={x - 12} y={y} width={24} height={330} fill="#C88A22" stroke={INK} strokeWidth={6} />
        <path d={`M${x - 120},${y + 360} L${x + 120},${y + 360} L${x + 70},${y + 320} L${x - 70},${y + 320}Z`} fill="#C88A22" stroke={INK} strokeWidth={6} />
        <line x1={x - Math.cos(r) * half} y1={y - dy} x2={x + Math.cos(r) * half} y2={y + dy} stroke={INK} strokeWidth={22} strokeLinecap="round" />
        <line x1={x - Math.cos(r) * half} y1={y - dy} x2={x + Math.cos(r) * half} y2={y + dy} stroke={GOLD} strokeWidth={12} strokeLinecap="round" />
        <circle cx={x} cy={y} r={24} fill={GOLD} stroke={INK} strokeWidth={6} />
      </Svg>
      {pan(-1, left)}{pan(1, right)}
    </div>
  );
};

// ── chart ──
/** line chart in a glass card; vals 0..1; p = how much is drawn */
export const LineChart: React.FC<{ x: number; y: number; w: number; h: number; vals: number[]; p: number; color?: string; at?: number }> = ({ x, y, w, h, vals, p, color = RED, at: a = -20 }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const pts = vals.map((v, i) => [x + 40 + (i / (vals.length - 1)) * (w - 80), y + h - 40 - v * (h - 80)]);
  const d = "M" + pts.map((q) => q.join(",")).join("L");
  const end = Math.min(vals.length - 1, p * (vals.length - 1)), i0 = Math.floor(end), fr = end - i0, last = i0 < vals.length - 1 ? [pts[i0][0] + (pts[i0 + 1][0] - pts[i0][0]) * fr, pts[i0][1] + (pts[i0 + 1][1] - pts[i0][1]) * fr] : pts[i0];
  return (
    <>
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 30, background: "linear-gradient(160deg, rgba(40,48,110,0.92), rgba(12,15,46,0.94))", border: "3px solid rgba(160,220,255,0.6)", transform: `scale(${pop(f, a, 9)})`, boxShadow: "0 24px 50px rgba(0,0,0,0.5)" }} />
      <Svg>
        {[0.25, 0.5, 0.75].map((g) => <line key={g} x1={x + 40} x2={x + w - 40} y1={y + 40 + g * (h - 80)} y2={y + 40 + g * (h - 80)} stroke="rgba(160,220,255,0.18)" strokeWidth={2} />)}
        <path d={d} fill="none" stroke={color} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 2`} style={{ filter: `drop-shadow(0 0 8px ${color})` }} />
        {p > 0 && <circle cx={last[0]} cy={last[1]} r={13} fill={WHITE} stroke={color} strokeWidth={6} />}
      </Svg>
    </>
  );
};

// ── people cards ──
/** grey profile card with a silhouette (no faces); x,y centre */
export const PersonCard: React.FC<{ x: number; y: number; w: number; at?: number; rot?: number; hue?: number; o?: number }> = ({ x, y, w, at: a = -20, rot = 0, hue = 220, o = 1 }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  return <div style={{ position: "absolute", left: x - w / 2, top: y - w * 0.65, width: w, height: w * 1.3, borderRadius: w * 0.1, background: "#F4F7FF", border: `${Math.max(3, w / 40)}px solid ${INK}`, transform: `rotate(${rot}deg) scale(${pop(f, a, 8)})`, opacity: o, overflow: "hidden", boxShadow: "6px 8px 0 rgba(0,0,0,0.35)" }}>
    <div style={{ position: "absolute", left: w * 0.08, right: w * 0.08, top: w * 0.08, height: w * 0.84, borderRadius: w * 0.06, background: `hsl(${hue},35%,78%)`, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: "50%", top: w * 0.16, width: w * 0.32, height: w * 0.32, marginLeft: -w * 0.16, borderRadius: "50%", background: `hsl(${hue},20%,48%)` }} />
      <div style={{ position: "absolute", left: "50%", top: w * 0.52, width: w * 0.6, height: w * 0.5, marginLeft: -w * 0.3, borderRadius: `${w * 0.3}px ${w * 0.3}px 0 0`, background: `hsl(${hue},20%,48%)` }} />
    </div>
    <div style={{ position: "absolute", left: w * 0.12, top: w * 1.02, width: w * 0.6, height: w * 0.06, borderRadius: 6, background: "#AEB6CF" }} />
    <div style={{ position: "absolute", left: w * 0.12, top: w * 1.13, width: w * 0.4, height: w * 0.05, borderRadius: 6, background: "#C9CFE0" }} />
  </div>;
};

// ── vote tokens ──
export const Token: React.FC<{ x: number; y: number; r?: number; color?: string; at?: number }> = ({ x, y, r = 26, color = GOLD, at: a = -20 }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  return <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", boxSizing: "border-box", background: `radial-gradient(circle at 35% 30%, #fff, ${color} 65%)`, border: `${r * 0.14}px solid ${INK}`, transform: `scale(${pop(f, a, 7)})`,
    display: "flex", alignItems: "center", justifyContent: "center", fontSize: r * 0.95 }}>✓</div>;
};
/** share certificate card: class letter + votes */
export const ShareCard: React.FC<{ x: number; y: number; w: number; cls: "A" | "B"; at: number; votes: number; vAt: number }> = ({ x, y, w, cls, at: a, votes, vAt }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const col = cls === "B" ? GOLD : "#9DB4FF";
  return (
    <>
      <div style={{ position: "absolute", left: x - w / 2, top: y - w * 0.36, width: w, height: w * 0.72, boxSizing: "border-box", borderRadius: 24, background: "linear-gradient(170deg,#FDFBF2,#E9E2C8)", border: `6px solid ${INK}`, transform: `scale(${pop(f, a, 9)}) rotate(${cls === "A" ? -3 : 3}deg)`,
        boxShadow: "10px 12px 0 rgba(0,0,0,0.4)", display: "flex", alignItems: "center", gap: w * 0.06, padding: `0 ${w * 0.08}px` }}>
        <div style={{ width: w * 0.32, height: w * 0.32, borderRadius: "50%", background: col, border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: NUNITO, fontWeight: 900, fontSize: w * 0.2, color: INK }}>{cls}</div>
        <div style={{ fontFamily: NUNITO, fontWeight: 900, color: INK }}><div style={{ fontSize: w * 0.085 }}>CLASS {cls}</div><div style={{ fontSize: w * 0.06, color: "#555" }}>SHARE</div></div>
      </div>
      {Array.from({ length: votes }, (_, k) => <Token key={k} x={x - (Math.min(votes, 5) - 1) * 32 + (k % 5) * 64} y={y + w * 0.5 + Math.floor(k / 5) * 64} at={vAt + k * 3} r={27} color={col} />)}
      {Array.from({ length: votes }, (_, k) => <Sfx key={k} name="coin" at={vAt + k * 3} vol={0.2} rate={1 + k * 0.03} />)}
    </>
  );
};

// ── small things ──
/** speech-free chat bubbles flying from a to b again and again */
export const Messages: React.FC<{ from: [number, number][]; to: [number, number][]; at: number; color?: string; life?: number }> = ({ from, to, at: a, color = GREEN, life = 40 }) => {
  const f = useCurrentFrame();
  return <>{from.map(([x0, y0], k) => {
    const [x1, y1] = to[k % to.length], t0 = a + k * 7;
    if (f < t0) return null;
    const u = ((f - t0) % (life * 1.3)) / life;
    if (u > 1) return null;
    return <div key={k} style={{ position: "absolute", left: x0 + (x1 - x0) * u - 30, top: y0 + (y1 - y0) * u - 24 - Math.sin(u * Math.PI) * 60, width: 60, height: 46, borderRadius: "22px 22px 22px 6px", background: color, border: `4px solid ${INK}`, opacity: Math.min(1, u * 6, (1 - u) * 6) }}>
      <div style={{ display: "flex", gap: 6, justifyContent: "center", marginTop: 14 }}>{[0, 1, 2].map((d) => <div key={d} style={{ width: 8, height: 8, borderRadius: 4, background: "#fff" }} />)}</div></div>;
  })}</>;
};
/** big number that counts up, with a label above (centre x,y) */
export const Stat: React.FC<{ x: number; y: number; at: number; d: number; to: number; prefix?: string; suffix?: string; label?: string; size?: number; color?: string; from?: number }> = ({ x, y, at: a, d, to, prefix = "", suffix = "", label, size = 110, color = GOLD, from = 0 }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const t = ease(f, a, a + d), v = from + (to - from) * (1 - (1 - t) ** 3);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${pop(f, a, 8)})`, textAlign: "center", whiteSpace: "nowrap" }}>
      {label && <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: size * 0.34, lineHeight: 1.5, color: WHITE, textShadow: "0 3px 8px rgba(0,0,0,0.8)" }}>{label}</div>}
      <div style={{ fontFamily: NUNITO, fontWeight: 900, fontSize: size, lineHeight: 1.05, color, WebkitTextStroke: `${Math.max(5, size / 16)}px ${INK}`, paintOrder: "stroke fill", textShadow: "6px 8px 0 rgba(0,0,0,0.4)" }}>
        {prefix}{Math.round(v).toLocaleString("en-US")}{suffix}</div>
    </div>
  );
};
/** rising arrow with a glowing trail from (x0,y0) to (x1,y1); p 0..1 */
export const Rise: React.FC<{ x0: number; y0: number; x1: number; y1: number; p: number; color?: string }> = ({ x0, y0, x1, y1, p, color = CYAN }) => {
  const q = `M${x0},${y0} C${x0 + (x1 - x0) * 0.5},${y0} ${x0 + (x1 - x0) * 0.6},${y1 + (y0 - y1) * 0.3} ${x1},${y1}`;
  return <Svg><path d={q} fill="none" stroke={color} strokeWidth={16} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 2`} style={{ filter: `drop-shadow(0 0 14px ${color})` }} /></Svg>;
};
export { tween };
/** users joining: small person icons filling a box row by row; p 0..1 (no number on screen) */
export const Joiners: React.FC<{ x: number; y: number; w: number; h: number; p: number; size?: number; color?: string }> = ({ x, y, w, h, p, size = 34, color = CYAN }) => {
  const cols = Math.floor(w / (size * 1.25)), rows = Math.floor(h / (size * 1.5)), n = Math.floor(cols * rows * Math.max(0, Math.min(1, p)));
  return <Svg>{Array.from({ length: n }, (_, k) => {
    const cx = x + (k % cols) * size * 1.25 + size / 2, cy = y + Math.floor(k / cols) * size * 1.5 + size / 2;
    return <g key={k} fill={k === n - 1 ? WHITE : color} opacity={0.9}><circle cx={cx} cy={cy - size * 0.25} r={size * 0.22} /><path d={`M${cx - size * 0.38},${cy + size * 0.5} Q${cx},${cy - size * 0.15} ${cx + size * 0.38},${cy + size * 0.5}Z`} /></g>;
  })}</Svg>;
};
