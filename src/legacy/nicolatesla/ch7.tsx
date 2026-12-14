import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { POSE, Puppet, mixPose } from "../_kit/Puppet";
import { Backdrop, Bg, NUNITO, Prop, Sfx, ease } from "../_kit/Stage";
import { CX, Counter, CountTicks, Flashes, Mark, Stamp, closeY, flashSfx } from "../_kit/Widgets";
import { Chip, Glass } from "../_kit/Boards";
import { S, ShotC, ShotRow } from "./shared";
import { Band, BandLine, BigQ, Bolt, Bulb, Coins, Flash, Gear, Haze, Hedge, Meter, Poster, Spark, Tag, TornFile, WindowLights, coinSfx, flickOut, lightUp, tween } from "./kit";

/**
 * Chapter 6 · Westinghouse and AC (lines 85–105): George Westinghouse; 1888 licence of the AC motor / polyphase patents;
 * the War of the Currents (Edison's side: AC is dangerous — a DANGER poster, no animals); Chicago 1893 lit by AC; Niagara Falls;
 * fame; royalties; Westinghouse's money trouble; the renegotiation; the famous torn-contract story (not confirmed);
 * the certain part: a $216,000 lump sum and no more royalties.
 */

const FEET = 1520;

// ── lines 85–86: the most important man in Tesla's life: George Westinghouse → a businessman who understood electricity's future ──
const George: ShotC = ({ c }) => {
  const g = c.w(85, "George"), biz = c.w(86, "စီးပွားရေးသမား"), fut = c.w(86, "အနာဂတ်");
  return (
    <>
      <Bg src={S.office} dur={c.dur} from={1.0} to={1.07} />
      <Puppet rig="westinghouse" x={CX} y={FEET} h={860} armL={POSE.hip} armR={mixPose(POSE.down, POSE.hip, ease(c.f, biz, biz + 10))} mouth="smile" seed={10} />
      <Tag text="George Westinghouse" x={70} y={480} at={g} size={60} />
      {c.f >= biz && <Prop name="lg_factory" x={170} y={1180} w={200} scale={Math.min(1, ease(c.f, biz, biz + 8) * 1.1)} />}
      <Bulb x={800} y={900} w={120} on={lightUp(c.f, fut)} />
      <Sfx name="pop" at={g} vol={0.3} /><Sfx name="pop" at={biz} vol={0.25} /><Sfx name="ding" at={fut} vol={0.25} />
    </>
  );
};

// ── lines 87–89: in 1888 Westinghouse took interest in Tesla's AC motor and polyphase patents (papers slide in) → an agreement to use the patents (handshake) → his inventions reach real industry ──
const Patents: ShotC = ({ c }) => {
  const ac = c.w(87, "AC"), poly = c.w(87, "polyphase"), wh = c.w(87, "Westinghouse"), l88 = c.at(88), deal = c.w(88, "သဘောတူညီမှု"), l89 = c.at(89), ind = c.w(89, "လက်တွေ့စက်မှု");
  if (c.f < l89) {
    const slide = (a: number, k: number) => c.f >= a && (
      <div key={k} style={{ position: "absolute", left: interpolate(c.f, [a, a + 14], [-300, 210 + k * 120], { extrapolateRight: "clamp" }), top: 900 + k * 40, transform: `rotate(${-8 + k * 6}deg)` }}>
        <Prop name="lg_nt_patent" x={0} y={0} w={240} />
      </div>
    );
    return (
      <>
        <Bg src={S.office} dur={l89} from={1.04} to={1.1} />
        <Tag text="1888" x={80} y={480} at={4} size={90} />
        {slide(ac, 0)}{slide(poly, 1)}{slide(poly + 30, 2)}
        <Tag text="AC motor patents" x={80} y={1380} at={ac + 10} size={54} />
        {c.f >= wh && c.f < l88 && <Puppet rig="westinghouse" x={760} y={FEET} h={760} look={-0.8} mood="raised" seed={10} />}
        {c.f >= l88 && <Prop name="lg_handshake" x={600} y={1150} w={560} scale={Math.min(1, ease(c.f, deal, deal + 10) * 1.08)} />}
        <Sfx name="paper" at={ac} vol={0.35} /><Sfx name="paper" at={poly} vol={0.35} /><Sfx name="paper" at={poly + 30} vol={0.35} /><Sfx name="swish" at={deal} vol={0.3} />
      </>
    );
  }
  return (
    <>
      <Bg start={l89} src={S.lab} dur={c.dur - l89} from={1.0} to={1.06} />
      <Prop name="lg_factory" x={300} y={1150} w={300} />
      <Gear x={430} y={900} r={50} speed={4} color="#E8B54A" />
      <Gear x={510} y={960} r={32} speed={-6} />
      <Prop name="lg_ac_motor" x={720} y={1180} w={260} />
      <Bulb x={720} y={760} w={130} on={lightUp(c.f, ind)} />
      <Sfx name="click" at={l89 + 6} vol={0.3} /><Sfx name="ding" at={ind} vol={0.3} />
    </>
  );
};

// ── lines 90–91: Edison and the DC camp fought AC hard (Edison frowns) → it was later called the War of the Currents ──
const War: ShotC = ({ c }) => {
  const l91 = c.at(91), ac = c.w(90, "AC"), war = c.w(91, "War");
  if (c.f < l91) {
    const h = 1250;
    return (
      <>
        <Bg src={S.works} dur={l91} from={1.15} to={1.2} filter="blur(4px) brightness(0.7)" />
        <Puppet rig="edison" x={400} y={closeY("edison", h, 540)} h={h} mood={c.f > ac ? "angry" : "calm"} mouth={c.f > ac ? "frown" : undefined} seed={8} />
        <Chip text="DC" x={790} y={640} at={c.w(90, "DC")} size={90} from="#FCA5A5" to="#DC2626" color="#fff" />
        <Chip text="AC" x={790} y={880} at={ac} size={90} from="#93C5FD" to="#2563EB" color="#fff" />
        <Mark ok={false} x={790} y={880} at={ac + 10} size={140} />
        <Sfx name="pop" at={c.w(90, "DC")} vol={0.3} /><Sfx name="pop" at={ac} vol={0.3} /><Sfx name="thud" at={ac + 10} vol={0.3} />
      </>
    );
  }
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(90deg, #3B1D1D 0%, #3B1D1D 50%, #172A4A 50%, #172A4A 100%)" }} />
      <Bolt x1={480} y1={500} x2={480} y2={1500} at={war - 4} d={12} seed={3} w={14} color="#FDE68A" />
      <Flash at={[war - 4]} max={0.5} />
      <Glass x={90} y={820} w={790} h={300} at={war}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: NUNITO, fontWeight: 900, fontSize: 76, color: "#FDE68A", textAlign: "center", lineHeight: 1.05 }}>War of the<br />Currents</div>
      </Glass>
      <Chip text="DC" x={240} y={1300} at={war + 10} size={80} from="#FCA5A5" to="#DC2626" color="#fff" />
      <Chip text="AC" x={720} y={1300} at={war + 16} size={80} from="#93C5FD" to="#2563EB" color="#fff" />
      <Sfx name="snap" at={war - 4} vol={0.45} rate={0.7} /><Sfx name="stamp" at={war} vol={0.4} />
    </>
  );
};

// ── line 92 (9.5 s): Edison's side tried to show AC was dangerous (DANGER poster) ↔ Tesla and Westinghouse tried to prove its strengths (calm lab, glowing tubes) ──
const Campaign: ShotC = ({ c }) => {
  const dang = c.w(92, "အန္တရာယ်"), tes = c.w(92, "Tesla"), prove = c.w(92, "သက်သေ");
  return (
    <>
      <Band top={0} bottom={960}>
        <Bg src={S.works} dur={c.dur} from={1.0} to={1.05} filter="brightness(0.6) sepia(0.3)" />
        <Puppet rig="edison" x={260} y={closeY("edison", 900, 470)} h={900} armR={POSE.point} look={0.8} mood="angry" seed={8} />
        <Poster x={730} y={700} w={290} at={dang} />
      </Band>
      <Band top={960} bottom={1920}>
        <Bg src={S.lab} dur={c.dur} from={1.0} to={1.05} />
        <Haze color="rgba(147,197,253,0.3)" o={ease(c.f, tes, tes + 20)} />
        <Puppet rig="nt" x={300} y={closeY("nt", 900, 1010)} h={900} look={0.5} mouth="smile" seed={1} />
        <Puppet rig="westinghouse" x={700} y={closeY("westinghouse", 860, 1030)} h={860} look={-0.5} mouth="smile" seed={10} opacity={ease(c.f, c.w(92, "Westinghouse"), c.w(92, "Westinghouse") + 10)} />
        <Bulb x={500} y={1450} w={110} on={lightUp(c.f, prove)} />
      </Band>
      <BandLine y={960} />
      <Sfx name="stamp" at={dang} vol={0.35} /><Sfx name="ding" at={prove} vol={0.3} />
    </>
  );
};

// ── lines 93–94: Chicago World's Fair 1893: Westinghouse's AC lit the whole fair → a big win for AC ──
const Chicago: ShotC = ({ c }) => {
  const lit = c.w(93, "လျှပ်စစ်မီး"), win = c.w(94, "အောင်ပွဲ");
  const on = ease(c.f, lit, lit + 10);
  return (
    <>
      <Bg src={S.chicago} dur={c.dur} from={1.0} to={1.1} ox="50% 40%" filter={`brightness(${0.3 + 0.7 * on}) saturate(${0.5 + 0.5 * on})`} />
      {on > 0 && <WindowLights box={[40, 300, 1040, 1100]} n={60} at={lit} d={20} seed={21} />}
      <Flash at={[lit]} max={0.6} />
      <Tag text="Chicago, 1893" x={80} y={480} at={c.w(93, "၁၈၉၃")} />
      <Tag text="Westinghouse · AC" x={80} y={600} at={c.w(93, "Westinghouse")} size={54} />
      <Bulb x={780} y={1300} w={160} on={lightUp(c.f, lit)} />
      <Stamp text="AC WINS" x={CX} y={1380} at={win} size={110} rot={-7} color="#2563EB" />
      <Flashes at={[lit + 10, lit + 24, lit + 40, lit + 60]} area={[60, 1200, 900, 1520]} />
      <Sfx name="whoosh" at={lit - 6} vol={0.3} rate={0.5} /><Sfx name="cheer" at={lit + 4} vol={0.45} /><Sfx name="ding" at={lit} vol={0.3} />
      {flashSfx([lit + 10, lit + 24, lit + 40, lit + 60])}
    </>
  );
};

// ── line 95 (8.5 s): Tesla's technology was key at Niagara Falls: power made at the falls and sent to nearby cities ──
const Niagara: ShotC = ({ c }) => {
  const pw = c.w(95, "လျှပ်စစ်ဓာတ်အား"), send = c.w(95, "အနီးအနား"), tes = c.w(95, "Tesla");
  const line = ease(c.f, send, send + 40);
  return (
    <>
      <Bg src={S.niagara} dur={c.dur} from={1.0} to={1.08} ox="40% 40%" />
      <Tag text="Niagara Falls" x={80} y={480} at={c.w(95, "Niagara")} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M780,700 C860,900 700,1100 860,1300 S900,1500 940,1700" fill="none" stroke="#FDE68A" strokeWidth={10} strokeLinecap="round" strokeDasharray={1200} strokeDashoffset={1200 * (1 - line)} style={{ filter: "drop-shadow(0 0 12px #FDE68A)" }} />
      </svg>
      <Spark x={780} y={700} at={pw} size={80} />
      <Tag text="Buffalo →" x={560} y={1400} at={send + 30} size={56} />
      {c.f >= tes && <Puppet rig="nt" x={250} y={FEET} h={640} look={0.7} mouth="smile" seed={1} opacity={ease(c.f, tes, tes + 10)} />}
      <Sfx name="splash" at={4} vol={0.2} /><Sfx name="snap" at={pw} vol={0.3} rate={1.3} /><Sfx name="whoosh" at={send} vol={0.3} /><Sfx name="pop" at={send + 30} vol={0.3} />
    </>
  );
};

// ── line 96 (3.9 s): these wins made Tesla famous in the electric world (newspapers, flashes) ──
const Famous: ShotC = ({ c }) => {
  const fame = c.w(96, "နာမည်ကြီး");
  const h = 1150;
  return (
    <>
      <Backdrop src={S.chicago} dur={c.dur} />
      <Prop name="lg_newspaper" x={220} y={760} w={300} rot={-12} />
      <Prop name="lg_newspaper" x={760} y={820} w={300} rot={10} />
      <Puppet rig="nt" x={CX} y={closeY("nt", h, 700)} h={h} mouth="smile" seed={1} />
      <Flashes at={[6, 20, fame, fame + 12, fame + 26]} area={[80, 600, 900, 1500]} />
      {flashSfx([6, 20, fame, fame + 12, fame + 26])}
    </>
  );
};

// ── lines 97–99: but behind this success was a key money decision → the deal included royalties for Tesla's patents →
//    if the technology spread across America, Tesla could earn a fortune (every motor adds coins) ──
const Royalty: ShotC = ({ c }) => {
  const l98 = c.at(98), roy = c.w(98, "Royalty"), l99 = c.at(99), spread = c.w(99, "ကျယ်ကျယ်"), rich = c.w(99, "ငွေကြေးအကျိုးအမြတ်");
  const motors = Math.floor(tween(c.f, l99, spread + 60, 0, 6));
  return (
    <>
      <Backdrop src={S.office} dur={c.dur} />
      <Glass x={70} y={470} w={830} h={1060} at={0} />
      {c.f < l98 && <BigQ x={CX} y={900} at={c.w(97, "ဆုံးဖြတ်ချက်")} size={220} />}
      {c.f < l98 && <Prop name="lg_money_bag" x={CX} y={1250} w={200} scale={Math.min(1, ease(c.f, c.w(97, "ငွေကြေး"), c.w(97, "ငွေကြေး") + 8) * 1.1)} />}
      {c.f >= l98 && <Puppet rig="nt" x={250} y={closeY("nt", 520, 520)} h={520} seed={1} />}
      {c.f >= l98 && <Puppet rig="westinghouse" x={720} y={closeY("westinghouse", 500, 530)} h={500} seed={10} />}
      <Chip text="royalties" x={CX} y={1090} at={roy} size={64} />
      {Array.from({ length: motors }, (_, k) => <Prop key={k} name="lg_ac_motor" x={170 + (k % 3) * 120} y={1180 + Math.floor(k / 3) * 130} w={100} />)}
      <Coins x={700} y={1440} n={15} at={spread} d={rich - spread + 30} r={28} />
      <Sfx name="pop" at={roy} vol={0.3} />
      {Array.from({ length: 6 }, (_, k) => <Sfx key={k} name="click" at={l99 + ((spread + 60 - l99) * (k + 1)) / 6} vol={0.2} />)}
      {coinSfx(spread, rich - spread + 30, 6)}
    </>
  );
};

// ── lines 100–101: but Westinghouse's company faced heavy money pressure (red arrow falls) → Tesla's royalty deal became a burden (bag weighs on him) ──
const Burden: ShotC = ({ c }) => {
  const fall = c.w(100, "ပြင်းထန်"), weight = c.w(101, "ဝန်ထုပ်");
  const h = 1150, press = ease(c.f, weight, weight + 12);
  const t = ease(c.f, fall, fall + 40);
  return (
    <>
      <Bg src={S.office} dur={c.dur} from={1.15} to={1.2} filter="blur(4px) brightness(0.6)" />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <polyline points="560,560 660,640 720,600 820,760 880,900" fill="none" stroke="#EF4444" strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={600} strokeDashoffset={600 * (1 - t)} />
        {t > 0.95 && <path d="M850,860 L885,910 L828,918" fill="none" stroke="#EF4444" strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />}
      </svg>
      <Puppet rig="westinghouse" x={420} y={closeY("westinghouse", h, 700) + press * 40} h={h} mood="worried" mouth={c.f > fall ? "frown" : undefined} seed={10} />
      {c.f >= weight - 14 && <Prop name="lg_money_bag" x={420} y={interpolate(c.f, [weight - 14, weight], [-200, 560], { extrapolateRight: "clamp" })} w={300} />}
      <Chip text="royalties" x={420} y={430 + 80} at={weight + 4} size={50} />
      <Sfx name="whoosh" at={fall} vol={0.25} rate={0.6} /><Sfx name="thud" at={weight} vol={0.5} />
    </>
  );
};

// ── line 102 (9 s): Tesla renegotiated with Westinghouse and gave up a huge part of his future royalties (slides the contract back) ──
const GiveUp: ShotC = ({ c }) => {
  const re = c.w(102, "ပြန်လည်ညှိနှိုင်း"), give = c.w(102, "စွန့်လွှတ်");
  const sx = interpolate(c.f, [re, re + 30], [330, 640], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Bg src={S.office} dur={c.dur} from={1.0} to={1.05} />
      <Puppet rig="nt" x={220} y={FEET} h={780} armR={mixPose(POSE.down, POSE.forward, ease(c.f, re - 6, re + 6))} look={0.7} seed={1} />
      <Puppet rig="westinghouse" x={780} y={FEET} h={780} look={-0.7} mood={c.f > give ? "raised" : "worried"} seed={10} />
      <Prop name="lg_file" x={sx} y={1180} w={190} rot={-6} />
      <AbsoluteFill style={{ opacity: 1 - ease(c.f, give, give + 16) }}><Coins x={330} y={1000} n={10} at={0} d={1} r={24} /></AbsoluteFill>
      <Bulb x={480} y={600} w={100} on={flickOut(c.f, give, 30)} />
      <Sfx name="paper" at={re} vol={0.35} /><Sfx name="coin" at={give} vol={0.3} rate={0.6} />
    </>
  );
};

// ── lines 103–104: the famous story: Tesla angrily tore up the contract and lost the chance to be a billionaire (sepia legend) → the proof is unclear: don't say it happened exactly so (?) ──
const TornStory: ShotC = ({ c }) => {
  const l104 = c.at(104), tear = c.w(103, "ဆုတ်ဖြဲ"), conf = c.w(104, "အတည်ပြု");
  return (
    <>
      <Bg src={S.office} dur={c.dur} from={1.04} to={1.1} filter={`sepia(0.85) brightness(${c.f < l104 ? 0.85 : 0.55})`} />
      <Puppet rig="nt" x={300} y={FEET} h={800} armR={POSE.forward} armL={POSE.forward} mood={c.f > tear - 20 ? "angry" : "calm"} tint="sepia(0.6)" seed={1} />
      {c.f < tear && <Prop name="lg_file" x={600} y={1100} w={220} rot={-4} />}
      {c.f >= tear && <TornFile x={620} y={1100} w={220} at={tear} sepia />}
      <Hedge text="the famous story" x={80} y={480} at={4} />
      <BigQ x={640} y={760} at={l104 + 10} size={260} color="#FDE68A" />
      <Hedge text="not confirmed" x={80} y={600} at={conf} />
      <Sfx name="paper" at={tear} vol={0.5} rate={0.7} /><Sfx name="pop" at={l104 + 10} vol={0.35} />
    </>
  );
};

// ── line 105 (11.4 s): what is certain: Westinghouse paid a lump sum of $216,000 for the patents, and Tesla got no more royalties (meter drops to 0) ──
const LumpSum: ShotC = ({ c }) => {
  const amt = c.w(105, "၂၁၆,၀၀၀"), none = c.w(105, "ဆက်မရ");
  const meter = 1 - ease(c.f, c.w(105, "Royalty"), none + 10);
  return (
    <>
      <Backdrop src={S.office} dur={c.dur} />
      <Glass x={70} y={470} w={830} h={1060} at={0} />
      <Puppet rig="westinghouse" x={230} y={closeY("westinghouse", 380, 500)} h={380} seed={10} />
      <Counter to={216000} prefix="$" at={amt} d={30} x={CX} y={980} size={130} />
      {c.f >= amt + 30 && <Chip text="one payment" x={CX} y={1110} at={amt + 30} size={50} />}
      <Meter x={CX} y={1400} r={170} value={meter} />
      <Tag text="royalties: 0" x={300} y={1450} at={none + 6} size={54} />
      <CountTicks at={amt} d={30} /><Sfx name="cash" at={amt + 30} vol={0.35} /><Sfx name="thud" at={none + 6} vol={0.35} />
    </>
  );
};

export const CH7: ShotRow[] = [
  [85, 86, George],
  [87, 89, Patents],
  [90, 91, War],
  [92, 92, Campaign],
  [93, 94, Chicago],
  [95, 95, Niagara],
  [96, 96, Famous],
  [97, 99, Royalty],
  [100, 101, Burden],
  [102, 102, GiveUp],
  [103, 104, TornStory],
  [105, 105, LumpSum],
];
