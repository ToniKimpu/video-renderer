import { Img, staticFile } from "remotion";
import { NUNITO } from "../paper/theme";

/**
 * Badges shared by the bold story shorts. Stamp is in the name-tag family: navy with gold for
 * facts, deep red with white for verdicts. Portrait is a real photo of a real person.
 */

const GOLD = "#F2B632";

export const Stamp: React.FC<{ x: number; y: number; k: number; text: string; tone?: "navy" | "red"; size?: number; rotate?: number }> = ({ x, y, k, text, tone = "red", size = 96, rotate = -3 }) =>
  k <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${1 + (1 - Math.min(1, k)) * 0.5})`, opacity: Math.min(1, k * 1.6), fontFamily: NUNITO, fontWeight: 900, fontSize: size, lineHeight: 1.15,
      color: tone === "navy" ? "#FFD84A" : "#FFF", background: tone === "navy" ? "linear-gradient(180deg, #1B3A5C 0%, #0E2238 100%)" : "linear-gradient(180deg, #C4202B 0%, #7E0C14 100%)",
      border: `6px solid ${tone === "navy" ? GOLD : "#FFF"}`, borderRadius: 22, padding: "10px 42px", whiteSpace: "nowrap", letterSpacing: 3,
      boxShadow: `0 12px 28px rgba(0,0,0,0.55), inset 0 0 0 4px ${tone === "navy" ? "#0E2238" : "#7E0C14"}, inset 0 2px 0 6px rgba(255,255,255,0.12)`, textShadow: "0 4px 0 rgba(0,0,0,0.35)" }}>{text}</div>
  );

export const Portrait: React.FC<{ x: number; y: number; t: number; name: string; src: string; focus?: string }> = ({ x, y, t, name, src, focus = "50% 18%" }) =>
  t <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${t})`, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Img src={staticFile(src)} style={{ width: 230, height: 230, objectFit: "cover", objectPosition: focus, borderRadius: "50%", border: "8px solid #FFF", boxShadow: "0 8px 20px rgba(0,0,0,.5)" }} />
      <div style={{ marginTop: -18, background: "#12283F", color: "#FFF", fontFamily: NUNITO, fontWeight: 900, fontSize: 36, padding: "3px 16px", borderRadius: 8, whiteSpace: "nowrap" }}>{name}</div>
    </div>
  );
