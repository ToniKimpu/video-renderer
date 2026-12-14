import React from "react";
import { loadFont as loadMyanmar } from "@remotion/google-fonts/NotoSansMyanmar";
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Sfx } from "../shorts/_engine/sfx";
import { BRAND } from "./brand";
import { NUNITO } from "../shorts/_engine/paper/theme";

const { fontFamily: MYANMAR } = loadMyanmar("normal", { weights: ["700", "900"], subsets: ["myanmar"] });

/** Length of the သိချင်စရာ follow card, in frames (30 fps). */
export const TWK_FOLLOW_FRAMES = 100;
/** Frame (inside the card) when the hand taps FOLLOW. */
export const TWK_FOLLOW_TAP = 42;

const INK = "#1B2430";
const RED = "#D7263D";
const GOLD = "#F2B632";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * End card for the Page သိချင်စရာ, in the style of the GeoPin card (src/geopin/brand/GeoPinFollow.tsx):
 * the picture dims, a white card pops up with the avatar half out of it, the Page name, the tagline,
 * and a hand taps "+ FOLLOW", which turns into "FOLLOWING ✓".
 * Put it in a <Sequence durationInFrames={TWK_FOLLOW_FRAMES}> at the end of a video.
 */
export const TWKFollow: React.FC<{ y?: number; sound?: boolean }> = ({ y = 1000, sound = true }) => {
  const f = useCurrentFrame();
  const inT = interpolate(f, [0, 14], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  const dim = interpolate(f, [0, 10], [0, 0.5], clamp);
  const tapped = f >= TWK_FOLLOW_TAP;
  const press = tapped ? interpolate(f, [TWK_FOLLOW_TAP, TWK_FOLLOW_TAP + 4, TWK_FOLLOW_TAP + 10], [0.9, 1.08, 1], clamp) : 1;
  const hx = interpolate(f, [16, TWK_FOLLOW_TAP - 4, TWK_FOLLOW_TAP + 18, TWK_FOLLOW_TAP + 34], [760, 600, 600, 820], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const hy = interpolate(f, [16, TWK_FOLLOW_TAP - 4, TWK_FOLLOW_TAP + 18, TWK_FOLLOW_TAP + 34], [y + 540, y + 170, y + 170, y + 580], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const handDown = f >= TWK_FOLLOW_TAP - 3 && f < TWK_FOLLOW_TAP + 4 ? 0.88 : 1;
  const glass = Math.sin(f / 7) * 8;
  const out = interpolate(f, [TWK_FOLLOW_FRAMES - 10, TWK_FOLLOW_FRAMES], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: out }}>
      <div style={{ position: "absolute", inset: 0, background: `rgba(10,14,22,${dim})` }} />
      <div style={{ position: "absolute", left: 540, top: y, width: 900, transform: `translate(-50%, -50%) scale(${inT})`, background: "#FFFFFF", borderRadius: 48,
        boxShadow: "0 24px 60px rgba(0,0,0,0.45)", padding: "130px 40px 48px", display: "flex", flexDirection: "column", alignItems: "center", borderBottom: `14px solid ${GOLD}` }}>
        <div style={{ position: "absolute", left: 450 - 115, top: -115, width: 230, height: 230, borderRadius: "50%", border: "10px solid #FFFFFF", boxShadow: "0 10px 26px rgba(0,0,0,0.3)", overflow: "hidden", background: "#EAF2F8" }}>
          <Img src={staticFile(BRAND.avatar)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        {/* a little magnifying glass bobbing beside the avatar: "things worth knowing" */}
        <div style={{ position: "absolute", left: 450 + 90, top: -150 + glass, fontSize: 90, lineHeight: 1, transform: "rotate(-15deg)", filter: "drop-shadow(0 6px 8px rgba(0,0,0,0.3))" }}>🔍</div>
        <div style={{ fontFamily: MYANMAR, fontWeight: 900, fontSize: 104, lineHeight: 1.45, color: INK, paddingTop: 6 }}>{BRAND.name}</div>
        <div style={{ fontFamily: MYANMAR, fontWeight: 700, fontSize: 40, lineHeight: 1.7, color: "#5C6670", marginTop: 4, textAlign: "center", whiteSpace: "nowrap" }}>{BRAND.tagline} 🗺️</div>
        <div style={{ marginTop: 30, width: 580, height: 120, borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center",
          background: tapped ? "#FFFFFF" : RED, border: tapped ? `6px solid ${RED}` : "6px solid transparent", boxShadow: tapped ? "none" : "0 10px 0 #9E1527",
          transform: `scale(${press})`, fontFamily: NUNITO, fontWeight: 900, fontSize: 58, letterSpacing: 2, color: tapped ? RED : "#FFFFFF" }}>
          {tapped ? "FOLLOWING ✓" : "+ FOLLOW"}
        </div>
      </div>
      {f >= 14 && f < TWK_FOLLOW_TAP + 34 ? (
        <div style={{ position: "absolute", left: hx, top: hy, fontSize: 130, lineHeight: 1, transform: `translate(-30%, -10%) scale(${handDown}) rotate(-12deg)`, filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.35))" }}>👆</div>
      ) : null}
      {tapped && f < TWK_FOLLOW_TAP + 24 ? (
        <div style={{ position: "absolute", left: 540 - 310, top: y + 168 - 85, width: 620, height: 170, borderRadius: 999, border: `8px solid ${RED}`,
          transform: `scale(${1 + (f - TWK_FOLLOW_TAP) / 20})`, opacity: 1 - (f - TWK_FOLLOW_TAP) / 24 }} />
      ) : null}
      {sound ? <>
        <Sfx at={2} name="pop" />
        <Sfx at={TWK_FOLLOW_TAP} name="click" volume={1.4} />
      </> : null}
    </div>
  );
};
