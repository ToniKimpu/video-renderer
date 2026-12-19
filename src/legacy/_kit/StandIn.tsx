import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop, Bg, ease, pop } from "./Stage";
import { hasFile } from "./Wide";

/**
 * Shared 16:9 picture helpers with stand-ins (from Legacy 08 on; Legacy 07 keeps its own copy in jpmorgan/kit.tsx).
 * A picture not made yet shows a labelled stand-in in the video's colours and switches by itself once the file is imported.
 */
export const tween = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
/** smooth 0..1 between a and b */
export const glide = (f: number, a: number, b: number) => { const t = ease(f, a, b); return t * t * (3 - 2 * t); };
/** svg layer over the whole 1920x1080 frame */
export const Svg: React.FC<{ children: React.ReactNode; o?: number }> = ({ children, o = 1 }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: o, overflow: "visible", pointerEvents: "none" }}>{children}</svg>
);

export type StandInLook = { top: string; bottom: string; line: string; text: string };
const Missing: React.FC<{ src: string; dim?: boolean; look: StandInLook }> = ({ src, dim, look }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 35%, ${look.top} 0%, ${look.bottom} 85%)`, filter: dim ? "brightness(0.6)" : undefined }}>
    <Svg o={0.3}>
      {Array.from({ length: 9 }, (_, k) => <rect key={k} x={60 + k * 210} y={260 - (k % 3) * 60} width={150} height={560 + (k % 3) * 60} rx={18} fill="none" stroke={look.line} strokeWidth={4} />)}
      <line x1={0} y1={820} x2={1920} y2={820} stroke={look.line} strokeWidth={5} />
    </Svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 8, textAlign: "center", fontFamily: "monospace", fontSize: 26, color: look.text, opacity: 0.75 }}>to make in Flow: {src.split("/").pop()}</div>
  </AbsoluteFill>
);

/** Scene + backdrop + prop for one video's stand-in colours. */
export const pictureParts = (look: StandInLook) => {
  /** full-frame scene, slow one-way push */
  const Scn: React.FC<{ src: string; dur: number; from?: number; to?: number; ox?: string; filter?: string; start?: number }> = (p) =>
    hasFile(p.src) ? <Bg {...p} /> : <Missing src={p.src} look={look} />;
  /** blurred, darkened version of a scene behind boards and diagrams */
  const Back: React.FC<{ src: string; dur: number; tint: string; start?: number }> = ({ src, dur, tint, start }) =>
    hasFile(src) ? <Backdrop src={src} dur={dur} tint={tint} start={start} /> : <Missing src={src} dim look={look} />;
  /** prop by its centre; pops in at `at`. `name` = a legacy/props name, or a full public path (with a "/") */
  const Item: React.FC<{ name: string; x: number; y: number; w: number; at?: number; rot?: number; o?: number; scale?: number; flip?: boolean }> = ({ name, x, y, w, at: a = -20, rot = 0, o = 1, scale = 1, flip }) => {
    const f = useCurrentFrame();
    if (f < a) return null;
    const src = name.includes("/") ? name : `legacy/props/${name}.png`;
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${pop(f, a, 8) * scale})`, opacity: o }}>
        {hasFile(src)
          ? <Img src={staticFile(src)} style={{ width: w, display: "block", transform: flip ? "scaleX(-1)" : undefined }} />
          : <div style={{ width: w, height: w * 0.8, boxSizing: "border-box", background: look.bottom, border: `4px dashed ${look.line}`, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "monospace", fontSize: Math.max(14, w / 11), color: look.text }}>{src.split("/").pop()!.replace(".png", "").replace("lg_", "")}</div>}
      </div>
    );
  };
  return { Scn, Back, Item };
};
