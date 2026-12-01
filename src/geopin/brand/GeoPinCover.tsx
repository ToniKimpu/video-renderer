import React from "react";
import { loadFont as loadLuckiest } from "@remotion/google-fonts/LuckiestGuy";
import { loadFont as loadMyanmar } from "@remotion/google-fonts/NotoSansMyanmar";

const { fontFamily: LUCKIEST } = loadLuckiest();
const { fontFamily: MYANMAR } = loadMyanmar("normal", { weights: ["700", "900"], subsets: ["myanmar"] });

export const GEOPIN = { teal: "#2A9D8F", tealDark: "#1E7469", red: "#E63946", yellow: "#F4C430", name: "GeoPin", bio: "ကမ္ဘာ့နိုင်ငံတွေအကြောင်း ပေါ့ပေါ့ပါးပါး မြေပုံနဲ့ ပြောပြမယ်" };

/** The GeoPin map pin: red teardrop, white dot. (x, y) = the pin's tip. */
export const Pin: React.FC<{ x: number; y: number; h: number; color?: string; opacity?: number }> = ({ x, y, h, color = GEOPIN.red, opacity = 1 }) => {
  const w = h * 0.72;
  return (
    <svg width={w} height={h} viewBox="0 0 72 100" style={{ position: "absolute", left: x - w / 2, top: y - h, opacity, overflow: "visible" }}>
      <path d="M36 98 C30 80 4 62 4 36 A32 32 0 0 1 68 36 C68 62 42 80 36 98 Z" fill={color} stroke="#14302C" strokeWidth={4} strokeLinejoin="round" />
      <circle cx={36} cy={36} r={13} fill="#fff" />
    </svg>
  );
};

// Small pins joined by a dashed route, faint, behind the name: "places on a map".
const ROUTE = [
  [150, 640], [330, 420], [560, 560], [760, 300], [1000, 250], [1180, 470], [1400, 330], [1520, 600],
];

/**
 * Facebook cover, 1640x856. Desktop shows the middle 1640x624 band, phones the middle ~1523 px width,
 * so everything that matters sits in the centre (about 1100x500).
 */
export const GeoPinCover: React.FC = () => {
  const route = ROUTE.map(([x, y], i) => (i ? `Q ${(ROUTE[i - 1][0] + x) / 2} ${Math.min(ROUTE[i - 1][1], y) - 90} ${x} ${y}` : `M ${x} ${y}`)).join(" ");
  return (
    <div style={{ position: "relative", width: 1640, height: 856, overflow: "hidden", background: GEOPIN.teal }}>
      <svg width={1640} height={856} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d={route} fill="none" stroke="#fff" strokeOpacity={0.22} strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" />
      </svg>
      {ROUTE.map(([x, y], i) => (
        <Pin key={i} x={x} y={y} h={58} color="#fff" opacity={0.22} />
      ))}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1640, height: 856, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 18 }}>
          <div style={{ position: "relative", width: 120, height: 166 }}>
            <Pin x={60} y={166} h={166} />
          </div>
          <div style={{ fontFamily: LUCKIEST, fontSize: 190, lineHeight: 1, color: "#fff", textShadow: `0 10px 0 ${GEOPIN.tealDark}`, paddingTop: 20 }}>
            Geo<span style={{ color: GEOPIN.yellow }}>Pin</span>
          </div>
        </div>
        <div style={{ fontFamily: MYANMAR, fontWeight: 700, fontSize: 52, lineHeight: 1.9, color: "#fff", marginTop: 6, padding: "4px 34px", background: "rgba(20,48,44,0.35)", borderRadius: 40 }}>
          {GEOPIN.bio}
        </div>
      </div>
    </div>
  );
};
