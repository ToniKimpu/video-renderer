import React from "react";
import { NUNITO, Sfx, pop } from "../_kit/Stage";
import { Flashes, flashSfx } from "../_kit/Widgets";
import { POSE, mixPose } from "../_kit/Puppet";
import { Back, Banner, Big, CYAN, GOLD, INK, Item, Lab, Man, RED, Scn, Svg, WHITE, glide, tween } from "./kit";
import { PersonCard, ShareCard, Towers, WorldMap } from "./devices";
import { FLOOR, S, ShotC, ShotRow } from "./shared";

/** sec5 hard to lead (lines 94–105): criticism, Cambridge Analytica 2018, Congress, shareholders want him out, Class B shares keep him in control. */

// 94 — amid success, heavy criticism
const S94: ShotC = ({ c }) => <>
  <Back src={S.street} dur={c.dur} tint="rgba(6,8,28,0.7)" />
  <Towers x={1250} base={870} apps={["fb", "ig", "wa"]} h={[520, 460, 480]} grow={1} w={170} gap={70} />
  {Array.from({ length: 14 }, (_, k) => { const a = 6 + k * 5; return c.f < a ? null : <div key={k} style={{ position: "absolute", left: 300 + ((k * 263) % 1500), top: 140 + ((k * 151) % 520), width: 56, height: 56, borderRadius: 28, background: RED, border: `4px solid ${INK}`, color: WHITE, fontFamily: NUNITO, fontWeight: 900, fontSize: 32, textAlign: "center", lineHeight: "48px", transform: `scale(${pop(c.f, a, 6)})` }}>!</div>; })}
  <Man rig="worried" x={420} y={FLOOR} h={540} armR={POSE.hip} armL={POSE.hip} />
  <Lab text="ဝေဖန်မှု" x={1250} y={110} at={c.w(94, "ဝေဖန်")} tone="red" size={58} />
</>;

// 95 — 2018: the Cambridge Analytica scandal
const S95: ShotC = ({ c }) => <>
  <Back src={S.street} dur={c.dur} tint="rgba(6,8,28,0.7)" />
  <Banner title="2018" sub="Cambridge Analytica" at={c.w(95, "၂၀၁၈")} icon="📰" x={960} w={640} until={c.dur - 14} />
  {[0, 1, 2].map((k) => <Item key={k} name="lg_newspaper" x={1000 + k * 280} y={520 + (k % 2) * 40} w={340} at={c.w(95, "Cambridge") + k * 6} rot={-10 + k * 10} />)}
  <Lab text="Cambridge Analytica" x={1280} y={820} at={c.w(95, "Cambridge")} tone="red" size={48} />
  <Man rig="worried" x={420} y={FLOOR} h={540} armR={POSE.hip} armL={POSE.hip} />
</>;

// 96 — accused: data of millions taken without permission
const S96: ShotC = ({ c }) => {
  const d = c.w(96, "ကိုယ်ရေး");
  return <>
    <Back src={S.office} dur={c.dur} tint="rgba(6,8,28,0.75)" />
    <Item name="lg_file" x={1540} y={520} w={300} at={d} />
    {Array.from({ length: 10 }, (_, k) => { const t0 = d + k * 6, t = glide(c.f, t0, t0 + 24); return c.f < t0 || t >= 1 ? null : <PersonCard key={k} x={420 + 1120 * t} y={300 + (k % 4) * 110 + 120 * t} w={110 - 50 * t} hue={(k * 47) % 360} />; })}
    <Lab text="ကိုယ်ရေးအချက်အလက်" x={960} y={110} at={d} size={52} />
    <Lab text="ခွင့်ပြုချက်မရှိဘဲ?" x={960} y={830} at={c.w(96, "ခွင့်ပြုချက်")} tone="red" size={50} />
  </>;
};

// 97 — the world questions Facebook's privacy and responsibility
const S97: ShotC = ({ c }) => <>
  <Back src={S.earth} dur={c.dur} tint="rgba(6,8,28,0.5)" />
  <WorldMap x={310} y={230} w={1300} p={1} question={c.w(97, "ကမ္ဘာ")} dotColor="#FFB3AE" color={RED} />
  <Item name="lg_padlock" x={960} y={180} w={150} at={c.w(97, "လုံခြုံရေး")} />
</>;

// 98 — called to explain before the US Congress
const S98: ShotC = ({ c }) => {
  const fl = [8, 20, 34, 50, 64, 80, 96, 110].map((k) => k);
  return <>
    <Scn src={S.congress} dur={c.dur} from={1.0} to={1.06} />
    <Man rig="suit" x={960} y={FLOOR - 10} h={470} armR={POSE.desk} armL={POSE.desk} />
    <Flashes at={fl} area={[100, 600, 1820, 900]} />
    {flashSfx(fl)}
    <Banner title="2018" sub="U.S. Congress" at={c.w(98, "ကွန်ဂရက်")} icon="🏛️" x={960} w={560} until={c.dur - 14} />
  </>;
};

// 99 — some shareholders want him removed as chairman
const S99: ShotC = ({ c }) => {
  const ch = c.w(99, "Chairman");
  return <>
    <Scn src={S.holders} dur={c.dur} from={1.0} to={1.07} />
    <Man x={960} y={560} h={300} armR={POSE.hip} armL={POSE.hip} />
    <Lab text="Chairman" x={960} y={170} at={ch} tone="gold" size={54} cross={c.w(99, "ဖယ်ရှား") + 10} />
    <Lab text="ဦးဆောင်မှု ပြောင်း" x={960} y={820} at={c.w(99, "ပြောင်းလဲ")} tone="red" size={48} />
  </>;
};

// 100 — but there's something most people don't know
const S100: ShotC = ({ c }) => {
  const t = glide(c.f, 8, 30);
  return <>
    <Back src={S.holders} dur={c.dur} />
    <div style={{ position: "absolute", left: 1250 - 200, top: 300, width: 400, height: 280, borderRadius: 30, background: t > 0.5 ? "linear-gradient(170deg,#FDFBF2,#E9E2C8)" : `linear-gradient(160deg,${CYAN},#1556C9)`, border: `6px solid ${INK}`, transform: `scaleX(${Math.abs(Math.cos(t * Math.PI)) || 0.02})`, boxShadow: "10px 12px 0 rgba(0,0,0,0.4)" }} />
    {c.f >= 20 && <Big x={1250} y={440} at={20} size={180} color={GOLD} />}
    <Man x={460} y={FLOOR} h={540} armR={POSE.relaxed} armL={POSE.hip} />
    <Lab text="လူအများ မသိ" x={1250} y={130} at={c.w(100, "မသိ")} size={52} />
    <Sfx name="swish" at={14} vol={0.35} />
  </>;
};

// 101 — Facebook's share structure is unusual
const S101: ShotC = ({ c }) => <>
  <Back src={S.holders} dur={c.dur} />
  <ShareCard x={760} y={420} w={420} cls="A" at={6} votes={0} vAt={9999} />
  <ShareCard x={1360} y={420} w={420} cls="B" at={14} votes={0} vAt={9999} />
  <Lab text="သာမန်နဲ့ မတူ" x={1060} y={120} at={c.w(101, "မတူ")} tone="gold" size={54} />
  <Man rig="side" x={240} y={FLOOR} h={440} armR={POSE.point} />
</>;

// 102 — a Class B share has 10 votes, a Class A share 1
const S102: ShotC = ({ c }) => <>
  <Back src={S.holders} dur={c.dur} />
  <ShareCard x={1360} y={330} w={420} cls="B" at={-20} votes={10} vAt={c.w(102, "၁၀")} />
  <ShareCard x={620} y={330} w={420} cls="A" at={-20} votes={1} vAt={c.w(102, "Class", 1) + 6} />
  <Lab text="= ၁၀ မဲ" x={1360} y={800} at={c.w(102, "၁၀") + 6} tone="gold" size={52} />
  <Lab text="= ၁ မဲ" x={620} y={800} at={c.w(102, "တစ်မဲ")} size={52} />
</>;

// 103 — so he keeps most of the votes
const S103: ShotC = ({ c }) => {
  const p = glide(c.f, 6, c.w(103, "ထိန်းချုပ်") + 10);
  return <>
    <Back src={S.holders} dur={c.dur} />
    <div style={{ position: "absolute", left: 360, top: 380, width: 1200, height: 120, borderRadius: 60, background: "rgba(255,255,255,0.12)", border: `4px solid ${WHITE}`, overflow: "hidden" }}>
      <div style={{ width: `${58 * p}%`, height: "100%", background: `linear-gradient(90deg,#FFD979,${GOLD})` }} />
    </div>
    <Svg><line x1={960} x2={960} y1={350} y2={530} stroke={WHITE} strokeWidth={6} strokeDasharray="14 10" /></Svg>
    <Lab text="မဲအများစု" x={960} y={640} at={c.w(103, "အများစု")} tone="gold" size={60} />
    <Man x={240} y={FLOOR} h={440} armR={POSE.forward} />
  </>;
};

// 104 — critics couldn't simply remove him
const S104: ShotC = ({ c }) => {
  const push = Math.sin(c.f / 3) * 6 * glide(c.f, c.w(104, "ဖယ်ရှား"), c.w(104, "ဖယ်ရှား") + 8);
  return <>
    <Scn src={S.holders} dur={c.dur} from={1.07} to={1.12} />
    <Man x={960 + push} y={560} h={300} armR={POSE.hip} armL={POSE.hip} />
    <Lab text="ဖယ်ရှားဖို့ မဖြစ်နိုင်" x={960} y={820} at={c.w(104, "မဖြစ်နိုင်")} tone="gold" size={52} />
    <Sfx name="lock" at={c.w(104, "မဖြစ်နိုင်")} vol={0.45} />
  </>;
};

// 105 — the structure gives him great power over long-term decisions
const S105: ShotC = ({ c }) => <>
  <Back src={S.street} dur={c.dur} />
  <Towers x={1300} base={870} apps={["fb", "ig", "wa"]} h={[540, 470, 490]} grow={1} w={170} gap={70} />
  <Man x={500} y={FLOOR} h={560} armR={mixPose(POSE.relaxed, POSE.up, glide(c.f, c.w(105, "အာဏာ") - 10, c.w(105, "အာဏာ")))} armL={POSE.hip} />
  <Item name="lg_key" x={720} y={260} w={220} at={c.w(105, "အာဏာ")} rot={-20} />
  <Lab text="အာဏာ" x={1300} y={110} at={c.w(105, "အာဏာ")} tone="gold" size={64} />
</>;

export const CH5: ShotRow[] = [[94, 94, S94], [95, 95, S95], [96, 96, S96], [97, 97, S97], [98, 98, S98], [99, 99, S99], [100, 100, S100], [101, 101, S101], [102, 102, S102], [103, 103, S103], [104, 104, S104], [105, 105, S105]];
void tween;
