import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { POSE, Puppet, mixPose } from "../_kit/Puppet";
import { Backdrop, Bg, NUNITO, Prop, Sfx, ease } from "../_kit/Stage";
import { CX, Vignette, closeY } from "../_kit/Widgets";
import { Glass } from "../_kit/Boards";
import { S, ShotC, ShotRow } from "./shared";
import { Band, BandLine, Bolt, Bubble, Bulb, Gear, HangBulb, Haze, HotelWin, Spark, Tag, TornFile, WindowLights, flickOut, held, lightUp } from "./kit";

/**
 * Intro (lines 1–7): the lit world today → one small hotel room in New York, 1943 → rivals, partners, money →
 * the dream that never came true → his name → what this story will show.
 * Device: the one lit window of the Hotel New Yorker (comes back in ch10 and at the very end).
 */

// bg_nt_ny_1943: the hotel window we follow (screen px at Bg scale 1)
export const WIN = { x: 560, y: 760 };

/** small electric train crossing the frame (right → left) */
const Train: React.FC<{ f: number; a: number; d: number; y: number }> = ({ f, a, d, y }) => {
  if (f < a) return null;
  const x = interpolate(f, [a, a + d], [1150, -900], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", gap: 10 }}>
      {[0, 1, 2, 3].map((k) => (
        <div key={k} style={{ width: k === 0 ? 230 : 200, height: 96, background: k === 0 ? "#E8B54A" : "#C9D3E6", border: "6px solid #1A1726",
          borderRadius: k === 0 ? "60px 14px 14px 14px" : 14, position: "relative", boxShadow: "0 0 40px rgba(255,214,120,0.45)" }}>
          {[0, 1, 2].map((w) => <div key={w} style={{ position: "absolute", left: 24 + w * 56, top: 18, width: 38, height: 30, background: "#FFE08A", border: "4px solid #1A1726", borderRadius: 6 }} />)}
        </div>
      ))}
    </div>
  );
};

// ── line 1 (10.7 s): homes light up → factories turn → trains run → cities everywhere run on electricity ──
const LitWorld: ShotC = ({ c }) => {
  const lights = c.w(1, "လျှပ်စစ်မီးတွေ"), fac = c.w(1, "စက်ရုံတွေ"), tr = c.w(1, "ရထားတွေ"), city = c.w(1, "မြို့ကြီးတွေ");
  const pyl = ease(c.f, city, city + 14);
  return (
    <>
      <Bg src={S.city} dur={c.dur} from={1.12} to={1.0} ox="50% 40%" filter={`brightness(${0.55 + 0.45 * ease(c.f, lights, lights + 30)})`} />
      <WindowLights box={[60, 520, 1020, 1500]} n={70} at={lights - 10} d={60} />
      {c.f >= fac && (
        <>
          <Prop name="lg_factory" x={250} y={1240} w={300 * Math.min(1, ease(c.f, fac, fac + 8) * 1.1)} />
          <Gear x={370} y={1120} r={46} speed={5} color="#E8B54A" />
          <Gear x={430} y={1180} r={30} speed={-7} />
        </>
      )}
      <Train f={c.f} a={tr} d={70} y={1430} />
      {pyl > 0 && (
        <>
          <Prop name="lg_power_pylon" x={150} y={900} w={300} opacity={pyl} />
          <Prop name="lg_power_pylon" x={800} y={900} w={300} opacity={pyl} />
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            <path d="M150,760 Q475,860 800,760" fill="none" stroke="#FDE68A" strokeWidth={6} opacity={pyl} style={{ filter: "drop-shadow(0 0 10px #FDE68A)" }}
              strokeDasharray={700} strokeDashoffset={700 * (1 - pyl)} />
          </svg>
        </>
      )}
      <Sfx name="whoosh_soft" at={0} vol={0.25} />
      {Array.from({ length: 6 }, (_, k) => <Sfx key={k} name="click" at={lights + k * 8} vol={0.18} rate={1.2 + k * 0.05} />)}
      <Sfx name="pop" at={fac} vol={0.3} /><Sfx name="whoosh" at={tr} vol={0.3} rate={0.8} /><Sfx name="ding" at={city} vol={0.2} />
    </>
  );
};

// ── line 2 (12.1 s): but the man who laid a foundation of this system → New York 1943, one lit window → the small hotel room, alone ──
const OneWindow: ShotC = ({ c }) => {
  const man = c.w(2, "လူတစ်ယောက်ဟာ"), room = c.w(2, "ဟိုတယ်အခန်း");
  if (c.f < room) {
    const z = interpolate(c.f, [0, room], [1.0, 1.45], { extrapolateRight: "clamp" });
    return (
      <>
        <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: `${WIN.x}px ${WIN.y}px` }}>
          <Bg src={S.ny43} dur={room} from={1} to={1} />
          <WindowLights box={[40, 500, 1040, 1700]} n={40} at={0} d={1} seed={9} />
          <HotelWin x={WIN.x} y={WIN.y} on={0.4 + 0.6 * ease(c.f, man, man + 10)} ring={ease(c.f, man + 8, man + 26)} />
        </AbsoluteFill>
        <Vignette strength={0.55} />
        <Tag text="New York, 1943" x={90} y={1420} at={c.w(2, "ဒီနေ့")} />
        <Sfx name="whoosh_soft" at={0} vol={0.25} /><Sfx name="ding" at={man + 8} vol={0.25} />
      </>
    );
  }
  return (
    <>
      <Bg start={room} src={S.room} dur={c.dur - room} from={1.0} to={1.08} ox="50% 30%" filter="brightness(0.8)" />
      <HangBulb x={520} y={0} len={190} w={110} on={0.9 + 0.1 * Math.sin(c.f / 7)} />
      <Haze color="rgba(255,214,140,0.18)" />
      <Tag text="Hotel New Yorker" x={90} y={1420} at={room + 6} />
      <Sfx name="click" at={room} vol={0.3} />
    </>
  );
};

// ── line 3 (9.1 s): he changed the world (city) … but could not build a full, successful life (old Tesla alone, split screen) ──
const TwoSides: ShotC = ({ c }) => {
  const but = c.w(3, "ဒါပေမဲ့");
  const split = interpolate(c.f, [but, but + 16], [1920, 960], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const h = 1100, top = split + 80;
  return (
    <>
      <Band top={0} bottom={split}>
        <Bg src={S.city} dur={c.dur} from={1.0} to={1.06} ox="50% 30%" />
        <WindowLights box={[60, 460, 1020, 950]} n={45} at={0} d={1} seed={5} />
      </Band>
      {split < 1920 && (
        <Band top={split} bottom={1920}>
          <AbsoluteFill style={{ transform: `translateY(${split - 260}px)` }}>
            <Bg src={S.room} dur={c.dur} from={1.0} to={1.0} filter="brightness(0.62) saturate(0.7)" />
          </AbsoluteFill>
          <Puppet rig="ntOld" x={CX} y={closeY("ntOld", h, top)} h={h} mood="sad" look={0.6} seed={2} />
        </Band>
      )}
      {split < 1920 && <BandLine y={split} />}
      <Sfx name="whoosh" at={but} vol={0.3} rate={0.7} />
    </>
  );
};

/** small bust portrait card (Glass) with a name and role */
const PersonCard: React.FC<{ y: number; at: number; rig: "edison" | "westinghouse" | "morgan"; name: string; role: string; color: string; f: number }> = ({ y, at: a, rig, name, role, color, f }) => {
  if (f < a) return null;
  const h = rig === "morgan" ? 560 : 520;
  return (
    <Glass x={70} y={y} w={830} h={320} at={a}>
      <Puppet rig={rig} x={190} y={closeY(rig, h, 26)} h={h} seed={rig.length} mouth="flat" />
      <div style={{ position: "absolute", left: 380, top: 46, width: 420, fontFamily: NUNITO, fontWeight: 900, fontSize: 50, color: "#fff", lineHeight: 1.1 }}>{name}</div>
      <div style={{ position: "absolute", left: 380, top: 196, padding: "6px 30px", borderRadius: 40, background: color, color: "#1A1726", fontFamily: NUNITO, fontWeight: 900, fontSize: 48 }}>{role}</div>
    </Glass>
  );
};

// ── line 4 (11.3 s): rivals with Edison, partner of Westinghouse, money from J.P. Morgan ──
const ThreeMen: ShotC = ({ c }) => {
  const e = c.w(4, "Thomas"), w = c.w(4, "George"), m = c.w(4, "J.P.");
  return (
    <>
      <Backdrop src={S.works} dur={c.dur} />
      <PersonCard f={c.f} y={460} at={e} rig="edison" name="Thomas Edison" role="rival" color="#F87171" />
      <PersonCard f={c.f} y={810} at={w} rig="westinghouse" name="George Westinghouse" role="partner" color="#4ADE80" />
      <PersonCard f={c.f} y={1160} at={m} rig="morgan" name="J.P. Morgan" role="money" color="#FDE68A" />
      <Sfx name="whoosh_soft" at={0} vol={0.2} />
      <Sfx name="pop" at={e} vol={0.35} /><Sfx name="pop" at={w} vol={0.35} /><Sfx name="cash" at={m} vol={0.3} />
    </>
  );
};

// ── line 5 (5.7 s): his biggest dreams never came true: the tower dream bubble cracks, the bulb flickers out ──
const DreamCracks: ShotC = ({ c }) => {
  const never = c.w(5, "ဘယ်တော့မှ"), crack = c.w(5, "မပေါ်လာ");
  const h = 1150;
  return (
    <>
      <Backdrop src={S.warden} dur={c.dur} tint="rgba(30,30,70,0.55)" />
      <Puppet rig="nt" x={300} y={closeY("nt", h, 980)} h={h} look={0.7} mood={c.f > crack ? "sad" : "calm"} seed={1} />
      <Bubble x={620} y={740} w={520} h={420} at={4} tail={[420, 1000]} crack={crack}>
        <div style={{ position: "absolute", left: 90, top: 60, width: 340, height: 300, borderRadius: 30, overflow: "hidden" }}>
          <Bg src={S.warden} dur={c.dur} from={1.6} to={1.7} ox="30% 30%" />
        </div>
      </Bubble>
      <Bolt x1={560} y1={640} x2={720} y2={560} at={10} d={10} seed={2} w={6} />
      <Bolt x1={560} y1={640} x2={420} y2={600} at={28} d={10} seed={5} w={6} />
      <Bulb x={780} y={1380} w={150} on={flickOut(c.f, never, 40)} />
      <Sfx name="pop" at={4} vol={0.3} /><Sfx name="snap" at={10} vol={0.3} rate={1.4} /><Sfx name="snap" at={crack} vol={0.5} rate={0.7} /><Sfx name="thud" at={crack + 6} vol={0.3} />
    </>
  );
};

// ── line 6 (2.6 s): his name was Nikola Tesla ──
const Name: ShotC = ({ c }) => {
  const h = 1250, top = 520;
  const turn = ease(c.f, 0, 14);
  return (
    <>
      <Bg src={S.lab} dur={c.dur} from={1.15} to={1.2} filter="blur(4px) brightness(0.7)" />
      <Haze />
      <Puppet rig="nt" x={CX} y={closeY("nt", h, top)} h={h} look={1 - turn} armR={mixPose(POSE.down, POSE.hip, turn)} seed={3} />
      <Tag text="Nikola Tesla" x={250} y={1400} at={c.w(6, "Nikola")} size={84} />
      <Spark x={780} y={600} at={c.w(6, "Tesla")} />
      <Sfx name="ding" at={c.w(6, "Nikola")} vol={0.3} />
    </>
  );
};

// ── line 7 (13.4 s): his wins (Chicago lit) → the childhood events (boy, horse) → chances he gave up (torn paper) → money trouble (ditch) → how the dream broke (tower) ──
const Montage: ShotC = ({ c }) => {
  const kid = c.w(7, "သူ့ကို"), gave = c.w(7, "စွန့်လွှတ်"), money = c.w(7, "ငွေကြေးအခက်အခဲ"), last = c.w(7, "နောက်ဆုံးမှာ"), broke = c.w(7, "ဘယ်လိုပျက်စီး");
  if (c.f < kid) {
    return (
      <>
        <Bg src={S.chicago} dur={kid} from={1.0} to={1.08} />
        <Bulb x={760} y={1300} w={170} on={lightUp(c.f, 20)} />
        <Sfx name="cheer" at={10} vol={0.25} /><Sfx name="ding" at={20} vol={0.25} />
      </>
    );
  }
  if (c.f < gave) {
    const hx = interpolate(c.f, [kid, gave], [900, 560]);
    return (
      <>
        <Bg start={kid} src={S.meadow} dur={gave - kid} from={1.0} to={1.06} filter="brightness(0.85)" />
        <Prop name="lg_horse" x={hx} y={1150} w={260} />
        <Puppet rig="ntBoy" x={300} y={1540} h={620} look={0.8} seed={4} />
        <Sfx name="step" at={kid} vol={0.2} rate={1.6} /><Sfx name="step" at={kid + 6} vol={0.2} rate={1.7} />
      </>
    );
  }
  if (c.f < money) {
    return (
      <>
        <Backdrop start={gave} src={S.office} dur={money - gave} tint="rgba(60,40,20,0.55)" />
        <TornFile x={CX} y={1000} w={420} at={gave + 8} />
        <Sfx name="paper" at={gave + 8} vol={0.45} rate={0.8} />
      </>
    );
  }
  if (c.f < last) {
    return (
      <>
        <Bg start={money} src={S.ditch} dur={last - money} from={1.0} to={1.06} />
        <Puppet rig="ntWorker" x={420} y={1500} h={760} armL={mixPose(POSE.forward, POSE.desk, (Math.sin(c.f / 4) + 1) / 2)} armR={mixPose(POSE.forward, POSE.desk, (Math.sin(c.f / 4) + 1) / 2)} mood="sad" seed={5}
          holdR={held("lg_shovel", 150, 3.48, -25 + Math.sin(c.f / 4) * 10, 0.5, 0.3)} />
        <Sfx name="thud" at={money + 6} vol={0.3} /><Sfx name="thud" at={money + 18} vol={0.3} />
      </>
    );
  }
  return (
    <>
      <Bg start={last} src={S.warden} dur={c.dur - last} from={1.0} to={1.08} filter="brightness(0.5) saturate(0.6)" />
      <Bulb x={375} y={330} w={110} on={flickOut(c.f, broke, 40)} />
      <Sfx name="whoosh" at={last} vol={0.25} rate={0.6} />
    </>
  );
};

export const CH1: ShotRow[] = [
  [1, 1, LitWorld],
  [2, 2, OneWindow],
  [3, 3, TwoSides],
  [4, 4, ThreeMen],
  [5, 5, DreamCracks],
  [6, 6, Name],
  [7, 7, Montage],
];
