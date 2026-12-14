import React from "react";
import { AbsoluteFill } from "remotion";
import { POSE, Puppet, mixPose, walkX } from "../_kit/Puppet";
import { Backdrop, Bg, NUNITO, Prop, Speech, Sfx, Steps, ease, pop } from "../_kit/Stage";
import { CX, Calendar, Clock, Counter, CountTicks, Mark, Stamp, closeY } from "../_kit/Widgets";
import { Chip, Glass } from "../_kit/Boards";
import { S, ShotC, ShotRow } from "./shared";
import { Band, BandLine, Bolt, Bulb, Coins, CurrentLine, Haze, Hedge, Spark, Tag, coinSfx, flickOut } from "./kit";

/**
 * Chapter 4 · The $50,000 promise (lines 56–75): nights at the DC generators, the manager's promise (Tesla's own account),
 * months of work, the "American humour" answer (Tesla's telling), he leaves; DC vs AC beliefs, how each works,
 * transformers carry AC far, admirers become rivals.
 */

const FEET = 1520;
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

// ── lines 56–58: he worked very hard → improving the DC generators (nights, clock spins) → Edison himself noticed ──
const NightWork: ShotC = ({ c }) => {
  const l57 = c.at(57), l58 = c.at(58), dc = c.w(57, "DC"), saw = c.w(58, "Edison");
  const tool = Math.sin(c.f / 4) * 0.12;
  return (
    <>
      <Bg src={S.works} dur={c.dur} from={1.0} to={1.07} filter={`brightness(${c.f > l57 ? 0.5 : 0.85}) saturate(0.8)`} />
      {c.f > l57 && <Haze color="rgba(96,165,250,0.18)" />}
      <Prop name="lg_dynamo" x={660} y={1150} w={340} />
      <Puppet rig="ntStudent" x={300} y={FEET} h={820} armR={{ x: 1.3 + tool, y: 1.0 }} armL={{ x: 1.0, y: 1.3 - tool }} look={0.8} mood="raised" seed={4} />
      <Bolt x1={620} y1={1030} x2={720} y2={980} at={dc} d={8} seed={3} w={5} />
      <Bolt x1={700} y1={1050} x2={600} y2={1000} at={dc + 40} d={8} seed={6} w={5} />
      {c.f >= l57 && <Clock x={760} y={640} r={120} at={l57} d={l58 - l57} turns={4} />}
      {c.f >= l58 && <Puppet rig="edison" x={790} y={1460} h={480} look={-1} armR={POSE.hip} mouth="smile" seed={8} opacity={ease(c.f, l58, l58 + 10)} />}
      <Tag text="DC generator" x={80} y={480} at={dc} size={56} />
      <Sfx name="click" at={6} vol={0.25} /><Sfx name="click" at={20} vol={0.25} /><Sfx name="snap" at={dc} vol={0.25} rate={1.5} />
      {c.f >= l57 && Array.from({ length: 6 }, (_, k) => <Sfx key={k} name="tick" at={l57 + k * 14} vol={0.2} />)}
      <Sfx name="pop" at={saw} vol={0.25} />
    </>
  );
};

// ── lines 59–61: a turning point → by Tesla's own account a manager promised $50,000 if he improved the DC generators → a huge sum then ──
const Promise: ShotC = ({ c }) => {
  const turn = c.w(59, "အလှည့်အပြောင်း"), l60 = c.at(60), l61 = c.at(61), mgr = c.w(60, "မန်နေဂျာ"), amt = c.w(60, "၅၀,၀၀၀");
  if (c.f < l61) {
    const wk = walkX(c.f, turn, l60 + 20, 1050, 700);
    return (
      <>
        <Bg src={S.works} dur={l61} from={1.0} to={1.05} />
        <Puppet rig="ntStudent" x={290} y={FEET} h={800} look={c.f > turn ? 0.9 : 0.2} mood={c.f > amt ? "raised" : "calm"} seed={4} />
        {c.f >= turn && <Puppet rig="wbDirector" x={wk.x} y={FEET} h={760} walk={wk.walk} flip armR={c.f > mgr ? mixPose(POSE.down, POSE.point, ease(c.f, mgr, mgr + 10)) : POSE.down} seed={9} />}
        <Hedge text="Tesla's own account" x={80} y={480} at={c.w(60, "ကိုယ်တိုင်ရေး")} />
        <Chip text="$50,000" x={560} y={720} at={amt} size={84} />
        <Steps f0={turn} f1={l60 + 20} />
        <Sfx name="whoosh" at={turn} vol={0.25} rate={0.7} /><Sfx name="cash" at={amt} vol={0.35} />
      </>
    );
  }
  const big = c.w(61, "ဒေါ်လာ");
  return (
    <>
      <Backdrop start={l61} src={S.works} dur={c.dur - l61} />
      <Counter to={50000} prefix="$" at={big} d={30} x={CX} y={820} size={150} />
      <Coins x={CX} y={1380} n={21} at={big + 6} d={50} />
      <CountTicks at={big} d={30} />
      {coinSfx(big + 6, 50, 7)}
    </>
  );
};

// ── lines 62–64: he worked extremely hard → after many months the job was done (sparkle) → he thought he would get the reward ──
const Months: ShotC = ({ c }) => {
  const done = c.w(63, "ပြီးမြောက်"), l64 = c.at(64);
  const mi = Math.min(11, Math.floor(Math.max(0, c.f - 10) / 12));
  const tool = c.f < done ? Math.sin(c.f / 3.5) * 0.15 : 0;
  const reach = ease(c.f, l64 + 10, l64 + 24);
  return (
    <>
      <Bg src={S.works} dur={c.dur} from={1.04} to={1.1} filter={c.f < done ? "brightness(0.7)" : undefined} />
      <Prop name="lg_dynamo" x={670} y={1150} w={340} />
      <Puppet rig="ntStudent" x={300} y={FEET} h={820} armR={c.f >= l64 ? mixPose({ x: 1.3, y: 1.0 }, POSE.forward, reach) : { x: 1.3 + tool, y: 1.0 }} armL={{ x: 1.0, y: 1.3 - tool }}
        look={c.f >= l64 ? 0 : 0.8} mood={c.f >= done ? "raised" : "calm"} mouth={c.f >= done ? "smile" : undefined} seed={4} />
      {c.f < done + 20 && <Calendar key={mi} x={760} y={640} month={MONTHS[(mi + 6) % 12]} day={1} at={0} w={240} />}
      {c.f >= done && [0, 1, 2].map((k) => <Spark key={k} x={600 + k * 90} y={960 + (k % 2) * 80} at={done + k * 5} size={70} />)}
      <Chip text="$50,000" x={720} y={700} at={c.w(64, "ဆုကြေး")} size={70} />
      {Array.from({ length: Math.min(12, Math.floor(Math.max(0, done - 10) / 12)) }, (_, k) => <Sfx key={k} name="paper" at={10 + k * 12} vol={0.2} rate={1.2} />)}
      <Sfx name="ding" at={done} vol={0.3} /><Sfx name="cash" at={c.w(64, "ဆုကြေး")} vol={0.3} />
    </>
  );
};

// ── lines 65–67: Tesla's telling: when he asked, Edison said he did not understand American humour (laughs) → for Tesla it was no joke → he really expected that money (the $50,000 burns away) ──
const Joke: ShotC = ({ c }) => {
  const l66 = c.at(66), ed = c.w(65, "Edison"), joke = c.w(65, "အမေရိကန်ဟာသ"), burn = c.w(67, "အမှန်တကယ်");
  if (c.f < l66) {
    const laugh = c.f > joke && c.f < joke + 70;
    return (
      <>
        <Bg src={S.works} dur={l66} from={1.0} to={1.05} />
        <Puppet rig="ntStudent" x={270} y={FEET} h={760} armR={POSE.forward} look={0.9} seed={4} />
        <Puppet rig="edison" x={700} y={FEET} h={840} talk={laugh} look={-0.6} armL={laugh ? POSE.shrug : POSE.hip} armR={laugh ? POSE.shrug : POSE.hip} seed={8} />
        <Hedge text="Tesla's telling" x={80} y={480} at={c.w(65, "ပြန်လည်ပြောပြချက်")} />
        <Speech text="Ha ha ha!" x={760} y={700} at={joke} until={joke + 70} size={56} />
        <Sfx name="pop" at={ed} vol={0.25} /><Sfx name="pop" at={joke} vol={0.35} />
      </>
    );
  }
  const h = 1250, gone = ease(c.f, burn, c.dur - 6);
  return (
    <>
      <Bg start={l66} src={S.works} dur={c.dur - l66} from={1.2} to={1.25} filter="blur(5px) brightness(0.6)" />
      <Puppet rig="ntStudent" x={400} y={closeY("ntStudent", h, 560)} h={h} mood="sad" mouth="frown" look={0.4} seed={4} />
      <div style={{ position: "absolute", left: 640, top: 1000, opacity: 1 - gone, transform: `scale(${1 - gone * 0.4}) rotate(${gone * 20}deg)`, filter: `sepia(${gone}) brightness(${1 - gone * 0.5})` }}>
        <Prop name="lg_cash_stack" x={120} y={120} w={260} />
      </div>
      {c.f >= burn && <div style={{ position: "absolute", left: 640, top: 1030 - gone * 60, width: 240, height: 180, borderRadius: "50% 50% 40% 40%", opacity: (1 - gone) * 0.9,
        background: "radial-gradient(ellipse at 50% 80%, #FDE68A, #F97316 50%, transparent 72%)", filter: "blur(2px)" }} />}
      <Bulb x={800} y={620} w={110} on={flickOut(c.f, burn, 30)} />
      <Sfx name="thud" at={l66} vol={0.3} rate={0.7} /><Sfx name="swish" at={burn} vol={0.3} rate={0.6} />
    </>
  );
};

// ── line 68 (5.7 s): very disappointed, he decided to leave Edison's company (walks out, the door shuts) ──
const WalkOut: ShotC = ({ c }) => {
  const sad = c.w(68, "စိတ်ပျက်"), go = c.w(68, "ထွက်ခွာ");
  const wk = walkX(c.f, go - 30, c.dur, 480, 120);
  const shut = ease(c.f, c.dur - 18, c.dur - 6);
  return (
    <>
      <Bg src={S.works} dur={c.dur} from={1.0} to={1.04} filter="brightness(0.75)" />
      <Prop name="lg_door" x={130} y={1200} w={230} />
      {shut < 1 && <Puppet rig="ntStudent" x={wk.x} y={FEET} h={800} walk={wk.walk} flip mood={c.f > sad ? "sad" : "calm"} seed={4} opacity={1 - shut} />}
      <Steps f0={go - 30} f1={c.dur - 10} />
      <Sfx name="thud" at={c.dur - 8} vol={0.45} />
    </>
  );
};

// ── lines 69–72: it was not only money → their beliefs about electricity were very different → Edison: Direct Current, DC → Tesla: Alternating Current, AC ──
// face-off: each man waist-up on the left of his band, his current on the right (DC flows one way, AC swings), VS on the divider
const TwoBeliefs: ShotC = ({ c }) => {
  const l70 = c.at(70), dcW = c.w(71, "Direct"), dc = c.w(71, "DC"), acW = c.w(72, "Alternating"), ac = c.w(72, "AC"), money = c.w(69, "ငွေကြေး");
  const label = (text: string, y: number, at: number, color: string) => c.f >= at && (
    <div style={{ position: "absolute", left: 440, top: y, transform: `scale(${pop(c.f, at, 8)})`, transformOrigin: "0 50%", padding: "4px 22px", borderRadius: 30,
      background: "rgba(22,19,36,0.88)", border: `3px solid ${color}`, fontFamily: NUNITO, fontWeight: 900, fontSize: 40, color: "#fff", whiteSpace: "nowrap" }}>{text}</div>
  );
  const vs = ease(c.f, l70, l70 + 10);
  return (
    <>
      <Band top={0} bottom={960}>
        <Bg src={S.works} dur={c.dur} from={1.0} to={1.05} filter="brightness(0.65) saturate(0.8)" />
        <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(185,28,28,0.15), rgba(185,28,28,0.38))" }} />
        <Puppet rig="edison" x={230} y={closeY("edison", 600, 470)} h={600} armR={mixPose(POSE.down, POSE.point, ease(c.f, dc - 6, dc + 6))} look={c.f > dc ? 0.8 : 0.3} mood={c.f > l70 ? "raised" : "calm"} seed={8} />
        <Chip text="DC" x={660} y={560} at={dc} size={100} from="#FCA5A5" to="#DC2626" color="#fff" />
        <CurrentLine kind="dc" x={460} y={740} w={380} at={dcW} color="#F87171" />
        {label("Direct Current", 840, dcW + 6, "#F87171")}
      </Band>
      <Band top={960} bottom={1920}>
        <Bg src={S.lab} dur={c.dur} from={1.0} to={1.05} filter="brightness(0.75)" />
        <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(29,78,216,0.15), rgba(29,78,216,0.38))" }} />
        <Puppet rig="ntStudent" x={230} y={closeY("ntStudent", 600, 1010)} h={600} armR={mixPose(POSE.down, POSE.point, ease(c.f, ac - 6, ac + 6))} look={c.f > ac ? 0.8 : 0.3} mood={c.f > l70 ? "raised" : "calm"} seed={4} />
        <Chip text="AC" x={660} y={1090} at={ac} size={100} from="#93C5FD" to="#2563EB" color="#fff" />
        <CurrentLine kind="ac" x={460} y={1290} w={380} at={acW} color="#60A5FA" />
        {label("Alternating Current", 1400, acW + 6, "#60A5FA")}
      </Band>
      <BandLine y={960} />
      {c.f >= money && c.f < l70 && (
        <>
          <Prop name="lg_cash_stack" x={660} y={960} w={170} rot={-8} opacity={1 - ease(c.f, l70 - 10, l70)} />
          <Mark ok={false} x={660} y={960} at={money + 10} size={120} />
        </>
      )}
      {vs > 0 && <div style={{ position: "absolute", left: 660, top: 960, transform: `translate(-50%,-50%) scale(${pop(c.f, l70, 9)})`, width: 120, height: 120, borderRadius: "50%",
        background: "linear-gradient(135deg, #FDE68A, #F59E0B)", border: "7px solid #1A1726", display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: NUNITO, fontWeight: 900, fontSize: 52, color: "#1A1726", boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }}>VS</div>}
      <Sfx name="whoosh_soft" at={0} vol={0.2} /><Sfx name="thud" at={money + 10} vol={0.3} /><Sfx name="stamp" at={l70} vol={0.35} />
      <Sfx name="whoosh" at={dcW} vol={0.25} /><Sfx name="stamp" at={dc} vol={0.35} /><Sfx name="whoosh" at={acW} vol={0.25} rate={1.2} /><Sfx name="stamp" at={ac} vol={0.35} />
    </>
  );
};

// ── line 73 (8.6 s): DC flows one way only; AC changes direction again and again ──
const HowItWorks: ShotC = ({ c }) => {
  const ac = c.w(73, "AC");
  return (
    <>
      <Backdrop src={S.lab} dur={c.dur} />
      <Glass x={70} y={470} w={830} h={1060} at={0}>
        <div style={{ position: "absolute", left: 60, top: 60, fontFamily: NUNITO, fontWeight: 900, fontSize: 90, color: "#F87171" }}>DC</div>
        <div style={{ position: "absolute", left: 60, top: 560, fontFamily: NUNITO, fontWeight: 900, fontSize: 90, color: "#60A5FA", opacity: c.f >= ac ? 1 : 0.15 }}>AC</div>
      </Glass>
      <CurrentLine kind="dc" x={170} y={830} w={620} at={6} color="#F87171" />
      <CurrentLine kind="ac" x={170} y={1330} w={620} at={ac} color="#60A5FA" />
      <Sfx name="whoosh" at={6} vol={0.25} /><Sfx name="whoosh" at={ac} vol={0.25} rate={1.2} /><Sfx name="swish" at={c.w(73, "ပြောင်းလဲ")} vol={0.25} />
    </>
  );
};

/** small house icon that lights up */
const House: React.FC<{ x: number; y: number; on: number }> = ({ x, y, on }) => (
  <svg width={200} height={190} viewBox="0 0 200 190" style={{ position: "absolute", left: x - 100, top: y - 95, overflow: "visible" }}>
    <path d="M20,90 L100,20 L180,90 Z" fill="#B45309" stroke="#1A1726" strokeWidth={8} strokeLinejoin="round" />
    <rect x={40} y={90} width={120} height={90} fill="#F3EBDD" stroke="#1A1726" strokeWidth={8} />
    <rect x={64} y={110} width={30} height={30} fill={on > 0.5 ? "#FFE08A" : "#4B5563"} stroke="#1A1726" strokeWidth={5} style={{ filter: on > 0.5 ? "drop-shadow(0 0 14px #FFE08A)" : undefined }} />
    <rect x={110} y={124} width={30} height={56} fill="#7C4A1E" stroke="#1A1726" strokeWidth={5} />
  </svg>
);

// ── line 74 (10 s): AC's big advantage: a transformer can step the voltage up and down, so power can be sent far ──
const Transformer: ShotC = ({ c }) => {
  const tr = c.w(74, "Transformer"), up = c.w(74, "မြှင့်တင်"), down = c.w(74, "လျှော့ချ"), far = c.w(74, "အကွာအဝေး"), send = c.w(74, "ပို့လွှတ်");
  const wire = ease(c.f, far, far + 26);
  return (
    <>
      <Backdrop src={S.city} dur={c.dur} />
      <Glass x={70} y={470} w={830} h={1060} at={0} />
      <Prop name="lg_factory" x={210} y={640} w={170} />
      {c.f >= tr && <Prop name="lg_transformer" x={210} y={900} w={170} scale={Math.min(1, ease(c.f, tr, tr + 8) * 1.1)} />}
      {c.f >= tr && <Tag text="Transformer" x={330} y={850} at={tr} size={54} />}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {c.f >= up && <path d="M120,1000 L120,880 M95,905 L120,875 L145,905" stroke="#4ADE80" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={ease(c.f, up, up + 6)} />}
        <path d="M210,1000 C210,1120 760,1060 760,1180" fill="none" stroke="#FDE68A" strokeWidth={8} strokeDasharray={900} strokeDashoffset={900 * (1 - wire)} style={{ filter: "drop-shadow(0 0 8px #FDE68A)" }} />
        {c.f >= down && <path d="M860,1170 L860,1290 M835,1265 L860,1295 L885,1265" stroke="#F87171" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={ease(c.f, down, down + 6)} />}
      </svg>
      {wire > 0.3 && <Prop name="lg_power_pylon" x={420} y={1040} w={120} opacity={ease(c.f, far + 6, far + 14)} />}
      {wire > 0.6 && <Prop name="lg_power_pylon" x={600} y={1060} w={120} opacity={ease(c.f, far + 14, far + 22)} />}
      {c.f >= down && <Prop name="lg_transformer" x={760} y={1240} w={150} scale={Math.min(1, ease(c.f, down, down + 8) * 1.1)} />}
      <House x={760} y={1430} on={c.f >= send ? 1 : 0} />
      <Sfx name="pop" at={tr} vol={0.3} /><Sfx name="ding" at={up} vol={0.2} rate={1.3} /><Sfx name="ding" at={down} vol={0.2} rate={0.8} />
      <Sfx name="whoosh" at={far} vol={0.25} /><Sfx name="click" at={send} vol={0.35} />
    </>
  );
};

// ── line 75 (5.4 s): so two men who once admired each other became rivals ──
const Rivals: ShotC = ({ c }) => {
  const riv = c.w(75, "ပြိုင်ဘက်");
  const apart = ease(c.f, riv - 30, riv);
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(90deg, #3B1D1D 0%, #3B1D1D 50%, #172A4A 50%, #172A4A 100%)" }} />
      <Puppet rig="edison" x={300 - apart * 60} y={FEET} h={820} look={-apart} mood={apart > 0.5 ? "angry" : "calm"} seed={8} />
      <Puppet rig="nt" x={670 + apart * 60} y={FEET} h={820} look={apart} mood={apart > 0.5 ? "angry" : "calm"} seed={1} />
      <Stamp text="RIVALS" x={CX} y={1380} at={riv} size={120} rot={-6} />
      <Sfx name="whoosh" at={riv - 30} vol={0.25} />
    </>
  );
};

export const CH5: ShotRow[] = [
  [56, 58, NightWork],
  [59, 61, Promise],
  [62, 64, Months],
  [65, 67, Joke],
  [68, 68, WalkOut],
  [69, 72, TwoBeliefs],
  [73, 73, HowItWorks],
  [74, 74, Transformer],
  [75, 75, Rivals],
];
