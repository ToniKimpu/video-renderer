import React from "react";
import { interpolate } from "remotion";
import { POSE, Puppet, mixPose, walkX } from "../_kit/Puppet";
import { Backdrop, Bg, NUNITO, Prop, Sfx, Steps, ease, pop } from "../_kit/Stage";
import { CX, Mark, PersonIcon, Stamp, closeY } from "../_kit/Widgets";
import { Glass } from "../_kit/Boards";
import { S, ShotC, ShotRow } from "./shared";
import { BigQ, Bolt, Bulb, EuroMap, FieldRing, Gear, Hedge, Spark, Tag, coinSfx, flickOut, lightUp } from "./kit";

/**
 * Chapter 2 · He saw what others could not (lines 25–39): machines over games, mother's tools, father's memory drills,
 * Graz Polytechnic and the weak DC machine, the question, the AC induction motor idea, no degree (money, health),
 * Budapest and Paris, the 1882 Budapest park idea (rotating magnetic field), no money yet, off to America.
 */

const FEET = 1520;
const GRAZ: [number, number] = [15.44, 47.07], BUDA: [number, number] = [19.04, 47.5], PARIS: [number, number] = [2.35, 48.86], NYC: [number, number] = [-74.0, 40.71];

// ── line 25 (6.8 s): other children played; Tesla liked to study how machines work (takes a clock apart) ──
const Tinker: ShotC = ({ c }) => {
  const mach = c.w(25, "စက်ပစ္စည်း");
  const ball = Math.abs(Math.sin(c.f / 8)) * 90;
  return (
    <>
      <Bg src={S.smiljan} dur={c.dur} from={1.0} to={1.06} ox="50% 80%" />
      {[0, 1, 2].map((k) => <PersonIcon key={k} x={620 + k * 110} y={1230 - (k % 2) * 20} size={70} fill={["#F87171", "#60A5FA", "#4ADE80"][k]} />)}
      <div style={{ position: "absolute", left: 700, top: 1100 - ball, width: 40, height: 40, borderRadius: "50%", background: "#fff", border: "5px solid #1A1726" }} />
      <Puppet rig="ntBoy" x={330} y={FEET + 20} h={640} armL={POSE.forward} armR={POSE.forward} look={0.2} mood="raised" seed={3} />
      {c.f >= mach && (
        <>
          <Gear x={450} y={1260} r={40} speed={3} color="#E8B54A" />
          <Gear x={520} y={1180} r={26} speed={-5} />
          <Gear x={400} y={1170} r={22} speed={6} color="#C0C6D0" />
        </>
      )}
      <Spark x={480} y={1150} at={mach + 4} size={70} />
      <Sfx name="tick" at={mach} vol={0.3} /><Sfx name="click" at={mach + 6} vol={0.3} /><Sfx name="tick" at={mach + 12} vol={0.3} />
    </>
  );
};

// ── lines 26–27: his inventive mother shaped him (her tools turning) → his father gave him memory and thinking drills (numbers fly, he answers) ──
const Drills: ShotC = ({ c }) => {
  const l27 = c.at(27);
  if (c.f < l27) {
    const inv = c.w(26, "တီထွင်တတ်");
    return (
      <>
        <Bg src={S.home} dur={l27} from={1.04} to={1.1} ox="60% 70%" />
        <Puppet rig="ntMother" x={310} y={FEET} h={700} armR={mixPose(POSE.down, POSE.forward, ease(c.f, inv, inv + 10))} look={0.4} mouth="smile" seed={2} />
        <Puppet rig="ntBoy" x={730} y={FEET + 10} h={600} look={-0.8} mood="raised" seed={3} />
        {c.f >= inv && (<><Gear x={510} y={1220} r={50} speed={3} color="#E8B54A" /><Gear x={585} y={1290} r={30} speed={-5} /></>)}
        <Spark x={540} y={1150} at={c.w(26, "Tesla")} size={70} />
        <Sfx name="click" at={inv} vol={0.3} /><Sfx name="tick" at={inv + 8} vol={0.25} />
      </>
    );
  }
  const qs = [c.w(27, "မှတ်ဉာဏ်"), c.w(27, "စဉ်းစား"), c.w(27, "လေ့ကျင့်ခန်း")];
  const nums = ["7 × 8", "144", "12 × 12"];
  return (
    <>
      <Bg start={l27} src={S.home} dur={c.dur - l27} from={1.0} to={1.05} />
      <Puppet rig="ntFather" x={260} y={FEET} h={760} armR={POSE.point} look={0.8} seed={1} />
      <Puppet rig="ntBoy" x={720} y={FEET + 10} h={600} look={-0.8} mood="raised" seed={3} />
      {qs.map((a, k) => c.f >= a && (
        <div key={k} style={{ position: "absolute", left: interpolate(c.f, [a, a + 20], [380, 520 + k * 40], { extrapolateRight: "clamp" }), top: 640 + k * 120,
          transform: `scale(${pop(c.f, a, 8)})`, padding: "6px 26px", borderRadius: 30, background: "#FBF7EE", border: "5px solid #1A1726", fontFamily: NUNITO, fontWeight: 900, fontSize: 52, color: "#1A1726" }}>{nums[k]}</div>
      ))}
      {qs.map((a, k) => <Mark key={`m${k}`} ok x={860} y={680 + k * 120} at={a + 14} size={70} />)}
      {qs.map((a, k) => <Sfx key={`s${k}`} name="pop" at={a} vol={0.3} />)}
      {qs.map((a, k) => <Sfx key={`d${k}`} name="ding" at={a + 14} vol={0.2} />)}
    </>
  );
};

// ── line 28 (4.9 s): later he studied engineering at the Graz Polytechnic (map pin → lecture hall) ──
const Graz: ShotC = ({ c }) => {
  const hall = c.w(28, "တက်ရောက်");
  if (c.f < hall) {
    return (
      <>
        <Backdrop src={S.graz} dur={hall} />
        <EuroMap x={60} y={470} w={840} h={1040} view={[8, 42, 24, 50]} pins={[{ lon: 15.32, lat: 44.57, at: 0 }, { lon: GRAZ[0], lat: GRAZ[1], at: c.w(28, "Graz"), label: "Graz", dx: 30, dy: -60 }]}
          routes={[{ from: [15.32, 44.57], to: GRAZ, at: 10, d: 30 }]} fills={{ "040": "#FCD34D" }} />
        <Sfx name="whoosh" at={10} vol={0.25} rate={0.7} /><Sfx name="pop" at={c.w(28, "Graz")} vol={0.35} />
      </>
    );
  }
  const wk = walkX(c.f, hall, hall + 40, 100, 360);
  return (
    <>
      <Bg start={hall} src={S.graz} dur={c.dur - hall} from={1.0} to={1.05} />
      <Puppet rig="ntStudent" x={wk.x} y={FEET} h={820} walk={wk.walk} seed={4} />
      <Tag text="Graz Polytechnic" x={80} y={480} at={hall + 4} size={56} />
      <Steps f0={hall} f1={hall + 40} />
    </>
  );
};

// ── line 29 (6 s): there he saw a machine run by electricity (DC dynamo, sparking) and noticed its weak points ──
const WeakMachine: ShotC = ({ c }) => {
  const weak = c.w(29, "အားနည်းချက်");
  const circles = [[640, 930], [600, 1210], [760, 1110]];
  return (
    <>
      <Bg src={S.graz} dur={c.dur} from={1.05} to={1.1} ox="60% 60%" />
      <Prop name="lg_dynamo" x={660} y={1110} w={360} />
      <Bolt x1={600} y1={980} x2={700} y2={930} at={c.w(29, "လည်ပတ်")} d={8} seed={2} w={5} />
      <Bolt x1={720} y1={1000} x2={620} y2={1040} at={c.w(29, "စက်တစ်မျိုး")} d={8} seed={5} w={5} />
      <Bolt x1={600} y1={980} x2={700} y2={1030} at={weak - 10} d={8} seed={8} w={5} />
      <Puppet rig="ntStudent" x={270} y={FEET} h={820} look={0.9} armR={mixPose(POSE.down, POSE.point, ease(c.f, weak, weak + 10))} seed={4} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {circles.map(([x, y], k) => {
          const t = ease(c.f, weak + k * 8, weak + k * 8 + 10);
          return t > 0 && <circle key={k} cx={x} cy={y} r={56} fill="none" stroke="#EF4444" strokeWidth={9} strokeDasharray={352} strokeDashoffset={352 * (1 - t)} transform={`rotate(-90 ${x} ${y})`} />;
        })}
      </svg>
      <Sfx name="snap" at={c.w(29, "လည်ပတ်")} vol={0.25} rate={1.5} /><Sfx name="snap" at={c.w(29, "စက်တစ်မျိုး")} vol={0.25} rate={1.4} />
      {circles.map((_, k) => <Sfx key={k} name="pen" at={weak + k * 8} vol={0.3} />)}
    </>
  );
};

// ── lines 30–31: a question came up in his mind → could an electric motor run in a better way? ──
const Question: ShotC = ({ c }) => {
  const l31 = c.at(31);
  if (c.f < l31) {
    const h = 1250;
    return (
      <>
        <Bg src={S.graz} dur={l31} from={1.2} to={1.25} filter="blur(5px) brightness(0.75)" />
        <Puppet rig="ntStudent" x={420} y={closeY("ntStudent", h, 560)} h={h} look={0.6} mood="raised" armR={POSE.ear} seed={4} />
        <BigQ x={790} y={640} at={c.w(30, "မေးခွန်း")} size={230} />
        <Sfx name="pop" at={c.w(30, "မေးခွန်း")} vol={0.35} />
      </>
    );
  }
  const better = c.w(31, "ပိုမိုကောင်းမွန်");
  return (
    <>
      <Backdrop start={l31} src={S.graz} dur={c.dur - l31} />
      <Glass x={70} y={500} w={830} h={900} at={l31}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 50, textAlign: "center", fontFamily: NUNITO, fontWeight: 900, fontSize: 58, color: "#FDE68A" }}>motor</div>
      </Glass>
      <Prop name="lg_dynamo" x={300} y={960} w={260} />
      <Mark ok={false} x={300} y={960} at={l31 + 10} size={140} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M440,960 L580,960" stroke="#FBF7EE" strokeWidth={12} strokeLinecap="round" strokeDasharray={140} strokeDashoffset={140 * (1 - ease(c.f, better - 6, better + 6))} />
        {c.f > better + 4 && <path d="M560,936 L590,960 L560,984" fill="none" stroke="#FBF7EE" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />}
      </svg>
      <BigQ x={710} y={960} at={better + 6} size={240} />
      <Sfx name="pop" at={l31 + 10} vol={0.3} /><Sfx name="whoosh" at={better} vol={0.25} /><Sfx name="pop" at={better + 6} vol={0.35} />
    </>
  );
};

// ── line 32 (6.8 s): this question led to the basic ideas of the AC induction motor that would change the world ──
const Motor: ShotC = ({ c }) => {
  const ac = c.w(32, "AC");
  const qOut = ease(c.f, 10, 30);
  return (
    <>
      <Backdrop src={S.lab} dur={c.dur} />
      {qOut < 1 && <div style={{ opacity: 1 - qOut, transform: `scale(${1 - qOut * 0.6})`, transformOrigin: "480px 900px", position: "absolute", inset: 0 }}><BigQ x={CX} y={900} at={0} size={260} /></div>}
      <FieldRing x={CX} y={900} r={250} at={18} speed={3} />
      {c.f >= ac && <Prop name="lg_ac_motor" x={CX} y={900} w={330} scale={Math.min(1, ease(c.f, ac, ac + 8) * 1.1)} />}
      <Tag text="AC induction motor" x={150} y={1290} at={ac + 4} size={60} />
      <Sfx name="whoosh" at={18} vol={0.25} rate={0.8} /><Sfx name="ding" at={ac} vol={0.3} />
    </>
  );
};

// ── lines 33–34: his studies did not go smoothly → money, health and personal problems: he never finished university ──
const NoDegree: ShotC = ({ c }) => {
  const money = c.w(34, "ငွေကြေး"), health = c.w(34, "ကျန်းမာရေး"), uni = c.w(34, "တက္ကသိုလ်"), no = c.w(34, "မပြီးမြောက်");
  const shrink = ease(c.f, money, money + 30);
  return (
    <>
      <Bg src={S.graz} dur={c.dur} from={1.06} to={1.12} filter="brightness(0.6) saturate(0.6)" />
      <Puppet rig="ntStudent" x={270} y={FEET} h={800} mood={c.f > health ? "sad" : "worried"} look={0.6} seed={4} />
      {c.f >= money && <Prop name="lg_money_bag" x={700} y={720} w={260 * (1 - shrink * 0.55)} />}
      {c.f >= money && <Mark ok={false} x={700} y={720} at={money + 20} size={110} />}
      {c.f >= uni && <Prop name="lg_exam_paper" x={700} y={1180} w={300} rot={4} scale={Math.min(1, ease(c.f, uni, uni + 8) * 1.1)} />}
      <Stamp text="NO DEGREE" x={680} y={1200} at={no} size={78} rot={-10} />
      {c.f < money && <Bulb x={700} y={760} w={140} on={flickOut(c.f, c.w(33, "မဟုတ်"), 30)} />}
      <Sfx name="coin" at={money + 4} vol={0.25} rate={0.7} /><Sfx name="cough" at={health} vol={0.25} /><Sfx name="paper" at={uni} vol={0.3} />
      {coinSfx(money + 6, 20, 3)}
    </>
  );
};

// ── line 35 (5.3 s): he later worked in electrical jobs in Budapest and Paris ──
const Travels: ShotC = ({ c }) => {
  const b = c.w(35, "Budapest"), p = c.w(35, "Paris");
  return (
    <>
      <Backdrop src={S.budapest} dur={c.dur} />
      <EuroMap x={60} y={470} w={840} h={1040} view={[-2, 42, 24, 52]} fills={{ "348": "#FCD34D", "250": "#93C5FD" }}
        pins={[{ lon: GRAZ[0], lat: GRAZ[1], at: 0, label: "Graz", dx: -60, dy: 30 }, { lon: BUDA[0], lat: BUDA[1], at: b + 10, label: "Budapest", dx: -120, dy: -84 }, { lon: PARIS[0], lat: PARIS[1], at: p + 14, label: "Paris", dx: -60, dy: 30 }]}
        routes={[{ from: GRAZ, to: BUDA, at: b - 6, d: 18 }, { from: BUDA, to: PARIS, at: p - 4, d: 22 }]} />
      <Sfx name="whoosh" at={b - 6} vol={0.25} rate={0.8} /><Sfx name="pop" at={b + 10} vol={0.3} /><Sfx name="whoosh" at={p - 4} vol={0.25} rate={0.8} /><Sfx name="pop" at={p + 14} vol={0.3} />
    </>
  );
};

// ── lines 36–37: 1882, walking in a Budapest park he got the idea of a rotating magnetic field (he wrote) → it became a base of his AC motor ──
const ParkIdea: ShotC = ({ c }) => {
  const l37 = c.at(37), walk0 = c.w(36, "ပန်းခြံ"), idea = c.w(36, "လျှပ်စစ်သံလိုက်"), got = c.w(36, "ရရှိခဲ့");
  const wk = walkX(c.f, walk0, idea, 120, 330);
  const drop = ease(c.f, l37 + 10, l37 + 40);
  const ac = c.w(37, "AC");
  return (
    <>
      <Bg src={S.budapest} dur={c.dur} from={1.0} to={1.1} ox="50% 60%" filter={`brightness(${0.85 + 0.15 * ease(c.f, idea, idea + 20)})`} />
      <Tag text="Budapest, 1882" x={80} y={480} at={c.w(36, "၁၈၈၂")} />
      <Puppet rig="ntStudent" x={wk.x} y={FEET} h={820} walk={wk.walk} look={c.f > idea ? 0.7 : 0} mood={c.f > idea ? "raised" : "calm"}
        armR={mixPose(POSE.down, POSE.point, ease(c.f, idea + 6, idea + 16))} seed={4} />
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${drop * 320}px) scale(${1 - drop * 0.35})`, transformOrigin: "700px 760px" }}>
        <FieldRing x={700} y={760} r={170} at={idea} speed={5} />
      </div>
      {c.f >= l37 && <Prop name="lg_ac_motor" x={700} y={1080} w={260} scale={Math.min(1, ease(c.f, l37, l37 + 8) * 1.1)} />}
      <Bulb x={830} y={560} w={110} on={lightUp(c.f, got)} />
      <Hedge text="Tesla later wrote" x={80} y={600} at={c.w(36, "သူကိုယ်တိုင်")} />
      <Tag text="AC motor" x={560} y={1260} at={ac} size={56} />
      <Steps f0={walk0} f1={idea} />
      <Sfx name="whoosh" at={idea} vol={0.3} rate={1.2} /><Sfx name="ding" at={got} vol={0.3} /><Sfx name="click" at={l37 + 40} vol={0.3} />
    </>
  );
};

// ── line 38 (6 s): but he had neither the money nor the chance yet to build his ideas (empty bag, closed doors) ──
const NoChance: ShotC = ({ c }) => {
  const m = c.w(38, "ငွေကြေးနဲ့"), ch = c.w(38, "အခွင့်အရေး");
  return (
    <>
      <Bg src={S.budapest} dur={c.dur} from={1.05} to={1.1} filter="brightness(0.55) saturate(0.6)" />
      <Puppet rig="ntStudent" x={260} y={FEET} h={800} mood="worried" look={0.6} armL={POSE.shrug} armR={POSE.shrug} seed={4} />
      {c.f >= m && <Prop name="lg_money_bag" x={690} y={720} w={180} scale={Math.min(1, ease(c.f, m, m + 8) * 1.1)} />}
      <Mark ok={false} x={690} y={720} at={m + 8} size={100} />
      {c.f >= ch && <Prop name="lg_door" x={620} y={1200} w={170} />}
      {c.f >= ch + 6 && <Prop name="lg_door" x={810} y={1200} w={170} />}
      <Sfx name="coin" at={m} vol={0.2} rate={0.6} /><Sfx name="thud" at={ch} vol={0.35} /><Sfx name="thud" at={ch + 6} vol={0.35} />
    </>
  );
};

// ── line 39 (2.9 s): at last he decided to go to America (Paris → New York across the Atlantic) ──
const ToAmerica: ShotC = ({ c }) => {
  const a = c.w(39, "အမေရိကန်");
  return (
    <>
      <Backdrop src={S.harbor} dur={c.dur} />
      <EuroMap x={60} y={470} w={840} h={1040} view={[-80, 30, 10, 58]} fills={{ "840": "#93C5FD", "250": "#FCD34D" }}
        pins={[{ lon: PARIS[0], lat: PARIS[1], at: 0 }, { lon: NYC[0], lat: NYC[1], at: a + 40, label: "New York", dx: -60, dy: 30 }]}
        routes={[{ from: PARIS, to: NYC, at: a - 6, d: 50 }]} mover="lg_steamship" />
      <Sfx name="whoosh" at={a - 6} vol={0.3} rate={0.6} />
    </>
  );
};

export const CH3: ShotRow[] = [
  [25, 25, Tinker],
  [26, 27, Drills],
  [28, 28, Graz],
  [29, 29, WeakMachine],
  [30, 31, Question],
  [32, 32, Motor],
  [33, 34, NoDegree],
  [35, 35, Travels],
  [36, 37, ParkIdea],
  [38, 38, NoChance],
  [39, 39, ToAmerica],
];
