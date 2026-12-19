import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { MYANMAR, NUNITO, Sfx, ease, pop } from "../_kit/Stage";
import { Puppet, RigName } from "../_kit/Puppet";
import { inStudio } from "../_kit/Wide";
import { pictureParts } from "../_kit/StandIn";
export { tween, glide, Svg } from "../_kit/StandIn";

/**
 * Legacy 08 (Zuckerberg) basics, 16:9. Look: night indigo, screen-glow blue and cyan, clean white, gold only for money.
 * Text is centred on its x,y (Banner excepted). Keep it above y 880 (subtitles start at 905).
 */
export const NIGHT = "#0D1030", INDIGO = "#1A1F4D", CYAN = "#3FD0FF", BLUE = "#1877F2", WHITE = "#F4F7FF", GOLD = "#F5B83D", RED = "#E5322A", GREEN = "#25D366", INK = "#0A0C1E";
export const FONT = `${NUNITO}, ${MYANMAR}`;
export const TINT = "rgba(10,12,40,0.62)";

const parts = pictureParts({ top: "#2B3478", bottom: "#0B0E2A", line: CYAN, text: WHITE });
export const Scn = parts.Scn, Item = parts.Item;
/** blurred, darkened scene behind boards (indigo tint by default) */
export const Back: React.FC<{ src: string; dur: number; tint?: string; start?: number }> = ({ tint = TINT, ...p }) => <parts.Back {...p} tint={tint} />;

/** Who is who. `need` = the Flow pose still to be made: until then `rig` is a stand-in. When it arrives, add its rig to _kit/Puppet, put it here and drop `need`. */
export type Who = "ref" | "side" | "shock" | "worried" | "young" | "boy" | "suit" | "meta" | "vr";
const WHO: Record<Who, { rig: RigName; need?: string }> = {
  ref: { rig: "zk" }, side: { rig: "zkSide" }, shock: { rig: "zkShock" }, worried: { rig: "zkWorried" },
  young: { rig: "zkYoung" }, boy: { rig: "zkBoy" }, suit: { rig: "zkSuit" }, meta: { rig: "zkMeta" }, vr: { rig: "zkVr" },
};
export const Man: React.FC<Omit<React.ComponentProps<typeof Puppet>, "rig"> & { rig?: Who }> = ({ rig = "ref", ...p }) => (
  <>
    <Puppet rig={WHO[rig].rig} {...p} />
    {WHO[rig].need && inStudio() && <div style={{ position: "absolute", left: p.x, top: p.y - p.h * 1.08 - 34, transform: "translateX(-50%)", fontFamily: "monospace", fontSize: 22, color: "#fff", background: "#B3261E", padding: "2px 8px", whiteSpace: "nowrap" }}>stand-in: {WHO[rig].need}</div>}
  </>
);
/** a phone held in the puppet's hand (picture px; the zk picture is 774 wide). `glow` = screen colour */
export const heldPhone = (w = 150, glow = BLUE, rot = -8) => (
  <g transform={`rotate(${rot})`}>
    <rect x={-w / 2} y={-w * 1.55} width={w} height={w * 2} rx={w * 0.16} fill={INK} stroke="#000" strokeWidth={10} />
    <rect x={-w / 2 + 12} y={-w * 1.55 + 14} width={w - 24} height={w * 2 - 28} rx={w * 0.1} fill={glow} />
    <rect x={-w / 2 + 26} y={-w * 1.2} width={w - 52} height={w * 0.5} rx={10} fill="rgba(255,255,255,0.75)" />
    <rect x={-w / 2 + 26} y={-w * 0.6} width={w - 52} height={16} rx={8} fill="rgba(255,255,255,0.6)" />
    <rect x={-w / 2 + 26} y={-w * 0.45} width={(w - 52) * 0.7} height={16} rx={8} fill="rgba(255,255,255,0.6)" />
  </g>
);
/** pen in the hand (picture px) */
export const heldPen = (rot = -30) => <g transform={`rotate(${rot})`}><rect x={-12} y={-150} width={24} height={150} rx={10} fill="#1C2340" stroke="#000" strokeWidth={6} /><polygon points="-12,0 12,0 0,30" fill={GOLD} stroke="#000" strokeWidth={5} /></g>;

// ── text ──
/** dark glass pill with a cyan rim, centred on x,y. `cross` = frame it gets struck out */
export const Lab: React.FC<{ text: string; x: number; y: number; at: number; size?: number; cross?: number; tone?: "dark" | "gold" | "red" | "green" | "blue"; sound?: boolean; until?: number }> = ({
  text, x, y, at: a, size = 52, cross, tone = "dark", sound = true, until }) => {
  const f = useCurrentFrame();
  if (f < a || (until !== undefined && f > until + 6)) return null;
  const [bg, fg, bd] = {
    dark: ["linear-gradient(180deg, rgba(34,40,92,0.94), rgba(13,16,48,0.94))", WHITE, CYAN],
    gold: ["linear-gradient(180deg,#FFD979,#E59A1E)", INK, "#FFF1C4"],
    red: ["linear-gradient(180deg,#F2544C,#B8201A)", "#FFF3F0", "#FFC9C2"],
    green: ["linear-gradient(180deg,#3BE07C,#14975A)", "#F2FFF6", "#C9F7DA"],
    blue: ["linear-gradient(180deg,#3D8DFF,#1556C9)", "#fff", "#BCD8FF"],
  }[tone];
  const t = cross === undefined ? 0 : ease(f, cross, cross + 8);
  return (
    <>
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${pop(f, a, 8)})`, opacity: (1 - 0.35 * t) * (until === undefined ? 1 : 1 - ease(f, until, until + 6)), background: bg, color: fg,
        border: `3px solid ${bd}`, borderRadius: size * 0.6, padding: `${size * 0.08}px ${size * 0.55}px`, fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.6, whiteSpace: "nowrap",
        boxShadow: `0 12px 30px rgba(0,0,0,0.5)${tone === "dark" ? ", 0 0 22px rgba(63,208,255,0.35)" : ""}` }}>
        {text}
        {t > 0 && <div style={{ position: "absolute", left: "3%", top: "50%", width: `${94 * t}%`, height: size * 0.14, marginTop: -size * 0.07, background: RED, borderRadius: 8, transform: "rotate(-2deg)", boxShadow: "0 2px 4px rgba(0,0,0,0.5)" }} />}
      </div>
      {sound && <Sfx name="pop" at={a} vol={0.26} />}
      {cross !== undefined && f >= cross - 1 && <Sfx name="pen" at={cross} vol={0.35} />}
    </>
  );
};

/** phone notification banner that slides down from the top: the chapter / year / place marker. `until` slides it back up */
export const Banner: React.FC<{ title: string; sub?: string; at: number; until?: number; icon?: React.ReactNode; x?: number; w?: number }> = ({ title, sub, at: a, until, icon, x = 960, w = 760 }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const inT = ease(f, a, a + 10), outT = until === undefined ? 0 : ease(f, until, until + 10);
  const y = -150 + 186 * (1 - (1 - inT) ** 3) - 190 * outT;
  return (
    <>
      <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 26, padding: "16px 30px", borderRadius: 38,
        background: "rgba(244,247,255,0.94)", boxShadow: "0 18px 40px rgba(0,0,0,0.45)", border: "2px solid rgba(255,255,255,0.9)" }}>
        <div style={{ width: 84, height: 84, flex: "none", borderRadius: 22, background: `linear-gradient(160deg, ${CYAN}, ${BLUE})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50 }}>{icon ?? "🔔"}</div>
        <div style={{ fontFamily: FONT, color: INK, minWidth: 0 }}>
          <div style={{ fontWeight: 900, fontSize: 50, lineHeight: 1.35, whiteSpace: "nowrap" }}>{title}</div>
          {sub && <div style={{ fontWeight: 700, fontSize: 32, lineHeight: 1.4, color: "#4A5378", whiteSpace: "nowrap" }}>{sub}</div>}
        </div>
      </div>
      <Sfx name="ding" at={a + 2} vol={0.3} />
    </>
  );
};

/** big outlined "?" (or any short text) */
export const Big: React.FC<{ text?: string; x: number; y: number; at: number; size?: number; color?: string }> = ({ text = "?", x, y, at: a, size = 260, color = CYAN }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  return (
    <>
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${pop(f, a, 9)}) rotate(${Math.sin((f - a) / 16) * 4}deg)`, fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1, color, whiteSpace: "nowrap",
        WebkitTextStroke: `${Math.max(6, size / 16)}px ${INK}`, paintOrder: "stroke fill", textShadow: `0 0 30px ${color}88, 8px 10px 0 rgba(0,0,0,0.4)` }}>{text}</div>
      <Sfx name="pop" at={a} vol={0.35} rate={0.8} />
    </>
  );
};

/** real photo as a white profile card with the name under it (x,y = photo centre, w = photo width) */
export const Profile: React.FC<{ src: string; credit?: string; ar: number; name: string; x: number; y: number; w: number; at: number; rot?: number; until?: number; sub?: string; dim?: number; silhouette?: boolean }> = ({
  src, credit, ar, name, x, y, w, at: a, rot = -2, until, sub, dim = 1, silhouette }) => {
  const f = useCurrentFrame();
  if (f < a || (until !== undefined && f > until + 8)) return null;
  const h = w / ar, s = pop(f, a, 9) * (until === undefined ? 1 : 1 - ease(f, until, until + 8));
  const flash = f < a + 7 ? 0.45 * (1 - (f - a) / 7) : 0;
  return (
    <>
      <div style={{ position: "absolute", left: x - w / 2 - 16, top: y - h / 2 - 16, width: w + 32, boxSizing: "border-box", padding: "16px 16px 0", background: "#fff", borderRadius: 28, transform: `rotate(${rot}deg) scale(${s})`,
        boxShadow: "0 24px 50px rgba(0,0,0,0.5), 0 0 0 4px rgba(63,208,255,0.6)", filter: `brightness(${dim})` }}>
        <div style={{ width: w, height: h, overflow: "hidden", borderRadius: 18, background: silhouette ? "linear-gradient(170deg,#3A4270,#1B2048)" : undefined }}>
          {silhouette ? <div style={{ position: "relative", width: "100%", height: "100%" }}><ManBust /></div> : <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%", transform: `scale(${1.02 + (f - a) * 0.0004})` }} />}
        </div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: Math.min(46, w / 7), lineHeight: 1.5, color: INK, textAlign: "center", padding: "6px 0 0", whiteSpace: "nowrap" }}>{name}</div>
        {sub && <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: Math.min(30, w / 11), lineHeight: 1.4, color: "#4A5378", textAlign: "center", whiteSpace: "nowrap" }}>{sub}</div>}
        <div style={{ fontFamily: NUNITO, fontWeight: 800, fontSize: 16, color: "#8A90A8", textAlign: "right", padding: "2px 4px 8px", whiteSpace: "nowrap", minHeight: 12 }}>{credit ? `Photo: ${credit}` : ""}</div>
      </div>
      <Sfx name="click" at={a} vol={0.4} rate={0.8} />
      {flash > 0 && <AbsoluteFill style={{ background: "#F4F8FF", opacity: flash }} />}
    </>
  );
};

/** half of the frame for side-by-side shots; children keep full-frame coordinates (left 0–960, right 960–1920) */
export const Half: React.FC<{ side: "left" | "right"; light?: number; children: React.ReactNode }> = ({ side, light = 1, children }) => (
  <div style={{ position: "absolute", left: side === "left" ? 0 : 960, top: 0, width: 960, height: 1080, overflow: "hidden", filter: `brightness(${light})`, borderRight: side === "left" ? `5px solid ${CYAN}` : undefined, boxSizing: "border-box" }}>
    <div style={{ position: "absolute", left: side === "left" ? 0 : -960, top: 0, width: 1920, height: 1080 }}>{children}</div>
  </div>
);
/** soft screen glow at a point */
export const Glow: React.FC<{ x: number; y: number; color?: string; r?: number; o?: number }> = ({ x, y, color = "63,208,255", r = 34, o = 0.32 }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ background: `radial-gradient(circle at ${x}px ${y}px, rgba(${color},${o + 0.08 * Math.sin(f / 9)}) 0%, transparent ${r}%)`, pointerEvents: "none" }} />;
};
/** dark glass card */
export const Card: React.FC<{ x: number; y: number; w: number; h: number; at?: number; children?: React.ReactNode; glow?: string }> = ({ x, y, w, h, at: a = -20, children, glow = "rgba(63,208,255,0.35)" }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  return <div style={{ position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", transform: `scale(${pop(f, a, 10)})`, borderRadius: 40, border: "3px solid rgba(160,220,255,0.7)",
    background: "linear-gradient(160deg, rgba(40,48,110,0.92), rgba(12,15,46,0.94))", boxShadow: `0 30px 60px rgba(0,0,0,0.55), 0 0 50px ${glow}` }}>{children}</div>;
};
/** screen point between the eyes of the main zk picture standing at x with height h on the floor (for binoculars etc.) */
export const eyeAt = (x: number, h: number, floor = 880): [number, number] => { const k = h / 1502; return [x + 17.5 * k, floor - 1615 * k + 425 * k]; };
/** plain male head-and-shoulders outline for a person with no free photo (Brian Acton): short hair, broad shoulders, a "?" on the chest */
export const ManBust: React.FC = () => (
  <svg viewBox="0 0 300 360" preserveAspectRatio="xMidYMax meet" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
    <path d="M18 360 C22 292 58 262 112 250 L124 226 C106 214 94 192 92 166 C84 164 80 150 84 138 C86 130 92 130 94 132 C92 96 106 64 150 62 C194 64 208 96 206 132 C208 130 214 130 216 138 C220 150 216 164 208 166 C206 192 194 214 176 226 L188 250 C242 262 278 292 282 360 Z" fill="#0B0E22" />
    <path d="M94 128 C92 86 116 56 150 56 C186 56 210 84 206 128 C200 106 186 94 150 92 C116 94 100 106 94 128 Z" fill="#05060F" />
    <text x="150" y="335" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight={900} fontSize="64" fill="rgba(255,255,255,0.22)">?</text>
  </svg>
);
/** binoculars held at Mark's eyes (rig zk, standing at x with height h on the floor): centre + width on screen, and the arm pose that brings both hands up under them */
export const binoAt = (x: number, h: number, floor = 880) => { const k = h / 1502; return { x: x + 17.5 * k, y: floor - (1615 - 445) * k, w: 300 * k }; };
export const BINO_ARM = { x: -0.6, y: -2.0 };
