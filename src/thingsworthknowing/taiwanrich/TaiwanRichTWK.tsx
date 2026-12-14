import { Audio, Easing, getInputProps, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { twkYouTube } from "../music";
import { TWKFollow, TWK_FOLLOW_FRAMES } from "../TWKFollow";
import { merc, pop, ramp, span, toScreen, VIEW_SHORT } from "../../shorts/_engine/bold/maptiler";
import { VectorMap } from "../../shorts/_engine/bold/VectorMap";
import { SfxTrack, type SfxCue } from "../../shorts/_engine/sfx";
import { SAFE } from "../safeArea";
import { Arrow, Bag, BigYearF, BLUE, Blueprint, Box, Bulb, Chip, Coin, Crown, Cross, Factory, FlagJP, FlagNL, FlagUS, GOLD, GoldBar, GREEN, HalfImg, House, Layer, makeSprite, MYANMAR, NUNITO, Padlock, Person, PhotoPin, PopText, PriceTag, RED, Rice, Sack, Shirt, StampF, Tag, Umbrella, type XY } from "../kit";
import { mm } from "../brand";
import * as G from "./geo";
import { camAtTwr, WORLD_PX } from "./camera";
import { P, SPEECH_END, SUBSCRIBE_AT, T, TOTAL_FRAMES } from "./data";


/**
 * Taiwan: how a small island with nothing in the ground got rich, for the Page သိချင်စရာ (about 4:21).
 * One idea carries it: three steps up a staircase — rice field (land reform) → umbrella (export zone) → chip (ITRI/TSMC).
 * A step badge on the left fills at each step; in the ending the three steps build a staircase on Taiwan.
 * Plan: out/ThingsWorthKnowing/29_taiwanrich/visual-plan.md.
 */
export const taiwanRichTWKTotalFrames = TOTAL_FRAMES;

const V = VIEW_SHORT;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const FRAMED = new Set<string>(["cast_twr_crowded_village", "cast_twr_family_saving", "cast_twr_family_workshop", "cast_twr_farmer_deed", "cast_twr_lab_scientists", "cast_twr_sewing_workers", "cast_twr_owner_money", "cast_twr_cleanroom"]);
/** Width ÷ height of each drawing, so a sprite is kept fully inside the safe area (x 60–920). */
const ASPECT: Record<string, number> = { cast_twr_aid_ship: 2.05, cast_twr_cleanroom: 1.78, cast_twr_crowded_village: 1.78, cast_twr_designers: 1.77, cast_twr_engineer_return: 1.98, cast_twr_export_boxes: 0.94,
  cast_twr_export_zone: 2.04, cast_twr_factory_moving: 2.04, cast_twr_family_saving: 1.5, cast_twr_family_workshop: 1.5, cast_twr_farmer_deed: 1.5, cast_twr_glowing_chip: 0.95, cast_twr_lab_scientists: 1.78,
  cast_twr_land_deed: 0.78, cast_twr_landlord_rent: 1.5, cast_twr_landlord_shares: 1.5, cast_twr_mountain_island: 2.02, cast_twr_office_worker: 0.45, cast_twr_owner_money: 1.54, cast_twr_parents_umbrella: 0.88,
  cast_twr_plastic_toys: 1.28, cast_twr_rice_field_full: 2.43, cast_twr_science_park: 2.21, cast_twr_sewing_workers: 1.5, cast_twr_sneakers: 1.52, cast_twr_umbrellas: 1.5, cast_twr_wafer: 1.0, cast_twr_worried_official: 1.5,
  cast_sz_poor_farmer: 0.91, cast_oil_barrel: 0.68, cast_tw_retreat_ship: 2.02, cast_kr_aid_sack: 1.59, cast_tw_smartphone: 0.6, cast_tw_server: 1.7 };
const Sprite = makeSprite(FRAMED, ASPECT);

const SFX: SfxCue[] = [
  { at: 4, name: "whoosh_long", volume: 0.5 }, { at: T.usd140, name: "stamp" }, { at: T.today1, name: "pop_hi" }, { at: T.japan1, name: "pop" }, { at: T.more1, name: "ding" },
  { at: T.l2, name: "whoosh" }, { at: T.x19, name: "tick" }, { at: T.oil2, name: "thud" }, { at: T.mount2, name: "pop_lo" }, { at: T.how2, name: "boing" },
  { at: T.y1949, name: "stamp" }, { at: T.china3, name: "gunfire", volume: 0.3 }, { at: T.chiang, name: "paper" }, { at: T.million3, name: "tick" }, { at: T.tw3, name: "whoosh" },
  { at: T.crowd4, name: "pop" }, { at: T.noland4, name: "click" }, { at: T.harvest4, name: "pop_lo" }, { at: T.half4, name: "swipe" }, { at: T.landlord4, name: "oops" },
  { at: T.reform5, name: "sparkle" }, { at: T.rent5, name: "pop" }, { at: T.p375, name: "swipe" }, { at: T.gov5, name: "paper" }, { at: T.buy5, name: "whoosh" }, { at: T.farmers5, name: "ding" }, { at: T.sell5, name: "sparkle" },
  { at: T.own6, name: "pop" }, { at: T.fam6, name: "coin" }, { at: T.save6, name: "cash" },
  { at: T.landlord7, name: "pop" }, { at: T.shares7, name: "paper" }, { at: T.rice7, name: "whoosh" }, { at: T.biz7, name: "ding" },
  { at: T.asia8, name: "whoosh_long" }, { at: T.commie, name: "riser", volume: 0.4 }, { at: T.usa8, name: "pop" }, { at: T.tw8, name: "whoosh" }, { at: T.y15, name: "tick" }, { at: T.usd8, name: "cash" },
  { at: T.end9, name: "oops" }, { at: T.tw9, name: "pop_lo" }, { at: T.feet9, name: "stamp" },
  { at: T.world10, name: "whoosh" }, { at: T.y1966, name: "stamp" }, { at: T.kao, name: "pop" }, { at: T.zone10, name: "pop_hi" }, { at: T.taxfree, name: "ding" }, { at: T.make10, name: "click" }, { at: T.ship10, name: "whoosh" },
  { at: T.workers11, name: "typing", volume: 0.4 }, { at: T.foreign11, name: "plane", volume: 0.5 }, { at: T.thousands, name: "pop" }, { at: T.shops11, name: "pop_hi" },
  { at: T.umb, name: "pop" }, { at: T.shoes, name: "pop_hi" }, { at: T.clothes, name: "pop" }, { at: T.toys, name: "boing" }, { at: T.y1960, name: "tick" }, { at: T.biggest12, name: "fanfare", volume: 0.45 }, { at: T.umbmaker, name: "whoosh_long" },
  { at: T.l13, name: "cash" }, { at: T.twothirds, name: "ding" },
  { at: T.l14, name: "pop" }, { at: T.made, name: "stamp" }, { at: T.parents, name: "whoosh" }, { at: T.label14, name: "sparkle" },
  { at: T.wage15, name: "riser", volume: 0.4 }, { at: T.y1980b, name: "stamp" }, { at: T.factories15, name: "whoosh_long" }, { at: T.china15, name: "pop" },
  { at: T.cheaper16, name: "swipe" }, { at: T.replaced, name: "impact", volume: 0.5 }, { at: T.realize, name: "ding" }, { at: T.copy, name: "click" }, { at: T.brain16, name: "sparkle" },
  { at: T.l17, name: "riser", volume: 0.5 }, { at: T.y1973, name: "stamp" }, { at: T.cos17, name: "sparkle" }, { at: T.itri, name: "pop" },
  { at: T.y1980c, name: "stamp" }, { at: T.usa18, name: "whoosh_long" }, { at: T.sv, name: "pop" }, { at: T.hsinchu, name: "pop_hi" }, { at: T.abroad, name: "plane", volume: 0.6 },
  { at: T.l19, name: "stamp" }, { at: T.texas, name: "pop" }, { at: T.y25, name: "tick" }, { at: T.morris, name: "paper" },
  { at: T.strange20, name: "boing" }, { at: T.own20, name: "click" }, { at: T.others20, name: "whoosh" },
  { at: T.doubt, name: "oops" }, { at: T.y1987, name: "stamp" }, { at: T.age55, name: "stamp" }, { at: T.govfund, name: "cash" }, { at: T.philips, name: "pop" }, { at: T.tsmc21, name: "fanfare", volume: 0.45 },
  { at: T.industry22, name: "whoosh_long" }, { at: T.now22, name: "pop" }, { at: T.billions22, name: "cash" }, { at: T.ownfab, name: "click" }, { at: T.design22, name: "sparkle" },
  { at: T.apple, name: "pop" }, { at: T.nvidia, name: "pop_hi" }, { at: T.tsmc23, name: "ding" },
  { at: T.advanced, name: "whoosh" }, { at: T.ninety, name: "tick" }, { at: T.usd24, name: "cash" }, { at: T.asia24, name: "fanfare", volume: 0.45 },
  { at: T.ai, name: "riser", volume: 0.4 }, { at: T.y2024, name: "stamp" }, { at: T.pass25, name: "ding" },
  { at: T.l26, name: "thud" }, { at: T.gold26, name: "thud" }, { at: T.mount26, name: "pop_lo" }, { at: T.first26, name: "pop" }, { at: T.umb26, name: "pop" }, { at: T.chips26, name: "sparkle" },
  { at: T.l27, name: "swipe" }, { at: T.now27, name: "whoosh" }, { at: T.chip27, name: "sparkle" }, { at: T.all27, name: "riser", volume: 0.4 },
];

// Music (Meta Sound Collection): "Echo In The Canyon" for the hard years (lines 1–16), crossfading into "Anthropy" for the chip era (line 17 on).
const MUSIC_A = "thingsworthknowing/music/echo_in_the_canyon.m4a"; // 3:02
const MUSIC_B = "thingsworthknowing/music/anthropy.m4a"; // 3:12, 2.3 s of silence at the start
const YT_MUSIC_A = "alaska/audio/music_risen.mp3";
const YT_MUSIC_B = "singapore/audio/music_taking_flight.mp3";
const XF = T.l17 - 45; // crossfade start
const volA = (f: number) => interpolate(f, [0, 20, XF, XF + 75], [0.2, 0.12, 0.12, 0], clamp);
const volB = (g: number) => interpolate(g, [0, 75, SPEECH_END - XF - 30, SPEECH_END - XF + 10, TOTAL_FRAMES - XF - 10], [0, 0.12, 0.12, 0.18, 0], clamp);

const Sound: React.FC = () => <>
  <Audio src={staticFile("thingsworthknowing/taiwanrich/narration.mp3")} />
  <Sequence durationInFrames={XF + 80}><Audio src={staticFile(twkYouTube() ? YT_MUSIC_A : MUSIC_A)} volume={(g) => volA(g)} /></Sequence>
  <Sequence from={XF}><Audio src={staticFile(twkYouTube() ? YT_MUSIC_B : MUSIC_B)} startFrom={twkYouTube() ? 0 : 75} volume={(g) => volB(g)} /></Sequence>
  <SfxTrack cues={SFX} />
</>;

export const TaiwanRichTWK: React.FC = () => {
  const f = useCurrentFrame();
  if ((getInputProps() as { audioOnly?: boolean }).audioOnly) return <>
    <Sound />
    <Sequence from={SUBSCRIBE_AT} durationInFrames={TWK_FOLLOW_FRAMES}><TWKFollow y={1000} /></Sequence>
  </>;
  const cam = camAtTwr(f);
  /** lon/lat → screen, wrapped to the copy of the world nearest the camera (Pacific shots). */
  const S = (p: XY | readonly number[]): XY => {
    let [x, y] = merc(p[0], p[1]);
    if (x - cam.x > WORLD_PX / 2) x -= WORLD_PX; else if (cam.x - x > WORLD_PX / 2) x += WORLD_PX;
    return toScreen(cam, V, x, y) as unknown as XY;
  };
  const px = (n: number) => n / cam.s;
  const fade = (a: number, b: number, d = 6) => pop(f, a) * (1 - ramp(f, b - d, d));
  const fill = (d: string, color: string, o: number, stroke = 2.4) => (o > 0.004 ? <path d={d} fill={color} fillOpacity={o} stroke="#FFF" strokeOpacity={Math.min(1, o * 1.6)} strokeWidth={px(stroke)} strokeLinejoin="round" /> : null);
  const lerp = (a: XY, b: XY, k: number): XY => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const quad = (a: XY, via: XY, b: XY, k: number): XY => { const u = 1 - k; return [u * u * a[0] + 2 * u * k * via[0] + k * k * b[0], u * u * a[1] + 2 * u * k * via[1] + k * k * b[1]]; };
  const curveD = (a: XY, via: XY, b: XY, k: number) => Array.from({ length: 41 }, (_, i) => { const p = quad(a, via, b, (i / 40) * k); return `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`; }).join(" ");
  const count = (a: number, d: number, to: number, from = 0) => from + (to - from) * ramp(f, a, d, Easing.out(Easing.quad));
  const bob = (seed = 0) => 6 * Math.sin(f / 9 + seed);

  const [tx, ty] = S(P.taiwan);
  const [hsx, hsy] = S(P.hsinchu);

  // ── map colours ──
  const twnGlow = 0.5 + 0.12 * Math.sin(f / 14) + 0.3 * span(f, T.all27, TOTAL_FRAMES + 30, 30);
  const japan = 0.55 * Math.max(span(f, T.japan1 - 6, T.l2 + 10, 8), span(f, T.japan25 - 6, T.l26 + 10, 8));
  const mmr = 0.55 * Math.max(span(f, T.l2 - 8, T.how2 + 10, 8), span(f, T.parents - 6, T.wage15, 8));
  const china = 0.45 * Math.max(span(f, T.china3 - 6, T.l4, 8), span(f, T.china15 - 6, T.l16 + 10, 8));
  const usa = 0.5 * Math.max(span(f, T.usa8 - 6, T.feet9, 8), span(f, T.usa18 - 6, T.l20 + 20, 8));
  const westK = ramp(f, T.farmers5, 70, Easing.inOut(Easing.quad)) * (1 - ramp(f, T.l8, 20));
  const westBox = (() => { const [, y0] = merc(121, 25.4); const [, y1] = merc(121, 21.9); return [y0, y1] as const; })();

  // step badge (left column): 1 rice (line 5), 2 umbrella (line 10), 3 chip (line 17)
  const steps: [number, React.ReactNode][] = [[T.l5, <Rice key="r" s={0.8} />], [T.l10, <Umbrella key="u" s={0.62} c="#E8483B" />], [T.l17, <Chip key="c" s={0.95} glow={1} />]];
  const badgeO = span(f, T.l5 - 4, T.step26, 10) * interpolate(cam.s, [0.65, 0.95], [0, 1], clamp);

  return (
    <div style={{ position: "absolute", inset: 0, background: "#0E2F57", overflow: "hidden" }}>
      <VectorMap cam={cam} view={V} style="atlas-satellite" />
      <Layer>
        <defs><clipPath id="twrWest"><rect x={0} y={westBox[0]} width={WORLD_PX} height={(westBox[1] - westBox[0]) * westK} /></clipPath></defs>
        {[-WORLD_PX, 0, WORLD_PX].map((off) => <g key={off} transform={`translate(${V.cx - (cam.x - off) * cam.s} ${V.cy - cam.y * cam.s}) scale(${cam.s})`}>
          {([[G.REST, "#A9B4BF", 0.16], [G.NEI, "#F5B041", 0.2], [G.IND, "#F8C471", 0.22], [G.CHN, "#E59866", 0.2], [G.JPN, "#F1948A", 0.22], [G.MMR, "#7DCEA0", 0.24], [G.USA, "#85C1E9", 0.2]] as const).map(([d, c, o], i) => <path key={i} d={d} fill={c} fillOpacity={o} stroke="#FFF" strokeOpacity={0.75} strokeWidth={px(1.3)} strokeLinejoin="round" />)}
          {fill(G.JPN, RED, japan, 2.2)}
          {fill(G.MMR, GREEN, mmr, 2.2)}
          {fill(G.CHN, "#E67E22", china, 2.2)}
          {fill(G.USA, BLUE, usa, 2.2)}
          {fill(G.TWN, GOLD, twnGlow, 3)}
          {westK > 0.01 ? <g clipPath="url(#twrWest)">{fill(G.TWN_WEST, "#7CD957", 0.75, 1.6)}</g> : null}
          {/* 19 Taiwans at true size stamped into Myanmar */}
          {f > T.x19 - 6 && f < T.how2 + 20 ? G.MMR_STAMPS.map(([lo, la], i) => { const a = T.x19 - 4 + i * 2; const k = pop(f, a); if (k <= 0) return null; const [x, y] = merc(lo, la); const sc = 1 + 0.6 * (1 - Math.min(1, (f - a) / 8)); const o = 1 - ramp(f, T.how2, 16); return <g key={i} transform={`translate(${x} ${y}) scale(${sc})`} opacity={o}><path d={G.TWN_LOCAL} fill={GOLD} fillOpacity={0.85} stroke="#FFF" strokeWidth={px(2)} strokeLinejoin="round" /></g>; }) : null}
        </g>)}
      </Layer>

      {/* step badge */}
      {badgeO > 0.01 ? <Layer o={badgeO}>{steps.map(([a, node], i) => { const on = ramp(f, a, 12); const y = 700 + i * 120; return <g key={i} transform={`translate(92 ${y})`}>
        <circle r={50} fill={on > 0.5 ? "rgba(12,18,26,0.92)" : "rgba(12,18,26,0.55)"} stroke={on > 0.5 ? GOLD : "rgba(255,255,255,0.5)"} strokeWidth={6} />
        {on > 0 ? <g transform={`scale(${pop(f, a)})`}>{node}</g> : <text y={16} textAnchor="middle" fontFamily={NUNITO} fontWeight={900} fontSize={44} fill="rgba(255,255,255,0.6)">{mm(i + 1)}</text>}
        {i < 2 ? <line x1={0} y1={52} x2={0} y2={68} stroke="rgba(255,255,255,0.6)" strokeWidth={5} /> : null}
      </g>; })}</Layer> : null}

      {/* ══ 1 · hook: $140 → more than Japan ══ */}
      <Sprite name="cast_sz_poor_farmer" x={260} y={1560} h={380} t={span(f, -10, T.l2 + 6, 8)} opacity={1 - 0.55 * ramp(f, T.today1, 12)} bob={bob(0)} />
      <StampF x={540} y={420} k={span(f, -10, T.japan1, 6)} text={`$${mm(140)}`} size={150} />
      <PopText y={560} k={fade(T.usd140, T.japan1)} text="တစ်နှစ်လုံး ဝင်ငွေ" size={64} color="#FFF" />
      <Sprite name="cast_twr_office_worker" x={790} y={1560} h={420} t={span(f, T.today1 - 4, T.l2 + 6, 8)} bob={bob(2)} />
      <Tag x={tx} y={ty} t={fade(T.taiwan1 - 4, T.oil2 - 4)} text="ထိုင်ဝမ်" bg="#B8860B" up={-150} />
      {(() => { const [x, y] = S(P.japan); return <Tag x={x} y={y} t={fade(T.japan1 - 4, T.l2 + 4)} text="ဂျပန်" bg={RED} up={-130} />; })()}
      <Box y={450} k={span(f, T.japan1, T.l2 + 4, 6)} w={740}>
        <div style={{ fontSize: 36, whiteSpace: "nowrap" }}>လူတစ်ဦးချင်း ဝင်ငွေ ({mm(2025)})</div>
        {([["ထိုင်ဝမ်", 39500, GOLD, T.avg1], ["ဂျပန်", 34700, RED, T.avg1 + 6]] as const).map(([n, v, c, a]) => <div key={n} style={{ display: "flex", alignItems: "center", gap: 14, margin: "6px 0" }}><div style={{ width: 170, fontSize: 36, textAlign: "right", whiteSpace: "nowrap" }}>{n}</div><div style={{ flex: 1, height: 46, background: "rgba(255,255,255,0.12)", borderRadius: 10, overflow: "hidden" }}><div style={{ width: `${(v / 42000) * 100 * ramp(f, a, 24, Easing.out(Easing.quad))}%`, height: "100%", background: c, borderRight: "5px solid #FFF" }} /></div><div style={{ width: 180, fontSize: 34, color: "#FFE14D", whiteSpace: "nowrap" }}>${mm((Math.round(count(a, 24, v) / 100) * 100).toLocaleString("en-US"))}</div></div>)}
      </Box>

      {/* ══ 2 · 19× smaller than Myanmar; no oil; mountains; the question ══ */}
      {(() => { const [x, y] = S(P.myanmar); return <Tag x={x} y={y} t={fade(T.l2, T.oil2 + 10)} text="မြန်မာ" bg="#1E8449" up={260} />; })()}
      <BigYearF text={`× ${mm(Math.max(1, Math.min(19, Math.floor((f - (T.x19 - 4)) / 2) + 1)))}`} t={span(f, T.x19 - 4, T.oil2, 6)} y={380} size={170} color="#FFE14D" />
      <PopText y={560} k={fade(T.x19 + 6, T.oil2)} text="ထိုင်ဝမ် ၁၉ ခု = မြန်မာ" size={64} color="#FFF" />
      {(() => { const k = span(f, T.oil2 - 4, T.how2, 6); if (k <= 0) return null; return <>
        <Sprite name="cast_oil_barrel" x={tx + 150} y={ty + 230} h={190} t={k} />
        <Layer o={k}><g transform={`translate(${Math.max(140, Math.min(SAFE.right - 70, tx + 150))} ${Math.min(SAFE.bottom - 120, ty + 135)})`}><Cross k={ramp(f, T.oil2 + 4, 10)} r={60} /></g></Layer>
      </>; })()}
      <PopText y={380} k={fade(T.oil2 - 2, T.mount2)} text="ရေနံ မရှိ" size={120} color="#C9CDD3" />
      <Sprite name="cast_twr_mountain_island" x={490} y={1560} h={260} t={span(f, T.mount2 - 4, T.l3 + 6, 8)} />
      <PopText y={380} k={fade(T.mount2 - 2, T.how2)} text="တောင်တန်းတွေ" size={120} color="#9BE09F" />
      <PopText y={380} k={fade(T.how2 - 2, T.l3)} text="ဘယ်လို ချမ်းသာလာ?" size={110} />

      {/* ══ 3 · 1949: lost the war in China, a million people cross to Taiwan ══ */}
      <BigYearF text={mm(1949)} t={span(f, T.y1949 - 2, T.million3, 6)} y={380} size={170} />
      {(() => { const [x, y] = S(P.chinaCoast); return <Tag x={x} y={y} t={fade(T.china3 - 4, T.l4)} text="တရုတ်" bg="#B9561A" up={180} dx={-60} />; })()}
      {(() => { const k = span(f, T.china3, T.chiang + 6, 6); if (k <= 0) return null; return <Layer o={k}>{([[116.6, 27.6], [115.9, 26.0], [117.2, 28.6], [115.6, 27.0]] as const).map(([lo, la], i) => { const [x, y] = S([lo, la]); const on = (f + i * 7) % 13 < 4; return on ? <path key={i} transform={`translate(${x} ${y})`} d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7 Z" fill="#FFE14D" stroke="#FF8C1A" strokeWidth={3} /> : null; })}</Layer>; })()}
      <PhotoPin x={250} y={1540} t={span(f, T.chiang - 4, T.l4 + 10, 8)} src="thingsworthknowing/taiwan/photos/chiang.jpg" name="ချန်ကေရှိတ်" f={f} a={T.chiang} w={280} h={330} pos="50% 20%" />
      <Box y={450} k={span(f, T.million3 - 4, T.l4, 6)} w={600}><div style={{ fontSize: 40, whiteSpace: "nowrap" }}>ထိုင်ဝမ်ကို ရောက်လာသူ</div><div style={{ fontSize: 86, color: "#FFE14D", lineHeight: 1.3, whiteSpace: "nowrap" }}>{mm((Math.round(count(T.million3, 30, 1000000) / 10000) * 10000).toLocaleString("en-US"))}+</div></Box>
      {(() => { const k = span(f, T.million3 - 4, T.crowd4 + 10, 8); if (k <= 0) return null; const a = S(P.fuzhou), b = S([120.15, 24.25]); const m = ramp(f, T.million3, 60, Easing.inOut(Easing.quad)); const [x, y] = lerp(a, b, m); return <>
        <Layer o={k}><Arrow a={a} b={b} k={ramp(f, T.million3 - 4, 20)} color="#FFE14D" w={14} /></Layer>
        <Sprite name="cast_tw_retreat_ship" x={x + 60} y={y + 60} h={150} t={k} bob={bob(1)} />
      </>; })()}

      {/* ══ 4 · crowded, poor; tenant farmers pay half or more to the landlord ══ */}
      <Sprite name="cast_twr_crowded_village" x={560} y={1560} h={330} t={span(f, T.crowd4 - 4, T.noland4 + 4, 8)} bob={bob(3)} />
      {(() => { const n = Math.floor(ramp(f, T.crowd4, 60, Easing.linear) * G.TWN_PTS.length); const o = 1 - ramp(f, T.harvest4, 20); if (n <= 0 || o <= 0) return null; return <Layer o={o}>{G.TWN_PTS.slice(0, n).map(([lo, la], i) => { const [x, y] = S([lo, la]); return <circle key={i} cx={x + 6 * Math.sin(f / 7 + i)} cy={y} r={9} fill={i % 3 ? "#FFF" : "#FFE14D"} stroke="#111" strokeWidth={3} />; })}</Layer>; })()}
      <PopText y={380} k={fade(T.crowd4 - 2, T.noland4)} text="လူ ပြည့်ကျပ်" size={120} color="#FF8C82" />
      <PopText y={380} k={fade(T.noland4 - 2, T.harvest4)} text="ကိုယ်ပိုင်မြေ မရှိ" size={110} color="#FF8C82" />
      {(() => { const k = span(f, T.noland4 - 4, T.harvest4 + 4, 6); if (k <= 0) return null; return <Layer o={k}><g transform={`translate(${tx} ${ty + 20}) scale(${1.3 * pop(f, T.noland4 - 4)})`}><Padlock /></g></Layer>; })()}
      <Sprite name="cast_twr_landlord_rent" x={520} y={1560} h={360} t={span(f, T.harvest4 - 4, T.gov5 + 4, 8)} bob={bob(4)} />
      {/* harvest panel: 10 sacks, the landlord's share in red */}
      {(() => {
        const k = Math.max(span(f, T.harvest4 - 4, T.l5, 6), span(f, T.rent5 - 4, T.gov5, 6)); if (k <= 0) return null;
        const q = f < T.rent5 - 4 ? 0.5 * ramp(f, T.half4 - 2, 16) : interpolate(f, [T.p375 - 4, T.p375 + 20], [0.5, 0.375], clamp);
        const pct = f < T.rent5 - 4 ? (q > 0.49 ? `${mm(50)}%+` : "") : (q > 0.49 ? `${mm(50)}%` : `${mm(37.5)}%`);
        return <Box y={470} k={k} w={800}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 36, padding: "0 10px", whiteSpace: "nowrap" }}><span style={{ color: "#9BE09F" }}>လယ်သမား</span><span style={{ color: "#FF8C82" }}>မြေရှင် {pct}</span></div>
          <svg width={740} height={120} viewBox="0 0 740 120" style={{ display: "block", margin: "0 auto" }}>{Array.from({ length: 10 }, (_, i) => { const boundary = 10 * (1 - q); const red = Math.max(0, Math.min(1, i + 1 - boundary)); const gap = i >= Math.floor(boundary) ? 26 : 0; return <g key={i} transform={`translate(${42 + i * 66 + gap} 70)`}><Sack c={red > 0.5 ? "#F1948A" : red > 0.01 ? "#F0C08A" : "#E9D9B0"} s={1.05} /></g>; })}</svg>
        </Box>;
      })()}

      {/* ══ 5 · land reform: rent capped at 37.5%; the state buys land and sells it to the farmers ══ */}
      <PopText y={380} k={fade(T.reform5 - 2, T.rent5)} text="မြေယာ ပြုပြင်ပြောင်းလဲမှု" size={92} color="#9BE09F" />
      {(() => { const k = span(f, T.gov5 - 4, T.farmers5 + 6, 6); if (k <= 0) return null; const m = ramp(f, T.buy5, 40, Easing.inOut(Easing.quad)); const x = 780 - 480 * m, y = 1180 - 120 * Math.sin(m * Math.PI); return <Sprite name="cast_twr_land_deed" x={x} y={y} h={240} t={k} anchor="center" rotate={-10 + 20 * m} />; })()}
      <PopText y={380} k={fade(T.gov5 - 2, T.farmers5)} text="အစိုးရ ဝယ် → လယ်သမား" size={88} />
      <Sprite name="cast_twr_farmer_deed" x={540} y={1560} h={340} t={span(f, T.farmers5 - 4, T.l6 - 2, 8)} bob={bob(5)} />
      {(() => { const [x, y] = S(P.westPlain); return <Tag x={x} y={y} t={fade(T.farmers5 + 10, T.l6 + 20)} text="လယ်ယာမြေ" bg="#2E7D32" up={170} dx={-90} />; })()}

      {/* ══ 6 · the harvest is theirs; families save ══ */}
      <Sprite name="cast_twr_rice_field_full" x={490} y={1560 + 260 * (1 - ramp(f, T.l6 - 4, 20))} h={230} t={span(f, T.l6 - 4, T.fam6 + 4, 8)} />
      <Sprite name="cast_twr_family_saving" x={540} y={1560} h={360} t={span(f, T.fam6 - 4, T.l7 + 4, 8)} />
      {(() => { const k = span(f, T.fam6 + 6, T.l7, 6); if (k <= 0) return null; return <Layer o={k}>{[0, 1, 2].map((i) => { const u = ((f - T.fam6 + i * 13) % 40) / 40; return <g key={i} transform={`translate(${540 + (i - 1) * 30} ${1110 + u * 230})`} opacity={u < 0.85 ? 1 : (1 - u) * 6}><Coin s={1.4} /></g>; })}</Layer>; })()}
      <PopText y={380} k={fade(T.save6 - 2, T.l7)} text="ငွေစု နိုင်လာ" size={120} color="#FFE14D" />

      {/* ══ 7 · landlords paid in company shares: wealth moves from rice fields into business ══ */}
      <Sprite name="cast_twr_landlord_shares" x={520} y={1560} h={360} t={span(f, T.landlord7 - 4, T.l8 + 6, 8)} glow={f > T.shares7 && f < T.wealth7 + 20 ? "rgba(255,225,77,0.9)" : undefined} />
      <PopText y={380} k={fade(T.shares7 - 2, T.rice7)} text="ရှယ်ယာ" size={140} />
      {(() => { const k = span(f, T.rice7 - 6, T.l8 + 6, 6); if (k <= 0) return null; const a: XY = [230, 470], b: XY = [830, 470]; const m = ramp(f, T.rice7, 30); return <Layer o={k}>
        <g transform={`translate(${a[0]} ${a[1]}) scale(${1.6 * pop(f, T.rice7 - 6)})`}><Rice /></g>
        <Arrow a={[310, 470]} b={[730, 470]} k={m} color="#FFE14D" />
        {m > 0.1 ? [0, 1, 2].map((i) => { const u = ((f + i * 10) % 30) / 30; return <g key={i} transform={`translate(${310 + 420 * u * m} ${440})`}><Coin s={0.9} /></g>; }) : null}
        <g transform={`translate(${b[0]} ${b[1] + 10}) scale(${1.5 * pop(f, T.biz7 - 6)})`}><Factory smoke={f} /></g>
      </Layer>; })()}

      {/* ══ 8 · US aid across the Pacific: nearly $1.5 billion over 15 years ══ */}
      {(() => { const k = span(f, T.commie - 4, T.usa8 + 30, 8); if (k <= 0) return null; const [x, y] = S(P.mainland); return <Layer o={k}>{[0, 1, 2].map((i) => { const u = ((f - T.commie + i * 15) % 45) / 45; return <circle key={i} cx={x} cy={y} r={30 + 220 * u} fill="none" stroke="#E8483B" strokeWidth={10 * (1 - u)} opacity={1 - u} />; })}</Layer>; })()}
      {(() => { const [x, y] = S(P.california); return <Tag x={x} y={y} t={fade(T.usa8 - 4, T.feet9)} text="အမေရိကန်" bg={BLUE} up={160} />; })()}
      {(() => {
        const k = span(f, T.tw8 - 4, T.tw9 + 6, 8); if (k <= 0) return null;
        const a = S(P.sv), b = S([121.6, 24.0]); const via: XY = [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 260];
        const snap = ramp(f, T.end9, 14);
        const out = ramp(f, T.tw8, 80, Easing.inOut(Easing.quad)), back = ramp(f, T.end9, 60, Easing.inOut(Easing.quad));
        const m = Math.max(0, out - back);
        const p = quad(a, via, b, m);
        return <>
          <Layer o={k * (1 - snap)}><path d={curveD(a, via, b, ramp(f, T.tw8 - 4, 30))} fill="none" stroke="#111" strokeWidth={14} strokeLinecap="round" /><path d={curveD(a, via, b, ramp(f, T.tw8 - 4, 30))} fill="none" stroke="#FFE14D" strokeWidth={7} strokeDasharray="22 14" strokeDashoffset={-f * 2} strokeLinecap="round" /></Layer>
          {snap > 0 && snap < 1 ? <Layer o={1 - snap}><path d={curveD(a, via, b, 1)} fill="none" stroke={RED} strokeWidth={10} strokeDasharray="30 30" /></Layer> : null}
          <Sprite name="cast_twr_aid_ship" x={p[0]} y={p[1] + 50} h={120} t={k} flip={f > T.end9} bob={bob(2)} />
        </>;
      })()}
      <BigYearF text={`${mm(15)} နှစ်`} t={span(f, T.y15 - 2, T.usd8, 6)} y={380} size={150} />
      <Box y={450} k={span(f, T.usd8 - 4, T.end9, 6)} w={620}><div style={{ fontSize: 40, whiteSpace: "nowrap" }}>အမေရိကန် အကူအညီ</div><div style={{ fontSize: 84, color: "#FFE14D", lineHeight: 1.3, whiteSpace: "nowrap" }}>${mm(count(T.usd8, 26, 1.5).toFixed(1))} ဘီလီယံ</div><div style={{ fontSize: 40, whiteSpace: "nowrap" }}>နီးပါး</div></Box>
      <Sprite name="cast_kr_aid_sack" x={tx + 40} y={ty + 150} h={120} t={span(f, T.usd8, T.end9 + 10, 8)} />

      {/* ══ 9 · the aid would end: earn on its own ══ */}
      <PopText y={380} k={fade(T.end9 - 2, T.feet9)} text="အကူအညီ ရပ်မယ်" size={110} color="#FF8C82" />
      <Sprite name="cast_twr_worried_official" x={520} y={1560} h={340} t={span(f, T.feet9 - 6, T.l10 + 6, 8)} bob={bob(1)} />
      <PopText y={380} k={fade(T.feet9 - 2, T.l10)} text="ကိုယ့်ငွေ ကိုယ်ရှာ" size={120} />

      {/* ══ 10 · sell to the world: 1966 Kaohsiung export zone ══ */}
      {(() => { const k = span(f, T.world10 - 4, T.y1966 + 10, 6); if (k <= 0) return null; return <Layer o={k}>{Array.from({ length: 7 }, (_, i) => { const ang = -Math.PI / 2 + (i - 3) * 0.5 + (i > 3 ? 1.2 : 0); const L = 380 * ramp(f, T.world10 + i * 3, 20); return <Arrow key={i} a={[tx, ty]} b={[tx + Math.cos(ang) * 400, ty + Math.sin(ang) * 400]} k={L / 400} color={i % 2 ? "#FFE14D" : "#FFF"} w={12} />; })}</Layer>; })()}
      <BigYearF text={mm(1966)} t={span(f, T.y1966 - 2, T.zone10, 6)} y={380} size={170} />
      {(() => { const [x, y] = S(P.kaohsiung); return <Tag x={x} y={y} t={fade(T.kao - 4, T.l11)} text="ကောင်းရှုံ" bg="#B8860B" up={200} dx={160} />; })()}
      <PopText y={380} k={fade(T.zone10 - 2, T.taxfree)} text="ပို့ကုန်ဇုန်" size={130} color="#8CC3FF" />
      <Sprite name="cast_twr_export_zone" x={490} y={1560} h={270} t={span(f, T.asia10 - 4, T.l11 + 6, 8)} />
      {(() => {
        const k = span(f, T.inzone - 4, T.l11 + 4, 6); if (k <= 0) return null;
        const y = 1130; const m = ((f - T.inzone) % 75) / 75; const box = Math.min(3, m * 4);
        const stops: XY[] = [[170, y], [390, y], [600, y], [810, y]];
        const pos = box < 1 ? lerp(stops[0], stops[1], box) : box < 2 ? lerp(stops[1], stops[2], box - 1) : lerp(stops[2], stops[3], box - 2);
        return <Layer o={k}>
          <path d={`M170 ${y} L810 ${y}`} stroke="#FFF" strokeWidth={8} strokeDasharray="18 14" strokeDashoffset={-f * 2} />
          <g transform={`translate(170 ${y}) scale(${pop(f, T.raw10 - 4)})`}><Sack s={1.1} /></g>
          <g transform={`translate(390 ${y})`}><rect x={-46} y={-56} width={14} height={90} fill="#C0392B" stroke="#111" strokeWidth={4} /><rect x={32} y={-56} width={14} height={90} fill="#C0392B" stroke="#111" strokeWidth={4} /><rect x={-46} y={-64} width={92} height={16} fill="#E8483B" stroke="#111" strokeWidth={4} /></g>
          {f > T.taxfree - 4 ? <g transform={`translate(390 ${y - 110}) scale(${pop(f, T.taxfree - 4)})`}><rect x={-96} y={-34} width={192} height={68} rx={14} fill={GREEN} stroke="#FFF" strokeWidth={5} /><text y={16} textAnchor="middle" fontFamily={MYANMAR} fontWeight={900} fontSize={38} fill="#FFF">{`အခွန် ${mm(0)}`}</text></g> : null}
          <g transform={`translate(600 ${y}) scale(${1.2 * pop(f, T.make10 - 6)})`}><Factory smoke={f} /></g>
          <g transform={`translate(810 ${y + 6}) scale(${pop(f, T.ship10 - 6)})`}><path d="M-52 0 L52 0 L40 26 L-40 26 Z" fill="#2E4053" stroke="#111" strokeWidth={5} /><rect x={-30} y={-22} width={24} height={22} fill="#C0392B" stroke="#111" strokeWidth={3} /><rect x={0} y={-22} width={24} height={22} fill="#2E86DE" stroke="#111" strokeWidth={3} /></g>
          <g transform={`translate(${pos[0]} ${pos[1] - 60})`}><rect x={-18} y={-16} width={36} height={32} fill="#C8A165" stroke="#111" strokeWidth={4} /></g>
        </Layer>;
      })()}

      {/* ══ 11 · hard-working workers; foreign firms; thousands of family workshops ══ */}
      <Sprite name="cast_twr_sewing_workers" x={540} y={1560} h={340} t={span(f, T.l11 - 4, T.soon11 + 4, 8)} />
      {(() => { const k = span(f, T.foreign11 - 4, T.thousands + 10, 6); if (k <= 0) return null; return <Layer o={k}>{([[-1, FlagUS], [1, FlagJP], [-1, FlagJP], [1, FlagUS]] as const).map(([side, Fl], i) => { const m = ramp(f, T.foreign11 + i * 6, 26, Easing.out(Easing.cubic)); const end: XY = [tx + (i % 2 ? 120 : -120), ty - 150 + i * 90]; const st: XY = [side < 0 ? -100 : 1180, end[1] - 80]; const [x, y] = lerp(st, end, m); return <g key={i} transform={`translate(${Math.min(880, Math.max(120, x))} ${y})`}><Factory s={0.9} /><g transform="translate(0 -70)"><Fl s={0.8} /></g></g>; })}</Layer>; })()}
      {(() => { const n = Math.floor(ramp(f, T.thousands - 4, 50, Easing.linear) * G.TWN_PTS.length); const o = 1 - ramp(f, T.l12 + 10, 16); if (n <= 0 || o <= 0) return null; return <Layer o={o}>{G.TWN_PTS.slice(0, n).map(([lo, la], i) => { const [x, y] = S([lo, la]); return <g key={i} transform={`translate(${x} ${y}) scale(${0.8 * pop(f, T.thousands - 4 + i * 1.4)})`}><House /></g>; })}</Layer>; })()}
      <PopText y={380} k={fade(T.thousands - 2, T.l12)} text="ထောင်ချီ" size={140} />
      <Sprite name="cast_twr_family_workshop" x={540} y={1560} h={340} t={span(f, T.shops11 - 6, T.l12 + 10, 8)} />

      {/* ══ 12 · umbrellas, shoes, clothes, toys; world's biggest umbrella maker, 1960s–1980s ══ */}
      {(() => { const k = span(f, T.umb - 6, T.l13 + 4, 8); if (k <= 0) return null; return <>
        <Sprite name="cast_twr_umbrellas" x={230} y={1560} h={210} t={pop(f, T.umb - 4) * k} />
        <Sprite name="cast_twr_sneakers" x={470} y={1540} h={140} t={pop(f, T.shoes - 4) * k} />
        <Layer o={k}><g transform={`translate(640 1460) scale(${1.1 * pop(f, T.clothes - 4)})`}><Shirt /></g></Layer>
        <Sprite name="cast_twr_plastic_toys" x={800} y={1560} h={190} t={pop(f, T.toys - 4) * k} />
        {f > T.biggest12 - 6 ? <Layer o={k}><g transform={`translate(230 ${1335 + bob(1)}) scale(${pop(f, T.biggest12 - 4)})`}><Crown /></g></Layer> : null}
      </>; })()}
      <Box y={450} k={span(f, T.y1960 - 4, T.biggest12, 6)} w={640}><div style={{ fontSize: 76, color: "#FFE14D", lineHeight: 1.3, whiteSpace: "nowrap" }}>{mm(1960)} → {mm(1960 + 10 * Math.floor(ramp(f, T.y1960, T.y1980a - T.y1960 + 6, Easing.linear) * 2))}</div>
        <div style={{ height: 22, margin: "10px 20px 6px", background: "rgba(255,255,255,0.15)", borderRadius: 11, overflow: "hidden" }}><div style={{ width: `${100 * ramp(f, T.y1960, T.y1980a - T.y1960 + 10, Easing.linear)}%`, height: "100%", background: "#E8483B" }} /></div></Box>
      <PopText y={380} k={fade(T.biggest12 - 2, T.l13)} text="ထီး: ကမ္ဘာ့ နံပါတ် ၁" size={100} />
      {(() => { const k = span(f, T.umbmaker - 6, T.l13 + 30, 8); if (k <= 0) return null; return <Layer o={k}>{Array.from({ length: 12 }, (_, i) => { const ang = (i / 12) * Math.PI * 2 + 0.2; const u = ramp(f, T.umbmaker - 6 + i * 2, 50, Easing.out(Easing.quad)); const cs = ["#E8483B", "#3FA9F5", "#FFD23F", "#7CF29A", "#B37FEB"]; return <g key={i} transform={`translate(${tx + Math.cos(ang) * 520 * u} ${Math.min(1480, ty + Math.sin(ang) * 440 * u)}) rotate(${u * 40})`}><Umbrella s={0.5} c={cs[i % 5]} /></g>; })}</Layer>; })()}

      {/* ══ 13 · small firms earned two-thirds of export money ══ */}
      <Sprite name="cast_twr_owner_money" x={540} y={1560} h={340} t={span(f, T.l13 - 4, T.l14 + 4, 8)} />
      <Box y={470} k={span(f, T.export13 - 6, T.l14, 6)} w={560}><div style={{ fontSize: 38, whiteSpace: "nowrap" }}>ပို့ကုန် ဝင်ငွေ</div>
        <svg width={200} height={200} viewBox="-100 -100 200 200" style={{ display: "block", margin: "6px auto" }}><circle r={92} fill="#9AA3AD" stroke="#FFF" strokeWidth={6} />{(() => { const a = (2 / 3) * ramp(f, T.twothirds - 10, 24) * Math.PI * 2; return a > 0.01 ? <path d={`M0 0 L0 -92 A92 92 0 ${a > Math.PI ? 1 : 0} 1 ${92 * Math.sin(a)} ${-92 * Math.cos(a)} Z`} fill={GOLD} stroke="#FFF" strokeWidth={6} /> : null; })()}</svg>
        <div style={{ fontSize: 50, color: "#FFE14D", lineHeight: 1.4, whiteSpace: "nowrap" }}>သုံးပုံ နှစ်ပုံ</div></Box>

      {/* ══ 14 · "Made in Taiwan" everywhere — maybe on something your parents owned ══ */}
      {(() => { const k = span(f, T.l14 - 4, T.l15 + 4, 8); if (k <= 0) return null; const st = pop(f, T.made - 2); return <>
        <Sprite name="cast_twr_export_boxes" x={300} y={1560} h={330} t={k} />
        {st > 0 ? <div style={{ position: "absolute", left: 300, top: 1350, transform: `translate(-50%, -50%) rotate(-12deg) scale(${(1.6 - 0.6 * Math.min(1, (f - T.made + 2) / 6)) * Math.min(1, st)})`, opacity: k, fontFamily: NUNITO, fontWeight: 900, fontSize: 46, color: "#D7261E", border: "6px solid #D7261E", borderRadius: 10, padding: "0 16px", whiteSpace: "nowrap", background: "rgba(255,255,255,0.85)", letterSpacing: 2 }}>MADE IN TAIWAN</div> : null}
      </>; })()}
      <Sprite name="cast_twr_parents_umbrella" x={720} y={1560} h={380} t={span(f, T.parents - 6, T.l15 + 4, 8)} bob={bob(2)} />
      {(() => { const k = span(f, T.parents - 4, T.label14 + 30, 6); if (k <= 0) return null; const a = S(P.taiwan), b = S(P.myanmar); const via: XY = [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 220]; const m = ramp(f, T.parents, 60, Easing.inOut(Easing.quad)); const p = quad(a, via, b, m); return <Layer o={k}><path d={curveD(a, via, b, m)} fill="none" stroke="#FFF" strokeWidth={6} strokeDasharray="14 12" /><g transform={`translate(${p[0]} ${p[1]}) rotate(${-10 + 20 * Math.sin(f / 6)})`}><Umbrella s={0.7} /></g></Layer>; })()}
      {(() => { const [x, y] = S(P.myanmar); return <Tag x={x} y={y} t={fade(T.label14 - 10, T.wage15)} text="မြန်မာ" bg="#1E8449" up={260} dx={170} />; })()}

      {/* ══ 15 · wages and land got expensive; from the mid-1980s factories moved, mostly to China ══ */}
      <Box y={450} k={span(f, T.wage15 - 4, T.y1980b, 6)} w={620}>
        {([["လုပ်အားခ", T.wage15], ["မြေဈေး", T.landp]] as const).map(([n, a]) => <div key={n} style={{ display: "flex", alignItems: "center", gap: 14, margin: "4px 0" }}><div style={{ width: 190, fontSize: 40, textAlign: "right", whiteSpace: "nowrap" }}>{n}</div><div style={{ flex: 1, height: 44, background: "rgba(255,255,255,0.12)", borderRadius: 10, overflow: "hidden" }}><div style={{ width: `${20 + 78 * ramp(f, a, 34, Easing.in(Easing.quad))}%`, height: "100%", background: "#E8483B", borderRight: "5px solid #FFF" }} /></div><div style={{ width: 60, fontSize: 50, color: "#FF8C82" }}>↑</div></div>)}
      </Box>
      <BigYearF text={`${mm(1980)} ပြည့်လွန် အလယ်`} t={span(f, T.y1980b - 2, T.factories15 + 10, 6)} y={380} size={110} />
      {(() => { const k = span(f, T.factories15 - 6, T.l16 + 4, 8); if (k <= 0) return null; const a = S([120.6, 23.8]), b = S([118.0, 25.6]); const m = ramp(f, T.factories15, 110, Easing.inOut(Easing.quad)); const [x, y] = lerp(a, b, m); return <>
        <Layer o={k}><Arrow a={a} b={b} k={ramp(f, T.factories15 - 6, 24)} color="#FF8C82" w={12} />{[0, 1, 2].map((i) => { const u = ramp(f, T.factories15 + 20 + i * 14, 40, Easing.inOut(Easing.quad)); const p = lerp(S([120.4 + i * 0.25, 23.2 + i * 0.6]), S([117.6 + i * 0.4, 24.6 + i * 0.7]), u); return <g key={i} transform={`translate(${p[0]} ${p[1] - 70 * Math.sin(u * Math.PI)}) scale(0.6)`}><Factory /></g>; })}</Layer>
        <Sprite name="cast_twr_factory_moving" x={x} y={y + 90} h={180} t={k} />
      </>; })()}
      {(() => { const [x, y] = S(P.chinaCoast); return <Tag x={x} y={y} t={fade(T.china15 - 4, T.l16 + 6)} text="တရုတ်" bg="#B9561A" up={-200} dx={-40} />; })()}

      {/* ══ 16 · a cheap factory is always beaten by a cheaper one → brains instead of cheap hands ══ */}
      {(() => { const k = span(f, T.l16 - 4, T.realize + 6, 6); if (k <= 0) return null; const push = ramp(f, T.replaced, 18, Easing.in(Easing.quad)); const enter = ramp(f, T.cheaper16, 26, Easing.out(Easing.cubic)); return <Layer o={k}>
        <g transform={`translate(${540 - 520 * push} 1300) rotate(${-30 * push})`} opacity={1 - push}><Factory s={1.6} /><g transform="translate(0 -110)"><PriceTag text="$$$" /></g></g>
        <g transform={`translate(${1200 - 660 * enter} 1300)`}><Factory s={1.6} c="#F5CBA7" /><g transform="translate(0 -110)"><PriceTag text="$" c="#B9F6CA" /></g></g>
      </Layer>; })()}
      {(() => { const k = span(f, T.realize - 4, T.noone + 6, 6); if (k <= 0) return null; return <Layer o={k}><g transform={`translate(${tx} ${ty - 40}) scale(${pop(f, T.realize - 4) * (1 + 0.05 * Math.sin(f / 5))})`}><Bulb f={f} /></g></Layer>; })()}
      {(() => { const k = span(f, T.copy - 6, T.labour16 + 6, 6); if (k <= 0) return null; return <Layer o={k}><g transform={`translate(540 1300) scale(${2 * pop(f, T.copy - 6)})`}><Padlock /></g></Layer>; })()}
      <HalfImg name="cast_twr_hands_vs_brain" x={490} y={1560} h={320} aspect={1.69} t={span(f, T.labour16 - 6, T.l17 + 6, 8)} left={{ grey: ramp(f, T.labour16 + 6, 16), o: 1 - 0.4 * ramp(f, T.brain16, 16) }} right={{ glow: ramp(f, T.brain16 - 4, 12) * (0.7 + 0.3 * Math.sin(f / 5)) }} />
      <PopText y={380} k={fade(T.brain16 - 2, T.l17)} text="ဦးနှောက်" size={150} color="#FFB3E6" />

      {/* ══ 17 · 1973: ITRI brings new technology to Taiwanese companies ══ */}
      <BigYearF text={mm(1973)} t={span(f, T.y1973 - 2, T.itri, 6)} y={380} size={170} />
      <Sprite name="cast_twr_lab_scientists" x={540} y={1560} h={330} t={span(f, T.l17, T.l18 + 4, 8)} />
      {(() => { const k = span(f, T.cos17 - 4, T.l18 + 6, 6); if (k <= 0) return null; const tgt = G.TWN_PTS.filter(([, la]) => la > 23.7).slice(0, 6); return <Layer o={k}>{tgt.map((pt, i) => { const b = S(pt); const m = ramp(f, T.cos17 + i * 5, 22); return <g key={i}><Arrow a={[hsx, hsy]} b={b} k={m} color="#5CE1FF" w={7} />{m > 0.9 ? <g transform={`translate(${b[0]} ${b[1]}) scale(${0.55 * pop(f, T.cos17 + i * 5 + 18)})`}><Factory /></g> : null}</g>; })}</Layer>; })()}
      <Tag x={hsx} y={hsy} t={fade(T.itri - 4, T.l18 + 12)} text="ITRI" bg="#117A65" up={160} dx={120} />

      {/* ══ 18 · 1980: Hsinchu Science Park, like Silicon Valley; engineers invited home ══ */}
      <BigYearF text={mm(1980)} t={span(f, T.y1980c - 2, T.sv, 6)} y={380} size={170} />
      {(() => { const [x, y] = S(P.california); return <Tag x={x} y={y} t={fade(T.usa18 - 4, T.sv - 4)} text="အမေရိကန်" bg={BLUE} up={150} />; })()}
      {(() => { const [x, y] = S(P.sv); return <Tag x={x} y={y} t={fade(T.sv - 4, T.l19 + 10)} text="Silicon Valley" bg={BLUE} up={-200} dx={-100} size={46} />; })()}
      <Tag x={hsx} y={hsy} t={fade(T.hsinchu - 4, T.morris - 4)} text="Hsinchu" bg="#117A65" up={200} dx={130} size={46} />
      <Sprite name="cast_twr_science_park" x={490} y={1560} h={250} t={span(f, T.hsinchu - 6, T.home18 + 4, 8)} />
      {(() => { const k = span(f, T.abroad - 6, T.l19 + 20, 8); if (k <= 0) return null; const a = S(P.sv), b = S(P.hsinchu); const via: XY = [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 240]; return <Layer o={k}><path d={curveD(a, via, b, 1)} fill="none" stroke="#5CE1FF" strokeWidth={4} strokeDasharray="10 10" opacity={0.7} />{Array.from({ length: 6 }, (_, i) => { const u = ((f - T.abroad + i * 14) % 84) / 84; const p = quad(a, via, b, u); return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(0.55)`}><Person c="#5CE1FF" /></g>; })}</Layer>; })()}
      <Sprite name="cast_twr_engineer_return" x={490} y={1560} h={270} t={span(f, T.home18 - 6, T.texas + 4, 8)} />

      {/* ══ 19 · 1985: Morris Chang, 25 years at Texas Instruments ══ */}
      <BigYearF text={mm(1985)} t={span(f, T.l19 - 2, T.texas, 6)} y={380} size={170} />
      {(() => { const [x, y] = S(P.dallas); return <Tag x={x} y={y} t={fade(T.texas - 4, T.l20 + 6)} text="Texas Instruments" bg={BLUE} up={-190} dx={-160} size={44} />; })()}
      <BigYearF text={`${mm(25)} နှစ်`} t={span(f, T.y25 - 2, T.morris, 6)} y={380} size={150} />
      {(() => { const k = span(f, T.chip19 - 4, T.l20 + 10, 6); if (k <= 0) return null; return <Layer o={k}><g transform={`translate(760 1260) scale(${2.2 * pop(f, T.chip19 - 4)})`}><Chip glow={0.6} /></g></Layer>; })()}
      <PhotoPin x={300} y={1540} t={span(f, T.morris - 4, T.strange20 + 30, 8)} src="thingsworthknowing/taiwanrich/photos/morris.jpg" name="Morris Chang" f={f} a={T.morris} w={300} h={330} pos="45% 25%" />
      {(() => { const k = span(f, T.morris, T.l20 + 30, 8); if (k <= 0) return null; const a = S(P.dallas), b = S(P.hsinchu); const via: XY = [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 260]; const m = ramp(f, T.morris, 40, Easing.inOut(Easing.quad)); const p = quad(a, via, b, m); return <Layer o={k}><path d={curveD(a, via, b, m)} fill="none" stroke="#FFE14D" strokeWidth={6} strokeDasharray="14 10" /><circle cx={p[0]} cy={p[1]} r={14} fill="#FFE14D" stroke="#111" strokeWidth={4} /></Layer>; })()}

      {/* ══ 20 · the strange idea: make chips only for other companies ══ */}
      <PopText y={380} k={fade(T.strange20 - 2, T.own20)} text="?" size={190} />
      {(() => { const k = span(f, T.own20 - 4, T.others20 + 4, 6); if (k <= 0) return null; return <Layer o={k}><g transform="translate(540 1260)"><Factory s={1.8} /><g transform="translate(0 -150) scale(1.6)"><Blueprint /></g><g transform="translate(0 -150)"><Cross k={ramp(f, T.own20 + 6, 12)} r={50} /></g></g></Layer>; })()}
      {(() => {
        const k = span(f, T.others20 - 4, T.doubt + 10, 8); if (k <= 0) return null;
        const c: XY = [540, 1240]; const n = 6;
        return <Layer o={k}>
          {Array.from({ length: n }, (_, i) => { const ang = -Math.PI / 2 + (i / n) * Math.PI * 2 + 0.3; const p: XY = [c[0] + Math.cos(ang) * 330, c[1] + Math.sin(ang) * 210]; const u = ((f - T.others20 + i * 9) % 54) / 54;
            const inP = lerp(p, c, Math.min(1, u * 2)), outP = lerp(c, p, Math.max(0, u * 2 - 1));
            return <g key={i}><line x1={p[0]} y1={p[1]} x2={c[0]} y2={c[1]} stroke="rgba(255,255,255,0.35)" strokeWidth={4} strokeDasharray="8 8" />
              <g transform={`translate(${p[0]} ${p[1]}) scale(${0.85 * pop(f, T.others20 + i * 3)})`}><House c={["#AED6F1", "#F9E79F", "#D7BDE2", "#A9DFBF", "#F5CBA7", "#FADBD8"][i]} s={1.5} /></g>
              {u < 0.5 ? <g transform={`translate(${inP[0]} ${inP[1]}) scale(0.8)`}><Blueprint /></g> : <g transform={`translate(${outP[0]} ${outP[1]}) scale(0.55)`}><Chip glow={1} /></g>}</g>; })}
          <g transform={`translate(${c[0]} ${c[1]}) scale(${2 * pop(f, T.others20 - 4)})`}><Factory smoke={f} c="#EAF2F8" /></g>
        </Layer>;
      })()}

      {/* ══ 21 · doubted; 1987, at 55, TSMC with government money and Philips ══ */}
      {(() => { const k = span(f, T.doubt - 4, T.y1987 + 10, 6); if (k <= 0) return null; return <Layer o={k}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${300 + i * 240} ${1120 + bob(i)}) scale(${1.6 * pop(f, T.doubt - 4 + i * 4)})`}><Person c={["#AED6F1", "#F9E79F", "#D7BDE2"][i]} /><g transform="translate(34 -70)"><circle r={22} fill="#FFF" stroke="#111" strokeWidth={4} /><text y={11} textAnchor="middle" fontFamily={NUNITO} fontWeight={900} fontSize={32} fill="#111">?</text></g></g>)}</Layer>; })()}
      <BigYearF text={mm(1987)} t={span(f, T.y1987 - 2, T.age55, 6)} y={380} size={170} />
      <StampF x={540} y={400} k={span(f, T.age55 - 2, T.govfund + 4, 4)} text={`အသက် ${mm(55)}`} size={110} tone="navy" />
      {(() => { const k = span(f, T.govfund - 4, T.tsmc21 + 8, 6); if (k <= 0) return null; const open = ramp(f, T.tsmc21 - 4, 10); const d1 = ramp(f, T.govfund + 4, 20, Easing.in(Easing.quad)), d2 = ramp(f, T.philips + 10, 20, Easing.in(Easing.quad)); return <Layer o={k}>
        <g transform={`translate(${380 + 120 * d1} ${1000 + 230 * d1}) scale(${1.5 * (1 - 0.5 * d1)})`} opacity={1 - ramp(f, T.tsmc21 - 4, 8)}><Bag /></g>
        {f > T.philips - 6 ? <g transform={`translate(${700 - 160 * d2} ${1000 + 230 * d2}) scale(${1.4 * pop(f, T.philips - 6) * (1 - 0.5 * d2)})`} opacity={1 - ramp(f, T.tsmc21 - 4, 8)}><FlagNL s={1.5} /><text y={78} textAnchor="middle" fontFamily={NUNITO} fontWeight={900} fontSize={40} fill="#FFF" stroke="#111" strokeWidth={8} paintOrder="stroke">Philips</text></g> : null}
        <g transform={`translate(540 ${1300 - 30 * open})`}><path d={`M-110 -40 L110 -40 L95 80 L-95 80 Z`} fill="#C8A165" stroke="#111" strokeWidth={6} strokeLinejoin="round" /><path d={`M-110 -40 L${-110 + 30 * open} ${-40 - 90 * open} M110 -40 L${110 - 30 * open} ${-40 - 90 * open}`} stroke="#8B6A3A" strokeWidth={14} strokeLinecap="round" /></g>
      </Layer>; })()}
      <StampF x={540} y={400} k={span(f, T.tsmc21 - 2, T.l22 + 10, 4)} text="TSMC" size={130} />
      <PhotoPin x={220} y={1540} t={span(f, T.tsmc21 - 2, T.industry22 + 10, 8)} src="thingsworthknowing/taiwanrich/photos/tsmc.jpg" name="TSMC (Hsinchu)" f={f} a={T.tsmc21} w={270} h={250} pos="55% 50%" />
      <Sprite name="cast_twr_cleanroom" x={650} y={1560} h={290} t={span(f, T.tsmc21 + 8, T.industry22 + 10, 8)} />

      {/* ══ 22 · the idea changed the industry: design without building a billion-dollar factory ══ */}
      {(() => { const k = span(f, T.industry22 - 4, T.now22 + 20, 8); if (k <= 0) return null; return <Layer o={k}>{[0, 1, 2, 3].map((i) => { const u = ((f - T.industry22 + i * 12) % 48) / 48; return <circle key={i} cx={tx} cy={ty} r={40 + 700 * u} fill="none" stroke="#5CE1FF" strokeWidth={12 * (1 - u)} opacity={1 - u} />; })}</Layer>; })()}
      <Sprite name="cast_twr_designers" x={490} y={1560} h={280} t={span(f, T.now22 - 4, T.l23 + 4, 8)} />
      {(() => { const k = span(f, T.billions22 - 4, T.design22 + 4, 6); if (k <= 0) return null; return <Layer o={k}><g transform="translate(540 1050)"><Factory s={1.8} /><g transform="translate(0 -130)"><PriceTag text="$B" c="#FFE14D" s={1.4} /></g><Cross k={ramp(f, T.ownfab, 12)} r={110} /></g></Layer>; })()}
      {(() => { const k = span(f, T.design22 - 4, T.l23 + 20, 6); if (k <= 0) return null; return <Layer o={k}>{Array.from({ length: 10 }, (_, i) => { const ang = (i / 10) * Math.PI * 2; const u = ((f - T.design22 + i * 7) % 50) / 50; const st: XY = [tx + Math.cos(ang) * 620, ty + Math.sin(ang) * 620]; const p = lerp(st, [tx, ty], u); return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(0.8)`} opacity={u < 0.9 ? 1 : (1 - u) * 10}><Blueprint /></g>; })}</Layer>; })()}

      {/* ══ 23 · Apple and Nvidia design; TSMC makes ══ */}
      <Sprite name="cast_tw_smartphone" x={210} y={1560} h={300} t={span(f, T.apple - 6, T.l24 + 4, 8)} bob={bob(1)} />
      <PopText x={210} y={1200} k={fade(T.apple - 2, T.l24 + 4)} text="Apple" size={60} color="#FFF" />
      <Sprite name="cast_tw_server" x={720} y={1560} h={210} t={span(f, T.nvidia - 6, T.l24 + 4, 8)} />
      <PopText x={720} y={1290} k={fade(T.nvidia - 2, T.l24 + 4)} text="Nvidia" size={60} color="#7CF29A" />
      {(() => { const k = span(f, T.design23 - 4, T.l24 + 6, 6); if (k <= 0) return null; const src: XY[] = [[210, 1240], [720, 1330]]; return <Layer o={k}>{src.map((s0, j) => [0, 1].map((i) => { const u = ((f - T.design23 + i * 20 + j * 10) % 40) / 40; const toT = u < 0.5; const p = toT ? lerp(s0, [hsx, hsy], u * 2) : lerp([hsx, hsy], s0, u * 2 - 1); return <g key={`${j}${i}`} transform={`translate(${p[0]} ${p[1]}) scale(0.7)`}>{toT ? <Blueprint /> : <Chip glow={1} />}</g>; }))}</Layer>; })()}
      <Tag x={hsx} y={hsy} t={fade(T.tsmc23 - 4, T.l24 + 10)} text="TSMC" bg="#B8860B" up={150} />

      {/* ══ 24 · ~9 in 10 of the most advanced chips; nearly $2 trillion; Asia's most valuable ══ */}
      <Sprite name="cast_twr_wafer" x={540} y={1360} h={300} t={span(f, T.l24, T.usd24 + 4, 8)} anchor="center" rotate={(f - T.l24) * 1.2} />
      <Box y={460} k={span(f, T.ninety - 6, T.tsmc24, 6)} w={760}><svg width={700} height={110} viewBox="0 0 700 110" style={{ display: "block", margin: "0 auto" }}>{Array.from({ length: 10 }, (_, i) => { const on = i < 9 && f > T.ninety - 4 + i * 3; return <g key={i} transform={`translate(${35 + i * 70} 55) scale(${on ? 1.15 : 1})`}><Chip glow={on ? 1 : 0} c={on ? "#3A3F47" : "#5B636E"} /></g>; })}</svg>
        <div style={{ fontSize: 48, color: "#FFE14D", lineHeight: 1.4, whiteSpace: "nowrap" }}>{`${mm(10)} ခုမှာ ${mm(9)} ခု`}</div></Box>
      <Box y={450} k={span(f, T.usd24 - 4, T.asia24, 6)} w={640}><div style={{ fontSize: 40, whiteSpace: "nowrap" }}>TSMC တန်ဖိုး</div><div style={{ fontSize: 88, color: "#FFE14D", lineHeight: 1.3, whiteSpace: "nowrap" }}>${mm(count(T.usd24, 30, 2).toFixed(1))} ထရီလီယံ</div><div style={{ fontSize: 40, whiteSpace: "nowrap" }}>နီးပါး</div></Box>
      {(() => { const k = span(f, T.asia24 - 4, T.l25 + 10, 6); if (k <= 0) return null; return <Layer o={k}><g transform={`translate(${tx} ${ty - 70 + bob(0)}) scale(${1.3 * pop(f, T.asia24 - 4)})`}><Crown /></g></Layer>; })()}
      <PopText y={380} k={fade(T.asia24 - 2, T.l25)} text="အာရှ နံပါတ် ၁" size={130} />

      {/* ══ 25 · the AI rush; in 2024 income per person passed Japan for the first time ══ */}
      {(() => { const k = span(f, T.l25 - 4, T.y2024 + 6, 6); if (k <= 0) return null; return <>
        <Sprite name="cast_tw_server" x={540} y={1560} h={260} t={k} glow={`rgba(92,225,255,${0.5 + 0.5 * Math.sin(f / 4)})`} />
        <Layer o={k}>{Array.from({ length: 12 }, (_, i) => { const ang = (i / 12) * Math.PI * 2 + 0.4; const u = ((f - T.l25 + i * 6) % 44) / 44; return <g key={i} transform={`translate(${tx + Math.cos(ang) * 600 * u} ${ty + Math.sin(ang) * 600 * u}) scale(0.6)`} opacity={1 - u}><Chip glow={1} /></g>; })}</Layer>
      </>; })()}
      <PopText y={380} k={fade(T.ai - 2, T.y2024)} text="AI" size={170} color="#5CE1FF" />
      <BigYearF text={mm(2024)} t={span(f, T.y2024 - 2, T.income25, 6)} y={380} size={170} />
      {(() => { const [x, y] = S(P.japan); return <Tag x={x} y={y} t={fade(T.japan25 - 4, T.l26)} text="ဂျပန်" bg={RED} up={-130} />; })()}
      <Box y={450} k={span(f, T.income25 - 4, T.l26 + 6, 6)} w={740}>
        <div style={{ fontSize: 36, whiteSpace: "nowrap" }}>လူတစ်ဦးချင်း ဝင်ငွေ ({mm(2024)})</div>
        {([["ဂျပန်", 33140, RED, T.japan25 - 10], ["ထိုင်ဝမ်", 34430, GOLD, T.pass25 - 20]] as const).map(([n, v, c, a]) => <div key={n} style={{ display: "flex", alignItems: "center", gap: 14, margin: "6px 0" }}><div style={{ width: 170, fontSize: 36, textAlign: "right", whiteSpace: "nowrap" }}>{n}</div><div style={{ flex: 1, height: 46, background: "rgba(255,255,255,0.12)", borderRadius: 10, overflow: "hidden", boxShadow: n === "ထိုင်ဝမ်" && f > T.pass25 ? `0 0 ${12 + 8 * Math.sin(f / 4)}px #FFE14D` : undefined }}><div style={{ width: `${(v / 36000) * 100 * ramp(f, a, 26, Easing.out(Easing.quad))}%`, height: "100%", background: c, borderRight: "5px solid #FFF" }} /></div><div style={{ width: 180, fontSize: 34, color: "#FFE14D", whiteSpace: "nowrap" }}>${mm((Math.round(count(a, 26, v) / 10) * 10).toLocaleString("en-US"))}</div></div>)}
      </Box>
      <Sprite name="cast_twr_office_worker" x={790} y={1560} h={400} t={span(f, T.pass25 - 6, T.l26 + 10, 8)} bob={bob(3) * 2} />

      {/* ══ 26 · no oil, no gold, mountains → the staircase: land, umbrellas and toys, chips ══ */}
      {(() => { const k = span(f, T.l26 - 4, T.step26 + 6, 6); if (k <= 0) return null; return <>
        <Sprite name="cast_oil_barrel" x={250} y={1230} h={190} t={pop(f, T.l26 - 4) * k} />
        <Layer o={k}><g transform="translate(250 1135)"><Cross k={ramp(f, T.l26 + 6, 10)} r={60} /></g>
          {f > T.gold26 - 6 ? <g transform={`translate(560 1150) scale(${1.5 * pop(f, T.gold26 - 6)})`}><GoldBar /></g> : null}
          <g transform="translate(560 1150)"><Cross k={ramp(f, T.gold26 + 6, 10)} r={60} /></g></Layer>
        <Sprite name="cast_twr_mountain_island" x={490} y={1560} h={220} t={pop(f, T.mount26 - 4) * k} />
      </>; })()}
      {(() => {
        const k = span(f, T.step26 - 4, T.l27 + 6, 8); if (k <= 0) return null;
        const blocks: [number, number, number, number][] = [[250, 1560, 160, T.first26], [500, 1560, 300, T.umb26], [750, 1560, 440, T.chips26]];
        return <>
          <Layer o={k}>{blocks.map(([x, yb, hh, a], i) => { const g = ramp(f, T.step26 + i * 6, 16, Easing.out(Easing.back(1.4))); const h = hh * g; return <g key={i}><rect x={x - 115} y={yb - h} width={230} height={h} rx={10} fill={["#7CD957", "#F2B632", "#5CE1FF"][i]} stroke="#111" strokeWidth={7} />{h > 60 ? <text x={x} y={yb - h + 70} textAnchor="middle" fontFamily={NUNITO} fontWeight={900} fontSize={58} fill="#111">{mm(i + 1)}</text> : null}{f > a - 6 ? <circle cx={x} cy={yb - h - 10} r={6} fill="#FFF" /> : null}</g>; })}</Layer>
          <Sprite name="cast_twr_farmer_deed" x={250} y={1400} h={150} t={pop(f, T.first26 - 4) * k} />
          <Sprite name="cast_twr_umbrellas" x={460} y={1260} h={140} t={pop(f, T.umb26 - 4) * k} />
          <Sprite name="cast_twr_plastic_toys" x={575} y={1265} h={110} t={pop(f, T.umb26 + 4) * k} />
          <Sprite name="cast_twr_glowing_chip" x={750} y={1120} h={170} t={pop(f, T.chips26 - 4) * k} bob={bob(1)} glow={`rgba(92,225,255,${0.6 + 0.4 * Math.sin(f / 4)})`} />
        </>;
      })()}

      {/* ══ 27 · from the umbrella in the rain to the chip in your phone: the same small island ══ */}
      {(() => {
        const k = span(f, T.l27 + 4, SUBSCRIBE_AT + 10, 8); if (k <= 0) return null;
        const morph = ramp(f, T.now27, 18, Easing.inOut(Easing.quad));
        return <>
          <Layer o={k * (1 - morph)}>
            {Array.from({ length: 24 }, (_, i) => { const x = 300 + ((i * 97) % 480); const u = ((f + i * 11) % 30) / 30; return <line key={i} x1={x} y1={900 + u * 500} x2={x - 6} y2={930 + u * 500} stroke="#8CC3FF" strokeWidth={5} strokeLinecap="round" opacity={0.8} />; })}
            <g transform={`translate(540 ${1250 + bob(0)}) scale(${3.2 * pop(f, T.l27 + 4)}) rotate(${-6 + 6 * Math.sin(f / 10)})`}><Umbrella c="#E8483B" /></g>
          </Layer>
          <Sprite name="cast_tw_smartphone" x={540} y={1560} h={440} t={morph * k} bob={bob(2)} />
          <Sprite name="cast_twr_glowing_chip" x={540} y={1340} h={130} anchor="center" t={pop(f, T.chip27 - 4) * k * morph} glow={`rgba(92,225,255,${0.6 + 0.4 * Math.sin(f / 4)})`} />
          {f > T.all27 - 6 ? <Layer o={k * ramp(f, T.all27 - 6, 20)}>{[0, 1, 2].map((i) => { const u = ((f - T.all27 + i * 16) % 48) / 48; return <circle key={i} cx={tx} cy={ty} r={40 + 300 * u} fill="none" stroke="#FFE14D" strokeWidth={10 * (1 - u)} opacity={1 - u} />; })}</Layer> : null}
        </>;
      })()}
      <Tag x={tx} y={ty} t={fade(T.island27 - 6, SUBSCRIBE_AT + 6)} text="ထိုင်ဝမ်" bg="#B8860B" up={180} />
      <Sequence from={SUBSCRIBE_AT} durationInFrames={TWK_FOLLOW_FRAMES}><TWKFollow y={1000} /></Sequence>

      <Sound />
    </div>
  );
};

/** Shared with the 16:9 YouTube remake (TaiwanRichTWKWide.tsx). */
export { FRAMED as TWR_FRAMED, ASPECT as TWR_ASPECT, SFX as TWR_SFX };
