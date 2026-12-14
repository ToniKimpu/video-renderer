import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { POSE, Puppet, mixPose } from "../_kit/Puppet";
import { Backdrop, Bg, NUNITO, Prop, Sfx, ease } from "../_kit/Stage";
import { CX, Calendar, Rain, Vignette, closeY } from "../_kit/Widgets";
import { HBar } from "../_kit/Boards";
import { S, ShotC, ShotRow } from "./shared";
import { BigQ, Bolt, Bubble, Candle, EuroMap, Flash, Gear, Hedge, Spark, Tag } from "./kit";

/**
 * Chapter 1 · Childhood (lines 8–24): 10 July 1856, Smiljan (today's Croatia), the storm night (family story),
 * father Milutin the priest and inventive mother Djuka, the gifted boy, brother Dane, the horse accident (shown gently:
 * a runaway horse with an empty saddle, a candle), the empty chair, his autobiography, grief and expectations, his mother's tools.
 */

const FEET = 1520;
const SMILJAN: [number, number] = [15.32, 44.57];

// ── lines 8–9 (2.7 + 5.6 s): calendar 10 July 1856 → map of Europe zooms into Smiljan (Croatia) → the village, a baby is born ──
const Born: ShotC = ({ c }) => {
  const l9 = c.at(9), vil = c.w(9, "ရွာငယ်လေး"), born = c.w(9, "Nikola");
  if (c.f < l9) {
    return (
      <>
        <Backdrop src={S.smiljan} dur={l9} />
        <Calendar x={CX} y={980} month="JULY" day={10} at={c.w(8, "ဇူလိုင်")} />
        <Tag text="1856" x={350} y={540} at={c.w(8, "၁၈၅၆")} size={90} />
        <Sfx name="paper" at={c.w(8, "ဇူလိုင်")} vol={0.4} />
      </>
    );
  }
  if (c.f < vil) {
    const cro = c.w(9, "ခရိုအေးရှား");
    return (
      <>
        <Backdrop start={l9} src={S.smiljan} dur={vil - l9} />
        <EuroMap x={60} y={470} w={840} h={1040} at={l9} view={[-8, 36, 32, 58]} view2={[11.5, 41.5, 20, 47.5]} zoomAt={l9 + 4} zoomDur={cro - l9 + 10}
          fills={c.f > cro ? { "191": "#F59E0B" } : {}} pins={[{ lon: SMILJAN[0], lat: SMILJAN[1], at: c.w(9, "Smiljan"), label: "Smiljan", dx: -150, dy: 40 }]} />
        <Tag text="today's Croatia" x={120} y={1380} at={cro + 6} />
        <Sfx name="whoosh" at={l9 + 4} vol={0.25} rate={0.7} /><Sfx name="pop" at={c.w(9, "Smiljan")} vol={0.35} />
      </>
    );
  }
  return (
    <>
      <Bg start={vil} src={S.smiljan} dur={c.dur - vil} from={1.0} to={1.08} ox="70% 60%" />
      <Prop name="lg_baby_crib" x={CX} y={1300} w={300 * Math.min(1, ease(c.f, born, born + 8) * 1.1)} />
      <Spark x={640} y={1120} at={born + 6} />
      <Tag text="Nikola Tesla" x={250} y={1500} at={born} size={70} />
      <Sfx name="ding" at={born + 6} vol={0.3} />
    </>
  );
};

// ── line 10 (5.5 s): the night he was born a lightning storm raged — so his family told it ──
const Storm: ShotC = ({ c }) => {
  const bolts = [c.w(10, "မိုးကြိုး"), c.w(10, "မိုးကြိုး") + 34, c.w(10, "သူ့မိသားစု") + 4];
  return (
    <>
      <Bg src={S.smiljan} dur={c.dur} from={1.05} to={1.12} ox="70% 60%" filter="brightness(0.35) saturate(0.6) hue-rotate(200deg)" />
      <Rain n={110} opacity={0.4} />
      <Bolt x1={760} y1={420} x2={640} y2={980} at={bolts[0]} d={9} seed={1} />
      <Bolt x1={240} y1={440} x2={330} y2={900} at={bolts[1]} d={9} seed={4} />
      <Bolt x1={600} y1={430} x2={820} y2={1000} at={bolts[2]} d={9} seed={7} />
      <Flash at={bolts} max={0.55} />
      <div style={{ position: "absolute", left: CX - 200, top: 1100, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,200,110,0.45), transparent 65%)" }} />
      <Prop name="lg_baby_crib" x={CX} y={1300} w={300} />
      <Hedge text="family story" x={80} y={1470} at={c.w(10, "ပြောပြချက်")} />
      {bolts.map((b, k) => <Sfx key={k} name="thud" at={b} vol={0.5} rate={0.45} />)}
      {bolts.map((b, k) => <Sfx key={`s${k}`} name="snap" at={b} vol={0.3} rate={0.6} />)}
    </>
  );
};

// ── line 11 (9.3 s): father Milutin, a Serbian Orthodox priest → mother Djuka, who invented and fixed small tools herself ──
const Parents: ShotC = ({ c }) => {
  const fa = c.w(11, "Milutin"), mo = c.w(11, "သူ့အမေ"), inv = c.w(11, "တီထွင်ပြုပြင်");
  return (
    <>
      <Bg src={S.home} dur={c.dur} from={1.0} to={1.06} />
      <Puppet rig="ntFather" x={270} y={FEET} h={780} armR={mixPose(POSE.down, POSE.desk, ease(c.f, fa, fa + 10))} look={0.4} seed={1} />
      <Tag text="Milutin · priest" x={70} y={560} at={c.w(11, "ဘုန်းတော်ကြီး")} size={52} />
      {c.f >= mo && (
        <>
          <Puppet rig="ntMother" x={690} y={FEET} h={700} armL={mixPose(POSE.down, POSE.forward, ease(c.f, inv, inv + 10))} look={-0.3} seed={2} />
          <Tag text="Djuka" x={600} y={640} at={c.w(11, "Djuka")} size={56} />
        </>
      )}
      {c.f >= inv && (
        <>
          <Gear x={520} y={1180} r={44} speed={4} color="#E8B54A" />
          <Gear x={585} y={1240} r={28} speed={-6} />
          <Spark x={560} y={1150} at={inv + 4} size={70} />
        </>
      )}
      <Sfx name="pop" at={mo} vol={0.3} /><Sfx name="click" at={inv} vol={0.3} /><Sfx name="tick" at={inv + 6} vol={0.25} />
    </>
  );
};

// ── line 12 (6.1 s): a boy with a rare memory and imagination (gears and numbers fill his bubble) → but a painful event ──
const GiftedBoy: ShotC = ({ c }) => {
  const pain = c.w(12, "နာကျင်စရာ");
  const dark = ease(c.f, pain, pain + 20);
  const h = 1150;
  return (
    <>
      <Bg src={S.home} dur={c.dur} from={1.1} to={1.16} ox="50% 70%" />
      <Puppet rig="ntBoy" x={380} y={closeY("ntBoy", h, 880)} h={h} look={0.5} mood={dark > 0.5 ? "worried" : "raised"} seed={3} />
      <Bubble x={640} y={660} w={480} h={360} at={c.w(12, "မှတ်ဉာဏ်")} tail={[480, 900]}>
        <Gear x={150} y={170} r={52} speed={4} color="#E8B54A" />
        <Gear x={236} y={226} r={32} speed={-6} />
        <div style={{ position: "absolute", left: 270, top: 110, fontFamily: NUNITO, fontWeight: 900, fontSize: 64, color: "#2F6FD6", transform: `rotate(${Math.sin(c.f / 10) * 8}deg)` }}>1+2</div>
      </Bubble>
      <AbsoluteFill style={{ background: `rgba(8,6,20,${dark * 0.55})` }} />
      <Sfx name="pop" at={c.w(12, "မှတ်ဉာဏ်")} vol={0.3} /><Sfx name="tick" at={c.w(12, "စိတ်ကူး")} vol={0.3} /><Sfx name="whoosh" at={pain} vol={0.25} rate={0.5} />
    </>
  );
};

// ── lines 13–15: brother Dane → older, the family's "very clever" son (gold star) → parents loved him and hoped for great things ──
const Dane: ShotC = ({ c }) => {
  const l15 = c.at(15), star = c.w(14, "အလွန်တော်တဲ့");
  const starEl = (x: number, y: number) => c.f >= star && (
    <svg width={200} height={200} viewBox="-100 -100 200 200" style={{ position: "absolute", left: x - 100, top: y - 100, transform: `rotate(${Math.sin(c.f / 12) * 10}deg) scale(${Math.min(1, ease(c.f, star, star + 8) * 1.15)})` }}>
      <path d="M0,-90 L24,-28 L90,-28 L36,12 L56,78 L0,38 L-56,78 L-36,12 L-90,-28 L-24,-28 Z" fill="#FACC15" stroke="#1A1726" strokeWidth={8} strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 16px rgba(250,204,21,0.8))" }} />
    </svg>
  );
  if (c.f < l15) {
    return (
      <>
        <Bg src={S.home} dur={l15} from={1.0} to={1.05} />
        <Puppet rig="ntBoy" x={300} y={FEET} h={600} look={0.6} seed={3} />
        <Puppet rig="dane" x={660} y={FEET} h={780} armR={POSE.hip} seed={6} mouth="smile" />
        <Tag text="Dane" x={600} y={560} at={c.w(13, "Dane")} size={62} />
        {starEl(830, 520)}
        <Sfx name="pop" at={c.w(13, "Dane")} vol={0.3} /><Sfx name="ding" at={star} vol={0.3} />
      </>
    );
  }
  const hope = c.w(15, "အနာဂတ်");
  return (
    <>
      <Bg start={l15} src={S.home} dur={c.dur - l15} from={1.05} to={1.1} />
      <Puppet rig="ntFather" x={190} y={FEET} h={720} look={0.9} mouth="smile" seed={1} />
      <Puppet rig="ntMother" x={790} y={FEET} h={650} look={-0.9} mouth="smile" seed={2} />
      <Puppet rig="dane" x={490} y={FEET + 20} h={760} armL={POSE.wave} mouth="smile" seed={6} />
      {starEl(490, 560)}
      {c.f >= hope && [0, 1, 2].map((k) => <Spark key={k} x={360 + k * 130} y={520 + (k % 2) * 60} at={hope + k * 8} size={60} />)}
      <Sfx name="ding" at={hope} vol={0.25} />
    </>
  );
};

// ── lines 16–17: a sad accident when Tesla was very young → because of the family horse Dane was badly hurt and died (runaway horse, empty saddle → a candle) ──
const Horse: ShotC = ({ c }) => {
  const run = c.w(17, "မြင်းတစ်ကောင်"), died = c.w(17, "နောက်ဆုံးမှာ");
  if (c.f < died) {
    const hx = interpolate(c.f, [run, died], [1200, -300], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const bob = Math.abs(Math.sin(c.f / 3)) * 18;
    return (
      <>
        <Bg src={S.meadow} dur={died} from={1.0} to={1.08} ox="50% 70%" filter={`brightness(${0.9 - 0.3 * ease(c.f, 0, died)}) saturate(0.8)`} />
        {c.f < run + 10 && <Puppet rig="ntBoy" x={230} y={1560} h={480} look={0.9} seed={4} opacity={1 - ease(c.f, run, run + 10)} />}
        {c.f >= run && <Prop name="lg_horse" x={hx} y={1240 - bob} w={420} />}
        <Vignette strength={0.6} />
        {c.f >= run && Array.from({ length: 12 }, (_, k) => <Sfx key={k} name="step" at={run + k * 5} vol={0.28} rate={1.5 + (k % 2) * 0.2} />)}
      </>
    );
  }
  return (
    <>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 55%, #2A2238 0%, #0C0A14 70%)" }} />
      <Candle x={CX} y={1300} h={300} on={ease(c.f, died, died + 14)} />
      <Sfx name="bigbell" at={died + 4} vol={0.25} rate={0.8} />
    </>
  );
};

// ── line 18 (9.2 s): Tesla was only a small child; he wrote later that he saw the accident himself ──
const SawIt: ShotC = ({ c }) => (
  <>
    <Bg src={S.meadow} dur={c.dur} from={1.04} to={1.1} ox="40% 80%" filter="brightness(0.7) saturate(0.7)" />
    <Puppet rig="ntBoy" x={420} y={FEET + 20} h={620} mood="sad" look={0.8} seed={4} />
    <Vignette strength={0.65} />
    <Hedge text="Tesla later wrote" x={80} y={1440} at={c.w(18, "နောက်ပိုင်း")} />
    <Sfx name="whoosh_soft" at={0} vol={0.2} />
  </>
);

/** an empty wooden chair with a soft glow (Dane's place) */
const EmptyChair: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 1 }) => (
  <div style={{ position: "absolute", left: x - 110 * s, top: y - 330 * s, width: 220 * s, height: 330 * s }}>
    <div style={{ position: "absolute", left: -80 * s, top: -60 * s, width: 380 * s, height: 420 * s, borderRadius: "50%", opacity: glow, background: "radial-gradient(circle, rgba(255,226,150,0.45), transparent 65%)" }} />
    <svg width={220 * s} height={330 * s} viewBox="0 0 220 330" style={{ position: "absolute", inset: 0 }}>
      <rect x={30} y={10} width={20} height={300} rx={6} fill="#8B5A2B" stroke="#1A1726" strokeWidth={6} />
      <rect x={170} y={10} width={20} height={300} rx={6} fill="#8B5A2B" stroke="#1A1726" strokeWidth={6} />
      <rect x={30} y={30} width={160} height={24} rx={6} fill="#A0692F" stroke="#1A1726" strokeWidth={6} />
      <rect x={30} y={90} width={160} height={20} rx={6} fill="#A0692F" stroke="#1A1726" strokeWidth={6} />
      <rect x={14} y={170} width={192} height={34} rx={8} fill="#B87A3A" stroke="#1A1726" strokeWidth={6} />
      <rect x={20} y={204} width={18} height={116} rx={5} fill="#8B5A2B" stroke="#1A1726" strokeWidth={6} />
      <rect x={182} y={204} width={18} height={116} rx={5} fill="#8B5A2B" stroke="#1A1726" strokeWidth={6} />
    </svg>
  </div>
);

// ── line 19 (4 s): a great sorrow for the family: parents at home, one empty chair ──
const Sorrow: ShotC = ({ c }) => (
  <>
    <Bg src={S.home} dur={c.dur} from={1.04} to={1.08} filter="brightness(0.6) saturate(0.6)" />
    <Puppet rig="ntFather" x={200} y={FEET} h={720} mood="sad" look={0.7} seed={1} />
    <EmptyChair x={490} y={FEET - 10} glow={0.6 + 0.2 * Math.sin(c.f / 10)} />
    <Puppet rig="ntMother" x={780} y={FEET} h={650} mood="sad" look={-0.7} seed={2} />
    <Sfx name="whoosh_soft" at={0} vol={0.2} />
  </>
);

// ── line 20 (13 s): his autobiography → however well he did, he felt he could never fully meet his parents' hopes ──
const Expect: ShotC = ({ c }) => {
  const self = c.w(20, "သူကိုယ်တိုင်"), hope = c.w(20, "မျှော်လင့်ချက်");
  if (c.f < self) {
    return (
      <>
        <Backdrop src={S.home} dur={self} />
        <div style={{ position: "absolute", inset: 0, transform: `rotate(${interpolate(c.f, [0, self], [-6, 2])}deg)` }}>
          <Prop name="lg_nt_book" x={CX} y={1000} w={520} scale={Math.min(1, ease(c.f, 4, 14) * 1.1)} />
        </div>
        <Tag text="his autobiography" x={170} y={1380} at={c.w(20, "ကိုယ်တိုင်ရေး")} />
        <Sfx name="paper" at={4} vol={0.4} />
      </>
    );
  }
  const lift = ease(c.f, self + 6, self + 18);
  return (
    <>
      <Bg start={self} src={S.home} dur={c.dur - self} from={1.0} to={1.05} filter="brightness(0.8)" />
      <Puppet rig="ntBoy" x={230} y={FEET} h={600} armR={mixPose(POSE.down, POSE.up, lift)} mood="raised" seed={3}
        holdR={lift > 0.5 ? <g><circle r={70} fill="#FACC15" stroke="#1A1726" strokeWidth={14} /><path d="M-30,-60 L-50,-170 M30,-60 L50,-170" stroke="#2F6FD6" strokeWidth={26} /></g> : undefined} />
      <EmptyChair x={820} y={FEET - 20} s={0.8} glow={0.8} />
      <Puppet rig="ntFather" x={500} y={FEET} h={700} look={1} seed={1} />
      <Puppet rig="ntMother" x={660} y={FEET + 10} h={620} look={1} seed={2} />
      <HBar x={70} y={1580 - 120} w={420} h={50} level={0.62} at={hope} d={40} from="#FDE68A" to="#F59E0B" />
      <Sfx name="ding" at={self + 14} vol={0.25} /><Sfx name="tick" at={hope + 20} vol={0.25} />
    </>
  );
};

// ── lines 21–22: he grew up between the pain of losing his brother and his parents' hopes (two shadows) → how far it shaped him nobody can say exactly (?) — but a deep feeling stayed ──
const Shadows: ShotC = ({ c }) => {
  const q = c.w(22, "ဘယ်လောက်အထိ"), deep = c.w(22, "နက်ရှိုင်း");
  const h = 1150;
  return (
    <>
      <Backdrop src={S.home} dur={c.dur} tint="rgba(20,16,40,0.72)" />
      <Puppet rig="silhouette" x={190} y={1640} h={1000} opacity={0.75 * ease(c.f, 4, 20)} still />
      <Puppet rig="silhouette" x={800} y={1640} h={1000} opacity={0.75 * ease(c.f, c.w(21, "မိဘ"), c.w(21, "မိဘ") + 16)} still flip />
      <Puppet rig="ntBoy" x={CX} y={closeY("ntBoy", h, 820)} h={h} mood="sad" look={-0.2} seed={3} />
      <BigQ x={760} y={620} at={q} size={220} />
      {c.f >= deep && <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 60%, rgba(120,90,200,${0.25 * ease(c.f, deep, deep + 20)}), transparent 60%)` }} />}
      <Sfx name="whoosh" at={4} vol={0.2} rate={0.5} /><Sfx name="pop" at={q} vol={0.3} />
    </>
  );
};

// ── lines 23–24: but his life did not stop there → his mother's inventiveness and his own curiosity pulled him into technology (first spark) ──
const FirstSpark: ShotC = ({ c }) => {
  const l24 = c.at(24), pull = c.w(24, "နည်းပညာ");
  const reach = ease(c.f, l24 + 10, l24 + 26);
  const walk = interpolate(c.f, [pull, c.dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Bg src={S.home} dur={c.dur} from={1.0} to={1.08} ox="70% 60%" filter={`brightness(${0.6 + 0.4 * ease(c.f, 0, 20)})`} />
      <Puppet rig="ntMother" x={700} y={FEET} h={680} armL={mixPose(POSE.down, POSE.forward, ease(c.f, l24, l24 + 12))} look={-0.6} mouth="smile" seed={2} />
      <Puppet rig="ntBoy" x={360 + walk * 30} y={FEET + 10} h={620} armR={mixPose(POSE.down, POSE.forward, reach)} look={0.5} mood="raised" seed={3} />
      {reach > 0.9 && <Gear x={520} y={1200} r={34} speed={6} color="#E8B54A" />}
      <Spark x={520} y={1200} at={pull} size={110} />
      {c.f >= pull && [0, 1, 2].map((k) => <Gear key={k} x={420 + k * 120} y={interpolate(c.f, [pull, c.dur], [1100, 700 - k * 40])} r={26 + k * 6} speed={3 + k} color={k % 2 ? "#9CA3AF" : "#E8B54A"} />)}
      <Sfx name="snap" at={pull} vol={0.35} rate={1.3} /><Sfx name="ding" at={pull + 4} vol={0.25} />
    </>
  );
};

export const CH2: ShotRow[] = [
  [8, 9, Born],
  [10, 10, Storm],
  [11, 11, Parents],
  [12, 12, GiftedBoy],
  [13, 15, Dane],
  [16, 17, Horse],
  [18, 18, SawIt],
  [19, 19, Sorrow],
  [20, 20, Expect],
  [21, 22, Shadows],
  [23, 24, FirstSpark],
];
