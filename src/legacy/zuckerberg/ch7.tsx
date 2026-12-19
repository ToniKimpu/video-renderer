import React from "react";
import { NUNITO, Sfx } from "../_kit/Stage";
import { Mark, Vignette } from "../_kit/Widgets";
import { POSE, mixPose } from "../_kit/Puppet";
import { Back, Big, CYAN, GOLD, Half, INK, Item, Lab, Man, Scn, Svg, WHITE, glide, tween, binoAt, BINO_ARM } from "./kit";
import { PriceTag, Tile } from "./devices";
import { FLOOR, S, ShotC, ShotRow } from "./shared";

/** sec7 ending (lines 116–128): more than a programmer, his bets, not every one right, the dorm window pulls back to the lit Earth, the closing question. */

// 116 — more than the programmer who started Facebook
const S116: ShotC = ({ c }) => {
  const x = c.w(116, "ပိုပါ") - 10, t = glide(c.f, x, x + 16);
  return <>
    <Scn src={t < 0.5 ? S.dorm : S.office} dur={c.dur} from={1.0} to={1.06} />
    <div style={{ opacity: 1 - t }}><Man rig="young" x={760} y={FLOOR} h={480} armR={POSE.desk} armL={POSE.desk} /></div>
    <div style={{ opacity: t }}><Man x={760} y={FLOOR} h={560} armR={POSE.relaxed} armL={POSE.hip} /></div>
    <Lab text="Programmer" x={1400} y={200} at={c.w(116, "Programmer")} size={56} />
    <Lab text="+" x={1400} y={340} at={x + 6} tone="gold" size={70} />
  </>;
};

// 117 — a businessman who thought ahead and invested in the change
const S117: ShotC = ({ c }) => {
  const signs: [number, number, React.ReactNode][] = [[1000, 560, <Tile app="fb" x={0} y={0} w={90} name={false} />], [1250, 470, <Tile app="ig" x={0} y={0} w={80} name={false} />], [1460, 400, <Tile app="wa" x={0} y={0} w={70} name={false} />], [1640, 340, <Tile app="vr" x={0} y={0} w={60} name={false} />], [1790, 290, <Tile app="ai" x={0} y={0} w={52} name={false} />]];
  return <>
    <Scn src={S.road} dur={c.dur} from={1.0} to={1.12} />
    {signs.map(([x, y, n], k) => c.f < 6 + k * 10 ? null : <div key={k} style={{ position: "absolute", left: x, top: y }}><div style={{ position: "absolute", left: -5, top: 0, width: 10, height: 150 - k * 20, background: "#C8CEE0" }} />{n}</div>)}
    <Man x={500} y={FLOOR} h={560} armR={BINO_ARM} armL={BINO_ARM} />
    <Item name="lg_binoculars" x={binoAt(500, 560).x} y={binoAt(500, 560).y} w={binoAt(500, 560).w} at={-20} />
    <Lab text="စီးပွားရေးလုပ်ငန်းရှင်" x={1250} y={110} at={c.w(117, "စီးပွားရေး")} tone="gold" size={54} />
  </>;
};

// 118–119 — Facebook was already strong at both purchases
const S118: ShotC = ({ c }) => {
  const b = c.at(119);
  return <>
    <Back src={S.office} dur={c.dur} />
    <Tile app="ig" x={760} y={300} w={170} at={2} name={false} />
    <PriceTag x={760} y={380} text="$1B · 2012" at={4} size={64} />
    <Tile app="wa" x={1300} y={300} w={170} at={b} name={false} />
    <PriceTag x={1300} y={380} text="$19B · 2014" at={b + 2} size={64} />
    <Lab text="အင်အားကြီးနေပြီ" x={760} y={830} at={c.w(118, "အင်အား")} tone="blue" size={44} />
    <Lab text="ကမ္ဘာ့အကြီးဆုံးထဲက တစ်ခု" x={1300} y={830} at={c.w(119, "ကမ္ဘာ့")} tone="blue" size={44} />
    <Man x={240} y={FLOOR} h={440} armR={POSE.point} />
  </>;
};

// 120 — but he wasn't satisfied with that success
/** glowing message arcs between the lit cities of the night-Earth picture (positions read off bg_zk_world_night at zoom ~1.0) */
const EARTH_PTS: [number, number][] = [[555, 763], [895, 763], [1510, 848], [1720, 700], [980, 912], [760, 700], [1300, 800], [1180, 720]];
const EARTH_LINKS: [number, number][] = [[0, 1], [1, 2], [2, 3], [1, 4], [5, 7], [7, 6], [6, 3], [0, 4], [4, 2], [1, 3]];
const EarthLinks: React.FC<{ f: number; f0: number; o?: number }> = ({ f, f0, o = 1 }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: o }}>
    {EARTH_LINKS.map(([a, b], i) => {
      const [x1, y1] = EARTH_PTS[a], [x2, y2] = EARTH_PTS[b], mx = (x1 + x2) / 2, my = Math.min(y1, y2) - 90 - Math.abs(x2 - x1) * 0.18;
      const p = glide(f, f0 + i * 7, f0 + i * 7 + 26), len = Math.hypot(x2 - x1, y2 - y1) * 1.4;
      return p > 0 && <path key={i} d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} fill="none" stroke={GOLD} strokeWidth={4} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} opacity={0.85} style={{ filter: "drop-shadow(0 0 6px #FFD27A)" }} />;
    })}
    {EARTH_PTS.map(([x, y], i) => { const k = 0.5 + 0.5 * Math.sin((f + i * 11) / 9); return <circle key={i} cx={x} cy={y} r={7 + 5 * k} fill="#FFE9A8" opacity={glide(f, f0 + i * 4, f0 + i * 4 + 10) * (0.6 + 0.4 * k)} style={{ filter: "drop-shadow(0 0 10px #FFD27A)" }} />; })}
  </svg>
);

const S120: ShotC = ({ c }) => {
  const x = tween(c.f, 0, c.dur, 300, 1500);
  return <>
    <Back src={S.office} dur={c.dur} />
    <Svg><rect x={200} y={300} width={1520} height={22} rx={10} fill="#8A6A3A" stroke={INK} strokeWidth={6} /></Svg>
    {[420, 760, 1100, 1440].map((tx, k) => <Item key={k} name="lg_gold_trophy" x={tx} y={240} w={120} at={-20} />)}
    <Man x={x} y={FLOOR} h={480} walk={c.f / 4.5} armL={POSE.down} armR={POSE.down} />
    <Lab text="ကျေနပ်မနေ" x={960} y={110} at={c.w(120, "ကျေနပ်")} tone="gold" size={58} />
  </>;
};

// 121 — always thinking how people will connect next, and betting on it
const S121: ShotC = ({ c }) => {
  const bet = c.w(121, "လောင်းကြေး");
  return <>
    <Back src={S.stage} dur={c.dur} />
    <div style={{ position: "absolute", left: 760, top: 560, width: 1000, height: 260, borderRadius: "50%", background: "radial-gradient(ellipse,#1E7A46,#0F4A2A)", border: `10px solid #6B4713` }} />
    {(["fb", "vr", "ai"] as const).map((a, i) => <Tile key={a} app={a} x={1000 + i * 260} y={640 - glide(c.f, bet + i * 6, bet + 12 + i * 6) * 40} w={140} at={bet - 30 + i * 8} name={false} glow={c.f > bet} />)}
    <Lab text="လောင်းကြေး" x={1260} y={160} at={bet} tone="gold" size={60} />
    <Man rig="meta" x={420} y={FLOOR} h={540} armR={mixPose(POSE.relaxed, POSE.forward, glide(c.f, bet - 8, bet + 4))} />
    <Sfx name="coin" at={bet} vol={0.4} /><Sfx name="coin" at={bet + 6} vol={0.4} /><Sfx name="coin" at={bet + 12} vol={0.4} />
  </>;
};

// 122 — not every decision was right
const S122: ShotC = ({ c }) => <>
  <Back src={S.office} dur={c.dur} />
  {[0, 1, 2, 3].map((k) => <Mark key={k} ok={k !== 2} x={1100 + k * 170} y={460} at={4 + k * 8} size={130} />)}
  <Man x={440} y={FLOOR} h={540} armR={POSE.shrug} armL={POSE.shrug} />
  <Lab text="တိုင်း မမှန်" x={1350} y={150} at={c.w(122, "မှန်ကန်")} tone="red" size={54} />
</>;

// 123 — the metaverse struggles; privacy and competition problems stayed with him
const S123: ShotC = ({ c }) => {
  const mv = c.w(123, "Metaverse"), pr = c.w(123, "ကိုယ်ရေး"), cp = c.w(123, "ဈေးကွက်");
  return <>
    <Back src={S.verse} dur={c.dur} tint="rgba(10,6,30,0.8)" />
    <Tile app="vr" x={620} y={400} w={180} at={mv} label="Metaverse" dark={0.4} />
    <Item name="lg_padlock" x={1060} y={400} w={180} at={pr} />
    <Lab text="ကိုယ်ရေးအချက်အလက်" x={1060} y={620} at={pr} size={38} />
    <Item name="lg_gavel" x={1500} y={400} w={220} at={cp} />
    <Lab text="ယှဉ်ပြိုင်မှု" x={1500} y={620} at={cp} size={38} />
    <Man rig="worried" x={260} y={FLOOR} h={380} armR={POSE.hip} armL={POSE.hip} />
  </>;
};

// 124 — but one thing can't be denied
const S124: ShotC = ({ c }) => <>
  <Scn src={S.dormNight} dur={c.dur} from={1.4} to={1.3} ox="55% 40%" />
  <Vignette strength={0.6} />
</>;

// 125 — a student's website now shapes how the whole world talks: pull out of the dorm window onto the lit Earth
const S125: ShotC = ({ c }) => {
  const sw = c.w(125, "ဒီနေ့") - 6, t = glide(c.f, sw, sw + 20);
  return <>
    {t < 1 && <div style={{ position: "absolute", inset: 0, opacity: 1 - t }}><Scn src={S.dormNight} dur={sw + 20} from={1.3} to={0.95} ox="55% 40%" /></div>}
    {t > 0 && <div style={{ position: "absolute", inset: 0, opacity: t }}><Scn src={S.earth} dur={c.dur - sw} start={sw} from={1.15} to={1.0} /></div>}
    <EarthLinks f={c.f} f0={sw + 12} o={t} />
    <Lab text="ကမ္ဘာတစ်ဝန်း" x={960} y={130} at={c.w(125, "ကမ္ဘာ")} tone="gold" size={56} />
  </>;
};

// 126–127 — success because of Facebook, or because of timing and foresight?
const S126: ShotC = ({ c }) => {
  const or = c.at(127), r = c.w(127, "မှန်ကန်");
  return <>
    <Half side="left" light={tween(c.f, or - 4, or + 10, 1, 0.5)}>
      <Back src={S.dorm} dur={c.dur} />
      <Item name="lg_laptop" x={580} y={460} w={360} at={-20} />
      <Man rig="young" x={200} y={FLOOR} h={360} armR={POSE.desk} />
      <Lab text="Facebook ဖန်တီးခဲ့လို့?" x={480} y={130} at={c.w(126, "Facebook")} size={44} />
    </Half>
    <Half side="right" light={tween(c.f, or - 4, or + 10, 0.5, 1)}>
      <Back src={S.road} dur={c.dur} />
      <Man x={1440} y={FLOOR} h={460} armR={BINO_ARM} armL={BINO_ARM} />
      <Item name="lg_binoculars" x={binoAt(1440, 460).x} y={binoAt(1440, 460).y} w={binoAt(1440, 460).w} at={-20} />
      <Lab text="အချိန်မှန်မှာ ဆုံးဖြတ်လို့?" x={1440} y={130} at={r} tone="gold" size={44} />
    </Half>
    {c.f >= or && <Big text="?" x={960} y={480} at={or} size={200} />}
  </>;
};

// 128 — a question to think about
const S128: ShotC = ({ c }) => <>
  <Scn src={S.earth} dur={c.dur} from={1.0} to={1.08} />
  <EarthLinks f={c.f + 200} f0={0} />
  <Big text="?" x={960} y={380} at={6} size={260} color={CYAN} />
  <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontFamily: NUNITO, fontWeight: 900, fontSize: 40, color: WHITE, opacity: glide(c.f, 20, 40) }}>Mark Zuckerberg</div>
</>;

export const CH7: ShotRow[] = [[116, 116, S116], [117, 117, S117], [118, 119, S118], [120, 120, S120], [121, 121, S121], [122, 122, S122], [123, 123, S123], [124, 124, S124], [125, 125, S125], [126, 127, S126], [128, 128, S128]];
