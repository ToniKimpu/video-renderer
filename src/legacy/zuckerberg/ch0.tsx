import React from "react";
import { AbsoluteFill } from "remotion";
import { NUNITO, Sfx, ease, pop } from "../_kit/Stage";
import { CountTicks, Stamp, Vignette } from "../_kit/Widgets";
import { POSE, Puppet, mixPose } from "../_kit/Puppet";
import { Back, Banner, Big, CYAN, GOLD, Glow, Half, INK, Item, Lab, Man, Profile, Scn, glide, heldPen, heldPhone, tween, ManBust } from "./kit";
import { Feed, HomeGrid, Phone, PriceTag, Rise, Sheet, Stat, Tile, Towers } from "./devices";
import { FLOOR, P, S, ShotC, ShotRow } from "./shared";

/** Opening (lines 1–19): Instagram $1B, WhatsApp $19B, the two founders Facebook didn't hire, the question, back to the start. */

const MX = 430; // Mark's spot (left third) in the phone shots

// 1 — 2012: Facebook is the big social network
const S1: ShotC = ({ c }) => <>
  <Scn src={S.office} dur={c.dur} from={1.02} to={1.08} />
  <Glow x={1300} y={500} />
  <Phone x={1300} y={545} h={680} at={4}>{(sw, sh) => <><Feed sw={sw} sh={sh} top={sh * 0.3} /><Tile app="fb" x={sw / 2} y={sh * 0.15} w={sw * 0.3} at={14} name={false} glow /></>}</Phone>
  <Man x={MX} y={FLOOR} h={560} armR={POSE.forward} holdR={heldPhone()} armL={POSE.down} />
  <Banner title="2012" sub="Facebook" at={c.w(1, "၂၀၁၂")} icon="📅" x={520} w={480} until={c.dur - 20} />
  <Lab text="Social Media Platform" x={1300} y={115} at={c.w(1, "Social")} size={44} />
</>;

// 2 — but he wasn't only watching Facebook
const S2: ShotC = ({ c }) => {
  const t = glide(c.f, c.w(2, "အာရုံစိုက်") - 10, c.w(2, "အာရုံစိုက်") + 20);
  return <>
    <Scn src={S.office} dur={c.dur} from={1.08} to={1.14} ox="70% 50%" />
    <Phone x={1300 - 260 * t} y={545} h={680} o={1 - 0.55 * t}>{(sw, sh) => <><Feed sw={sw} sh={sh} top={sh * 0.3} /><Tile app="fb" x={sw / 2} y={sh * 0.15} w={sw * 0.3} name={false} dark={t} /></>}</Phone>
    <Man x={MX} y={FLOOR} h={560} armR={mixPose(POSE.forward, POSE.down, t)} holdR={t < 0.5 ? heldPhone() : undefined} flip={t > 0.5} />
    <Lab text="Mark Zuckerberg" x={MX} y={170} at={c.w(2, "Mark")} size={50} />
  </>;
};

// 3 — a small company growing fast on another road
const S3: ShotC = ({ c }) => {
  const a = c.w(3, "လမ်းကြောင်း"), p = glide(c.f, a - 6, c.dur - 10);
  return <>
    <Back src={S.office} dur={c.dur} />
    <Rise x0={760} y0={780} x1={1700} y1={230} p={p} />
    <Tile app="new" x={760 + 940 * p} y={780 - 550 * Math.pow(p, 1.4)} w={150} at={a} name={false} glow />
    <Man x={MX} y={FLOOR} h={560} armR={POSE.point} armL={POSE.hip} />
    <Lab text="ကုမ္ပဏီငယ်လေး" x={1220} y={140} at={c.w(3, "ကုမ္ပဏီငယ်")} tone="gold" size={60} />
    <Sfx name="whoosh" at={a} vol={0.3} />
  </>;
};

// 4 — that company is Instagram
const S4: ShotC = ({ c }) => {
  const f0 = 6, t = glide(c.f, f0, f0 + 10);
  return <>
    <Back src={S.office} dur={c.dur} />
    <Glow x={1250} y={420} color="225,48,108" />
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `scaleX(${Math.abs(Math.cos(t * Math.PI)) || 0.02})`, transformOrigin: "1250px 420px" }}>
      <Tile app={t < 0.5 ? "new" : "ig"} x={1250} y={420} w={230} name={false} glow />
    </div>
    <Lab text="Instagram" x={1250} y={640} at={c.w(4, "Instagram")} size={64} tone="dark" />
    <Man x={MX} y={FLOOR} h={560} armR={POSE.relaxed} armL={POSE.hip} mouth="o" />
    <Sfx name="swish" at={f0} vol={0.3} />
  </>;
};

// 5 — Facebook decides to buy it for about $1 billion
const S5: ShotC = ({ c }) => {
  const g = c.w(5, "ဝယ်ယူ"), d = c.w(5, "ဒေါ်လာ"), drag = glide(c.f, c.w(5, "ဆုံးဖြတ်") - 6, c.w(5, "ဆုံးဖြတ်") + 16);
  return <>
    <Scn src={S.office} dur={c.dur} from={1.04} to={1.1} />
    <Phone x={MX + 330} y={560} h={560} at={-20}>{(sw, sh) => <HomeGrid sw={sw} sh={sh} apps={[["fb", -20], ...(drag > 0.95 ? [["ig", c.w(5, "ဆုံးဖြတ်") + 16] as ["ig", number]] : [])]} hi="ig" />}</Phone>
    {drag < 0.95 && <Tile app="ig" x={1400 - (1400 - (MX + 330)) * drag} y={360 + 140 * drag} w={190 - 90 * drag} name={false} glow />}
    {drag < 0.6 && <PriceTag x={1400} y={260} text="$1,000,000,000" at={d} size={64} />}
    <Man x={MX - 120} y={FLOOR} h={520} armR={mixPose(POSE.point, POSE.forward, drag)} armL={POSE.hip} />
    {c.f >= g && <Lab text="ဝယ်ယူ" x={1400} y={120} at={g} size={52} />}
    <Lab text="$1B" x={1400} y={780} at={d + 4} tone="gold" size={90} />
  </>;
};

// 6 — two years later, WhatsApp
const S6: ShotC = ({ c }) => <>
  <Scn src={S.office} dur={c.dur} from={1.1} to={1.04} />
  <Banner title="2014" sub="2 years later" at={c.w(6, "နှစ်နှစ်")} icon="📅" x={520} w={480} until={c.dur - 16} />
  <Phone x={1300} y={545} h={680}>{(sw, sh) => <HomeGrid sw={sw} sh={sh} apps={[["fb", -20], ["ig", -20], ["wa", c.w(6, "WhatsApp")]]} hi="wa" />}</Phone>
  <Man x={MX} y={FLOOR} h={560} armR={mixPose(POSE.forward, POSE.point, glide(c.f, c.w(6, "WhatsApp") - 8, c.w(6, "WhatsApp")))} armL={POSE.down} />
  <Lab text="WhatsApp" x={1300} y={115} at={c.w(6, "WhatsApp") + 6} size={52} tone="green" />
  <Lab text="Messaging App" x={1700} y={300} at={c.w(6, "Messaging")} size={36} />
</>;

// 7 — this time about $19 billion
const S7: ShotC = ({ c }) => {
  const d = c.w(7, "ဒေါ်လာ");
  return <>
    <Back src={S.office} dur={c.dur} />
    <Glow x={1250} y={460} color="245,184,61" r={40} />
    <Tile app="wa" x={1250} y={300} w={200} name={false} glow />
    <PriceTag x={1250} y={380} text={c.f < d + 18 ? "$1B" : "$19B"} at={6} size={96} />
    {c.f >= d + 18 && <Sfx name="cash" at={d + 18} vol={0.5} />}
    {[0, 1, 2, 3].map((k) => <Item key={k} name="paper/props/money_stacks.png" x={1000 + k * 170} y={790 - (k % 2) * 30} w={230} at={d + 20 + k * 5} />)}
    <Stat x={1250} y={110} at={d} d={24} to={19} prefix="$" suffix="B" size={110} />
    <Man x={MX} y={FLOOR} h={560} armR={POSE.forward} holdR={heldPhone(150, "#25D366")} armL={POSE.shrug} mouth="o" />
  </>;
};

// 8 — but there is a twist
const S8: ShotC = ({ c }) => {
  const fr = 4, f = c.f;
  return <>
    <AbsoluteFill style={{ filter: `grayscale(${ease(f, fr, fr + 6)}) brightness(${1 - 0.25 * ease(f, fr, fr + 6)})` }}>
      <Back src={S.office} dur={c.dur} />
      <Tile app="wa" x={1250} y={300} w={200} name={false} />
      <PriceTag x={1250} y={380} text="$19B" at={-20} size={96} />
      <Puppet rig="zk" x={MX} y={FLOOR} h={560} armR={POSE.forward} armL={POSE.shrug} still mouth="o" />
    </AbsoluteFill>
    <Sfx name="snap" at={fr} vol={0.5} rate={0.7} />
    <Stamp text="BUT…" x={1250} y={560} at={c.w(8, "အလှည့်") - 6} size={150} rot={-8} />
    <Lab text="အလှည့်အပြောင်း" x={960} y={150} at={c.w(8, "အလှည့်")} tone="gold" size={60} />
  </>;
};

// 9 — WhatsApp's founders once applied to Facebook
const S9: ShotC = ({ c }) => {
  const k = c.w(9, "Jan"), b = c.w(9, "Brian"), ap = c.w(9, "လျှောက်");
  return <>
    <Back src={S.lobby} dur={c.dur} />
    <Profile {...P.koum} x={600} y={400} w={300} at={k} rot={-3} sub="WhatsApp" />
    {c.f >= b && <>
      <div style={{ position: "absolute", left: 1210, top: 420, transform: `translate(-50%,-50%) rotate(3deg) scale(${pop(c.f, b, 9)})`, width: 362, background: "#fff", borderRadius: 28, padding: "16px 16px 10px", boxSizing: "border-box", boxShadow: "0 24px 50px rgba(0,0,0,0.5), 0 0 0 4px rgba(63,208,255,0.6)" }}>
        <div style={{ height: 440, borderRadius: 18, background: "linear-gradient(170deg,#3A4270,#1B2048)", overflow: "hidden", position: "relative" }}>
          <ManBust />
        </div>
        <div style={{ fontFamily: NUNITO, fontWeight: 900, fontSize: 44, lineHeight: 1.5, color: INK, textAlign: "center" }}>Brian Acton</div>
        <div style={{ fontFamily: NUNITO, fontWeight: 700, fontSize: 28, color: "#4A5378", textAlign: "center" }}>WhatsApp</div>
      </div>
      <Sfx name="click" at={b} vol={0.4} rate={0.8} />
    </>}
    <Item name="lg_file" x={210} y={640} w={190} at={ap} rot={-8} />
    <Item name="lg_file" x={1560} y={720} w={190} at={ap + 6} rot={8} />
    <Lab text="Facebook ➜ အလုပ်လျှောက်" x={960} y={110} at={ap} size={50} tone="blue" />
    <Puppet rig="zk" x={1780} y={FLOOR} h={300} still={false} />
  </>;
};

// 10 — after Yahoo they applied at Facebook and were turned down
const S10: ShotC = ({ c }) => {
  const fb = c.w(10, "Facebook");
  if (c.f < fb - 4) return <>
    <Scn src={S.yahoo} dur={fb} from={1.02} to={1.1} />
    <Lab text="Yahoo" x={480} y={150} at={4} size={60} />
  </>;
  return <>
    <Scn src={S.lobby} dur={c.dur - fb} start={fb} from={1.0} to={1.08} />
    <Lab text="Facebook" x={480} y={150} at={fb} size={60} tone="blue" />
    <Stamp text="NO" x={1400} y={300} at={c.w(10, "လက်မခံ")} size={130} rot={-10} />
  </>;
};

// 11 — Brian Acton was rejected in 2009
const S11: ShotC = ({ c }) => <>
  <Back src={S.lobby} dur={c.dur} />
  <Puppet rig="zk" x={1660} y={FLOOR} h={420} armR={POSE.desk} armL={POSE.desk} look={0.5} />
  <Sheet x={820} y={470} w={480} at={0} stamp={c.w(11, "ငြင်းပယ်")} />
  <Lab text="Brian Acton" x={820} y={110} at={c.w(11, "Brian")} size={50} />
</>;

// 12 — they kept walking their own road
const S12: ShotC = ({ c }) => <>
  <Scn src={S.road} dur={c.dur} from={1.0} to={1.12} ox="50% 45%" />
  <Lab text="ကိုယ်ပိုင်လမ်း" x={960} y={140} at={c.w(12, "ကိုယ်ပိုင်")} tone="gold" size={60} />
</>;

// 13 — 2009: Jan Koum starts WhatsApp; Brian Acton joins
const S13: ShotC = ({ c }) => {
  const wa = c.w(13, "WhatsApp"), b = c.w(13, "Brian");
  return <>
    <Scn src={S.small} dur={c.dur} from={1.02} to={1.08} />
    <Banner title="2009" sub="WhatsApp" at={c.w(13, "၂၀၀၉")} icon="💬" x={960} w={520} until={c.dur - 18} />
    <Phone x={960} y={560} h={460} at={wa - 4}>{(sw, sh) => <Tile app="wa" x={sw / 2} y={sh * 0.42} w={sw * 0.5} at={wa} glow />}</Phone>
    <Profile {...P.koum} x={400} y={500} w={270} at={c.w(13, "Jan")} rot={-3} />
    {c.f >= b && <div style={{ position: "absolute", left: 1520, top: 500, transform: `translate(-50%,-50%) rotate(3deg) scale(${pop(c.f, b, 9)})`, width: 300, background: "#fff", borderRadius: 26, padding: "14px 14px 8px", boxSizing: "border-box", boxShadow: "0 24px 50px rgba(0,0,0,0.5)" }}>
      <div style={{ height: 340, borderRadius: 16, background: "linear-gradient(170deg,#3A4270,#1B2048)", overflow: "hidden", position: "relative" }}><ManBust /></div>
      <div style={{ fontFamily: NUNITO, fontWeight: 900, fontSize: 38, lineHeight: 1.5, color: INK, textAlign: "center" }}>Brian Acton</div>
    </div>}
  </>;
};

// 14 — five years later the same Facebook agreed to buy them for ~$19B
const S14: ShotC = ({ c }) => {
  const fl = c.w(14, "ဝယ်ယူ") - 4;
  return <>
    <Scn src={S.meeting} dur={c.dur} from={1.02} to={1.07} />
    <Sheet x={1180} y={470} w={460} at={0} stamp={-30} flip={fl} />
    <Lab text="≈ 5 နှစ်" x={1180} y={100} at={c.w(14, "ငါးနှစ်")} tone="gold" size={54} />
    <Man x={500} y={FLOOR} h={540} armR={mixPose(POSE.desk, POSE.forward, glide(c.f, c.w(14, "သဘောတူ") - 10, c.w(14, "သဘောတူ")))} holdR={c.f > c.w(14, "သဘောတူ") - 10 ? heldPen() : undefined} />
    {c.f >= fl + 14 && <Sfx name="cash" at={fl + 14} vol={0.45} />}
  </>;
};

// 15 — the two who wanted a job built the company Facebook had to buy
const S15: ShotC = ({ c }) => {
  const r = c.w(15, "နောက်ဆုံး");
  return <>
    <Half side="left" light={tween(c.f, r - 4, r + 10, 1, 0.55)}><Back src={S.lobby} dur={c.dur} /><Sheet x={480} y={470} w={360} at={0} stamp={-30} /><Lab text="2009" x={480} y={110} at={4} size={54} tone="red" /></Half>
    <Half side="right" light={tween(c.f, r - 4, r + 10, 0.55, 1)}><Back src={S.meeting} dur={c.dur} /><Sheet x={1440} y={470} w={360} at={0} flip={-40} /><Lab text="2014" x={1440} y={110} at={r} size={54} tone="green" />
      <Puppet rig="zk" x={1780} y={FLOOR} h={330} armR={POSE.forward} /></Half>
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      <path d="M680,760 C860,930 1080,930 1250,760" fill="none" stroke={CYAN} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={`${glide(c.f, r, r + 24)} 2`} />
    </svg>
  </>;
};

// 16 — looking back today, why those decisions mattered
const S16: ShotC = ({ c }) => <>
  <Scn src={S.office} dur={c.dur} from={1.0} to={1.06} />
  <Glow x={1300} y={520} />
  <Phone x={1300} y={545} h={680}>{(sw, sh) => <>
    <HomeGrid sw={sw} sh={sh} apps={[["fb", -20], ["ig", -20], ["wa", -20]]} />
    {Array.from({ length: 9 }, (_, k) => { const a = 10 + k * 9; return c.f >= a ? <div key={k} style={{ position: "absolute", left: (sw / 3) * (k % 3) + sw / 3 - 26, top: sh * 0.17 - sw * 0.14, width: 34, height: 34, borderRadius: 17, background: "#FF3B30", color: "#fff", fontFamily: NUNITO, fontWeight: 900, fontSize: 20, textAlign: "center", lineHeight: "34px", transform: `scale(${pop(c.f, a, 6)})` }}>{(k * 7 + Math.floor(c.f / 6)) % 99}</div> : null; })}
  </>}</Phone>
  <Man x={MX} y={FLOOR} h={560} armR={POSE.forward} holdR={heldPhone()} />
  <Lab text="ဆုံးဖြတ်ချက်တွေ" x={1300} y={115} at={c.w(16, "ဆုံးဖြတ်ချက်")} size={46} />
</>;

// 17 — how did a young founder build a tech empire?
const S17: ShotC = ({ c }) => {
  const e = c.w(17, "အင်ပါယာ");
  return <>
    <Back src={S.office} dur={c.dur} />
    <Towers x={1250} base={870} apps={["fb", "ig", "wa"]} h={[560, 470, 500]} grow={glide(c.f, c.w(17, "ကမ္ဘာ့") - 6, e + 10)} />
    <Man rig="young" x={360} y={FLOOR} h={460} armL={POSE.down} armR={POSE.down} />
    <Lab text="နည်းပညာအင်ပါယာ" x={1250} y={120} at={e} tone="gold" size={58} />
    {c.f >= e + 8 && <Big x={1680} y={300} at={e + 8} size={220} />}
  </>;
};

// 18 — how far-sighted were his biggest decisions?
const S18: ShotC = ({ c }) => {
  const f = c.f;
  return <>
    <Back src={S.road} dur={c.dur} tint="rgba(10,12,40,0.45)" />
    <Man x={MX} y={FLOOR} h={560} armR={mixPose(POSE.relaxed, POSE.ear, glide(f, 6, 18))} armL={POSE.hip} />
    <Lab text="အမြော်အမြင်" x={1250} y={180} at={c.w(18, "အမြော်")} tone="gold" size={64} />
    {f >= c.w(18, "အမြော်") + 8 && <Big x={1640} y={180} at={c.w(18, "အမြော်") + 8} size={170} />}
  </>;
};

// 19 — let's go back to the start: rewind into the dorm window
const S19: ShotC = ({ c }) => {
  const f = c.f, a = 4, b = c.dur - 6, y = Math.round(tween(f, a, b, 2014, 2004));
  return <>
    <Scn src={S.dormNight} dur={c.dur} from={1.0} to={1.55} ox="55% 40%" />
    <Vignette strength={0.5} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", fontFamily: NUNITO, fontWeight: 900, fontSize: 150, lineHeight: 1, color: CYAN, WebkitTextStroke: `9px ${INK}`, paintOrder: "stroke fill", textShadow: "0 0 30px rgba(63,208,255,0.6)" }}>{y}</div>
    <CountTicks at={a} d={b - a} />
    <Sfx name="whoosh" at={a} vol={0.4} rate={0.8} />
  </>;
};

export const CH0: ShotRow[] = [[1, 1, S1], [2, 2, S2], [3, 3, S3], [4, 4, S4], [5, 5, S5], [6, 6, S6], [7, 7, S7], [8, 8, S8], [9, 9, S9], [10, 10, S10], [11, 11, S11], [12, 12, S12],
  [13, 13, S13], [14, 14, S14], [15, 15, S15], [16, 16, S16], [17, 17, S17], [18, 18, S18], [19, 19, S19]];
void GOLD;
