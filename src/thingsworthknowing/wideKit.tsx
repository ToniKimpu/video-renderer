import { Easing, Img, staticFile } from "remotion";
import { Sprite as BaseSprite, TINOS } from "../shorts/_engine/bold/CartoonKit";
import { ramp } from "../shorts/_engine/bold/maptiler";
import { fitSize, MYANMAR, type SpriteProps } from "./kit";
import { TWKFollow } from "./TWKFollow";

/**
 * 16:9 (1920×1080) versions of the kit.tsx helpers, for the ThingsWorthKnowing YouTube remakes (first: 30
 * indonesiaislam, 2026-12-14). kit.tsx is fixed to the 1080×1920 Reel frame and its safe area (x 60–920, y ≤ 1560),
 * so these sit next to it instead of changing it. Same looks, wide frame, no Reels safe area (YouTube draws nothing
 * over the picture), only a small edge margin. ADD-only, like kit.tsx.
 *
 * Layout used with them: map focus right of centre (view cx ≈ 1150), a cartoon "stage" bottom-left (x ≈ 440, feet
 * y ≈ 1050), big top text centred at x 960, y ≈ 110.
 */
export const WW = 1920;
export const WH = 1080;
export const WSAFE = { left: 30, right: 1890, top: 30, bottom: 1055 } as const;

export const wClampX = (x: number, w: number) => Math.max(WSAFE.left + w / 2, Math.min(WSAFE.right - w / 2, x));

/** Cartoon from public/paper/props, kept inside the frame; a picture wider than maxW is shrunk to fit. */
export const makeWSprite = (framed: Set<string>, aspect: Record<string, number>, maxW = 820): React.FC<SpriteProps & { glow?: string }> => ({ glow, ...p }) => {
  const a = aspect[p.name] ?? 1;
  const h = Math.min(p.h, maxW / a);
  const w = h * a + (framed.has(p.name) ? 16 : 0);
  const y = p.anchor === "center" ? Math.min(WSAFE.bottom - h / 2, p.y) : Math.min(WSAFE.bottom, p.y);
  if (framed.has(p.name)) {
    const t = p.t ?? 1;
    return t <= 0 ? null : (
      <div style={{ position: "absolute", left: wClampX(p.x, w), top: y + (p.bob ?? 0), transform: `translate(-50%, ${p.anchor === "center" ? "-50%" : "-100%"}) scale(${Math.min(1, t)}) rotate(-1deg)`, transformOrigin: "50% 100%", opacity: Math.min(1, t * 1.5) * (p.opacity ?? 1),
        border: "8px solid #FFF", borderRadius: 20, overflow: "hidden", boxShadow: "0 16px 34px rgba(0,0,0,0.6)", height: h, maxWidth: maxW + 40 }}>
        <Img src={staticFile(`paper/props/${p.name}.png`)} style={{ height: "100%", width: "auto", display: "block", transform: `scale(${1.04 + 0.04 * Math.sin((p.bob ?? 0) / 20)})` }} />
      </div>
    );
  }
  const el = <BaseSprite {...p} h={h} x={wClampX(p.x, w)} y={y} />;
  return glow ? <div style={{ position: "absolute", inset: 0, filter: `drop-shadow(0 0 22px ${glow})` }}>{el}</div> : el;
};

export const WPopText: React.FC<{ x?: number; y?: number; k: number; text: string; size: number; color?: string }> = ({ x = 960, y = 110, k, text, size: size0, color = "#FFE14D" }) => {
  const size = fitSize(text, size0, 2 * Math.min(x - 60, WW - 60 - x));
  return k <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${k})`, textAlign: "center", whiteSpace: "nowrap",
      fontFamily: MYANMAR, fontWeight: 900, fontSize: size, lineHeight: 1.45, padding: "6px 0", color, WebkitTextStroke: `${Math.max(8, size / 8)}px #111`, paintOrder: "stroke fill", textShadow: "0 8px 0 rgba(0,0,0,0.35)" }}>{text}</div>
  );
};

/** Place label: text on a solid plate with a white border, and a pointer to the exact place. Plates stay below the top text (y ≥ minY). */
export const WTag: React.FC<{ x: number; y: number; t: number; text: string; bg?: string; size?: number; up?: number; dx?: number; minY?: number }> = ({ x, y, t, text, bg = "#111", size = 50, up = 60, dx = 0, minY = 240 }) => {
  if (t <= 0.01) return null;
  const w = 0.56 * size * [...text].length + 62;
  const cx = wClampX(x + dx, w);
  const cy = Math.min(WSAFE.bottom - 50, Math.max(minY, y - up));
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 0, width: WW, height: WH, opacity: Math.min(1, t) }}><svg width={WW} height={WH} style={{ display: "block" }}>
        <line x1={cx} y1={cy} x2={x} y2={y} stroke="#111" strokeWidth={10} strokeLinecap="round" /><line x1={cx} y1={cy} x2={x} y2={y} stroke="#FFF" strokeWidth={5} strokeLinecap="round" />
        <circle cx={x} cy={y} r={12} fill={bg} stroke="#FFF" strokeWidth={5} />
      </svg></div>
      <div style={{ position: "absolute", left: cx, top: cy, transform: `translate(-50%, -50%) scale(${Math.min(1.08, t)})`, opacity: Math.min(1, t),
        background: bg, color: "#FFF", fontFamily: MYANMAR, fontWeight: 900, fontSize: size, lineHeight: 1.45, padding: "2px 24px", borderRadius: 16, border: "5px solid #FFF",
        whiteSpace: "nowrap", boxShadow: "0 10px 22px rgba(0,0,0,0.6)", textShadow: "0 3px 0 rgba(0,0,0,0.35)" }}>{text}</div>
    </>
  );
};

export const WLayer: React.FC<{ children: React.ReactNode; o?: number }> = ({ children, o = 1 }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: WW, height: WH, opacity: o }}><svg width={WW} height={WH} style={{ display: "block", overflow: "visible" }}>{children}</svg></div>
);

export const WBox: React.FC<{ x?: number; y?: number; k: number; children: React.ReactNode; w?: number }> = ({ x = 960, y = 150, k, children, w = 700 }) =>
  k <= 0 ? null : (
    <div style={{ position: "absolute", left: wClampX(x, w), top: y, width: w, transform: `translate(-50%, -50%) scale(${0.9 + 0.1 * Math.min(1, k)})`, opacity: Math.min(1, k), padding: "14px 24px", borderRadius: 24,
      background: "rgba(12,18,26,0.92)", border: "3px solid rgba(255,255,255,0.25)", boxShadow: "0 18px 40px rgba(0,0,0,0.5)", textAlign: "center", fontFamily: MYANMAR, fontWeight: 900, color: "#FFF", lineHeight: 1.55 }}>{children}</div>
  );

/** Framed photo with a name plate, Ken Burns; (x, y) = bottom centre. */
export const WPhotoPin: React.FC<{ x: number; y: number; t: number; src: string; name?: string; w?: number; h?: number; f: number; a: number; pos?: string }> = ({ x, y, t, src, name, w = 280, h = 330, f, a, pos = "50% 25%" }) =>
  t <= 0 ? null : (
    <div style={{ position: "absolute", left: wClampX(x, w + 30), top: Math.min(WSAFE.bottom, Math.max(h + 90, y)), transform: `translate(-50%, -100%) scale(${Math.min(1.1, t)}) rotate(-2deg)`, transformOrigin: "50% 100%" }}>
      <div style={{ background: "#FFF", padding: 10, paddingBottom: name ? 4 : 10, borderRadius: 8, boxShadow: "0 14px 30px rgba(0,0,0,0.6)" }}>
        <div style={{ width: w, height: h, overflow: "hidden", borderRadius: 4 }}>
          <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${1.04 + 0.08 * ramp(f, a, 150, Easing.linear)})` }} />
        </div>
        {name ? <div style={{ fontFamily: MYANMAR, fontWeight: 900, fontSize: 32, lineHeight: 1.6, color: "#111", textAlign: "center", width: w, whiteSpace: "nowrap" }}>{name}</div> : null}
      </div>
    </div>
  );

/** Big serif year/number, centred at x 960 (auto-fit to 1500 px). */
export const WBigYear: React.FC<{ text: string; t: number; x?: number; y?: number; size?: number; color?: string }> = ({ text, t, x = 960, y = 130, size = 150, color = "#F6F2E8" }) =>
  t <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * Math.min(1, t)})`, opacity: Math.min(1, t), fontFamily: TINOS, fontWeight: 700,
      fontSize: fitSize(text, size, 1500), color, whiteSpace: "nowrap", textShadow: "0 4px 14px rgba(0,0,0,0.55)" }}>{text}</div>
  );

/** The TWK follow card, centred in the wide frame (the 1080×1920 card scaled to fit 1080 px of height). */
export const WFollow: React.FC<{ scale?: number }> = ({ scale = 0.82 }) => (
  <div style={{ position: "absolute", left: (WW - 1080) / 2, top: 0, width: 1080, height: 1920, transform: `scale(${scale})`, transformOrigin: "540px 540px" }}>
    <TWKFollow y={540} />
  </div>
);
