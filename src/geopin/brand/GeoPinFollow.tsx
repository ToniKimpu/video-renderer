import React from "react";
import { loadFont as loadMyanmar } from "@remotion/google-fonts/NotoSansMyanmar";
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadLuckiest } from "@remotion/google-fonts/LuckiestGuy";
import { GEOPIN, Pin } from "./GeoPinCover";

const { fontFamily: MYANMAR } = loadMyanmar("normal", { weights: ["700", "900"], subsets: ["myanmar"] });
const { fontFamily: LUCKIEST } = loadLuckiest();

/** Length of the GeoPin follow card, in frames (30 fps). */
export const GEOPIN_FOLLOW_FRAMES = 100;
/** Frame (inside the card) when the hand taps FOLLOW. */
export const GEOPIN_FOLLOW_TAP = 42;

const INK = "#14302C";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * GeoPin end card: the map dims, a white card pops up with the profile picture, the name in the
 * cover's font and the bio line, and a hand taps FOLLOW, which turns into FOLLOWING ✓.
 * Put it in a <Sequence durationInFrames={GEOPIN_FOLLOW_FRAMES}> at the end of a video.
 */
export const GeoPinFollow: React.FC<{ y?: number }> = ({ y = 980 }) => {
  const f = useCurrentFrame();
  const inT = interpolate(f, [0, 14], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  const dim = interpolate(f, [0, 10], [0, 0.45], clamp);
  const tapped = f >= GEOPIN_FOLLOW_TAP;
  const press = tapped ? interpolate(f, [GEOPIN_FOLLOW_TAP, GEOPIN_FOLLOW_TAP + 4, GEOPIN_FOLLOW_TAP + 10], [0.9, 1.08, 1], clamp) : 1;
  // hand slides up to the button, taps, and leaves
  const hx = interpolate(f, [16, GEOPIN_FOLLOW_TAP - 4, GEOPIN_FOLLOW_TAP + 18, GEOPIN_FOLLOW_TAP + 34], [760, 600, 600, 820], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const hy = interpolate(f, [16, GEOPIN_FOLLOW_TAP - 4, GEOPIN_FOLLOW_TAP + 18, GEOPIN_FOLLOW_TAP + 34], [y + 520, y + 150, y + 150, y + 560], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const handDown = f >= GEOPIN_FOLLOW_TAP - 3 && f < GEOPIN_FOLLOW_TAP + 4 ? 0.88 : 1;
  const bob = Math.sin(f / 6) * 6;
  const pinDrop = interpolate(f, [6, 18], [-260, 0], { ...clamp, easing: Easing.in(Easing.quad) });
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <div style={{ position: "absolute", inset: 0, background: `rgba(8,32,30,${dim})` }} />
      <div style={{ position: "absolute", left: 540, top: y, width: 880, transform: `translate(-50%, -50%) scale(${inT})`, background: "#FFFFFF", borderRadius: 48,
        boxShadow: "0 24px 60px rgba(0,0,0,0.4)", padding: "120px 40px 44px", display: "flex", flexDirection: "column", alignItems: "center", borderBottom: `14px solid ${GEOPIN.teal}` }}>
        {/* avatar half out of the card, with a pin dropping onto it */}
        <div style={{ position: "absolute", left: 440 - 110, top: -110, width: 220, height: 220, borderRadius: "50%", border: "10px solid #FFFFFF", boxShadow: "0 10px 26px rgba(0,0,0,0.3)", overflow: "hidden", background: GEOPIN.teal }}>
          <Img src={staticFile("geopin/brand/avatar.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ position: "absolute", left: 440 + 70, top: -150 + pinDrop + bob, width: 80, height: 110 }}>
          <Pin x={40} y={110} h={110} />
        </div>
        <div style={{ fontFamily: LUCKIEST, fontSize: 110, lineHeight: 1, paddingTop: 16, color: INK }}>
          Geo<span style={{ color: GEOPIN.red }}>Pin</span>
        </div>
        <div style={{ fontFamily: MYANMAR, fontWeight: 700, fontSize: 30, lineHeight: 1.8, color: "#5C6B68", marginTop: 6, textAlign: "center", whiteSpace: "nowrap" }}>{GEOPIN.bio} 📍</div>
        <div style={{ marginTop: 26, width: 560, height: 116, borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center", gap: 18,
          background: tapped ? "#FFFFFF" : GEOPIN.red, border: tapped ? `6px solid ${GEOPIN.teal}` : "6px solid transparent",
          boxShadow: tapped ? "none" : "0 10px 0 #A8222D", transform: `scale(${press})`, fontFamily: LUCKIEST, fontSize: 58, paddingTop: 10, color: tapped ? GEOPIN.teal : "#FFFFFF" }}>
          {tapped ? "FOLLOWING ✓" : "+ FOLLOW"}
        </div>
      </div>
      {/* the tapping hand */}
      {f >= 14 && f < GEOPIN_FOLLOW_TAP + 34 ? (
        <div style={{ position: "absolute", left: hx, top: hy, fontSize: 130, lineHeight: 1, transform: `translate(-30%, -10%) scale(${handDown}) rotate(-12deg)`, filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.35))" }}>👆</div>
      ) : null}
      {tapped && f < GEOPIN_FOLLOW_TAP + 24 ? (
        <div style={{ position: "absolute", left: 540 - 300, top: y + 140 - 80, width: 600, height: 160, borderRadius: 999, border: `8px solid ${GEOPIN.teal}`,
          transform: `scale(${1 + (f - GEOPIN_FOLLOW_TAP) / 20})`, opacity: 1 - (f - GEOPIN_FOLLOW_TAP) / 24 }} />
      ) : null}
    </div>
  );
};
