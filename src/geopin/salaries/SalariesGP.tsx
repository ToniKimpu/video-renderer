import React, { useMemo } from "react";
import type { MusicSet } from "../../thingsworthknowing/music";
import { loadFont as loadMyanmar } from "@remotion/google-fonts/NotoSansMyanmar";
import { loadFont as loadLuckiest } from "@remotion/google-fonts/LuckiestGuy";
import { loadFont as loadNunito } from "@remotion/google-fonts/Nunito";
import { AbsoluteFill, Audio, Easing, interpolate, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { geoArea, geoDistance, geoGraticule10, geoOrthographic, geoPath, type GeoPermissibleObjects } from "d3-geo";
import * as FLAGS from "country-flag-icons/string/3x2";
import { GeoPinFollow, GEOPIN_FOLLOW_FRAMES, GEOPIN_FOLLOW_TAP } from "../brand/GeoPinFollow";
import { SfxTrack, type SfxCue } from "../../shorts/_engine/sfx";
import { Sprite } from "../../shorts/_engine/bold/CartoonKit";
import { pop, ramp } from "../../shorts/_engine/bold/maptiler";
import globe from "../continents/globe.json";
import { AUDIO_SPLIT, BAR, SUBSCRIBE_AT, T, TOTAL_FRAMES } from "./data";

const { fontFamily: MYANMAR_ONLY } = loadMyanmar("normal", { weights: ["700", "900"], subsets: ["myanmar"] });
const { fontFamily: NUNITO } = loadNunito("normal", { weights: ["800", "900"], subsets: ["latin"] });
const MYANMAR = `${NUNITO}, ${MYANMAR_ONLY}`;
const { fontFamily: LUCKIEST } = loadLuckiest();

/**
 * GeoPin 26 (Burmese, Gemini Fenrir): the 5 countries with the highest average salaries (OECD Taxing Wages 2026,
 * 2025 gross average wage, € → $ at 1.13). America guessed first (held until after #1), then a countdown #5 → #1:
 * each country fills, a top card counts its dollars and a 5-bar podium grows at the bottom. Denmark's handshake
 * (no minimum-wage law), EU stars on Luxembourg, snow on Iceland, a "?" mystery for #1, Switzerland's half-earn-
 * more people row, America $73K outside the top 5, then the price twist: a 1–9 rank column where Iceland drops to 9,
 * Germany climbs to 2 and Switzerland stays 1. Facts: out/GeoPin/26_salaries/facts.md.
 */

export const salariesGPTotalFrames = TOTAL_FRAMES;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const fade = (f: number, a: number, b: number, d = 8) => Math.min(ramp(f, a, d), 1 - ramp(f, b - d, d));
const showT = (f: number, a: number, b: number) => (f >= a && f < b ? pop(f, a) * (1 - ramp(f, b - 8, 8)) : 0);

const BG = "#2A9D8F";
const BG_DARK = "#1E7469";
const OCEAN = "#1F7FC4";
const LAND = "#F3ECD8";
const INK = "#14302C";
const RED = "#E63946";
const YELLOW = "#F4C430";
const GOLD = "#D99A00";
const GREEN = "#2E9E44";
const BLUE = "#4C8DFF";
const MONEY = "#5DBB63";
const TOP = 245; // top cards (user, 2026-11-21)

// ── globe ─────────────────────────────────────────────────────────────────────────────────────────

type Feat = { type: "Feature"; properties: { a3: string; name: string; cont: string; pt: [number, number]; area: number }; geometry: GeoPermissibleObjects };
const fixWinding = (g: GeoPermissibleObjects): GeoPermissibleObjects => {
  const geom = g as unknown as { type: string; coordinates: number[][][] | number[][][][] };
  const fixPoly = (rings: number[][][]) => (geoArea({ type: "Polygon", coordinates: rings } as GeoPermissibleObjects) > 2 * Math.PI ? rings.map((r) => [...r].reverse()) : rings);
  if (geom.type === "Polygon") return { type: "Polygon", coordinates: fixPoly(geom.coordinates as number[][][]) } as GeoPermissibleObjects;
  if (geom.type === "MultiPolygon") return { type: "MultiPolygon", coordinates: (geom.coordinates as number[][][][]).map(fixPoly) } as GeoPermissibleObjects;
  return g;
};
export const FEATS = (globe as unknown as { features: Feat[] }).features.map((x) => ({ ...x, geometry: fixWinding(x.geometry) }));
const BY = Object.fromEntries(FEATS.map((x) => [x.properties.a3, x]));
const GRAT = geoGraticule10();
type LL = [number, number];

// ── the countdown ─────────────────────────────────────────────────────────────────────────────────

type Rank = { r: number; a3: string; cc: string; name: string; v: number; from: number; to: number; nameAt: number; valAt: number; ll: LL; col: string };
const RANKS: Rank[] = [
  { r: 5, a3: "NLD", cc: "NL", name: "နယ်သာလန်", v: 78000, from: T.r5, to: T.r4, nameAt: T.nld, valAt: T.nldV, ll: [5.3, 52.2], col: "#FF9F1C" },
  { r: 4, a3: "DNK", cc: "DK", name: "ဒိန်းမတ်", v: 81000, from: T.r4, to: T.r3, nameAt: T.dnk, valAt: T.dnkV, ll: [9.5, 56], col: "#FF5D73" },
  { r: 3, a3: "LUX", cc: "LU", name: "လူဇင်ဘတ်", v: 88000, from: T.r3, to: T.r2, nameAt: T.lux, valAt: T.luxV, ll: [6.13, 49.7], col: "#8E7CFF" },
  { r: 2, a3: "ISL", cc: "IS", name: "အိုက်စလန်", v: 97000, from: T.r2, to: T.r1, nameAt: T.isl, valAt: T.islV, ll: [-18.5, 64.9], col: "#00B4D8" },
  { r: 1, a3: "CHE", cc: "CH", name: "ဆွစ်ဇာလန်", v: 121000, from: T.che - 4, to: T.usa, nameAt: T.che, valAt: T.cheV, ll: [8.2, 46.8], col: RED },
];
const CHE: LL = [8.2, 46.8];

/** [countries, from, to, colour]: filled with a pulsing white edge. */
const SPOT: [string[], number, number, string][] = [
  [["USA"], T.usWord - 4, T.oecd + 10, BLUE],
  ...RANKS.map((k) => [[k.a3], k.nameAt - 6, T.catch + 10, k.col] as [string[], number, number, string]),
  [["USA"], T.usa, T.catch + 10, BLUE],
  // the price twist
  [["CHE"], T.change - 6, SUBSCRIBE_AT + 30, RED],
  [["ISL"], T.islDrop - 4, SUBSCRIBE_AT + 30, "#00B4D8"],
  [["DEU"], T.deu - 4, SUBSCRIBE_AT + 30, YELLOW],
  [["NLD"], T.ask, SUBSCRIBE_AT + 30, "#FF9F1C"],
  [["DNK"], T.ask, SUBSCRIBE_AT + 30, "#FF5D73"],
  [["LUX"], T.ask, SUBSCRIBE_AT + 30, "#8E7CFF"],
];

// ── camera ────────────────────────────────────────────────────────────────────────────────────────

type Shot = { at: number; dur: number; lon: number; lat: number; z: number };
const SHOTS: Shot[] = [
  { at: -1, dur: 1, lon: 20, lat: 25, z: 1.0 },
  { at: 0, dur: T.bar + BAR, lon: -20, lat: 32, z: 1.05 },
  { at: T.us - 8, dur: 36, lon: -98, lat: 40, z: 1.7 },
  { at: T.oecd - 4, dur: 46, lon: -15, lat: 50, z: 1.5 },
  { at: T.r5 - 6, dur: 40, lon: 5.3, lat: 52.2, z: 5 },
  { at: T.r4 - 6, dur: 30, lon: 9.5, lat: 56, z: 4.5 },
  { at: T.r3 - 6, dur: 40, lon: 6.1, lat: 49.7, z: 9 },
  { at: T.r2 - 6, dur: 44, lon: -18.5, lat: 65, z: 3.6 },
  { at: T.r1 - 6, dur: 46, lon: 8, lat: 48, z: 3 },
  { at: T.che - 4, dur: 36, lon: 8.2, lat: 46.8, z: 6 },
  { at: T.usa - 6, dur: 46, lon: -98, lat: 40, z: 1.7 },
  { at: T.catch - 4, dur: 50, lon: -30, lat: 42, z: 1.1 },
  { at: T.ppp - 4, dur: 50, lon: -16, lat: 56, z: 2.3 },
  { at: T.ask - 6, dur: 50, lon: 0, lat: 50, z: 2.0 },
];
const ease = Easing.inOut(Easing.cubic);
const DRIFT = 0.05;
const PUSH = 0.0013;
type Pose = { lon: number; lat: number; z: number };
const poseIn = (i: number, f: number, from: Pose): Pose => {
  const s = SHOTS[i];
  const p = interpolate(f, [s.at, s.at + s.dur], [0, 1], { ...clamp, easing: ease });
  const hold = Math.max(0, f - (s.at + s.dur));
  const z = from.z * Math.pow(s.z / from.z, p) * (1 + PUSH * hold);
  return { lon: from.lon + (s.lon - from.lon) * p - ((f - s.at) * DRIFT) / z, lat: from.lat + (s.lat - from.lat) * p, z };
};
const camAt = (f: number): Pose => {
  let from: Pose = { lon: SHOTS[0].lon, lat: SHOTS[0].lat, z: SHOTS[0].z };
  let i = 0;
  while (i + 1 < SHOTS.length && f >= SHOTS[i + 1].at) {
    const next = SHOTS[i + 1];
    from = i === 0 ? from : poseIn(i, next.at, from);
    i++;
  }
  return i === 0 ? { ...from, lon: from.lon - f * DRIFT * 4 } : poseIn(i, f, from);
};

const CX = 540;
const CY = 1080;
const R = 430;
const makeProj = (f: number) => {
  const c = camAt(f);
  return { c, proj: geoOrthographic().scale(R * c.z).translate([CX, CY]).rotate([-c.lon, -c.lat]).clipAngle(90).precision(0.4) };
};
const visible = (c: { lon: number; lat: number }, pt: LL) => geoDistance(pt, [c.lon, c.lat]) < Math.PI / 2 - 0.08;

const Globe: React.FC<{ f: number }> = ({ f }) => {
  const { c, proj } = makeProj(f);
  const path = geoPath(proj);
  const r = R * c.z;
  const w0 = Math.min(1.6, 0.8 + 0.2 * c.z);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <svg width={1080} height={1920} style={{ display: "block", overflow: "visible" }}>
        <defs>
          <radialGradient id="shade" cx="38%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.22} />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity={0} />
            <stop offset="100%" stopColor="#06233A" stopOpacity={0.38} />
          </radialGradient>
        </defs>
        <circle cx={CX} cy={CY} r={r + 16} fill="#FFFFFF" opacity={0.12} />
        <circle cx={CX} cy={CY} r={r} fill={OCEAN} />
        <path d={path(GRAT) ?? ""} fill="none" stroke="#FFFFFF" strokeOpacity={0.12} strokeWidth={1.2} />
        {FEATS.map((x) => {
          const d = path(x.geometry);
          if (!d) return null;
          return <path key={x.properties.a3 + x.properties.name} d={d} fill={x.properties.a3 === "ATA" ? "#FFFFFF" : LAND} stroke={INK} strokeWidth={w0} strokeLinejoin="round" />;
        })}
        {SPOT.map(([a3s, from, to, col], i) => {
          const k = fade(f, from, to, 8);
          if (k <= 0) return null;
          const w = (3 + 2 * Math.abs(Math.sin((f - from) / 6))) * Math.min(1.5, 0.7 + 0.2 * Math.min(c.z, 6));
          return (
            <g key={"spot" + i} opacity={k}>
              {a3s.map((a3) => {
                const d = BY[a3] ? path(BY[a3].geometry) : null;
                if (!d) return null;
                return (
                  <g key={a3}>
                    <path d={d} fill="none" stroke="#FFFFFF" strokeWidth={w * 2.2} strokeLinejoin="round" opacity={0.5} />
                    <path d={d} fill={col} stroke="#FFFFFF" strokeWidth={w} strokeLinejoin="round" />
                  </g>
                );
              })}
            </g>
          );
        })}
        <circle cx={CX} cy={CY} r={r} fill="url(#shade)" pointerEvents="none" />
        <circle cx={CX} cy={CY} r={r} fill="none" stroke={INK} strokeWidth={5} />
      </svg>
    </div>
  );
};

// ── small pieces ──────────────────────────────────────────────────────────────────────────────────

const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

const Bill: React.FC<{ w: number; style?: React.CSSProperties }> = ({ w, style }) => (
  <svg width={w} height={w * 0.48} viewBox="0 0 200 96" style={{ position: "absolute", display: "block", overflow: "visible", filter: "drop-shadow(0 4px 4px rgba(0,0,0,0.3))", ...style }}>
    <rect x={2} y={2} width={196} height={92} rx={10} fill={MONEY} stroke={INK} strokeWidth={5} />
    <rect x={14} y={12} width={172} height={72} rx={6} fill="none" stroke="#FFFFFF" strokeOpacity={0.55} strokeWidth={3} />
    <circle cx={100} cy={48} r={28} fill="#FFFFFF" fillOpacity={0.85} stroke={INK} strokeWidth={3} />
    <text x={100} y={63} textAnchor="middle" fontFamily={LUCKIEST} fontSize={42} fill={INK}>$</text>
  </svg>
);

const Person: React.FC<{ size: number; color?: string }> = ({ size, color = "#FFFFFF" }) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 40 52" style={{ display: "block", overflow: "visible" }}>
    <circle cx={20} cy={12} r={9} fill={color} stroke={INK} strokeWidth={3.5} />
    <path d="M5 50 Q5 26 20 26 Q35 26 35 50 Z" fill={color} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
  </svg>
);

const Flag: React.FC<{ cc: string; w: number; style?: React.CSSProperties }> = ({ cc, w, style }) => {
  const svg = (FLAGS as Record<string, string>)[cc];
  if (!svg) return null;
  return <img src={`data:image/svg+xml;utf8,${encodeURIComponent(svg)}`} style={{ width: w, height: (w * 2) / 3, border: `4px solid ${INK}`, borderRadius: 6, display: "block", flex: "none", ...style }} />;
};

const Pill: React.FC<{ x: number; y: number; t: number; text: string; color: string; size?: number }> = ({ x, y, t, text, color, size = 50 }) =>
  t <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${t})`, fontFamily: /[က-႟]/.test(text) ? MYANMAR : LUCKIEST, fontWeight: 900, fontSize: size, lineHeight: /[က-႟]/.test(text) ? 1.6 : 1, color: "#FFFFFF",
      background: color, border: `5px solid ${INK}`, borderRadius: 999, padding: `${Math.round(size * 0.22)}px ${Math.round(size * 0.4)}px ${Math.round(size * 0.08)}px`, whiteSpace: "nowrap",
      WebkitTextStroke: `3px ${INK}`, paintOrder: "stroke", boxShadow: "0 8px 16px rgba(0,0,0,0.35)" }}>{text}</div>
  );

const Cross: React.FC<{ size: number; t: number }> = ({ size, t }) =>
  t <= 0 ? null : (
    <svg width={size} height={size} viewBox="0 0 260 260" style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%, -50%) scale(${t})`, overflow: "visible" }}>
      <path d="M40 40 L220 220 M220 40 L40 220" stroke="#FFFFFF" strokeWidth={62} strokeLinecap="round" />
      <path d="M40 40 L220 220 M220 40 L40 220" stroke={RED} strokeWidth={40} strokeLinecap="round" />
    </svg>
  );

const Ripples: React.FC<{ x: number; y: number; f: number; from: number; k: number; color?: string }> = ({ x, y, f, from, k, color = YELLOW }) =>
  k <= 0 ? null : (
    <>
      {[0, 1].map((r) => {
        const q = ((((f - from + r * 18) % 36) + 36) % 36) / 36;
        return <div key={r} style={{ position: "absolute", left: x - 26 - q * 90, top: y - 26 - q * 90, width: 52 + q * 180, height: 52 + q * 180, borderRadius: "50%", border: `7px solid ${color}`, opacity: (1 - q) * k }} />;
      })}
    </>
  );

const Star: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="-12 -12 24 24" style={{ display: "block", overflow: "visible" }}>
    <path d="M0 -10 L2.9 -3.1 L9.5 -3.1 L4.3 1.4 L6.2 8.1 L0 4.1 L-6.2 8.1 L-4.3 1.4 L-9.5 -3.1 L-2.9 -3.1 Z" fill={color} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
  </svg>
);

const Snowflake: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="-12 -12 24 24" style={{ display: "block", overflow: "visible" }}>
    {[0, 60, 120].map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        <path d="M0 -10 V10 M-3 -7 L0 -4 L3 -7 M-3 7 L0 4 L3 7" stroke="#FFFFFF" strokeWidth={2.4} strokeLinecap="round" fill="none" />
      </g>
    ))}
  </svg>
);

const Arrow: React.FC<{ up: boolean; size: number; color: string }> = ({ up, size, color }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{ display: "block", overflow: "visible", transform: up ? "none" : "rotate(180deg)" }}>
    <path d="M20 3 L36 20 L26 20 L26 37 L14 37 L14 20 L4 20 Z" fill={color} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
  </svg>
);

const Backdrop: React.FC<{ f: number }> = ({ f }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 56%, #33B3A3 0%, ${BG} 45%, ${BG_DARK} 100%)` }}>
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      {Array.from({ length: 46 }, (_, i) => {
        const x = random(`bx${i}`) * 1080;
        const y = (random(`by${i}`) * 2000 - f * (0.3 + random(`bs${i}`) * 0.5)) % 2000;
        return <circle key={i} cx={x} cy={y < 0 ? y + 2000 : y} r={2 + random(`br${i}`) * 4} fill="#FFFFFF" opacity={0.08 + random(`bo${i}`) * 0.12} />;
      })}
    </svg>
  </AbsoluteFill>
);

const Headline: React.FC<{ f: number; from: number; to: number; l1: string; l2: string; bar?: boolean }> = ({ f, from, to, l1, l2, bar }) => {
  if (f < from || f >= to) return null;
  const t = 1 - ramp(f, to - 8, 8);
  const p = bar ? interpolate(f, [T.bar, T.bar + BAR], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) }) : 0;
  const run = p > 0 && p < 1;
  const line = (txt: string, col: string, d: number) => (
    <div style={{ fontFamily: MYANMAR, fontWeight: 900, fontSize: 62, lineHeight: 1.6, color: col, textAlign: "center", whiteSpace: "nowrap", textShadow: "0 4px 0 rgba(0,0,0,0.45)", transform: `scale(${pop(f, d)})` }}>{txt}</div>
  );
  return (
    <div style={{ position: "absolute", left: 40, top: TOP, width: 1000, opacity: t, transform: `translateY(${(1 - ramp(f, from, 8)) * -40}px)`,
      display: "flex", flexDirection: "column", alignItems: "center", background: "rgba(12,22,26,0.9)", borderRadius: 34, padding: bar ? "18px 0 38px" : "18px 0 26px", boxShadow: "0 18px 40px rgba(0,0,0,0.4)" }}>
      {line(l1, "#FFFFFF", from)}
      {line(l2, "#FFD60A", from + 6)}
      {bar ? (
        <div style={{ position: "relative", width: 860, height: 16, marginTop: 22, borderRadius: 8, background: "rgba(255,255,255,0.22)", transform: `scaleX(${ramp(f, 8, 10)})` }}>
          <div style={{ position: "absolute", left: 0, top: 0, height: "100%", width: `${p * 100}%`, borderRadius: 8, background: "linear-gradient(90deg, #FFB703 0%, #FFD60A 100%)", boxShadow: "0 0 18px rgba(255,214,10,0.75)" }} />
          <div style={{ position: "absolute", left: `${p * 100}%`, top: "50%", width: 40, height: 40, borderRadius: "50%", background: "#FFFFFF",
            transform: `translate(-50%, -50%) scale(${1 + 0.1 * Math.sin(f / 2.5) * (run ? 1 : 0)})`, boxShadow: `0 0 ${run ? 22 : 10}px rgba(255,214,10,0.9), 0 3px 8px rgba(0,0,0,0.4)` }} />
        </div>
      ) : null}
    </div>
  );
};

const Panel: React.FC<{ x?: number; y?: number; k: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x = 515, y = 1440, k, children, style }) =>
  k <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * Math.min(1, k)})`, opacity: Math.min(1, k),
      background: "rgba(12,22,26,0.92)", borderRadius: 34, padding: "18px 34px", border: "3px solid rgba(255,255,255,0.22)", boxShadow: "0 14px 34px rgba(0,0,0,0.45)", ...style }}>{children}</div>
  );

// ── top card: rank + flag + name + $ a year ───────────────────────────────────────────────────────

type Card = { cc: string; name: string; from: number; to: number; rank?: string; value: (f: number) => string; valAt: number; color: string };
const counter = (n: number, a: number, b: number) => (f: number) => money(interpolate(f, [a, b], [0, n], { ...clamp, easing: Easing.out(Easing.cubic) }));
const CARDS: Card[] = [
  { cc: "US", name: "အမေရိကန်", from: T.us, to: T.oecd, value: () => "?", valAt: T.us, color: BLUE },
  ...RANKS.map((k) => ({ cc: k.cc, name: k.name, from: k.from, to: k.to, rank: `#${k.r}`, value: counter(k.v, k.valAt - 22, k.valAt + 8), valAt: k.valAt - 22, color: k.col })),
  { cc: "US", name: "အမေရိကန်", from: T.usa, to: T.catch, value: counter(73000, T.usaV - 22, T.usaV + 8), valAt: T.usaV - 22, color: BLUE },
];
const CountryCard: React.FC<{ f: number }> = ({ f }) => {
  const c = CARDS.find((q) => f >= q.from - 4 && f < q.to);
  if (!c) return null;
  const t = fade(f, c.from - 4, c.to, 6);
  const shown = f >= c.valAt - 2;
  const v = shown ? c.value(f) : "?";
  return (
    <div style={{ position: "absolute", left: 60, top: TOP, transform: `scale(${0.85 + 0.15 * t})`, transformOrigin: "50% 0%", opacity: t, width: 850, boxSizing: "border-box",
      background: "#FFFFFF", borderRadius: 30, padding: "14px 24px", boxShadow: "0 14px 34px rgba(5,30,40,0.35)", borderBottom: `10px solid ${c.color}`, display: "flex", alignItems: "center", gap: 16 }}>
      {c.rank ? <div style={{ fontFamily: LUCKIEST, fontSize: 52, color: "#FFFFFF", background: INK, borderRadius: 18, padding: "10px 14px 2px", minWidth: 70, textAlign: "center", transform: `scale(${pop(f, c.from)})` }}>{c.rank}</div> : null}
      <Flag cc={c.cc} w={78} style={{ transform: `scale(${pop(f, c.from + 2)})` }} />
      <div style={{ fontFamily: MYANMAR, fontWeight: 900, fontSize: 44, lineHeight: 1.6, color: INK, whiteSpace: "nowrap", flex: 1 }}>{c.name}</div>
      <div style={{ position: "relative", fontFamily: LUCKIEST, fontSize: v.length > 6 ? 58 : 80, color: c.color === BLUE ? BLUE : GREEN, lineHeight: 1, paddingTop: 10, whiteSpace: "nowrap",
        transform: `scale(${v === "?" ? 1 + 0.08 * Math.sin(f / 4) : 1 + 0.12 * (1 - ramp(f, c.valAt + 30, 10))})`, transformOrigin: "100% 50%" }}>
        {v}
      </div>
    </div>
  );
};

/** The podium: 5 bars that grow to their salary as each rank is named (America's bar joins at line 9). */
const POD_FROM = T.tax - 6;
const POD_TO = T.catch + 4;
const BAR_MAX = 170; // px for $121,000; bars start at zero (honest scale)
const Podium: React.FC<{ f: number }> = ({ f }) => {
  const k = showT(f, POD_FROM, POD_TO);
  if (k <= 0) return null;
  const cols: { key: string; cc: string; v: number; label: string; col: string; at: number; r?: number }[] = [
    { key: "US", cc: "US", v: 73000, label: "$73K", col: BLUE, at: T.usaV - 22 },
    ...RANKS.map((rk) => ({ key: rk.cc, cc: rk.cc, v: rk.v, label: `$${Math.round(rk.v / 1000)}K`, col: rk.col, at: rk.valAt - 22, r: rk.r })),
  ];
  const usOn = f >= T.usa - 6;
  return (
    <div style={{ position: "absolute", left: 540, top: 1548, transform: `translate(-50%, -100%) translateY(${(1 - Math.min(1, k)) * 80}px)`, opacity: Math.min(1, k), display: "flex", alignItems: "flex-end", gap: 12,
      background: "rgba(12,22,26,0.88)", borderRadius: 26, padding: "14px 18px 12px", border: "3px solid rgba(255,255,255,0.2)" }}>
      {cols.map((c) => {
        if (c.key === "US" && !usOn) return null;
        const g = interpolate(f, [c.at, c.at + 30], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        const on = f >= c.at;
        const cur = c.r !== undefined && f >= RANKS[5 - c.r].from - 4 && f < RANKS[5 - c.r].to;
        const h = Math.max(10, (c.v / 121000) * BAR_MAX * g);
        const crossT = c.key === "US" && f >= T.notTop ? pop(f, T.notTop) : 0;
        return (
          <div key={c.key} style={{ width: 96, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, marginRight: c.key === "US" ? 14 : 0,
            transform: c.key === "US" ? `scale(${pop(f, T.usa - 6)})` : undefined, transformOrigin: "50% 100%" }}>
            <div style={{ fontFamily: LUCKIEST, fontSize: 30, color: on ? "#FFFFFF" : "rgba(255,255,255,0.35)", paddingTop: 6, opacity: on ? g : 1 }}>{on ? c.label : "?"}</div>
            <div style={{ position: "relative", width: 76, height: on ? h : 26, borderRadius: "12px 12px 4px 4px", background: on ? c.col : "rgba(255,255,255,0.08)",
              border: on ? `4px solid ${INK}` : "3px dashed rgba(255,255,255,0.35)", boxShadow: cur ? "0 0 22px rgba(255,214,10,0.9)" : "none" }}>
              {crossT > 0 ? <Cross size={90} t={crossT} /> : null}
            </div>
            <div style={{ height: 44, display: "flex", alignItems: "center" }}>
              {on || c.key === "US" ? <Flag cc={c.cc} w={56} style={{ border: `3px solid ${INK}` }} /> : <div style={{ fontFamily: LUCKIEST, fontSize: 26, color: "rgba(255,255,255,0.45)", paddingTop: 6 }}>#{c.r}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** The price twist: a 1–9 rank column. Iceland drops 2 → 9, Germany climbs 7 → 2, Switzerland stays 1. */
const COL_FROM = T.change - 10;
const COL_TO = T.ask + 6;
const ROW = 62;
const RankColumn: React.FC<{ f: number }> = ({ f }) => {
  const k = showT(f, COL_FROM, COL_TO);
  if (k <= 0) return null;
  const x0 = 70, y0 = 500;
  const slotY = (n: number) => y0 + 70 + (n - 1) * ROW;
  const isl = interpolate(f, [T.islTo9 - 6, T.islTo9 + 24], [2, 9], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const deu = interpolate(f, [T.deuTo2 - 6, T.deuTo2 + 24], [7, 2], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const flags: { cc: string; n: number; at: number; arrow?: { up: boolean; color: string; from: number; to: number } }[] = [
    { cc: "CH", n: 1, at: T.change - 4 },
    { cc: "IS", n: isl, at: T.islDrop - 2, arrow: { up: false, color: RED, from: T.islTo9 - 6, to: T.deu } },
    { cc: "DE", n: deu, at: T.deu - 2, arrow: { up: true, color: GREEN, from: T.deuTo2 - 6, to: T.stay } },
  ];
  const crown = showT(f, T.cheStay - 4, COL_TO);
  return (
    <div style={{ position: "absolute", left: x0, top: y0, width: 250, height: 70 + 9 * ROW + 10, opacity: Math.min(1, k), transform: `translateX(${(1 - Math.min(1, k)) * -120}px)`,
      background: "rgba(12,22,26,0.9)", borderRadius: 28, border: "3px solid rgba(255,255,255,0.2)", boxShadow: "0 14px 34px rgba(0,0,0,0.45)" }}>
      <Sprite name="gp_pricetag" x={125} y={64} h={58} t={pop(f, COL_FROM + 4)} rotate={Math.sin(f / 9) * 5} />
      {Array.from({ length: 9 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 14, top: slotY(i + 1) - y0, width: 222, height: ROW - 10, borderRadius: 14, background: "rgba(255,255,255,0.08)", display: "flex", alignItems: "center" }}>
          <div style={{ fontFamily: LUCKIEST, fontSize: 30, color: i === 0 ? "#FFD60A" : "#FFFFFF", width: 54, textAlign: "center", paddingTop: 6 }}>#{i + 1}</div>
        </div>
      ))}
      {flags.map((q) => {
        if (f < q.at) return null;
        const y = slotY(q.n) - y0;
        const ak = q.arrow ? showT(f, q.arrow.from, q.arrow.to) : 0;
        return (
          <div key={q.cc} style={{ position: "absolute", left: 82, top: y + 3, display: "flex", alignItems: "center", gap: 10, transform: `scale(${pop(f, q.at)})`, transformOrigin: "0% 50%" }}>
            <Flag cc={q.cc} w={66} style={{ border: `3px solid ${INK}`, boxShadow: q.cc === "CH" && crown > 0 ? "0 0 18px rgba(255,214,10,0.95)" : "none" }} />
            {ak > 0 ? <div style={{ transform: `scale(${ak}) translateY(${Math.sin(f / 4) * 3}px)` }}><Arrow up={q.arrow!.up} size={46} color={q.arrow!.color} /></div> : null}
          </div>
        );
      })}
      <Sprite name="gp_crown" x={115} y={slotY(1) - y0 + 8} h={56} t={crown} bob={Math.sin(f / 8) * 3} />
    </div>
  );
};

/** White name tags on the map: [lon/lat, name, from, to]. */
const TAGS: [LL, string, number, number][] = [
  [[-98, 29], "အမေရိကန်", T.usWord, T.oecd],
  [[5.3, 50.3], "နယ်သာလန်", T.nld, T.r4 - 4],
  [[10, 54.2], "ဒိန်းမတ်", T.dnk, T.law - 4],
  [[6.1, 48.6], "လူဇင်ဘတ်", T.lux, T.eu - 4],
  [[-18.5, 62.6], "အိုက်စလန်", T.isl, T.r1 - 4],
  [[8.2, 45.2], "ဆွစ်ဇာလန်", T.che + 2, T.half - 6],
  [[-98, 29], "အမေရိကန်", T.usa + 2, T.catch],
  [[-18.5, 62.2], "အိုက်စလန်", T.islDrop, T.ask],
  [[10.4, 49.6], "ဂျာမနီ", T.deu, T.ask],
  [[8.2, 45.4], "ဆွစ်ဇာလန်", T.cheStay, T.ask],
];

// ── sound ─────────────────────────────────────────────────────────────────────────────────────────

const SFX: SfxCue[] = [
  { at: 0, name: "whoosh_long", volume: 0.8 },
  ...Array.from({ length: 5 }, (_, i) => ({ at: 12 + i * 11, name: "cash" as const, volume: 0.35 })),
  ...Array.from({ length: 10 }, (_, i) => ({ at: T.bar + i * 6, name: "tick" as const, volume: 0.9 })),
  { at: T.bar, name: "riser", volume: 0.8 },
  { at: T.bar + BAR, name: "impact", volume: 0.7 },
  { at: T.us - 8, name: "whoosh" },
  { at: T.usWord, name: "pop_hi" },
  { at: T.oecd - 4, name: "whoosh_long" },
  { at: T.oecdWord, name: "pop" },
  { at: POD_FROM, name: "swipe" },
  ...RANKS.flatMap((k) => [
    { at: k.from - 6, name: "whoosh" as const, volume: 0.8 },
    { at: k.nameAt, name: "pop_hi" as const },
    { at: k.valAt - 22, name: "coin" as const, volume: 0.6 },
    { at: k.valAt + 8, name: "cash" as const, volume: 0.6 },
  ]),
  { at: T.noLaw, name: "stamp", volume: 0.7 },
  { at: T.union, name: "pop" },
  { at: T.eu, name: "sparkle", volume: 0.6 },
  { at: T.pop, name: "pop" },
  { at: T.cold, name: "sparkle", volume: 0.5 },
  { at: T.r1, name: "riser", volume: 0.6 },
  { at: T.only, name: "pop_hi" },
  { at: T.che, name: "fanfare", volume: 0.8 },
  { at: T.half, name: "pop" },
  { at: T.usa - 6, name: "whoosh_long" },
  { at: T.usaV - 22, name: "coin", volume: 0.6 },
  { at: T.notTop, name: "boing" },
  { at: T.catch - 4, name: "whoosh" },
  { at: T.prices, name: "thud", volume: 0.7 },
  { at: T.ppp - 4, name: "whoosh_long" },
  { at: COL_FROM, name: "swipe" },
  { at: T.islTo9 - 6, name: "oops", volume: 0.6 },
  { at: T.deuTo2 - 6, name: "riser", volume: 0.5 },
  { at: T.deuTo2 + 18, name: "ding" },
  { at: T.cheStay, name: "sparkle", volume: 0.7 },
  { at: T.ask - 4, name: "whoosh" },
  { at: SUBSCRIBE_AT, name: "pop_hi" },
  { at: SUBSCRIBE_AT + 14, name: "thud", volume: 0.7 },
  { at: SUBSCRIBE_AT + GEOPIN_FOLLOW_TAP, name: "click" },
  { at: SUBSCRIBE_AT + GEOPIN_FOLLOW_TAP + 4, name: "ding" },
];

const MUSIC = "geopin/music/bark_avenue.m4a";
// YouTube copy: Audio Library "Taking Flight" (about 3 dB louder than the Meta tracks, so 0.7×).
const YT_MUSIC = "singapore/audio/music_taking_flight.mp3";
const YT_GAIN = 0.7;
const musicVolume = (f: number) => {
  const base = 0.085 * interpolate(f, [0, 12], [0.5, 1], clamp) * interpolate(f, [TOTAL_FRAMES - 40, TOTAL_FRAMES], [1, 0], clamp);
  const swell = interpolate(f, [T.bar - 4, T.bar + 6, T.bar + BAR - 4, T.bar + BAR + 8], [0, 1, 1, 0], clamp);
  return base + 0.22 * swell;
};

// ── the video ─────────────────────────────────────────────────────────────────────────────────────

export const SalariesGP: React.FC<{ music?: MusicSet; audioOnly?: boolean }> = ({ music = "meta", audioOnly = false }) => {
  const f = useCurrentFrame();
  // Sound-only pass for the YouTube audio swap: skip every picture.
  if (audioOnly) return <>
    <Sequence durationInFrames={AUDIO_SPLIT}><Audio src={staticFile("geopin/salaries/narration.mp3")} /></Sequence>
    <Sequence from={AUDIO_SPLIT + BAR}><Audio src={staticFile("geopin/salaries/narration.mp3")} trimBefore={AUDIO_SPLIT} /></Sequence>
    <Audio loop={music === "youtube"} src={staticFile(music === "youtube" ? YT_MUSIC : MUSIC)} volume={(v) => musicVolume(v) * (music === "youtube" ? YT_GAIN : 1)} />
    <SfxTrack cues={SFX} />
  </>;
  const { c, proj } = useMemo(() => makeProj(f), [f]);
  const at = (ll: LL) => (visible(c, ll) ? proj(ll) ?? [-999, -999] : [-999, -999]);
  const on = (xy: number[]) => xy[0] > -500;
  const guyIn = interpolate(f, [0, 16], [-260, 0], { ...clamp, easing: Easing.out(Easing.back(1.4)) });

  const lux = at(RANKS[2].ll);
  const isl = at(RANKS[3].ll);
  const che = at(CHE);

  return (
    <AbsoluteFill style={{ background: BG, overflow: "hidden" }}>
      <Backdrop f={f} />
      <Globe f={f} />

      {/* hook: a salary envelope bounces and bills fly out of it */}
      {f < T.us + 6 ? (() => {
        const k = showT(f, 6, T.us + 6);
        return (
          <>
            {Array.from({ length: 9 }, (_, i) => {
              const q = (((f - 10 + i * 7) / 50) % 1 + 1) % 1;
              if (f - 10 + i * 7 < 0) return null;
              const dir = (random(`hb${i}`) - 0.5) * 2;
              return <Bill key={i} w={110} style={{ left: 760 + dir * 220 * q - 55, top: 1380 - 520 * q + 600 * q * q - 26, transform: `rotate(${dir * 200 * q}deg)`, opacity: Math.min(1, q * 6, (1 - q) * 4) * k }} />;
            })}
            <Sprite name="gp_payslip" x={760} y={1560} h={300} t={k} bob={-Math.abs(Math.sin(f / 7)) * 18} />
          </>
        );
      })() : null}

      {/* line 2: OECD, before tax */}
      <Pill x={540} y={520} t={showT(f, T.oecdWord - 4, T.r5 - 4)} text="OECD · 2025" color={BLUE} size={72} />

      {/* Denmark: no minimum-wage law → unions and companies agree */}
      {f >= T.law - 6 && f < T.union + 4 ? (
        <div style={{ position: "absolute", left: 540, top: 600, width: 0, height: 0, transform: `scale(${showT(f, T.law - 6, T.union + 4)})` }}>
          <svg width={150} height={180} viewBox="0 0 75 90" style={{ position: "absolute", left: -75, top: -90, overflow: "visible", filter: "drop-shadow(0 6px 6px rgba(0,0,0,0.35))" }}>
            <path d="M8 4 H52 L68 20 V86 H8 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M52 4 V20 H68" fill="#E6E6E6" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            {[32, 44, 56, 68].map((y) => <rect key={y} x={17} y={y} width={42} height={5} rx={2} fill="#C9C9C9" />)}
            <circle cx={30} cy={18} r={8} fill={GOLD} stroke={INK} strokeWidth={3} />
          </svg>
          <Cross size={170} t={f >= T.noLaw ? pop(f, T.noLaw) : 0} />
        </div>
      ) : null}
      <Sprite name="gp_handshake" x={540} y={720} h={230} anchor="feet" t={showT(f, T.union, T.r3 - 4)} bob={Math.sin(f / 4) * 4} />

      {/* Luxembourg: EU stars ring */}
      {on(lux) && f >= T.eu - 6 && f < T.r2 - 2 ? Array.from({ length: 12 }, (_, i) => {
        const k = showT(f, T.eu - 6 + i, T.r2 - 2);
        const a = (i / 12) * Math.PI * 2 + f / 60;
        return <div key={"eu" + i} style={{ position: "absolute", left: lux[0] + Math.cos(a) * 190 - 22, top: lux[1] + Math.sin(a) * 190 - 22, transform: `scale(${k})` }}><Star size={44} color="#FFD60A" /></div>;
      }) : null}
      {on(lux) ? <Ripples x={lux[0]} y={lux[1]} f={f} from={T.lux} k={fade(f, T.lux - 4, T.eu - 4)} color="#8E7CFF" /> : null}
      <Pill x={540} y={1190} t={showT(f, T.eu + 4, T.r2 - 2)} text="EU #1" color={BLUE} size={60} />

      {/* Iceland: 400,000 people, cold → snow */}
      <Panel y={540} k={showT(f, T.pop - 8, T.isl - 4)}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ display: "flex", gap: 4 }}>{Array.from({ length: 4 }, (_, i) => <div key={i} style={{ transform: `scale(${f >= T.pop - 6 + i * 3 ? pop(f, T.pop - 6 + i * 3) : 0})` }}><Person size={42} color={["#FFD60A", "#FF9F1C", "#4C8DFF", "#FF5DA2"][i]} /></div>)}</div>
          <div style={{ fontFamily: LUCKIEST, fontSize: 88, color: YELLOW, lineHeight: 1, paddingTop: 12 }}>{Math.round(interpolate(f, [T.pop - 8, T.pop + 12], [0, 400000], clamp)).toLocaleString("en-US")}</div>
        </div>
      </Panel>
      {on(isl) && f >= T.cold - 6 && f < T.r1 ? Array.from({ length: 16 }, (_, i) => {
        const k = fade(f, T.cold - 6, T.r1, 10);
        const x = isl[0] + (random(`sx${i}`) - 0.5) * 760;
        const y = ((random(`sy${i}`) * 700 + (f - T.cold) * (2 + random(`ss${i}`) * 2)) % 700) + isl[1] - 380;
        return <div key={"sn" + i} style={{ position: "absolute", left: x + Math.sin(f / 12 + i) * 14, top: y, opacity: k, transform: `rotate(${f * 2 + i * 20}deg)` }}><Snowflake size={30 + random(`sz${i}`) * 26} /></div>;
      }) : null}

      {/* #1 mystery: only country above €100,000 */}
      <Pill x={540} y={1230} t={showT(f, T.euro - 4, T.che - 2)} text="€100,000+" color={GOLD} size={76} />
      {on(che) ? <Pill x={che[0]} y={che[1]} t={showT(f, T.only - 6, T.che) * (1 + 0.06 * Math.sin(f / 4))} text="?" color="#2B2B2B" size={64} /> : null}
      {on(che) ? <Sprite name="gp_crown" x={che[0]} y={che[1] - 40} h={120} t={showT(f, T.che + 4, T.half - 4)} bob={Math.sin(f / 8) * 5} /> : null}
      {on(che) ? <Ripples x={che[0]} y={che[1]} f={f} from={T.che} k={fade(f, T.che, T.half - 4)} color={RED} /> : null}

      {/* Switzerland: half of full-time workers earn more than CHF 7,000 a month */}
      <Panel y={560} k={showT(f, T.half - 8, T.usa - 4)} style={{ padding: "16px 30px 12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", gap: 3 }}>
            {Array.from({ length: 10 }, (_, i) => {
              const lit = i >= 5 && f >= T.chf - 6 + (i - 5) * 3;
              return <div key={i} style={{ transform: `scale(${f >= T.half - 8 + i * 2 ? pop(f, T.half - 8 + i * 2) : 0}) translateY(${lit ? -Math.abs(Math.sin(f / 5 + i)) * 6 : 0}px)` }}><Person size={34} color={lit ? "#FFD60A" : "rgba(255,255,255,0.45)"} /></div>;
            })}
          </div>
          <div style={{ fontFamily: LUCKIEST, fontSize: 54, color: YELLOW, lineHeight: 1, paddingTop: 10, whiteSpace: "nowrap", transform: `scale(${f >= T.chf - 4 ? pop(f, T.chf - 4) : 0})` }}>CHF 7,000+</div>
        </div>
      </Panel>

      {/* America: not in the top 5 */}
      {f >= T.notTop - 4 && f < T.catch + 4 ? (
        <div style={{ position: "absolute", left: 540, top: 560, width: 0, height: 0 }}>
          <Pill x={0} y={0} t={showT(f, T.notTop - 4, T.catch + 4)} text="TOP 5" color={GREEN} size={80} />
          <Cross size={170} t={f >= T.notTop + 4 ? pop(f, T.notTop + 4) : 0} />
        </div>
      ) : null}

      {/* the catch: big salaries, big prices */}
      <Sprite name="gp_payslip" x={330} y={1500} h={300} t={showT(f, T.catch - 2, T.ppp + 16)} bob={-Math.abs(Math.sin(f / 7)) * 10} />
      <Sprite name="gp_pricetag" x={720} y={1520} h={360} t={showT(f, T.prices - 6, T.ppp + 16)} rotate={Math.sin(f / 9) * 5} />
      {f >= T.prices && f < T.ppp + 16 ? Array.from({ length: 3 }, (_, i) => (
        <Pill key={"pd" + i} x={600 + i * 120} y={1110 - i * 40} t={showT(f, T.prices + 4 + i * 6, T.ppp + 16) * (1 + 0.06 * Math.sin(f / 4 + i))} text="$" color={RED} size={56} />
      )) : null}

      <RankColumn f={f} />
      {on(isl) ? <Ripples x={isl[0]} y={isl[1]} f={f} from={T.islTo9} k={fade(f, T.islTo9 - 4, T.deu)} color={RED} /> : null}
      {(() => { const p = at([10.4, 51.1]); return on(p) ? <Ripples x={p[0]} y={p[1]} f={f} from={T.deuTo2} k={fade(f, T.deuTo2 - 4, T.stay)} color={GREEN} /> : null; })()}

      {/* ending question: the five flags */}
      <Panel y={1450} k={showT(f, T.ask + 4, SUBSCRIBE_AT + 4)} style={{ padding: "18px 28px" }}>
        <div style={{ display: "flex", gap: 18 }}>
          {RANKS.map((rk, i) => <Flag key={rk.cc} cc={rk.cc} w={104} style={{ transform: `scale(${f >= T.ask + 6 + i * 4 ? pop(f, T.ask + 6 + i * 4) : 0}) translateY(${-Math.abs(Math.sin(f / 6 + i * 0.9)) * 12}px)` }} />)}
        </div>
      </Panel>

      <Podium f={f} />
      <CountryCard f={f} />
      {TAGS.map(([ll, name, a, b], i) => {
        const xy = at(ll);
        if (!on(xy)) return null;
        const k = showT(f, a, b);
        return k > 0 ? (
          <div key={"tag" + i} style={{ position: "absolute", left: Math.min(860, Math.max(200, xy[0])), top: xy[1], transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * Math.min(1, k)})`, opacity: Math.min(1, k),
            fontFamily: MYANMAR, fontWeight: 900, fontSize: 36, lineHeight: 1.65, color: INK, background: "#FFFFFF", padding: "0 22px", borderRadius: 999, whiteSpace: "nowrap", boxShadow: "0 6px 16px rgba(5,30,40,0.35)" }}>{name}</div>
        ) : null;
      })}

      <Headline f={f} from={0} to={T.us - 4} l1="ကမ္ဘာပေါ်မှာ" l2="ဘယ်နိုင်ငံ လစာ အများဆုံးလဲ?" bar />
      <Headline f={f} from={T.r1 - 2} to={T.che - 4} l1="ကဲ... ဒါဆို" l2="နံပါတ် ၁ က ဘယ်နိုင်ငံလဲ?" />
      <Headline f={f} from={T.ppp - 2} to={T.change - 8} l1="ကုန်ဈေးနှုန်းနဲ့" l2="ချိန်ညှိလိုက်ရင်?" />
      <Headline f={f} from={T.ask - 2} to={SUBSCRIBE_AT + 2} l1="သင်ဆိုရင်" l2="ဘယ်နိုင်ငံ ရွေးမလဲ?" />

      {/* the guy */}
      <Sprite name="gp_guy_think" x={230 + guyIn} y={1600} h={480} t={f < T.us ? 1 - ramp(f, T.us - 8, 8) : 0} bob={Math.sin(f / 9) * 6} />
      <Sprite name="gp_guy_point" x={230} y={1600} h={460} t={showT(f, T.usWord, T.oecd + 4)} />
      <Sprite name="gp_guy_oops" x={860} y={1240} h={320} t={showT(f, T.notTop, T.catch + 4)} flip bob={Math.abs(Math.sin(f / 5)) * -8} />
      <Sprite name="gp_guy_shock" x={880} y={1230} h={300} t={showT(f, T.prices, T.ppp + 16)} flip />
      <Sprite name="gp_guy_cash" x={200} y={1230} h={300} t={showT(f, T.ask + 10, SUBSCRIBE_AT + 4)} />

      <Sequence from={SUBSCRIBE_AT} durationInFrames={GEOPIN_FOLLOW_FRAMES}><GeoPinFollow /></Sequence>

      <Sequence durationInFrames={AUDIO_SPLIT}><Audio src={staticFile("geopin/salaries/narration.mp3")} /></Sequence>
      <Sequence from={AUDIO_SPLIT + BAR}><Audio src={staticFile("geopin/salaries/narration.mp3")} trimBefore={AUDIO_SPLIT} /></Sequence>
      <Audio loop={music === "youtube"} src={staticFile(music === "youtube" ? YT_MUSIC : MUSIC)} volume={(v) => musicVolume(v) * (music === "youtube" ? YT_GAIN : 1)} />
      <SfxTrack cues={SFX} />
    </AbsoluteFill>
  );
};

/** YouTube copy: the same video with the YouTube Audio Library music (full render on GitHub, user's choice 2026-12-01). */
export const SalariesGPYouTube: React.FC = () => <SalariesGP music="youtube" />;
