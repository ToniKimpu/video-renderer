import React from "react";
import { NUNITO, Sfx, pop } from "../_kit/Stage";
import { Puppet, POSE, mixPose } from "../_kit/Puppet";
import { Back, Banner, Big, CYAN, GOLD, GREEN, INK, Item, Lab, Man, Profile, Scn, WHITE, glide, heldPen, heldPhone, tween, binoAt, BINO_ARM } from "./kit";
import { HomeGrid, Messages, Phone, Scale, Sheet, Stat, Tile, Towers, WorldMap } from "./devices";
import { FLOOR, P, S, ShotC, ShotRow } from "./shared";

/** sec3 WhatsApp (lines 61–83): smartphones, SMS → messaging apps, Koum & Acton, the $19B deal, why he paid it, three separate brands. */

const ACTON: React.FC<{ x: number; y: number; w: number; at: number }> = ({ x, y, w, at: a }) => <Profile src="legacy/characters/lg_silhouette.png" ar={0.62} name="Brian Acton" x={x} y={y} w={w} at={a} rot={3} silhouette />;

// 61 — 2014: smartphone users growing fast
const S61: ShotC = ({ c }) => <>
  <Back src={S.street} dur={c.dur} />
  <Banner title="2014" sub="Smartphone" at={c.w(61, "၂၀၁၄")} icon="📱" x={960} w={520} until={c.dur - 16} />
  <WorldMap x={510} y={250} w={1300} p={glide(c.f, c.w(61, "Smartphone"), c.dur)} from="newyork" />
  <Man x={300} y={FLOOR} h={480} armR={POSE.forward} holdR={heldPhone()} />
</>;

// 62 — people used SMS
const S62: ShotC = ({ c }) => {
  const sms = c.w(62, "SMS");
  return <>
    <Back src={S.street} dur={c.dur} />
    <Item name="lg_flip_phone" x={1150} y={500} w={340} at={0} />
    {Array.from({ length: 4 }, (_, k) => { const t0 = sms + k * 12, t = glide(c.f, t0, t0 + 14); return c.f < t0 ? null : <div key={k} style={{ position: "absolute", left: 1290 + 60 * t, top: 560 + 220 * t, width: 56, height: 56, borderRadius: 28, background: "radial-gradient(circle at 35% 30%,#FFF0B8,#E2AC3C 60%,#B67C1C)", border: `5px solid ${INK}`, opacity: 1 - t * 0.4, textAlign: "center", lineHeight: "46px", fontFamily: NUNITO, fontWeight: 900, fontSize: 32, color: "#6B4713" }}>$</div>; })}
    {Array.from({ length: 4 }, (_, k) => <Sfx key={k} name="coin" at={sms + k * 12} vol={0.25} />)}
    <Tile app="sms" x={1500} y={260} w={130} at={sms} />
    <Man x={460} y={FLOOR} h={540} armR={POSE.forward} />
  </>;
};

// 63 — as internet got easier, messaging apps like WhatsApp got popular
const S63: ShotC = ({ c }) => {
  const net = c.w(63, "Internet"), wa = c.w(63, "WhatsApp"), t = glide(c.f, wa - 10, wa + 6);
  return <>
    <Back src={S.street} dur={c.dur} />
    {Array.from({ length: 3 }, (_, k) => { const r = ((c.f - net + k * 14) % 42) * 7; return c.f < net ? null : <svg key={k} width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${1150 - r},${420 - r * 0.2} A${r},${r} 0 0,1 ${1150 + r},${420 - r * 0.2}`} fill="none" stroke={CYAN} strokeWidth={10} opacity={1 - r / 300} /></svg>; })}
    {t < 0.5 ? <Item name="lg_flip_phone" x={1150} y={560} w={300} at={-20} /> : <Phone x={1150} y={560} h={520}>{(sw, sh) => <Tile app="wa" x={sw / 2} y={sh * 0.4} w={sw * 0.45} name={false} glow />}</Phone>}
    {t > 0 && t < 1 && <div style={{ position: "absolute", inset: 0, background: "#fff", opacity: 0.5 * (1 - Math.abs(t - 0.5) * 2) }} />}
    <Lab text="Messaging App" x={1150} y={120} at={c.w(63, "Messaging")} tone="green" size={54} />
    <Man x={460} y={FLOOR} h={540} armR={POSE.relaxed} />
  </>;
};

// 64 — founded by Jan Koum and Brian Acton in 2009
const S64: ShotC = ({ c }) => <>
  <Scn src={S.small} dur={c.dur} from={1.0} to={1.06} />
  <Banner title="2009" sub="WhatsApp" at={c.w(64, "၂၀၀၉")} icon="💬" x={960} w={520} until={c.dur - 14} />
  <Profile {...P.koum} x={640} y={520} w={300} at={c.w(64, "Jan")} rot={-3} />
  <ACTON x={1280} y={520} w={300} at={c.w(64, "Brian")} />
</>;

// 65–66 — the aim is simple: message anyone, abroad or far away, over the internet
const S65: ShotC = ({ c }) => {
  const ab = c.w(66, "နိုင်ငံခြား");
  return <>
    <Back src={S.earth} dur={c.dur} tint="rgba(6,8,28,0.5)" />
    <WorldMap x={310} y={230} w={1300} p={0} arcs={c.f >= ab ? [["dubai", "yangon"], ["london", "lagos"], ["newyork", "mexico"], ["riyadh", "dhaka"], ["tokyo", "manila"], ["saopaulo", "madrid"]] : []} color={GREEN} />
    {c.f < ab && <div style={{ position: "absolute", left: 960, top: 480, transform: `translate(-50%,-50%) scale(${pop(c.f, 4, 9)})`, width: 300, height: 220, borderRadius: "90px 90px 90px 20px", background: GREEN, border: `8px solid ${INK}`, display: "flex", gap: 24, alignItems: "center", justifyContent: "center" }}>{[0, 1, 2].map((k) => <div key={k} style={{ width: 36, height: 36, borderRadius: 18, background: "#fff" }} />)}</div>}
    <Lab text="ရိုးရှင်း" x={960} y={130} at={c.w(65, "ရိုးရှင်း")} tone="gold" size={58} until={ab - 4} />
    <Lab text="နိုင်ငံခြား · အဝေး" x={960} y={130} at={ab} tone="green" size={52} />
  </>;
};

// 67 — by then, hundreds of millions use it
const S67: ShotC = ({ c }) => <>
  <Back src={S.earth} dur={c.dur} tint="rgba(6,8,28,0.5)" />
  <WorldMap x={310} y={230} w={1300} p={glide(c.f, 0, c.dur * 0.8)} from="newyork" color={GREEN} dotColor="#B7FFD0"
    arcs={[["dubai", "yangon"], ["london", "lagos"], ["newyork", "mexico"], ["riyadh", "dhaka"], ["tokyo", "manila"], ["saopaulo", "madrid"], ["delhi", "london"], ["jakarta", "kl"], ["cairo", "istanbul"], ["bogota", "toronto"]]} />
  <Lab text="လူသန်းပေါင်းများစွာ" x={960} y={130} at={c.w(67, "သန်း")} tone="green" size={56} />
</>;

// 68 — February 2014: Facebook agrees to buy WhatsApp (the old sheet comes back)
const S68: ShotC = ({ c }) => <>
  <Scn src={S.meeting} dur={c.dur} from={1.0} to={1.06} />
  <Banner title="February 2014" sub="Facebook × WhatsApp" at={c.w(68, "၂၀၁၄")} icon="🤝" x={960} w={640} until={c.dur - 14} />
  <Sheet x={1150 - 200 * glide(c.f, 8, 30)} y={520} w={380} at={6} stamp={-30} />
  <Man x={460} y={FLOOR} h={540} armR={POSE.desk} armL={POSE.hip} />
</>;

// 69 — this time the price is ~$19 billion
const S69: ShotC = ({ c }) => {
  const d = c.w(69, "ဒေါ်လာ");
  return <>
    <Scn src={S.meeting} dur={c.dur} from={1.06} to={1.1} />
    <Sheet x={950} y={520} w={380} at={-20} stamp={-30} flip={d - 10} />
    <Man x={460} y={FLOOR} h={540} armR={mixPose(POSE.desk, POSE.forward, glide(c.f, d - 16, d))} holdR={heldPen()} />
    <Stat x={1480} y={420} at={d} d={22} to={19} prefix="$" suffix="B" size={150} />
    <Sfx name="pen" at={d - 14} vol={0.45} />
  </>;
};

// 70 — cash, Facebook shares and share awards for staff
const S70: ShotC = ({ c }) => {
  const cash = c.w(70, "ငွေသား"), sh = c.w(70, "Facebook"), st = c.w(70, "ဝန်ထမ်း");
  const shareCard = (x: number, a: number, label: string) => c.f < a ? null : <div style={{ position: "absolute", left: x - 150, top: 380, width: 300, height: 200, borderRadius: 22, background: "linear-gradient(170deg,#FDFBF2,#E9E2C8)", border: `6px solid ${INK}`, transform: `scale(${pop(c.f, a, 9)}) rotate(-3deg)`, boxShadow: "10px 12px 0 rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: NUNITO, fontWeight: 900, fontSize: 40, color: INK }}>{label}</div>;
  return <>
    <Back src={S.meeting} dur={c.dur} />
    <Stat x={960} y={110} at={-20} d={1} to={19} prefix="$" suffix="B" size={100} />
    <Item name="lg_cash_stack" x={480} y={480} w={330} at={cash} />
    {shareCard(960, sh, "SHARES")}
    {shareCard(1440, st, "STAFF SHARES")}
    <Lab text="ငွေသား" x={480} y={720} at={cash} tone="gold" size={44} />
    <Lab text="Facebook ရှယ်ယာ" x={960} y={720} at={sh} tone="blue" size={44} />
    <Lab text="ဝန်ထမ်း ရှယ်ယာ" x={1440} y={720} at={st} tone="green" size={44} />
  </>;
};

// 71 — 450 million+ monthly users, a million new each day
const S71: ShotC = ({ c }) => {
  const m = c.w(71, "၄၅၀"), d = c.w(71, "တစ်နေ့");
  return <>
    <Back src={S.earth} dur={c.dur} tint="rgba(6,8,28,0.6)" />
    <Tile app="wa" x={960} y={170} w={120} name={false} glow />
    <Stat x={600} y={500} at={m - 4} d={30} to={450000000} suffix="+" label="လစဉ် အသုံးပြုသူ" size={92} color={GREEN} />
    <Stat x={1360} y={500} at={d} d={26} to={1000000} prefix="+" label="တစ်နေ့ အသစ်" size={92} color={CYAN} />
    <Man rig="shock" x={960} y={FLOOR + 40} h={300} mouth="o" armL={POSE.shrug} armR={POSE.shrug} />
  </>;
};

// 72 — why buy such an expensive messaging app?
const S72: ShotC = ({ c }) => <>
  <Back src={S.meeting} dur={c.dur} />
  {[0, 1, 2, 3, 4].map((k) => <Item key={k} name="paper/props/money_stacks.png" x={1000 + (k % 3) * 220} y={640 - Math.floor(k / 3) * 120} w={260} at={-20} />)}
  <Big x={1220} y={260} at={c.w(72, "ဘာကြောင့်")} size={300} />
  <Man rig="side" x={420} y={FLOOR} h={540} armR={POSE.shrug} armL={POSE.hip} />
</>;

// 73 — here you see his long-term thinking
const S73: ShotC = ({ c }) => <>
  <Scn src={S.road} dur={c.dur} from={1.0} to={1.1} />
  <Man x={460} y={FLOOR} h={560} armR={BINO_ARM} armL={BINO_ARM} />
  <Item name="lg_binoculars" x={binoAt(460, 560).x} y={binoAt(460, 560).y} w={binoAt(460, 560).w} at={-20} />
  <Lab text="ရေရှည်စဉ်းစားပုံ" x={1250} y={150} at={c.w(73, "ရေရှည်")} tone="gold" size={60} />
</>;

// 74 — Facebook already had Messenger
const S74: ShotC = ({ c }) => <>
  <Back src={S.office} dur={c.dur} />
  <Phone x={1250} y={545} h={680}>{(sw, sh) => <HomeGrid sw={sw} sh={sh} apps={[["fb", -20], ["ig", -20], ["ms", c.w(74, "Messenger")]]} hi="ms" />}</Phone>
  <Man x={460} y={FLOOR} h={560} armR={POSE.point} />
  <Lab text="Messenger" x={1250} y={115} at={c.w(74, "Messenger")} tone="blue" size={48} />
</>;

// 75 — not everyone wants to use Facebook
const S75: ShotC = ({ c }) => <>
  <Scn src={S.street} dur={c.dur} from={1.06} to={1.12} ox="60% 50%" />
  <Tile app="fb" x={960} y={300} w={140} name={false} dark={glide(c.f, c.w(75, "မဟုတ်") - 8, c.w(75, "မဟုတ်"))} />
  <Lab text="လူတိုင်း မဟုတ်" x={960} y={130} at={c.w(75, "လူတိုင်း")} size={54} />
</>;

// 76 — some only want to message friends, not post
const S76: ShotC = ({ c }) => {
  const m = c.w(76, "စာပို့");
  return <>
    <Back src={S.street} dur={c.dur} />
    <Phone x={700} y={520} h={600} o={c.f >= m ? 0.55 : 1}>{(sw, sh) => <><Tile app="fb" x={sw / 2} y={sh * 0.12} w={sw * 0.2} name={false} />{[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: sw * 0.08, top: sh * (0.25 + k * 0.24), width: sw * 0.84, height: sh * 0.2, borderRadius: 16, background: "rgba(255,255,255,0.15)" }} />)}</>}</Phone>
    <Phone x={1300} y={520} h={600} at={m - 4}>{(sw, sh) => <>{[0, 1, 2, 3].map((k) => <div key={k} style={{ position: "absolute", left: k % 2 ? sw * 0.32 : sw * 0.08, top: sh * (0.12 + k * 0.18), width: sw * 0.6, height: sh * 0.12, borderRadius: 20, background: k % 2 ? GREEN : "rgba(255,255,255,0.2)", transform: `scale(${pop(c.f, m + k * 5, 6)})` }} />)}</>}</Phone>
    <Lab text="Post" x={700} y={110} at={c.w(76, "Post")} size={50} cross={m} />
    <Lab text="စာပို့" x={1300} y={110} at={m} tone="green" size={54} />
  </>;
};

// 77 — WhatsApp became vital for those people
const S77: ShotC = ({ c }) => <>
  <Scn src={S.street} dur={c.dur} from={1.12} to={1.16} ox="40% 50%" />
  {[[420, 470], [820, 420], [1180, 500], [1560, 460], [660, 640]].map(([x, y], k) => <Tile key={k} app="wa" x={x} y={y - 160} w={70} at={4 + k * 5} name={false} glow />)}
  <Lab text="အလွန်အရေးပါ" x={960} y={110} at={c.w(77, "အရေးပါ")} tone="green" size={56} />
</>;

// 78 — a growing rival could be a big threat to Facebook
const S78: ShotC = ({ c }) => {
  const r = c.w(78, "ပြိုင်ဘက်"), t = tween(c.f, r, c.w(78, "ယှဉ်ပြိုင်မှု"), 0, 1);
  return <>
    <Back src={S.office} dur={c.dur} />
    <Scale x={1250} y={330} w={620} tilt={t} left={<Tile app="fb" x={0} y={-80} w={130} name={false} />} right={<Tile app="wa" x={0} y={-80 - 40 * t} w={130 + 80 * t} name={false} glow />} />
    <Man rig="worried" x={420} y={FLOOR} h={540} armR={POSE.hip} armL={POSE.hip} />
    <Lab text="ပြိုင်ဘက်" x={1250} y={110} at={r} tone="red" size={58} />
  </>;
};

// 79 — a chance to shape people's everyday communication
const S79: ShotC = ({ c }) => {
  const nodes: [number, number, string][] = [[700, 300, "👨‍👩‍👧"], [1220, 260, "💼"], [1500, 560, "🏫"], [760, 680, "🛒"], [1160, 720, "❤️"]];
  return <>
    <Back src={S.earth} dur={c.dur} tint="rgba(6,8,28,0.6)" />
    <Tile app="wa" x={1000} y={490} w={170} name={false} glow />
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>{nodes.map(([x, y], k) => <line key={k} x1={1000} y1={490} x2={1000 + (x - 1000) * glide(c.f, 6 + k * 6, 20 + k * 6)} y2={490 + (y - 490) * glide(c.f, 6 + k * 6, 20 + k * 6)} stroke={GREEN} strokeWidth={8} />)}</svg>
    {nodes.map(([x, y, ic], k) => <div key={k} style={{ position: "absolute", left: x - 60, top: y - 60, width: 120, height: 120, borderRadius: 60, background: WHITE, border: `6px solid ${INK}`, fontSize: 60, textAlign: "center", lineHeight: "108px", transform: `scale(${pop(c.f, 18 + k * 6, 8)})` }}>{ic}</div>)}
    <Lab text="နေ့စဉ်ဆက်သွယ်ရေး" x={1000} y={110} at={c.w(79, "နေ့စဉ်")} tone="green" size={54} />
    <Man x={300} y={FLOOR} h={460} armR={POSE.point} />
  </>;
};

// 80 — an important business investment
const S80: ShotC = ({ c }) => {
  const inv = c.w(80, "ရင်းနှီး");
  return <>
    <Back src={S.office} dur={c.dur} />
    <Scale x={1250} y={330} w={620} tilt={tween(c.f, 4, 30, 0.9, 0)} left={<Tile app="fb" x={0} y={-80} w={130} name={false} />} right={<Tile app="wa" x={0} y={-80} w={130} name={false} />} />
    <Lab text="ရင်းနှီးမြှုပ်နှံမှု" x={1250} y={110} at={inv} tone="gold" size={58} />
    <Man x={420} y={FLOOR} h={540} armR={POSE.relaxed} armL={POSE.hip} />
  </>;
};

// 81 — today WhatsApp is part of daily life worldwide
const S81: ShotC = ({ c }) => <>
  <Back src={S.earth} dur={c.dur} tint="rgba(6,8,28,0.4)" />
  <WorldMap x={310} y={230} w={1300} p={1} color={GREEN} dotColor="#B7FFD0"
    arcs={[["dubai", "yangon"], ["london", "lagos"], ["newyork", "mexico"], ["riyadh", "dhaka"], ["tokyo", "manila"], ["saopaulo", "madrid"], ["delhi", "london"], ["jakarta", "kl"], ["cairo", "istanbul"], ["bogota", "toronto"], ["mumbai", "dubai"], ["nairobi", "joburg"], ["bangkok", "seoul"], ["paris", "kinshasa"]]} />
  <Banner title="Today" sub="WhatsApp" at={c.w(81, "ဒီနေ့")} icon="🌍" x={960} w={480} />
</>;

// 82 — Instagram and WhatsApp kept running as separate brands
const S82: ShotC = ({ c }) => <>
  <Back src={S.street} dur={c.dur} />
  <Towers x={1150} base={870} apps={["fb", "ig", "wa"]} h={[520, 460, 480]} grow={glide(c.f, 0, 30)} w={190} gap={110} />
  <Lab text="သီးခြား Brand" x={1150} y={110} at={c.w(82, "သီးခြား")} tone="gold" size={56} />
  <Man x={330} y={FLOOR} h={480} armR={POSE.point} />
</>;

// 83 — not just growing Facebook: covering the different ways people live online
const S83: ShotC = ({ c }) => {
  const g = c.w(83, "မတူညီ");
  return <>
    <Back src={S.office} dur={c.dur} />
    <Tile app="fb" x={500} y={250} w={170} at={-20} />
    <Tile app="ig" x={960} y={250} w={170} at={-20} />
    <Tile app="wa" x={1420} y={250} w={170} at={-20} />
    <Lab text="သတင်း · မိတ်ဆွေ" x={500} y={510} at={g} tone="blue" size={42} />
    <Lab text="ဓာတ်ပုံ · ဗီဒီယို" x={960} y={510} at={g + 8} tone="dark" size={42} />
    <Lab text="စာပို့" x={1420} y={510} at={g + 16} tone="green" size={42} />
    <Lab text="Facebook တစ်ခုတည်း?" x={960} y={110} at={c.w(83, "တစ်ခုတည်း")} cross={c.w(83, "မဟုတ်ဘဲ")} size={48} />
    <Man x={960} y={FLOOR + 20} h={300} armL={POSE.wave} armR={POSE.wave} />
  </>;
};

export const CH3: ShotRow[] = [[61, 61, S61], [62, 62, S62], [63, 63, S63], [64, 64, S64], [65, 66, S65], [67, 67, S67], [68, 68, S68], [69, 69, S69], [70, 70, S70], [71, 71, S71],
  [72, 72, S72], [73, 73, S73], [74, 74, S74], [75, 75, S75], [76, 76, S76], [77, 77, S77], [78, 78, S78], [79, 79, S79], [80, 80, S80], [81, 81, S81], [82, 82, S82], [83, 83, S83]];
void Puppet; void GOLD; void Messages;
