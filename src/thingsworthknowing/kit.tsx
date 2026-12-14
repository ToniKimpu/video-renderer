import { Easing, Img, staticFile } from "remotion";
import { Stamp } from "../shorts/_engine/bold/BadgeKit";
import { BigYear, Sprite as BaseSprite } from "../shorts/_engine/bold/CartoonKit";
import { ramp } from "../shorts/_engine/bold/maptiler";
import { SAFE } from "./safeArea";
import { loadFont as loadMyanmar } from "@remotion/google-fonts/NotoSansMyanmar";
import { loadFont as loadNunito } from "@remotion/google-fonts/Nunito";

/**
 * Shared kit for ThingsWorthKnowing (သိချင်စရာ) videos, from 29_taiwanrich (2026-12-02). Import from here in NEW videos
 * instead of copying helpers from an old video. Older videos keep their own copies on purpose, so changing this file
 * never alters a video that was already published.
 * RULE: only ADD to this file (new helpers, new optional props). Never change how an existing helper looks or behaves:
 * every video from 29 on depends on it, and old ones get re-rendered (YouTube copies).
 *
 * Contents:
 *   text & layout  PopText (big top text, auto-fit), Tag (place label + pointer, width-aware clamp), Box (dark panel),
 *                  PhotoPin (framed photo + name plate, Ken Burns), BigYearF / StampF (auto-fit), Layer (full-screen SVG),
 *                  fitSize, clampX, makeSprite(framed, aspect) (cartoon kept inside x 60–920 using its aspect ratio),
 *                  HalfImg (one picture split in two halves: grey left / glowing right)
 *   icons (SVG, drawn around 0,0, use inside <Layer>)  Arrow, Cross (red X that draws on), Sack, Coin, GoldBar, Shirt,
 *                  House, Factory (smoke), Blueprint, Chip (glow), Umbrella, Padlock, PriceTag, Crown, Rice, Person, Bag,
 *                  Bulb, FlagUS, FlagJP, FlagNL
 *   colours        GOLD, RED, BLUE, GREEN; fonts MYANMAR (Nunito + Noto Sans Myanmar), NUNITO
 */
const { fontFamily: MYANMAR_ONLY } = loadMyanmar("normal", { weights: ["900"], subsets: ["myanmar"] });
const { fontFamily: NUNITO_F } = loadNunito("normal", { weights: ["900"], subsets: ["latin"] });
export const NUNITO = NUNITO_F;
export const MYANMAR = `${NUNITO}, ${MYANMAR_ONLY}`;
export const GOLD = "#F2B632";
export const RED = "#D7261E";
export const BLUE = "#2F6FE0";
export const GREEN = "#3FBF5F";
export type XY = readonly [number, number];

export type SpriteProps = React.ComponentProps<typeof BaseSprite>;
export const clampX = (x: number, w: number) => (w >= SAFE.right - 60 ? (60 + SAFE.right) / 2 : Math.max(60 + w / 2, Math.min(SAFE.right - w / 2, x)));
/**
 * A cartoon from public/paper/props, kept fully inside the safe area using its width ÷ height (`aspect`).
 * Names in `framed` are scenes with their own painted background: shown as white-bordered picture cards.
 * Make one per video: `const Sprite = makeSprite(FRAMED, ASPECT)`.
 */
export const makeSprite = (framed: Set<string>, aspect: Record<string, number>): React.FC<SpriteProps & { glow?: string }> => ({ glow, ...p }) => {
  const FRAMED = framed, ASPECT = aspect;
  const y = p.anchor === "center" ? Math.min(SAFE.bottom - p.h / 2, p.y) : Math.min(SAFE.bottom, p.y);
  const w = p.h * (ASPECT[p.name] ?? 1) + (FRAMED.has(p.name) ? 16 : 0);
  if (FRAMED.has(p.name)) {
    const t = p.t ?? 1;
    return t <= 0 ? null : (
      <div style={{ position: "absolute", left: clampX(p.x, w), top: y + (p.bob ?? 0), transform: `translate(-50%, ${p.anchor === "center" ? "-50%" : "-100%"}) scale(${Math.min(1, t)}) rotate(-1deg)`, transformOrigin: "50% 100%", opacity: Math.min(1, t * 1.5) * (p.opacity ?? 1),
        border: "8px solid #FFF", borderRadius: 20, overflow: "hidden", boxShadow: "0 16px 34px rgba(0,0,0,0.6)", height: p.h, maxWidth: 840 }}>
        <Img src={staticFile(`paper/props/${p.name}.png`)} style={{ height: "100%", width: "auto", display: "block", transform: `scale(${1.04 + 0.04 * Math.sin((p.bob ?? 0) / 20)})` }} />
      </div>
    );
  }
  const el = <BaseSprite {...p} x={clampX(p.x, w)} y={y} />;
  return glow ? <div style={{ position: "absolute", inset: 0, filter: `drop-shadow(0 0 22px ${glow})` }}>{el}</div> : el;
};

export const fitSize = (text: string, size: number, maxW: number) => Math.min(size, maxW / (0.56 * [...text].length));
export const PopText: React.FC<{ x?: number; y: number; k: number; text: string; size: number; color?: string }> = ({ x = 540, y, k, text, size: size0, color = "#FFE14D" }) => {
  const size = fitSize(text, size0, 2 * Math.min(x - 60, SAFE.right - 20 - x));
  return k <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${k})`, textAlign: "center", whiteSpace: "nowrap",
      fontFamily: MYANMAR, fontWeight: 900, fontSize: size, lineHeight: 1.45, padding: "6px 0", color, WebkitTextStroke: `${Math.max(8, size / 8)}px #111`, paintOrder: "stroke fill", textShadow: "0 8px 0 rgba(0,0,0,0.35)" }}>{text}</div>
  );
};

/** Place label: text on a solid plate with a white border, and a pointer down to the exact place. */
export const Tag: React.FC<{ x: number; y: number; t: number; text: string; bg?: string; size?: number; up?: number; dx?: number }> = ({ x, y, t, text, bg = "#111", size = 56, up = 90, dx = 0 }) => {
  if (t <= 0.01) return null;
  const w = 0.56 * size * [...text].length + 62;
  const cx = Math.min(SAFE.right - w / 2, Math.max(60 + w / 2, x + dx));
  const cy = Math.min(SAFE.bottom - 60, Math.max(600, y - up));
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: Math.min(1, t) }}><svg width={1080} height={1920} style={{ display: "block" }}>
        <line x1={cx} y1={cy} x2={x} y2={y} stroke="#111" strokeWidth={10} strokeLinecap="round" /><line x1={cx} y1={cy} x2={x} y2={y} stroke="#FFF" strokeWidth={5} strokeLinecap="round" />
        <circle cx={x} cy={y} r={12} fill={bg} stroke="#FFF" strokeWidth={5} />
      </svg></div>
      <div style={{ position: "absolute", left: cx, top: cy, transform: `translate(-50%, -50%) scale(${Math.min(1.08, t)})`, opacity: Math.min(1, t),
        background: bg, color: "#FFF", fontFamily: MYANMAR, fontWeight: 900, fontSize: size, lineHeight: 1.45, padding: "2px 26px", borderRadius: 16, border: "5px solid #FFF",
        whiteSpace: "nowrap", boxShadow: "0 10px 22px rgba(0,0,0,0.6)", textShadow: "0 3px 0 rgba(0,0,0,0.35)" }}>{text}</div>
    </>
  );
};

export const Layer: React.FC<{ children: React.ReactNode; o?: number }> = ({ children, o = 1 }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: o }}><svg width={1080} height={1920} style={{ display: "block", overflow: "visible" }}>{children}</svg></div>
);

export const Box: React.FC<{ x?: number; y: number; k: number; children: React.ReactNode; w?: number }> = ({ x = 540, y, k, children, w = 700 }) =>
  k <= 0 ? null : (
    <div style={{ position: "absolute", left: Math.min(SAFE.right - w / 2, Math.max(w / 2 + 40, x)), top: y, width: w, transform: `translate(-50%, -50%) scale(${0.9 + 0.1 * Math.min(1, k)})`, opacity: Math.min(1, k), padding: "16px 24px", borderRadius: 24,
      background: "rgba(12,18,26,0.92)", border: "3px solid rgba(255,255,255,0.25)", boxShadow: "0 18px 40px rgba(0,0,0,0.5)", textAlign: "center", fontFamily: MYANMAR, fontWeight: 900, color: "#FFF", lineHeight: 1.55 }}>{children}</div>
  );

export const PhotoPin: React.FC<{ x: number; y: number; t: number; src: string; name?: string; w?: number; h?: number; f: number; a: number; pos?: string }> = ({ x, y, t, src, name, w = 260, h = 310, f, a, pos = "50% 25%" }) =>
  t <= 0 ? null : (
    <div style={{ position: "absolute", left: Math.min(SAFE.right - w / 2 - 10, Math.max(w / 2 + 40, x)), top: Math.min(SAFE.bottom, Math.max(h + 150, y)), transform: `translate(-50%, -100%) scale(${Math.min(1.1, t)}) rotate(-2deg)`, transformOrigin: "50% 100%" }}>
      <div style={{ background: "#FFF", padding: 10, paddingBottom: name ? 4 : 10, borderRadius: 8, boxShadow: "0 14px 30px rgba(0,0,0,0.6)" }}>
        <div style={{ width: w, height: h, overflow: "hidden", borderRadius: 4 }}>
          <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${1.04 + 0.08 * ramp(f, a, 150, Easing.linear)})` }} />
        </div>
        {name ? <div style={{ fontFamily: MYANMAR, fontWeight: 900, fontSize: 32, lineHeight: 1.6, color: "#111", textAlign: "center", width: w, whiteSpace: "nowrap" }}>{name}</div> : null}
      </div>
    </div>
  );

export const BigYearF: React.FC<React.ComponentProps<typeof BigYear>> = (p) => <BigYear {...p} size={fitSize(String(p.text), p.size ?? 150, 760)} />;
export const StampF: React.FC<React.ComponentProps<typeof Stamp>> = (p) => <Stamp {...p} size={fitSize(String(p.text), p.size ?? 90, 600)} />;

// ── small drawings in code (screen space, drawn around 0,0) ──
export const Arrow: React.FC<{ a: XY; b: XY; k: number; color: string; w?: number }> = ({ a, b, k, color, w = 18 }) => {
  if (k <= 0) return null;
  const x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k;
  const ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return <g><line x1={a[0]} y1={a[1]} x2={x} y2={y} stroke="#111" strokeWidth={w + 12} strokeLinecap="round" /><line x1={a[0]} y1={a[1]} x2={x} y2={y} stroke={color} strokeWidth={w} strokeLinecap="round" />
    <path d={`M0 ${-w * 1.9} L${w * 2.6} 0 L0 ${w * 1.9} Z`} transform={`translate(${x} ${y}) rotate(${ang})`} fill={color} stroke="#111" strokeWidth={6} strokeLinejoin="round" /></g>;
};
export const Sack: React.FC<{ c?: string; s?: number }> = ({ c = "#E9D9B0", s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M-24 30 C-34 10 -30 -14 -14 -22 L-18 -32 L18 -32 L14 -22 C30 -14 34 10 24 30 Z" fill={c} stroke="#111" strokeWidth={5} strokeLinejoin="round" />
  <path d="M-14 -22 L14 -22" stroke="#7A5A2A" strokeWidth={5} />{[-8, 0, 8].map((x) => <ellipse key={x} cx={x} cy={-38} rx={4} ry={7} fill="#E3B341" stroke="#111" strokeWidth={2} />)}
</g>;
export const Coin: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><circle r={16} fill="#FFD23F" stroke="#111" strokeWidth={4} /><circle r={9} fill="none" stroke="#C9930E" strokeWidth={3} /></g>;
export const GoldBar: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-60 26 L-40 -22 L40 -22 L60 26 Z" fill="#F2B632" stroke="#111" strokeWidth={6} strokeLinejoin="round" /><path d="M-40 -22 L-30 -10 L30 -10 L40 -22" fill="#FFE07A" stroke="#111" strokeWidth={4} /></g>;
export const Shirt: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-22 -50 L-60 -30 L-46 0 L-34 -8 L-34 50 L34 50 L34 -8 L46 0 L60 -30 L22 -50 Q0 -32 -22 -50 Z" fill="#3FA9F5" stroke="#111" strokeWidth={6} strokeLinejoin="round" /><path d="M-22 -50 Q0 -32 22 -50" fill="none" stroke="#111" strokeWidth={5} /></g>;
export const House: React.FC<{ s?: number; c?: string }> = ({ s = 1, c = "#F4E3C1" }) => <g transform={`scale(${s})`}><path d="M-20 18 L-20 -4 L0 -22 L20 -4 L20 18 Z" fill={c} stroke="#111" strokeWidth={4} strokeLinejoin="round" /><path d="M-26 -2 L0 -26 L26 -2" fill="none" stroke="#C0392B" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /><rect x={-6} y={4} width={12} height={14} fill="#8B5A2B" /></g>;
export const Factory: React.FC<{ s?: number; c?: string; smoke?: number }> = ({ s = 1, c = "#D9D2C5", smoke = 0 }) => <g transform={`scale(${s})`}>
  {smoke > 0 ? [0, 1, 2].map((i) => { const u = ((smoke + i * 12) % 36) / 36; return <circle key={i} cx={30 + u * 14} cy={-62 - u * 40} r={8 + u * 10} fill="#EEE" opacity={0.8 * (1 - u)} />; }) : null}
  <rect x={22} y={-60} width={16} height={40} fill="#8C8C8C" stroke="#111" strokeWidth={4} />
  <path d="M-46 30 L-46 -10 L-24 -26 L-24 -10 L-2 -26 L-2 -10 L20 -26 L46 -26 L46 30 Z" fill={c} stroke="#111" strokeWidth={5} strokeLinejoin="round" />
  {[-32, -10, 12, 32].map((x) => <rect key={x} x={x - 6} y={2} width={12} height={12} fill="#5DADE2" stroke="#111" strokeWidth={3} />)}
</g>;
export const Blueprint: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><rect x={-26} y={-20} width={52} height={40} rx={4} fill="#2E86DE" stroke="#FFF" strokeWidth={4} /><path d="M-16 -8 L4 -8 L4 8 L16 8 M-16 6 L-6 6" stroke="#FFF" strokeWidth={3} fill="none" /><rect x={-26} y={-20} width={52} height={40} rx={4} fill="none" stroke="#111" strokeWidth={2} /></g>;
export const Chip: React.FC<{ s?: number; glow?: number; c?: string }> = ({ s = 1, glow = 0, c = "#2B2F36" }) => <g transform={`scale(${s})`}>
  {glow > 0.01 ? <circle r={40} fill="#5CE1FF" opacity={0.35 * glow} /> : null}
  {[-12, 0, 12].map((d) => <g key={d}><rect x={d - 3} y={-30} width={6} height={10} fill="#E3B341" /><rect x={d - 3} y={20} width={6} height={10} fill="#E3B341" /><rect x={-30} y={d - 3} width={10} height={6} fill="#E3B341" /><rect x={20} y={d - 3} width={10} height={6} fill="#E3B341" /></g>)}
  <rect x={-22} y={-22} width={44} height={44} rx={6} fill={c} stroke="#111" strokeWidth={4} /><rect x={-12} y={-12} width={24} height={24} rx={3} fill={glow > 0.3 ? "#5CE1FF" : "#56606C"} />
</g>;
export const Umbrella: React.FC<{ s?: number; c?: string }> = ({ s = 1, c = "#E8483B" }) => <g transform={`scale(${s})`}>
  <path d="M-50 0 Q-50 -46 0 -48 Q50 -46 50 0 Q38 -10 25 0 Q12 -10 0 0 Q-12 -10 -25 0 Q-38 -10 -50 0 Z" fill={c} stroke="#111" strokeWidth={5} strokeLinejoin="round" />
  <path d="M0 -48 L0 40 Q0 52 -12 50" fill="none" stroke="#111" strokeWidth={6} strokeLinecap="round" />
</g>;
export const Padlock: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-20 -6 L-20 -24 Q-20 -46 0 -46 Q20 -46 20 -24 L20 -6" fill="none" stroke="#111" strokeWidth={14} /><path d="M-20 -6 L-20 -24 Q-20 -46 0 -46 Q20 -46 20 -24 L20 -6" fill="none" stroke="#C9CDD3" strokeWidth={7} /><rect x={-32} y={-8} width={64} height={52} rx={8} fill="#F2B632" stroke="#111" strokeWidth={6} /><circle cy={14} r={7} fill="#111" /></g>;
export const PriceTag: React.FC<{ text: string; c?: string; s?: number }> = ({ text, c = "#FFF", s = 1 }) => <g transform={`scale(${s})`}><path d="M-40 -20 L30 -20 L50 0 L30 20 L-40 20 Z" fill={c} stroke="#111" strokeWidth={5} strokeLinejoin="round" /><circle cx={30} cy={0} r={5} fill="#111" /><text x={-6} y={13} textAnchor="middle" fontFamily={NUNITO} fontWeight={900} fontSize={34} fill="#111">{text}</text></g>;
export const Crown: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-44 24 L-50 -24 L-22 0 L0 -34 L22 0 L50 -24 L44 24 Z" fill="#FFD23F" stroke="#111" strokeWidth={6} strokeLinejoin="round" />{[-50, 0, 50].map((x, i) => <circle key={x} cx={x} cy={i === 1 ? -38 : -28} r={7} fill="#E8483B" stroke="#111" strokeWidth={3} />)}</g>;
export const Rice: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M0 40 Q-4 0 -14 -34 M0 40 Q2 -2 12 -36 M0 40 L0 -40" fill="none" stroke="#2E7D32" strokeWidth={6} strokeLinecap="round" />{[-30, -18, -6].map((y) => <g key={y}><ellipse cx={-10} cy={y} rx={6} ry={10} fill="#F2B632" stroke="#111" strokeWidth={2} transform={`rotate(-25 -10 ${y})`} /><ellipse cx={9} cy={y - 4} rx={6} ry={10} fill="#F2B632" stroke="#111" strokeWidth={2} transform={`rotate(25 9 ${y - 4})`} /></g>)}</g>;
export const Person: React.FC<{ c: string; s?: number }> = ({ c, s = 1 }) => <g transform={`scale(${s})`}><circle cy={-34} r={16} fill={c} stroke="#111" strokeWidth={5} /><path d="M-26 30 C-26 0 -16 -14 0 -14 C16 -14 26 0 26 30 Z" fill={c} stroke="#111" strokeWidth={5} strokeLinejoin="round" /></g>;
export const Bag: React.FC<{ s?: number; c?: string }> = ({ s = 1, c = "#E3B341" }) => <g transform={`scale(${s})`}><path d="M-34 -20 C-40 10 -34 40 0 40 C34 40 40 10 34 -20 C24 -32 -24 -32 -34 -20 Z" fill={c} stroke="#111" strokeWidth={6} strokeLinejoin="round" /><path d="M-14 -34 L14 -34 L8 -22 L-8 -22 Z" fill={c} stroke="#111" strokeWidth={5} /><text y={22} textAnchor="middle" fontFamily={NUNITO} fontWeight={900} fontSize={40} fill="#111">$</text></g>;
export const Bulb: React.FC<{ f: number; s?: number }> = ({ f, s = 1 }) => <g transform={`scale(${s})`}>
  <circle r={95} fill="#FFE14D" opacity={0.25} />
  {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2 + f / 60; return <path key={i} d={`M${Math.cos(a) * 70} ${Math.sin(a) * 70 - 10} L${Math.cos(a) * 100} ${Math.sin(a) * 100 - 10}`} stroke="#FFE14D" strokeWidth={8} strokeLinecap="round" />; })}
  <path d="M0 -62 C34 -62 52 -36 52 -10 C52 12 36 24 28 38 L-28 38 C-36 24 -52 12 -52 -10 C-52 -36 -34 -62 0 -62 Z" fill="#FFE14D" stroke="#111" strokeWidth={7} strokeLinejoin="round" />
  <rect x={-26} y={38} width={52} height={14} rx={4} fill="#9AA3AD" stroke="#111" strokeWidth={6} /><rect x={-22} y={52} width={44} height={12} rx={4} fill="#9AA3AD" stroke="#111" strokeWidth={6} />
</g>;
export const Cross: React.FC<{ k: number; r?: number }> = ({ k, r = 70 }) => k <= 0 ? null : <g opacity={Math.min(1, k * 2)}>
  <path d={`M${-r} ${-r} L${-r + 2 * r * Math.min(1, k * 2)} ${-r + 2 * r * Math.min(1, k * 2)}`} stroke="#111" strokeWidth={26} strokeLinecap="round" /><path d={`M${-r} ${-r} L${-r + 2 * r * Math.min(1, k * 2)} ${-r + 2 * r * Math.min(1, k * 2)}`} stroke={RED} strokeWidth={16} strokeLinecap="round" />
  {k > 0.5 ? <><path d={`M${r} ${-r} L${r - 2 * r * Math.min(1, (k - 0.5) * 2)} ${-r + 2 * r * Math.min(1, (k - 0.5) * 2)}`} stroke="#111" strokeWidth={26} strokeLinecap="round" /><path d={`M${r} ${-r} L${r - 2 * r * Math.min(1, (k - 0.5) * 2)} ${-r + 2 * r * Math.min(1, (k - 0.5) * 2)}`} stroke={RED} strokeWidth={16} strokeLinecap="round" /></> : null}
</g>;
export const FlagUS: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><rect x={-30} y={-20} width={60} height={40} fill="#FFF" stroke="#111" strokeWidth={4} />{[0, 2, 4].map((i) => <rect key={i} x={-28} y={-18 + i * 7.2} width={56} height={5.4} fill="#C0392B" />)}<rect x={-28} y={-18} width={24} height={20} fill="#1F4E9E" /></g>;
export const FlagJP: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><rect x={-30} y={-20} width={60} height={40} fill="#FFF" stroke="#111" strokeWidth={4} /><circle r={11} fill="#C0392B" /></g>;
export const FlagNL: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><rect x={-30} y={-20} width={60} height={40} fill="#FFF" stroke="#111" strokeWidth={4} /><rect x={-28} y={-18} width={56} height={12} fill="#AE1C28" /><rect x={-28} y={6} width={56} height={12} fill="#21468B" /></g>;

/** Image with a clip (for the hands-vs-brain split). */
export const HalfImg: React.FC<{ name: string; x: number; y: number; h: number; t: number; aspect: number; left: { grey: number; o: number }; right: { glow: number } }> = ({ name, x, y, h, t, aspect, left, right }) => {
  if (t <= 0) return null;
  const w = h * aspect;
  const base: React.CSSProperties = { position: "absolute", left: x - w / 2, top: y - h, width: w, height: h, transform: `scale(${Math.min(1, t)})`, transformOrigin: "50% 100%" };
  return <>
    <Img src={staticFile(`paper/props/${name}.png`)} style={{ ...base, clipPath: "inset(0 50% 0 0)", opacity: left.o, filter: `grayscale(${left.grey}) brightness(${1 - 0.3 * left.grey}) drop-shadow(0 6px 6px rgba(0,0,0,0.35))` }} />
    <Img src={staticFile(`paper/props/${name}.png`)} style={{ ...base, clipPath: "inset(0 0 0 50%)", transform: `scale(${Math.min(1, t) * (1 + 0.08 * right.glow)})`, filter: `drop-shadow(0 0 ${8 + 30 * right.glow}px rgba(255,225,77,${0.4 + 0.6 * right.glow}))` }} />
  </>;
};

