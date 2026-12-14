import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { POSE, Puppet, mixPose } from "../_kit/Puppet";
import { Backdrop, Bg, NUNITO, Prop, Sfx, ease } from "../_kit/Stage";
import { CX, Vignette, closeY } from "../_kit/Widgets";
import { Chip, Glass } from "../_kit/Boards";
import { S, ShotC, ShotRow } from "./shared";
import { Bubble, Bulb, FieldRing, GlobeRings, HotelWin, Scale, Spark, Tag, TornFile, WindowLights, flickOut, lightUp } from "./kit";
import { WIN } from "./ch1";

/**
 * Ending (lines 136–148): his story did not end the day he died; AC motor, polyphase system and power transmission still matter;
 * the SI unit of magnetic flux density is named tesla; he did not build every dream nor win as a businessman, but left a legacy;
 * success is not only wealth but impact; he looked ahead of his time; he lived his darkest days alone; the city stays lit while
 * the one hotel window goes dark.
 */

const FEET = 1520;

// ── lines 136–137: his story did not end the day he died → AC motor, polyphase system and power transmission still matter today ──
const LivesOn: ShotC = ({ c }) => {
  const ac = c.w(137, "AC"), poly = c.w(137, "polyphase"), tx = c.w(137, "ပို့လွှတ်ရေး"), today = c.w(137, "ယနေ့ခေတ်");
  return (
    <>
      <Bg src={S.city} dur={c.dur} from={1.12} to={1.0} ox="50% 50%" filter={`brightness(${0.45 + 0.55 * ease(c.f, c.w(136, "အဆုံးသတ်မ"), c.w(136, "အဆုံးသတ်မ") + 30)})`} />
      <WindowLights box={[60, 520, 1020, 1500]} n={70} at={c.w(136, "အဆုံးသတ်မ")} d={60} seed={31} />
      {c.f >= ac && <Prop name="lg_ac_motor" x={250} y={760} w={220} scale={Math.min(1, ease(c.f, ac, ac + 8) * 1.1)} />}
      <Tag text="AC motor" x={120} y={900} at={ac + 4} size={52} />
      {c.f >= poly && <FieldRing x={720} y={760} r={110} at={poly} speed={4} />}
      <Tag text="polyphase system" x={420} y={1000} at={poly + 4} size={52} />
      {c.f >= tx && <Prop name="lg_power_pylon" x={CX} y={1250} w={200} scale={Math.min(1, ease(c.f, tx, tx + 8) * 1.1)} />}
      <Tag text="power over long distances" x={110} y={1420} at={tx + 4} size={50} />
      {c.f >= today && <Spark x={760} y={1150} at={today} />}
      <Sfx name="whoosh_soft" at={0} vol={0.25} /><Sfx name="pop" at={ac} vol={0.3} /><Sfx name="pop" at={poly} vol={0.3} /><Sfx name="pop" at={tx} vol={0.3} /><Sfx name="ding" at={today} vol={0.25} />
    </>
  );
};

// ── line 138 (5.5 s): his name became the SI unit for the strength of a magnetic field: the tesla (T) ──
const Unit: ShotC = ({ c }) => {
  const mag = c.w(138, "သံလိုက်"), si = c.w(138, "SI"), t = c.w(138, "Tesla");
  const lines = ease(c.f, mag, mag + 30);
  return (
    <>
      <Backdrop src={S.lab} dur={c.dur} tint="rgba(20,30,70,0.72)" />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: lines }}>
        {[0, 1, 2, 3, 4].map((k) => (
          <path key={k} d={`M${CX - 80},950 C${CX - 260 - k * 60},${700 - k * 70} ${CX + 260 + k * 60},${700 - k * 70} ${CX + 80},950 C${CX + 260 + k * 60},${1200 + k * 70} ${CX - 260 - k * 60},${1200 + k * 70} ${CX - 80},950`}
            fill="none" stroke="#93C5FD" strokeWidth={4} opacity={0.7 - k * 0.1} strokeDasharray="14 12" strokeDashoffset={-c.f * 2} />
        ))}
      </svg>
      <Glass x={CX - 200} y={750} w={400} h={400} at={si}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: NUNITO, fontWeight: 900, fontSize: 300, color: "#FDE68A", lineHeight: 1 }}>T</div>
      </Glass>
      <Tag text="SI unit" x={130} y={560} at={si} size={56} />
      <Chip text="1 tesla" x={CX} y={1300} at={t} size={70} />
      <Sfx name="whoosh" at={mag} vol={0.25} /><Sfx name="stamp" at={si} vol={0.35} /><Sfx name="ding" at={t} vol={0.3} />
    </>
  );
};

// ── lines 139–141: he could not build all his dreams (bubble cracks) → nor fully succeed in business (ditch, torn paper) → but his ideas, inventions and efforts became a legacy for the next generations ──
const Legacy: ShotC = ({ c }) => {
  const l140 = c.at(140), l141 = c.at(141), leg = c.w(141, "အမွေအနှစ်");
  if (c.f < l140) {
    const h = 1150;
    return (
      <>
        <Backdrop src={S.warden} dur={l140} />
        <Puppet rig="nt" x={300} y={closeY("nt", h, 980)} h={h} look={0.7} seed={1} />
        <Bubble x={640} y={740} w={460} h={380} at={4} tail={[440, 1000]} crack={c.w(139, "မဖော်နိုင်")}>
          <div style={{ position: "absolute", left: 80, top: 60, width: 300, height: 260, borderRadius: 30, overflow: "hidden" }}>
            <Bg src={S.warden} dur={l140} from={1.6} to={1.7} ox="30% 30%" />
          </div>
        </Bubble>
        <Sfx name="pop" at={4} vol={0.25} /><Sfx name="snap" at={c.w(139, "မဖော်နိုင်")} vol={0.45} rate={0.7} />
      </>
    );
  }
  if (c.f < l141) {
    return (
      <>
        <Backdrop start={l140} src={S.ditch} dur={l141 - l140} tint="rgba(40,30,20,0.6)" />
        <Prop name="lg_shovel" x={300} y={1000} w={130} rot={-20} />
        <TornFile x={680} y={1000} w={260} at={l140 + 10} />
        <Sfx name="thud" at={l140 + 2} vol={0.3} /><Sfx name="paper" at={l140 + 10} vol={0.35} />
      </>
    );
  }
  const icons: [string, number, number][] = [["lg_lightbulb", 180, 600], ["lg_ac_motor", 780, 620], ["lg_tesla_coil", 200, 1300], ["lg_power_pylon", 780, 1300]];
  const fly = ease(c.f, l141 + 20, leg);
  return (
    <>
      <Backdrop start={l141} src={S.city} dur={c.dur - l141} tint="rgba(30,25,60,0.55)" />
      <div style={{ position: "absolute", left: CX - 260, top: 960 - 260, width: 520, height: 520, borderRadius: "50%", opacity: fly, background: "radial-gradient(circle, rgba(253,230,138,0.7), transparent 70%)" }} />
      {icons.map(([n, x, y], k) => <Prop key={k} name={n} x={x + (CX - x) * fly * 0.8} y={y + (960 - y) * fly * 0.8} w={150 - fly * 30} rot={(1 - fly) * (k % 2 ? 10 : -10)} />)}
      <Chip text="legacy" x={CX} y={1460} at={leg} size={80} />
      {icons.map((_, k) => <Sfx key={k} name="pop" at={l141 + 4 + k * 8} vol={0.25} />)}
      <Sfx name="whoosh" at={l141 + 20} vol={0.3} /><Sfx name="ding" at={leg} vol={0.35} />
    </>
  );
};

// ── lines 142–143: success can't be measured only by how rich someone was (money on the scale) → but also by how much impact he had on the world, even after death (globe outweighs it) ──
const Weigh: ShotC = ({ c }) => {
  const rich = c.w(142, "ချမ်းသာ"), world = c.w(143, "ကမ္ဘာကြီးအပေါ်");
  const tilt = interpolate(c.f, [rich, rich + 12, world, world + 20], [0, -0.6, -0.6, 0.9], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Backdrop src={S.office} dur={c.dur} />
      <Scale x={CX} y={760} w={600} tilt={tilt}
        left={c.f >= rich ? <div style={{ width: 200, height: 190, position: "relative" }}><Prop name="lg_cash_stack" x={100} y={95} w={200} /></div> : null}
        right={c.f >= world ? <div style={{ width: 230, height: 230, position: "relative" }}><GlobeRings x={115} y={115} r={100} at={world} rings={false} /></div> : null} />
      <Sfx name="cash" at={rich} vol={0.3} /><Sfx name="thud" at={rich + 12} vol={0.3} /><Sfx name="thud" at={world + 20} vol={0.45} rate={0.8} />
    </>
  );
};

// ── lines 144–145: Nikola Tesla looked ahead of his time → he tried to light the whole world with electricity ──
const Ahead: ShotC = ({ c }) => {
  const l145 = c.at(145), lite = c.w(145, "ထွန်းလင်း");
  const h = 1250;
  return (
    <>
      <Bg src={S.city} dur={c.dur} from={1.0} to={1.08} filter={`brightness(${0.55 + 0.45 * ease(c.f, lite, lite + 30)})`} />
      <WindowLights box={[60, 460, 1020, 1500]} n={80} at={l145} d={60} seed={41} />
      <Puppet rig="nt" x={CX} y={closeY("nt", h, 640)} h={h} look={0.8} armR={mixPose(POSE.down, POSE.point, ease(c.f, c.w(144, "ရှေ့ကို"), c.w(144, "ရှေ့ကို") + 12))} seed={1} />
      <Sfx name="whoosh_soft" at={0} vol={0.2} />
      {Array.from({ length: 6 }, (_, k) => <Sfx key={k} name="click" at={l145 + k * 9} vol={0.18} rate={1.2} />)}
    </>
  );
};

// ── lines 146–147: but he lived the darkest times of his life alone → the whole city stays lit, while the one hotel window goes dark; a pigeon flies off ──
const WindowDark: ShotC = ({ c }) => {
  const dark = c.w(147, "အထီးကျန်"), nik = c.w(147, "Nikola");
  const z = interpolate(c.f, [0, c.dur], [1.35, 1.0], { extrapolateRight: "clamp" });
  const off = flickOut(c.f, dark, 24);
  const fly = ease(c.f, dark + 20, nik + 40);
  return (
    <>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: `${WIN.x}px ${WIN.y}px` }}>
        <Bg src={S.ny43} dur={c.dur} from={1} to={1} />
        <WindowLights box={[40, 500, 1040, 1700]} n={60} at={c.w(147, "အလင်းပေး")} d={40} seed={9} />
        <HotelWin x={WIN.x} y={WIN.y} on={off} />
        {c.f >= dark + 20 && <div style={{ position: "absolute", left: WIN.x + 40 + fly * 380, top: WIN.y - 40 - fly * 500, width: 70, transform: `rotate(${-20 + Math.sin(c.f / 2) * 8}deg)` }}>
          <Prop name="lg_pigeon" x={35} y={35} w={70} />
        </div>}
      </AbsoluteFill>
      <Vignette strength={0.55} />
      <Sfx name="click" at={dark} vol={0.3} /><Sfx name="click" at={dark + 10} vol={0.25} /><Sfx name="swish" at={dark + 20} vol={0.25} />
    </>
  );
};

// ── line 148 (2.6 s): this is the story of Nikola Tesla ──
const Final: ShotC = ({ c }) => {
  const h = 1250;
  return (
    <>
      <Bg src={S.lab} dur={c.dur} from={1.15} to={1.2} filter="blur(4px) brightness(0.7)" />
      <Puppet rig="nt" x={CX} y={closeY("nt", h, 520)} h={h} mouth="smile" seed={1} />
      <Bulb x={800} y={660} w={110} on={lightUp(c.f, 4)} />
      <Tag text="Nikola Tesla" x={250} y={1400} at={c.w(148, "Nikola")} size={84} />
      <Sfx name="ding" at={c.w(148, "Nikola")} vol={0.3} />
    </>
  );
};

export const CH11: ShotRow[] = [
  [136, 137, LivesOn],
  [138, 138, Unit],
  [139, 141, Legacy],
  [142, 143, Weigh],
  [144, 145, Ahead],
  [146, 147, WindowDark],
  [148, 148, Final],
];
