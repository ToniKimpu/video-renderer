import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { POSE, Puppet, mixPose } from "../_kit/Puppet";
import { Backdrop, Bg, NUNITO, Prop, Speech, Sfx, ease, pop } from "../_kit/Stage";
import { CX, rnd } from "../_kit/Widgets";
import { Glass } from "../_kit/Boards";
import { S, ShotC, ShotRow } from "./shared";
import { Band, BandLine, Bulb, FieldRing, Spark, Tag, WindowLights, flickOut, held, lightUp } from "./kit";

/**
 * Chapter 5 · Digging ditches (lines 76–84): his own company (Tesla Electric Light), an invention is not a business,
 * fights with investors, he loses control, he digs ditches for a living (split with today's lit city), he keeps sketching,
 * new investors who believe in AC.
 */

const FEET = 1520;

/** a shop sign board */
const Sign: React.FC<{ x: number; y: number; at: number; text: string; f: number; fall?: number }> = ({ x, y, at: a, text, f, fall }) => {
  if (f < a) return null;
  const t = fall !== undefined ? ease(f, fall, fall + 16) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y + t * 700, transform: `translate(-50%,-50%) rotate(${t * 40}deg) scale(${pop(f, a, 9)})`, opacity: 1 - ease(f, (fall ?? 1e9) + 10, (fall ?? 1e9) + 18),
      padding: "18px 40px", background: "#1F2937", border: "8px solid #E8B54A", borderRadius: 16, boxShadow: "10px 12px 0 rgba(0,0,0,0.45)",
      fontFamily: NUNITO, fontWeight: 900, fontSize: 52, color: "#FDE68A", whiteSpace: "nowrap", letterSpacing: 2 }}>{text}</div>
  );
};

// ── lines 76–77: after leaving Edison he tried to start his own business (sign) → but making an invention and turning it into a business are two different things (bulb ≠ money) ──
const OwnCompany: ShotC = ({ c }) => {
  const l77 = c.at(77), own = c.w(76, "ကိုယ်ပိုင်လုပ်ငန်း");
  if (c.f < l77) {
    return (
      <>
        <Bg src={S.lab} dur={l77} from={1.0} to={1.06} />
        <Puppet rig="nt" x={CX} y={FEET} h={820} armR={mixPose(POSE.down, POSE.point, ease(c.f, own, own + 10))} armL={POSE.hip} look={0.3} mouth="smile" seed={1} />
        <Sign x={CX} y={560} at={own} text="TESLA ELECTRIC LIGHT" f={c.f} />
        <Sfx name="thud" at={own} vol={0.3} /><Sfx name="ding" at={own + 6} vol={0.25} />
      </>
    );
  }
  const inv = c.w(77, "တီထွင်မှုတစ်ခုကို"), biz = c.w(77, "စီးပွားရေး"), ne = c.w(77, "မတူညီ");
  return (
    <>
      <Backdrop start={l77} src={S.lab} dur={c.dur - l77} />
      <Glass x={70} y={560} w={830} h={760} at={l77} />
      {c.f >= inv && <Bulb x={260} y={940} w={170} on={lightUp(c.f, inv)} />}
      {c.f >= biz && <Prop name="lg_money_bag" x={700} y={930} w={220} scale={Math.min(1, ease(c.f, biz, biz + 8) * 1.1)} />}
      {c.f >= ne && <div style={{ position: "absolute", left: CX, top: 930, transform: `translate(-50%,-50%) scale(${pop(c.f, ne, 8)})`, fontFamily: NUNITO, fontWeight: 900, fontSize: 200, color: "#F87171", WebkitTextStroke: "8px #1A1726", paintOrder: "stroke fill" }}>≠</div>}
      <Sfx name="ding" at={inv} vol={0.25} /><Sfx name="cash" at={biz} vol={0.3} /><Sfx name="stamp" at={ne} vol={0.35} />
    </>
  );
};

// ── lines 78–79: he started an electric lighting business, but fell out with the investors → things went very bad; he could no longer control the company he built (name plate falls) ──
const Investors: ShotC = ({ c }) => {
  const l79 = c.at(79), inv = c.w(78, "ရင်းနှီး"), fight = c.w(78, "သဘောထားကွဲလွဲ");
  if (c.f < l79) {
    const angry = c.f > fight;
    return (
      <>
        <Bg src={S.office} dur={l79} from={1.0} to={1.05} />
        <Puppet rig="nt" x={480} y={FEET} h={760} look={angry ? -0.3 : 0} mood={angry ? "worried" : "calm"} seed={1} />
        {c.f >= inv && <Puppet rig="banker" x={170} y={FEET} h={720} talk={angry} mood={angry ? "angry" : "calm"} armR={angry ? POSE.point : POSE.down} look={0.8} seed={3} />}
        {c.f >= inv + 8 && <Puppet rig="broker" x={800} y={FEET} h={700} talk={angry} mood={angry ? "angry" : "calm"} armL={angry ? POSE.point : POSE.down} look={-0.8} seed={5} />}
        <Speech text="!" x={190} y={640} at={fight} until={fight + 40} size={70} />
        <Speech text="!!" x={790} y={660} at={fight + 12} until={fight + 52} size={70} />
        <Sfx name="pop" at={inv} vol={0.25} /><Sfx name="pop" at={inv + 8} vol={0.25} /><Sfx name="thud" at={fight} vol={0.35} /><Sfx name="thud" at={fight + 12} vol={0.35} />
      </>
    );
  }
  const lose = c.w(79, "ထိန်းချုပ်");
  return (
    <>
      <Backdrop start={l79} src={S.office} dur={c.dur - l79} />
      <Prop name="lg_door" x={CX} y={1040} w={380} />
      <Sign x={CX} y={760} at={l79} text="N. TESLA" f={c.f} fall={lose} />
      <Bulb x={790} y={560} w={110} on={flickOut(c.f, c.w(79, "ဆိုးရွား"), 40)} />
      <Sfx name="whoosh" at={lose} vol={0.25} /><Sfx name="thud" at={lose + 16} vol={0.45} />
    </>
  );
};

/** the worker puppet digging with a shovel (dig rhythm) */
const Digger: React.FC<{ f: number; x: number; y: number; h: number; on?: boolean; dirt?: boolean }> = ({ f, x, y, h, on = true, dirt = true }) => {
  const ph = on ? (Math.sin(f / 5) + 1) / 2 : 0.5;
  const arm = mixPose({ x: 1.2, y: 1.5 }, { x: 0.9, y: 0.6 }, ph);
  return (
    <>
      <Puppet rig="ntWorker" x={x} y={y} h={h} armR={arm} armL={{ x: arm.x - 0.4, y: arm.y - 0.2 }} mood="sad" look={0.5} seed={5}
        holdR={held("lg_shovel", 150, 3.48, -35 + ph * 30, 0.5, 0.25)} />
      {dirt && on && ph > 0.8 && [0, 1, 2, 3].map((k) => (
        <div key={k} style={{ position: "absolute", left: x + 160 + k * 26 + rnd(k + Math.floor(f / 10)) * 30, top: y - 160 - k * 18 - rnd(k * 3 + Math.floor(f / 10)) * 40,
          width: 18, height: 18, borderRadius: "50%", background: "#6B4423", border: "3px solid #1A1726" }} />
      ))}
    </>
  );
};
const digSfx = (a: number, b: number) => <>{Array.from({ length: Math.max(0, Math.floor((b - a) / 31)) }, (_, k) => <Sfx key={k} name="thud" at={a + k * 31 + 22} vol={0.25} rate={1.2} />)}</>;

// ── line 80 (6 s): it got so bad that Tesla once had to dig ditches in the streets ──
const Ditch: ShotC = ({ c }) => {
  const dig = c.w(80, "မြောင်းတူး");
  return (
    <>
      <Bg src={S.ditch} dur={c.dur} from={1.0} to={1.08} ox="40% 70%" />
      <Digger f={c.f} x={420} y={FEET} h={820} on={c.f >= dig - 20} />
      <Tag text="New York" x={80} y={480} at={8} />
      {digSfx(dig - 20, c.dur)}
    </>
  );
};

// ── lines 81–82: think about it → the man who would one day change the world's electric system once dug ditches for a living (split: today's lit city / the ditch) ──
const ThinkAboutIt: ShotC = ({ c }) => {
  const world = c.w(82, "ကမ္ဘာ့");
  const split = interpolate(c.f, [world - 6, world + 10], [1920, 960], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Band top={0} bottom={split}>
        <Bg src={S.ditch} dur={c.dur} from={1.1} to={1.14} ox="40% 70%" filter="brightness(0.8)" />
        <Digger f={c.f} x={420} y={split < 1920 ? 1060 : FEET} h={split < 1920 ? 640 : 820} />
      </Band>
      {split < 1920 && (
        <Band top={split} bottom={1920}>
          <AbsoluteFill style={{ transform: `translateY(${split - 600}px)` }}>
            <Bg src={S.city} dur={c.dur} from={1.0} to={1.0} />
            <WindowLights box={[60, 600, 1020, 1400]} n={50} at={world} d={50} seed={11} />
          </AbsoluteFill>
        </Band>
      )}
      {split < 1920 && <BandLine y={split} />}
      <Sfx name="whoosh" at={world - 6} vol={0.3} rate={0.7} />
      {digSfx(0, c.dur)}
    </>
  );
};

// ── lines 83–84: but he never gave up his ideas (sketching between loads) → in the end he found investors who believed in him and went on with AC ──
const NeverGaveUp: ShotC = ({ c }) => {
  const l84 = c.at(84), idea = c.w(83, "စိတ်ကူး");
  if (c.f < l84) {
    return (
      <>
        <Bg src={S.ditch} dur={l84} from={1.04} to={1.1} ox="40% 70%" filter="brightness(0.85)" />
        <Prop name="lg_shovel" x={720} y={1300} w={110} rot={18} />
        <Puppet rig="ntWorker" x={400} y={FEET} h={820} armR={POSE.desk} armL={POSE.forward} look={0.2} mood="raised" seed={5}
          holdR={held("lg_exam_paper", 260, 1.46, 6)} />
        <FieldRing x={680} y={760} r={110} at={idea} speed={4} />
        <Spark x={680} y={760} at={idea + 10} size={70} />
        <Sfx name="pen" at={idea - 10} vol={0.3} /><Sfx name="pen" at={idea + 4} vol={0.3} /><Sfx name="whoosh" at={idea} vol={0.2} rate={1.2} />
      </>
    );
  }
  const shake = c.w(84, "ရင်းနှီး"), ac = c.w(84, "AC");
  return (
    <>
      <Bg start={l84} src={S.office} dur={c.dur - l84} from={1.0} to={1.06} />
      <Puppet rig="nt" x={250} y={FEET} h={780} armR={mixPose(POSE.down, POSE.forward, ease(c.f, shake, shake + 10))} look={0.7} mouth="smile" seed={1} />
      <Puppet rig="banker" x={740} y={FEET} h={740} armL={mixPose(POSE.down, POSE.forward, ease(c.f, shake, shake + 10))} look={-0.7} mouth="smile" seed={3} />
      {c.f >= shake + 10 && <Prop name="lg_handshake" x={CX} y={1080} w={300} />}
      {c.f >= ac && <Prop name="lg_ac_motor" x={CX} y={680} w={200} scale={Math.min(1, ease(c.f, ac, ac + 8) * 1.1)} />}
      <Tag text="AC" x={600} y={560} at={ac + 4} size={60} />
      <Sfx name="swish" at={shake + 10} vol={0.3} /><Sfx name="ding" at={ac} vol={0.3} />
    </>
  );
};

export const CH6: ShotRow[] = [
  [76, 77, OwnCompany],
  [78, 79, Investors],
  [80, 80, Ditch],
  [81, 82, ThinkAboutIt],
  [83, 84, NeverGaveUp],
];
