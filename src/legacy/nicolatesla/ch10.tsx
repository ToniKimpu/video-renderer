import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { POSE, Puppet, mixPose } from "../_kit/Puppet";
import { Backdrop, Bg, NUNITO, Prop, Sfx, ease, pop } from "../_kit/Stage";
import { CX, Calendar, Vignette, closeY } from "../_kit/Widgets";
import { S, ShotC, ShotRow } from "./shared";
import { Bubble, Coins, HangBulb, HotelWin, Spark, Tag, held } from "./kit";
import { WIN } from "./ch1";

/**
 * Chapter 9 · Forgotten (lines 128–135): he kept inventing, but no big money came; his money slowly ran down; once in the papers,
 * he spent his last years in New York hotels; he drifted from people and loved pigeons; many ideas never got built;
 * 7 January 1943, aged 86, he died in his room at the Hotel New Yorker; a quiet end. Back to the lit window of the intro.
 */

const FEET = 1520;

// ── lines 128–130: after Wardenclyffe he kept on with new inventions, tests and ideas (sketching) → but no big funding any more (coins thin out) → his money slowly got worse (he grows old) ──
const KeptGoing: ShotC = ({ c }) => {
  const l129 = c.at(129), l130 = c.at(130), old = c.w(130, "ဆိုးရွား");
  const coins = c.f < l129 ? 9 : Math.max(1, Math.round(interpolate(c.f, [l129, l130 + 20], [9, 2], { extrapolateRight: "clamp" })));
  const rig = c.f < old ? "nt" : "ntOld";
  const write = Math.sin(c.f / 3) * 0.12;
  return (
    <>
      <Bg src={S.room} dur={c.dur} from={1.04} to={1.1} ox="70% 70%" filter={`brightness(${0.85 - 0.25 * ease(c.f, l129, c.dur)})`} />
      <HangBulb x={520} y={0} len={190} w={100} on={0.9} />
      <Puppet rig={rig} x={430} y={FEET} h={820} armR={{ x: 1.1 + write, y: 1.2 }} look={0.6} mood={c.f > l129 ? "worried" : "raised"} seed={1}
        holdR={held("lg_exam_paper", 240, 1.46, 10)} />
      <Coins x={820} y={1330} n={coins} at={0} d={1} r={26} />
      {[0, 1, 2].map((k) => <Spark key={k} x={640 + k * 60} y={820 - k * 50} at={c.w(128, ["နောက်ထပ်တီထွင်", "စမ်းသပ်မှု", "စိတ်ကူးအသစ်"][k])} size={60} />)}
      <Sfx name="pen" at={c.w(128, "နောက်ထပ်တီထွင်")} vol={0.3} /><Sfx name="pen" at={c.w(128, "စမ်းသပ်မှု")} vol={0.3} /><Sfx name="pen" at={c.w(128, "စိတ်ကူးအသစ်")} vol={0.3} />
      <Sfx name="coin" at={l129 + 10} vol={0.2} rate={0.6} /><Sfx name="coin" at={l129 + 40} vol={0.2} rate={0.55} /><Sfx name="whoosh_soft" at={old} vol={0.25} />
    </>
  );
};

// ── line 131 (8.6 s): once famous in the newspapers (they yellow) → he spent his last years living in New York hotels → back to the lit window ──
const Hotels: ShotC = ({ c }) => {
  const ny = c.w(131, "New"), last = c.w(131, "နောက်ဆုံးနှစ်တွေ");
  if (c.f < ny) {
    const yel = ease(c.f, c.w(131, "ဖော်ပြခံ"), ny);
    return (
      <>
        <Backdrop src={S.chicago} dur={ny} tint="rgba(40,30,20,0.7)" />
        <div style={{ position: "absolute", inset: 0, filter: `sepia(${yel}) brightness(${1 - yel * 0.3})` }}>
          <Prop name="lg_newspaper" x={300} y={900} w={380} rot={-10} />
          <Prop name="lg_newspaper" x={680} y={1020} w={360} rot={8} />
          <Puppet rig="nt" x={CX} y={closeY("nt", 620, 980)} h={620} mouth="smile" seed={1} />
        </div>
        <Sfx name="paper" at={c.w(131, "သတင်းစာ")} vol={0.35} />
      </>
    );
  }
  const z = interpolate(c.f, [ny, c.dur], [1.0, 1.5], { extrapolateRight: "clamp" });
  return (
    <>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: `${WIN.x}px ${WIN.y}px` }}>
        <Bg start={ny} src={S.ny43} dur={c.dur - ny} from={1} to={1} />
        <HotelWin x={WIN.x} y={WIN.y} on={1} ring={ease(c.f, last, last + 20)} />
      </AbsoluteFill>
      <Vignette strength={0.5} />
      <Tag text="New York hotels" x={80} y={1420} at={ny + 6} />
      <Sfx name="whoosh_soft" at={ny} vol={0.25} /><Sfx name="ding" at={last} vol={0.2} />
    </>
  );
};

/** a pigeon that pecks (bobs) on the ground */
const Pigeon: React.FC<{ x: number; y: number; w: number; f: number; k: number; flip?: boolean }> = ({ x, y, w, f, k, flip }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y - w, width: w, transform: `${flip ? "scaleX(-1) " : ""}rotate(${Math.max(0, Math.sin((f + k * 17) / 6)) * 18}deg)`, transformOrigin: "50% 100%" }}>
    <Prop name="lg_pigeon" x={w / 2} y={w / 2} w={w} />
  </div>
);

// ── line 132 (5.7 s): he drew away from people and became known as a man who loved pigeons (one lands on his hand) ──
const Pigeons: ShotC = ({ c }) => {
  const pig = c.w(132, "ခိုတွေ"), love = c.w(132, "ချစ်မြတ်နိုး");
  const fly = ease(c.f, love - 10, love + 20);
  const px = interpolate(fly, [0, 1], [1000, 700]), py = interpolate(fly, [0, 1], [500, 1185]) - Math.sin(fly * Math.PI) * 120;
  return (
    <>
      <Bg src={S.park} dur={c.dur} from={1.0} to={1.06} ox="40% 80%" filter="brightness(0.9) saturate(0.85)" />
      <Puppet rig="ntOld" x={460} y={FEET} h={800} armR={mixPose(POSE.down, POSE.forward, ease(c.f, pig, pig + 12))} look={0.3} mouth="smile" seed={2} />
      {c.f >= pig && [0, 1, 2].map((k) => <Pigeon key={k} x={170 + k * 140} y={1560} w={110} f={c.f} k={k} flip={k === 1} />)}
      {c.f >= love - 10 && <div style={{ position: "absolute", left: px - 65, top: py - 65, width: 130, transform: fly < 1 ? `rotate(${-10 + Math.sin(c.f) * 6}deg)` : undefined }}>
        <Prop name="lg_pigeon" x={65} y={65} w={130} />
      </div>}
      <Sfx name="swish" at={love - 10} vol={0.3} /><Sfx name="pop" at={love + 20} vol={0.25} />
    </>
  );
};

// ── line 133 (6.6 s): many remarkable ideas in his head, but some never became real (thought bubbles rise and pop) ──
const Ideas: ShotC = ({ c }) => {
  const many = c.w(133, "ထူးခြားတဲ့"), never = c.w(133, "မပေါ်ခဲ့");
  const h = 1200;
  const items = ["lg_ac_motor", "lg_tesla_coil", "lg_radio_mast"];
  return (
    <>
      <Bg src={S.room} dur={c.dur} from={1.2} to={1.25} filter="blur(4px) brightness(0.55)" />
      <Puppet rig="ntOld" x={CX} y={closeY("ntOld", h, 860)} h={h} look={0} mood="raised" seed={2} />
      {items.map((it, k) => {
        const a = many + k * 18;
        const y = interpolate(c.f, [a, c.dur], [720, 580], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const x = [220, CX, 760][k];
        return c.f >= a && <Bubble key={k} x={x} y={y} w={230} h={200} at={a} until={never + k * 6}><Prop name={it} x={115} y={100} w={k === 0 ? 120 : 70} /></Bubble>;
      })}
      {items.map((_, k) => <Sfx key={k} name="pop" at={many + k * 18} vol={0.25} />)}
      {items.map((_, k) => <Sfx key={`b${k}`} name="snap" at={never + k * 6} vol={0.25} rate={1.4} />)}
    </>
  );
};

// ── line 134 (9.4 s): 7 January 1943, aged 86, Nikola Tesla died in his room at the Hotel New Yorker (bulb, empty chair, room 3327) ──
const LastNight: ShotC = ({ c }) => {
  const room = c.w(134, "သူ့ရဲ့အခန်း");
  const cal = c.f < c.w(134, "Nikola");
  return (
    <>
      <Bg src={S.room} dur={c.dur} from={1.0} to={1.08} ox="50% 40%" filter={`brightness(${cal ? 0.5 : 0.7})`} />
      <HangBulb x={520} y={0} len={190} w={110} on={0.85 + 0.1 * Math.sin(c.f / 5)} />
      {cal && <AbsoluteFill style={{ background: "rgba(10,8,20,0.45)" }} />}
      {cal && <Calendar x={CX} y={960} month="JAN" day={7} at={c.w(134, "ဇန်နဝါရီ")} />}
      <Tag text="1943" x={360} y={560} at={c.w(134, "၁၉၄၃")} size={80} />
      <Tag text="86" x={680} y={1240} at={c.w(134, "၈၆")} size={80} />
      <Tag text="Hotel New Yorker" x={80} y={1420} at={c.w(134, "New")} size={56} />
      {c.f >= room && <div style={{ position: "absolute", left: 90, top: 640, transform: `scale(${pop(c.f, room, 8)})`, padding: "8px 30px", background: "#C9A227", border: "6px solid #1A1726", borderRadius: 12,
        fontFamily: NUNITO, fontWeight: 900, fontSize: 56, color: "#1A1726", boxShadow: "6px 8px 0 rgba(0,0,0,0.4)" }}>3327</div>}
      <Sfx name="paper" at={c.w(134, "ဇန်နဝါရီ")} vol={0.35} /><Sfx name="pop" at={room} vol={0.3} /><Sfx name="bigbell" at={c.w(134, "ကွယ်လွန်")} vol={0.22} rate={0.7} />
    </>
  );
};

// ── line 135 (8.8 s): a man who believed he could change the world ended his life very quietly (camera pulls back from the window: small room, huge city) ──
const PullBack: ShotC = ({ c }) => {
  const z = interpolate(c.f, [0, c.dur], [2.2, 1.0], { extrapolateRight: "clamp" });
  const quiet = c.w(135, "တိတ်ဆိတ်");
  return (
    <>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: `${WIN.x}px ${WIN.y}px` }}>
        <Bg src={S.ny43} dur={c.dur} from={1} to={1} />
        <HotelWin x={WIN.x} y={WIN.y} on={1} />
      </AbsoluteFill>
      <Vignette strength={0.5 + 0.2 * ease(c.f, quiet, quiet + 40)} />
      <Sfx name="whoosh" at={0} vol={0.2} rate={0.4} />
    </>
  );
};

export const CH10: ShotRow[] = [
  [128, 130, KeptGoing],
  [131, 131, Hotels],
  [132, 132, Pigeons],
  [133, 133, Ideas],
  [134, 134, LastNight],
  [135, 135, PullBack],
];
