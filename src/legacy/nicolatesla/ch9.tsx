import React from "react";
import { interpolate } from "remotion";
import { POSE, Puppet, mixPose } from "../_kit/Puppet";
import { Backdrop, Bg, Prop, Sfx, ease } from "../_kit/Stage";
import { CX, CountTicks, Rain, Stamp, closeY } from "../_kit/Widgets";
import { S, ShotC, ShotRow } from "./shared";
import { BigQ, Bolt, Bubble, Bulb, EuroMap, GlobeRings, Spark, Tag, flickOut, lightUp, tween } from "./kit";

/**
 * Chapter 8 · Wardenclyffe (lines 116–127): 1901, Long Island, the Wardenclyffe Tower; J.P. Morgan's money; Morgan wanted
 * wireless messages, Tesla wanted wireless power for the whole world; costs climb; Marconi's success; the money stops;
 * the tower never works as planned; one of his biggest dreams ends.
 */

const FEET = 1520;
const DOME = { x: 380, y: 330 };

/** scaffolding-like hammer sparks around the tower */
const Building: React.FC<{ f: number; a: number }> = ({ f, a }) => (
  <>
    {[0, 1, 2, 3, 4, 5].map((k) => <Spark key={k} x={300 + (k % 3) * 70} y={500 + Math.floor(k / 2) * 150} at={a + k * 22} size={50} />)}
  </>
);

// ── lines 116–117: 1901 → on Long Island, New York, Tesla began building a huge structure: Wardenclyffe Tower ──
const Tower: ShotC = ({ c }) => {
  const wt = c.w(117, "Wardenclyffe"), build = c.w(117, "စတင်တည်ဆောက်");
  return (
    <>
      <Bg src={S.warden} dur={c.dur} from={1.12} to={1.0} ox="35% 30%" />
      <Tag text="1901" x={80} y={480} at={c.w(116, "၁၉၀၁")} size={90} />
      <Tag text="Long Island, New York" x={80} y={620} at={c.w(117, "Long")} size={54} />
      <Tag text="Wardenclyffe Tower" x={460} y={1100} at={wt} size={52} />
      <Puppet rig="nt" x={720} y={FEET} h={600} look={-0.8} armR={mixPose(POSE.down, POSE.point, ease(c.f, wt, wt + 10))} flip seed={1} />
      <Building f={c.f} a={build} />
      {Array.from({ length: 6 }, (_, k) => <Sfx key={k} name="thud" at={build + k * 22} vol={0.2} rate={1.6} />)}
      <Sfx name="pop" at={wt} vol={0.3} />
    </>
  );
};

// ── lines 118–119: money from J.P. Morgan, one of America's most powerful financiers (bag slides to Tesla) → Morgan at first wanted the business of wireless messages ──
const Morgan: ShotC = ({ c }) => {
  const l119 = c.at(119), jp = c.w(118, "J.P."), money = c.w(118, "ငွေကြေးထောက်ပံ့မှု"), msg = c.w(119, "ကြိုးမဲ့");
  const bx = interpolate(c.f, [money, money + 20], [700, 360], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Bg src={S.office} dur={c.dur} from={1.0} to={1.06} />
      <Puppet rig="morgan" x={720} y={FEET} h={880} armL={mixPose(POSE.down, POSE.forward, ease(c.f, money - 8, money + 4))} look={-0.6} seed={11} />
      <Puppet rig="nt" x={230} y={FEET} h={780} look={0.7} mouth={c.f > money + 20 ? "smile" : undefined} seed={1} />
      {c.f >= money - 4 && <Prop name="lg_money_bag" x={bx} y={1300} w={200} />}
      <Tag text="J.P. Morgan" x={560} y={540} at={jp} size={60} />
      {c.f >= l119 && (
        <Bubble x={720} y={660} w={340} h={260} at={l119 + 4} tail={[720, 800]}>
          <Prop name="lg_letter" x={170} y={130} w={150} />
          <Bolt x1={40} y1={100} x2={110} y2={70} at={msg} d={30} seed={4} w={5} color="#2563EB" />
        </Bubble>
      )}
      <Sfx name="pop" at={jp} vol={0.3} /><Sfx name="swish" at={money} vol={0.3} /><Sfx name="cash" at={money + 20} vol={0.35} /><Sfx name="pop" at={l119 + 4} vol={0.3} />
    </>
  );
};

// ── lines 120–121: but Tesla's aim was bigger than ordinary wireless messages → a system to send even electric power across the whole world ──
const BiggerAim: ShotC = ({ c }) => {
  const big = c.w(120, "ပိုမိုကြီးမား"), world = c.w(121, "ကမ္ဘာတစ်ဝန်းကို");
  const h = 1150;
  const grow = ease(c.f, big - 20, big + 10);
  return (
    <>
      <Bg src={S.warden} dur={c.dur} from={1.2} to={1.25} filter="blur(5px) brightness(0.6)" />
      <Puppet rig="nt" x={300} y={closeY("nt", h, 900)} h={h} look={0.7} mood="raised" seed={1} />
      <Bubble x={640} y={740} w={360 + grow * 160} h={300 + grow * 140} at={4} tail={[420, 960]}>
        {c.f < world && <Prop name="lg_letter" x={(360 + grow * 160) / 2} y={(300 + grow * 140) / 2} w={130} />}
      </Bubble>
      <GlobeRings x={640} y={740} r={130} at={world} />
      <Sfx name="pop" at={4} vol={0.3} /><Sfx name="whoosh" at={big - 20} vol={0.25} /><Sfx name="ding" at={world} vol={0.3} />
    </>
  );
};

// ── lines 122–123: here came a problem → as his aims grew, the project's costs climbed (counter; Morgan's eyebrows rise) ──
const Costs: ShotC = ({ c }) => {
  const prob = c.w(122, "ပြဿနာ"), cost = c.w(123, "ကုန်ကျစရိတ်");
  const h = 1200;
  return (
    <>
      <Bg src={S.office} dur={c.dur} from={1.15} to={1.2} filter="blur(4px) brightness(0.65)" />
      <Puppet rig="morganSide" x={340} y={closeY("morganSide", h, 760)} h={h} mood={c.f > cost + 20 ? "raised" : "calm"} mouth={c.f > cost + 30 ? "o" : undefined} seed={11} />
      <BigQ x={790} y={620} at={prob} size={180} color="#F87171" />
      {Array.from({ length: Math.floor(tween(c.f, cost, c.dur - 10, 0, 6)) }, (_, k) => <Prop key={k} name="lg_cash_stack" x={760 + (k % 2) * 30} y={1460 - k * 90} w={200} />)}
      <CountTicks at={cost} d={c.dur - cost - 10} every={6} />
      <Sfx name="pop" at={prob} vol={0.3} />
    </>
  );
};

// ── line 124 (5.4 s): meanwhile rivals such as Marconi had success in wireless (signal across the Atlantic) ──
const Marconi: ShotC = ({ c }) => {
  const m = c.w(124, "Marconi"), win = c.w(124, "အောင်မြင်မှု");
  return (
    <>
      <Backdrop src={S.harbor} dur={c.dur} tint="rgba(20,30,60,0.7)" />
      <EuroMap x={60} y={470} w={840} h={900} view={[-72, 36, 6, 60]} fills={{ "826": "#FCD34D", "124": "#93C5FD", "840": "#93C5FD" }}
        pins={[{ lon: -5.25, lat: 50.03, at: m }, { lon: -52.7, lat: 47.56, at: win }]} routes={[{ from: [-5.25, 50.03], to: [-52.7, 47.56], at: m + 10, d: win - m - 10, color: "#60A5FA" }]} />
      <Prop name="lg_radio_mast" x={790} y={1420} w={160} />
      <Tag text="Marconi" x={80} y={1400} at={m} size={64} />
      <Sfx name="pop" at={m} vol={0.3} /><Sfx name="whoosh" at={m + 10} vol={0.3} /><Sfx name="ding" at={win} vol={0.3} />
    </>
  );
};

// ── line 125 (7.6 s): when the investors could no longer see a profit, the money stopped (bag goes back) — NO MORE ──
const NoMore: ShotC = ({ c }) => {
  const see = c.w(125, "မမြင်နိုင်"), money = c.w(125, "ငွေကြေးထောက်ပံ့မှု"), stop = c.w(125, "ရပ်တန့်");
  const bx = interpolate(c.f, [money, money + 20], [360, 700], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Bg src={S.office} dur={c.dur} from={1.0} to={1.05} filter="brightness(0.8)" />
      <Puppet rig="morgan" x={720} y={FEET} h={880} armL={mixPose(POSE.forward, POSE.down, ease(c.f, money + 20, money + 30))} look={-0.4} mood={c.f > see ? "angry" : "calm"} seed={11} />
      <Puppet rig="nt" x={230} y={FEET} h={780} look={0.7} mood={c.f > money ? "worried" : "calm"} seed={1} />
      <Prop name="lg_money_bag" x={bx} y={1300} w={200} />
      <Stamp text="NO MORE" x={CX} y={760} at={stop} size={110} rot={-8} />
      <Sfx name="swish" at={money} vol={0.3} />
    </>
  );
};

// ── lines 126–127: Wardenclyffe never became what Tesla planned (dark tower, the bulb on top flickers out) → his money got worse; one of his biggest dreams ended ──
const DarkTower: ShotC = ({ c }) => {
  const never = c.w(126, "မပေါ်လာ"), l127 = c.at(127), end = c.w(127, "အဆုံးသတ်");
  const on = c.f < never ? lightUp(c.f, 4) : flickOut(c.f, never, 30);
  return (
    <>
      <Bg src={S.warden} dur={c.dur} from={1.0} to={1.1} ox="35% 30%" filter={`brightness(${0.55 - 0.25 * ease(c.f, l127, end)}) saturate(0.5) hue-rotate(190deg)`} />
      <Rain n={70} opacity={0.25} />
      <Bulb x={DOME.x} y={DOME.y + 10} w={100} on={on} />
      {c.f >= l127 && <Puppet rig="nt" x={720} y={FEET} h={640} mood="sad" look={-0.7} flip seed={1} opacity={ease(c.f, l127, l127 + 10)} />}
      <Sfx name="whoosh" at={4} vol={0.25} rate={0.4} /><Sfx name="click" at={never} vol={0.3} /><Sfx name="click" at={never + 10} vol={0.25} /><Sfx name="bigbell" at={end} vol={0.2} rate={0.7} />
    </>
  );
};

export const CH9: ShotRow[] = [
  [116, 117, Tower],
  [118, 119, Morgan],
  [120, 121, BiggerAim],
  [122, 123, Costs],
  [124, 124, Marconi],
  [125, 125, NoMore],
  [126, 127, DarkTower],
];
