import React from "react";
import { NUNITO, Sfx, pop } from "../_kit/Stage";
import { Stamp } from "../_kit/Widgets";
import { POSE, mixPose } from "../_kit/Puppet";
import { Back, Banner, CYAN, GOLD, Glow, INK, Item, Lab, Man, RED, Scn, Svg, WHITE, glide, tween } from "./kit";
import { LineChart, Phone, Tile } from "./devices";
import { FLOOR, S, ShotC, ShotRow } from "./shared";

/** sec6 Facebook → Meta (lines 106–115): the 2021 rename, the metaverse, the losses, AI, from a dorm website to a giant. */

// 106 — 2021, another big decision
const S106: ShotC = ({ c }) => <>
  <Scn src={S.stage} dur={c.dur} from={1.0} to={1.06} />
  <Banner title="2021" sub="Connect" at={c.w(106, "၂၀၂၁")} icon="📅" x={960} w={520} until={c.dur - 14} />
  <Man rig="meta" x={960} y={FLOOR} h={520} armR={POSE.relaxed} armL={POSE.relaxed} />
  <Lab text="ဆုံးဖြတ်ချက်" x={960} y={220} at={c.w(106, "ဆုံးဖြတ်")} tone="gold" size={56} />
</>;

// 107 — the company's name becomes Meta (the three tiles go into one folder)
const S107: ShotC = ({ c }) => {
  const m = c.w(107, "Meta"), t = glide(c.f, m - 14, m + 4);
  return <>
    <Scn src={S.stage} dur={c.dur} from={1.06} to={1.1} />
    <Phone x={1300} y={545} h={680}>{(sw, sh) => <>
      {t < 1 && (["fb", "ig", "wa"] as const).map((a, i) => <Tile key={a} app={a} x={tween(t, 0, 1, (sw / 3) * i + sw / 6, sw / 2)} y={tween(t, 0, 1, sh * 0.2, sh * 0.35)} w={tween(t, 0, 1, sw * 0.24, sw * 0.1)} name={false} />)}
      {t >= 1 && <Tile app="meta" x={sw / 2} y={sh * 0.35} w={sw * 0.38} at={m + 4} label="Meta" />}
    </>}</Phone>
    <Man rig="meta" x={460} y={FLOOR} h={540} armR={mixPose(POSE.relaxed, POSE.point, glide(c.f, 4, 18))} />
    <Lab text="Facebook ➜ Meta" x={1300} y={115} at={m} tone="blue" size={50} />
    <Sfx name="whoosh_soft" at={m - 14} vol={0.4} />
  </>;
};

// 108 — he saw a future bigger than social media
const S108: ShotC = ({ c }) => {
  const g = glide(c.f, c.w(108, "ကျယ်ပြန့်") - 6, c.dur);
  return <>
    <Scn src={S.stage} dur={c.dur} from={1.1} to={1.16} />
    <Phone x={1300} y={500} h={700 + 300 * g} o={1 - 0.6 * g}>{(sw, sh) => <Tile app="meta" x={sw / 2} y={sh * 0.35} w={sw * 0.38} name={false} />}</Phone>
    <Glow x={1300} y={500} color="122,60,255" r={30 + 30 * g} o={0.25 + 0.2 * g} />
    <Lab text="Social Media ထက် ကျယ်ပြန့်" x={1300} y={110} at={c.w(108, "Social")} size={48} />
    <Man rig="meta" x={460} y={FLOOR} h={540} armR={POSE.wave} armL={POSE.wave} />
  </>;
};

// 109–110 — the metaverse: meeting in a digital world with VR
const S109: ShotC = ({ c }) => {
  const vr = c.w(110, "Virtual");
  return <>
    <Scn src={S.verse} dur={c.dur} from={1.0} to={1.1} />
    <Lab text="Metaverse" x={960} y={110} at={c.w(109, "Metaverse")} tone="blue" size={66} />
    <Man rig="vr" x={520} y={FLOOR - 30 + Math.sin(c.f / 12) * 14} h={520} armR={POSE.wave} armL={POSE.forward} />
    <Item name="lg_vr_headset" x={1460} y={560} w={300} at={vr} />
    <Lab text="Virtual Reality" x={1460} y={260} at={vr} size={48} />
    <Lab text="ဒစ်ဂျစ်တယ်ကမ္ဘာ" x={1460} y={820} at={c.w(110, "ဒစ်ဂျစ်တယ်")} tone="dark" size={46} />
  </>;
};

// 111 — Meta invests billions
const S111: ShotC = ({ c }) => <>
  <Back src={S.verse} dur={c.dur} />
  <Svg><ellipse cx={1300} cy={460} rx={180 + 10 * Math.sin(c.f / 6)} ry={260} fill="none" stroke="#9B6CFF" strokeWidth={26} style={{ filter: "drop-shadow(0 0 30px #9B6CFF)" }} /></Svg>
  {Array.from({ length: 6 }, (_, k) => { const t0 = 4 + k * 8, t = ((c.f - t0) % 40) / 40; return c.f < t0 ? null : <Item key={k} name="paper/props/money_stacks.png" x={500 + 800 * t} y={700 - 240 * t} w={180 * (1 - 0.6 * t)} at={-20} o={1 - t} />; })}
  <Lab text="ဘီလီယံ" x={1300} y={110} at={c.w(111, "ဘီလီယံ")} tone="gold" size={64} />
  <Man rig="meta" x={300} y={FLOOR} h={460} armR={POSE.forward} />
  <Sfx name="cash" at={c.w(111, "ဘီလီယံ")} vol={0.4} />
</>;

// 112 — the metaverse didn't grow as fast as he hoped
const S112: ShotC = ({ c }) => <>
  <Scn src={S.verse} dur={c.dur} from={1.04} to={1.0} filter={`saturate(${tween(c.f, 0, 40, 1, 0.35)}) brightness(${tween(c.f, 0, 40, 1, 0.7)})`} />
  <Man rig="worried" x={520} y={FLOOR} h={520} armR={POSE.hip} armL={POSE.hip} />
  <Lab text="မျှော်လင့်ထားသလို မဟုတ်" x={1250} y={130} at={c.w(112, "မျှော်လင့်")} tone="red" size={50} />
</>;

// 113 — heavy financial losses and criticism
const S113: ShotC = ({ c }) => {
  const l = c.w(113, "ဆုံးရှုံး");
  return <>
    <Back src={S.verse} dur={c.dur} tint="rgba(10,6,30,0.75)" />
    <LineChart x={820} y={170} w={900} h={560} vals={[0.8, 0.75, 0.62, 0.55, 0.38, 0.3, 0.16]} p={glide(c.f, 4, l + 10)} color={RED} at={0} />
    <Stamp text="LOSS" x={1270} y={460} at={l} size={130} rot={-10} />
    <Man rig="worried" x={400} y={FLOOR} h={500} armR={POSE.hip} armL={POSE.hip} />
    <Lab text="ဝေဖန်မှု" x={1270} y={830} at={c.w(113, "ဝေဖန်")} tone="red" size={46} />
  </>;
};

// 114 — meanwhile Meta invests heavily in AI
const S114: ShotC = ({ c }) => <>
  <Scn src={S.dc} dur={c.dur} from={1.0} to={1.1} ox="50% 50%" />
  <Tile app="ai" x={1300} y={300} w={180} at={c.w(114, "AI")} name={false} glow />
  <Item name="lg_chip" x={1300} y={620} w={260} at={c.w(114, "ရင်းနှီး")} />
  <Lab text="AI" x={1300} y={120} at={c.w(114, "AI")} tone="blue" size={70} />
  <Man rig="meta" x={480} y={FLOOR} h={540} armR={POSE.point} />
</>;

// 115 — a Harvard student's website is now a company in social media, messaging, VR and AI
const S115: ShotC = ({ c }) => {
  const sm = c.w(115, "Social"), ms = c.w(115, "Messaging"), vr = c.w(115, "Virtual"), ai = c.w(115, "Artificial"), co = c.w(115, "နည်းပညာကုမ္ပဏီ");
  const grow = glide(c.f, sm - 10, co + 10);
  return <>
    <Back src={S.stage} dur={c.dur} />
    <Item name="lg_laptop" x={960} y={700 - 140 * grow} w={300 - 120 * grow} at={-20} o={1 - glide(c.f, co - 8, co + 4)} />
    <Lab text="Harvard · Website" x={960} y={480} at={c.w(115, "Harvard")} size={44} until={sm - 6} />
    <Tile app="fb" x={460} y={340} w={130} at={sm} label="Social Media" />
    <Tile app="wa" x={1460} y={340} w={130} at={ms} label="Messaging" />
    <Tile app="vr" x={460} y={650} w={130} at={vr} label="Virtual Reality" />
    <Tile app="ai" x={1460} y={650} w={130} at={ai} label="Artificial Intelligence" />
    {c.f >= co && <Tile app="meta" x={960} y={420} w={200} at={co} label="Meta" glow />}
    <Svg o={glide(c.f, co, co + 10)}>{[[460, 340], [1460, 340], [460, 650], [1460, 650]].map(([x, y], k) => <line key={k} x1={960} y1={420} x2={x} y2={y} stroke={CYAN} strokeWidth={6} strokeDasharray="16 12" strokeDashoffset={-c.f * 2} />)}</Svg>
  </>;
};

export const CH6: ShotRow[] = [[106, 106, S106], [107, 107, S107], [108, 108, S108], [109, 110, S109], [111, 111, S111], [112, 112, S112], [113, 113, S113], [114, 114, S114], [115, 115, S115]];
void GOLD; void INK; void NUNITO; void pop; void WHITE;
