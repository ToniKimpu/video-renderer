import React from "react";
import { Sfx } from "../_kit/Stage";
import { Stamp } from "../_kit/Widgets";
import { POSE, mixPose } from "../_kit/Puppet";
import { Back, Banner, Big, GOLD, Item, Lab, Man, Scn, Svg, glide, tween } from "./kit";
import { Scale, Tile, Towers } from "./devices";
import { FLOOR, S, ShotC, ShotRow } from "./shared";

/** sec4 the competition case (lines 84–93): not everyone liked it, FTC lawsuit, Facebook's defence, 2025 ruling for Meta, the open question. */

const Clouds: React.FC<{ f: number; o: number }> = ({ f, o }) => (
  <Svg o={o}>{Array.from({ length: 6 }, (_, k) => { const x = ((k * 360 + f * (1 + k % 3)) % 2300) - 200, y = 60 + (k % 3) * 70; return <g key={k} fill="#2A2F52" stroke="#11142E" strokeWidth={6}><ellipse cx={x} cy={y + 40} rx={170} ry={60} /><ellipse cx={x - 70} cy={y + 20} rx={90} ry={70} /><ellipse cx={x + 60} cy={y} rx={110} ry={85} /></g>; })}</Svg>
);

// 84 — not everyone saw these deals as good
const S84: ShotC = ({ c }) => <>
  <Back src={S.street} dur={c.dur} />
  <Towers x={1150} base={870} apps={["fb", "ig", "wa"]} h={[520, 460, 480]} grow={1} w={190} gap={110} />
  <Clouds f={c.f} o={glide(c.f, 0, 30)} />
  {c.f > c.w(84, "အကောင်း") && c.f < c.w(84, "အကောင်း") + 4 && <div style={{ position: "absolute", inset: 0, background: "#fff", opacity: 0.4 }} />}
  <Sfx name="thud" at={c.w(84, "အကောင်း")} vol={0.35} rate={0.6} />
  <Man x={330} y={FLOOR} h={480} armR={POSE.hip} armL={POSE.hip} />
</>;

// 85 — Facebook's power grows enormous
const S85: ShotC = ({ c }) => {
  const g = glide(c.f, 4, c.dur - 10);
  return <>
    <Back src={S.street} dur={c.dur} tint="rgba(6,8,28,0.7)" />
    <Clouds f={c.f} o={1} />
    <Towers x={1150} base={870} apps={["fb", "ig", "wa"]} h={[520 + 200 * g, 460 + 200 * g, 480 + 200 * g]} grow={1} w={190 + 30 * g} gap={110} />
    <Man x={330} y={FLOOR} h={480 + 120 * g} armR={POSE.hip} armL={POSE.hip} />
    <Lab text="အင်အား" x={1150} y={110} at={c.w(85, "အင်အား")} tone="gold" size={58} />
  </>;
};

// 86 — one company owns all three: questions about competition
const S86: ShotC = ({ c }) => {
  const own = c.w(86, "ပိုင်ဆိုင်"), t = glide(c.f, own - 10, own + 10);
  return <>
    <Back src={S.office} dur={c.dur} />
    {(["fb", "ig", "wa"] as const).map((a, i) => <Tile key={a} app={a} x={tween(t, 0, 1, 560 + i * 400, 1140 + (i - 1) * 140)} y={tween(t, 0, 1, 330, 420)} w={tween(t, 0, 1, 180, 120)} at={c.w(86, i === 0 ? "Facebook" : i === 1 ? "Instagram" : "WhatsApp")} name={t < 0.5} />)}
    {t > 0.9 && [0, 1, 2, 3].map((k) => <Tile key={k} app="new" x={700 + k * 330} y={720 + glide(c.f, own + 8 + k * 4, own + 26 + k * 4) * 400} w={90} name={false} o={0.8} />)}
    <Lab text="ပြိုင်ဆိုင်မှု?" x={1140} y={120} at={c.w(86, "မေးခွန်း")} tone="red" size={56} />
    <Man rig="side" x={300} y={FLOOR} h={480} armR={POSE.forward} />
  </>;
};

// 87 — the FTC sues: did the deals remove rivals to hold a monopoly?
const S87: ShotC = ({ c }) => {
  const ftc = c.w(87, "FTC"), mono = c.w(87, "လက်ဝါးကြီး"), sue = c.w(87, "တရားစွဲ");
  return <>
    <Scn src={S.court} dur={c.dur} from={1.0} to={1.08} />
    <Item name="lg_capitol" x={360} y={300} w={360} at={c.w(87, "အမေရိကန်")} />
    <Lab text="FTC" x={360} y={520} at={ftc} tone="blue" size={66} />
    <Lab text="Federal Trade Commission" x={360} y={630} at={c.w(87, "Federal")} size={38} until={ftc + 30} />
    <Item name="lg_law_paper" x={1350} y={470} w={420} at={sue - 6} rot={4} />
    <Lab text="FTC v. Facebook" x={1350} y={180} at={sue - 6} size={50} />
    <Lab text="လက်ဝါးကြီးအုပ်?" x={1350} y={790} at={mono} tone="red" size={54} />
    <Item name="lg_gavel" x={900} y={680} w={260} at={sue} />
    <Sfx name="thud" at={sue + 4} vol={0.5} />
  </>;
};

// 88 — Facebook's defence: better services, growing the business
const S88: ShotC = ({ c }) => {
  const b = c.w(88, "ကောင်းမွန်");
  return <>
    <Back src={S.court} dur={c.dur} />
    <Man rig="suit" x={520} y={FLOOR} h={560} armR={mixPose(POSE.relaxed, POSE.forward, glide(c.f, 6, 20))} armL={POSE.hip} talk />
    {(["ig", "wa", "ms"] as const).map((a, i) => <Tile key={a} app={a} x={1050 + i * 280} y={420} w={150} at={b + i * 8} name={false} glow />)}
    <Lab text="ပိုကောင်းတဲ့ ဝန်ဆောင်မှု" x={1330} y={680} at={b} tone="green" size={50} />
    <Lab text="ကာကွယ်ပြောဆို" x={1330} y={130} at={c.w(88, "ကာကွယ်")} size={50} />
  </>;
};

// 89 — 2025: the court rules for Meta; no break-up
const S89: ShotC = ({ c }) => {
  const win = c.w(89, "အနိုင်");
  return <>
    <Scn src={S.court} dur={c.dur} from={1.06} to={1.1} />
    <Banner title="2025" sub="Court ruling" at={c.w(89, "၂၀၂၅")} icon="⚖️" x={960} w={520} until={c.dur - 14} />
    <Item name="lg_gavel" x={1300} y={560} w={300} at={win - 4} rot={-12} />
    <Stamp text="META WINS" x={1300} y={340} at={win} size={110} rot={-8} color="#1E7A46" />
    <Lab text="ခွဲထုတ်စရာ မလို" x={1300} y={790} at={c.w(89, "ခွဲထုတ်")} tone="green" size={50} />
    <Man rig="suit" x={480} y={FLOOR} h={540} armR={POSE.relaxed} armL={POSE.relaxed} />
  </>;
};

// 90 — here's an interesting point
const S90: ShotC = ({ c }) => <>
  <Back src={S.court} dur={c.dur} tint="rgba(10,12,40,0.75)" />
  <Scale x={960} y={300} w={640} tilt={Math.sin(c.f / 14) * 0.3} />
  <Man x={300} y={FLOOR} h={460} armR={POSE.ear} />
</>;

// 91 — buying a future rival early: far-sighted business?
const S91: ShotC = ({ c }) => <>
  <Back src={S.court} dur={c.dur} tint="rgba(10,12,40,0.75)" />
  <Scale x={960} y={300} w={640} tilt={tween(c.f, 0, c.w(91, "အမြော်"), 0, -0.6)} left={<Item name="lg_lightbulb" x={0} y={-90} w={160} at={c.w(91, "အမြော်")} />} />
  <Lab text="အမြော်အမြင်?" x={500} y={130} at={c.w(91, "အမြော်")} tone="gold" size={54} />
  <Item name="lg_binoculars" x={300} y={640} w={200} at={c.w(91, "ကြိုတင်")} />
</>;

// 92 — or less competition in the market?
const S92: ShotC = ({ c }) => <>
  <Back src={S.court} dur={c.dur} tint="rgba(10,12,40,0.75)" />
  <Scale x={960} y={300} w={640} tilt={tween(c.f, 0, c.w(92, "လျော့နည်း"), -0.6, 0.6)} left={<Item name="lg_lightbulb" x={0} y={-90} w={160} />} right={<Item name="lg_padlock" x={0} y={-90} w={150} at={c.w(92, "ပြိုင်ဆိုင်")} />} />
  <Lab text="ပြိုင်ဆိုင်မှု လျော့?" x={1420} y={130} at={c.w(92, "ပြိုင်ဆိုင်")} tone="red" size={54} />
  <Item name="lg_shop" x={1620} y={640} w={240} at={c.w(92, "ဈေးကွက်")} />
</>;

// 93 — still debated in tech today
const S93: ShotC = ({ c }) => <>
  <Back src={S.court} dur={c.dur} tint="rgba(10,12,40,0.75)" />
  <Scale x={960} y={300} w={640} tilt={Math.sin(c.f / 10) * 0.5} left={<Item name="lg_lightbulb" x={0} y={-90} w={160} />} right={<Item name="lg_padlock" x={0} y={-90} w={150} />} />
  {c.f >= c.w(93, "ဆွေးနွေး") && <Big x={960} y={140} at={c.w(93, "ဆွေးနွေး")} size={200} color={GOLD} />}
  <Man rig="side" x={300} y={FLOOR} h={460} armR={POSE.shrug} />
</>;

export const CH4: ShotRow[] = [[84, 84, S84], [85, 85, S85], [86, 86, S86], [87, 87, S87], [88, 88, S88], [89, 89, S89], [90, 90, S90], [91, 91, S91], [92, 92, S92], [93, 93, S93]];
