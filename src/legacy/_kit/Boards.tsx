import React from "react";
import { AbsoluteFill, getRemotionEnvironment, useCurrentFrame } from "remotion";
import { MYANMAR, NUNITO, ease, pop } from "./Stage";

/**
 * Modern dark-glass boards (user's choice on Legacy 01, 2026-12-09: the cream `Board` is retired).
 * Copied from src/legacy/jackma/JackMa.tsx (Jack Ma keeps its own copies). Frame 1080x1920.
 * Reels safe area: nothing important below y 1560 or right of x 920.
 */
export const SAFE = { left: 40, top: 200, right: 920, bottom: 1560 };

/** dark glass card */
export const Glass: React.FC<{ x: number; y: number; w: number; h: number; at?: number; children?: React.ReactNode }> = ({ x, y, w, h, at: a = 0, children }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 56, transform: `scale(${pop(f, a, 10)})`,
      background: "linear-gradient(160deg, rgba(40,36,72,0.92), rgba(18,16,34,0.92))", border: "2px solid rgba(255,255,255,0.18)",
      boxShadow: "0 40px 80px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.25)", overflow: "hidden" }}>{children}</div>
  );
};

/** gradient pill with bold text, centred at x,y */
export const Chip: React.FC<{ text: string; x: number; y: number; at: number; from?: string; to?: string; size?: number; color?: string }> = ({ text, x, y, at: a, from = "#FDE68A", to = "#F59E0B", size = 64, color = "#1A1726" }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${pop(f, a, 8)})`, padding: `${size * 0.08}px ${size * 0.5}px`, borderRadius: size,
    background: `linear-gradient(135deg, ${from}, ${to})`, color, fontFamily: `${NUNITO}, ${MYANMAR}`, fontWeight: 900, fontSize: size, whiteSpace: "nowrap", boxShadow: "0 12px 30px rgba(0,0,0,0.45)" }}>{text}</div>;
};

/** vertical glowing pill bar (level 0..1 of h), optional chip label under it */
export const PillBar: React.FC<{ x: number; top: number; h: number; level: number; from: string; to: string; glow: string; chip?: string; icon?: string; at: number; w?: number }> = ({ x, top, h, level, from, to, glow, chip, icon, at: a, w = 180 }) => {
  const f = useCurrentFrame();
  const fill = Math.max(w * 0.5, h * level);
  return (
    <div style={{ position: "absolute", left: x - w / 2, top, width: w, height: h + 150, opacity: ease(f, a, a + 8), transform: `translateY(${(1 - ease(f, a, a + 10)) * 40}px)` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, borderRadius: w / 2, background: "rgba(255,255,255,0.08)", border: "2px solid rgba(255,255,255,0.14)", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, bottom: 0, width: w, height: fill, borderRadius: w / 2, background: `linear-gradient(180deg, ${from}, ${to})`, boxShadow: `0 0 50px ${glow}` }}>
          <div style={{ position: "absolute", left: 18, top: 16, width: w - 36, height: 26, borderRadius: 13, background: "rgba(255,255,255,0.35)" }} />
          {icon && <div style={{ position: "absolute", left: w / 2 - 40, top: 46, width: 80, height: 80, borderRadius: 40, background: "rgba(255,255,255,0.92)", color: to,
            fontFamily: NUNITO, fontWeight: 900, fontSize: 56, lineHeight: "80px", textAlign: "center" }}>{icon}</div>}
        </div>
      </div>
      {chip && <div style={{ position: "absolute", left: -80, width: w + 160, top: h + 34, textAlign: "center" }}>
        <span style={{ display: "inline-block", padding: "10px 34px", borderRadius: 40, background: `linear-gradient(135deg, ${from}, ${to})`, color: "#fff", fontFamily: NUNITO, fontWeight: 900,
          fontSize: 54, boxShadow: `0 10px 30px ${glow}`, whiteSpace: "nowrap" }}>{chip}</span>
      </div>}
    </div>
  );
};

/** horizontal glowing bar (for comparisons): fills to `level` of w between at..at+d */
export const HBar: React.FC<{ x: number; y: number; w: number; h?: number; level: number; at: number; d?: number; from: string; to: string; glow?: string; label?: string }> = ({ x, y, w, h = 70, level, at: a, d = 20, from, to, glow = "rgba(0,0,0,0)", label }) => {
  const f = useCurrentFrame();
  const t = ease(f, a, a + d);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: h / 2, background: "rgba(255,255,255,0.08)", border: "2px solid rgba(255,255,255,0.14)", opacity: ease(f, a - 6, a) }}>
      <div style={{ position: "absolute", left: 0, top: 0, height: h, width: Math.max(h, w * level * t), borderRadius: h / 2, background: `linear-gradient(90deg, ${from}, ${to})`, boxShadow: `0 0 40px ${glow}` }} />
      {label && <div style={{ position: "absolute", left: 24, top: 0, height: h, lineHeight: `${h}px`, fontFamily: `${NUNITO}, ${MYANMAR}`, fontWeight: 900, fontSize: h * 0.5, color: "#fff", textShadow: "0 2px 6px rgba(0,0,0,0.6)", whiteSpace: "nowrap" }}>{label}</div>}
    </div>
  );
};

/** small legal pill ("prosecutors say", "alleged", "not charged") — required on every smuggling / spy shot. Top-left anchored. */
export const LegalPill: React.FC<{ text: string; x: number; y: number; at: number; size?: number }> = ({ text, x, y, at: a, size = 40 }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${pop(f, a, 8)})`, transformOrigin: "0 50%", display: "flex", alignItems: "center", gap: size * 0.3,
      padding: `${size * 0.18}px ${size * 0.55}px`, borderRadius: size, background: "rgba(22,19,36,0.9)", border: "3px solid #F59E0B",
      fontFamily: `${NUNITO}, ${MYANMAR}`, fontWeight: 800, fontSize: size, color: "#FDE68A", whiteSpace: "nowrap", boxShadow: "0 8px 20px rgba(0,0,0,0.45)" }}>
      <span style={{ fontSize: size * 0.9 }}>⚖</span>{text}
    </div>
  );
};

/** Studio-only guide: shades the Reels UI area (x > 920, y > 1560). Never shows in renders. */
export const SafeGuide: React.FC = () => {
  if (getRemotionEnvironment().isRendering) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: SAFE.right, top: 0, right: 0, bottom: 0, background: "rgba(255,0,80,0.10)", borderLeft: "2px dashed rgba(255,0,80,0.6)" }} />
      <div style={{ position: "absolute", left: 0, top: SAFE.bottom, right: 0, bottom: 0, background: "rgba(255,0,80,0.10)", borderTop: "2px dashed rgba(255,0,80,0.6)" }} />
    </AbsoluteFill>
  );
};
