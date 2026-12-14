import React from "react";
import { interpolate } from "remotion";
import { POSE, Puppet, mixPose, walkX } from "../_kit/Puppet";
import { Backdrop, Bg, NUNITO, Prop, Sfx, Steps, ease } from "../_kit/Stage";
import { CX, Mark, PersonIcon, closeY } from "../_kit/Widgets";
import { Glass } from "../_kit/Boards";
import { S, ShotC, ShotRow } from "./shared";
import { Bolt, Bubble, Bulb, Flash, GlobeRings, Haze, Spark, Tag, TimeArrow, lightUp } from "./kit";

/**
 * Chapter 7 · Power without wires (lines 106–115): a bigger dream: electricity sent far without wires, a world system for
 * wireless communication and energy; Colorado Springs 1899, the Tesla coil's huge sparks; energy and messages without wires;
 * ahead of his time; an idea needs money, technology, engineers and investors' trust; he decides on his biggest project.
 */

const FEET = 1520;

// ── lines 106–108: after AC's success a bigger dream (bubble) → send power far without wires (wires fade off the pylon) → a world system for wireless communication and energy (globe) ──
const BiggerDream: ShotC = ({ c }) => {
  const l107 = c.at(107), l108 = c.at(108), dream = c.w(106, "အိပ်မက်"), wires = c.w(107, "မလိုအပ်ဘဲ"), world = c.w(108, "ကမ္ဘာတစ်ဝန်းက");
  const h = 1200;
  if (c.f < l107) {
    return (
      <>
        <Bg src={S.lab} dur={l107} from={1.15} to={1.2} filter="blur(4px) brightness(0.7)" />
        <Puppet rig="nt" x={340} y={closeY("nt", h, 760)} h={h} look={0.7} mood="raised" seed={1} />
        <Bubble x={670} y={700} w={440} h={360} at={dream} tail={[480, 900]}>
          <Bolt x1={70} y1={250} x2={200} y2={180} at={dream + 8} d={40} seed={3} w={6} color="#2563EB" />
          <Bulb x={300} y={200} w={110} on={lightUp(c.f, dream + 10)} />
        </Bubble>
        <Sfx name="pop" at={dream} vol={0.3} /><Sfx name="ding" at={dream + 10} vol={0.25} />
      </>
    );
  }
  if (c.f < l108) {
    const fade = ease(c.f, c.w(107, "ကြိုးတွေ"), wires + 14);
    return (
      <>
        <Backdrop start={l107} src={S.city} dur={l108 - l107} />
        <Prop name="lg_power_pylon" x={260} y={960} w={360} />
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 1 - fade }}>
          <path d="M260,780 Q560,900 900,820" fill="none" stroke="#1A1726" strokeWidth={8} />
          <path d="M260,840 Q560,960 900,880" fill="none" stroke="#1A1726" strokeWidth={8} />
        </svg>
        {fade > 0.6 && [0, 1, 2].map((k) => <Bolt key={k} x1={300} y1={800} x2={880} y2={820 + k * 30} at={wires + 10 + k * 14} d={10} seed={k + 2} w={6} color="#93C5FD" />)}
        <Bulb x={800} y={1150} w={130} on={lightUp(c.f, c.w(107, "အဝေးကြီး"))} />
        <Sfx name="swish" at={c.w(107, "ကြိုးတွေ")} vol={0.3} /><Sfx name="snap" at={wires + 10} vol={0.3} rate={1.4} /><Sfx name="ding" at={c.w(107, "အဝေးကြီး")} vol={0.25} />
      </>
    );
  }
  return (
    <>
      <Backdrop start={l108} src={S.lab} dur={c.dur - l108} tint="rgba(20,30,70,0.7)" />
      <GlobeRings x={CX} y={980} r={260} at={world} />
      <Sfx name="whoosh" at={world} vol={0.3} rate={0.7} /><Sfx name="ding" at={c.w(108, "စနစ်တစ်ခု")} vol={0.25} />
    </>
  );
};

// ── line 109 (7.3 s): in 1899 he went to Colorado Springs for huge electrical experiments ──
const Colorado: ShotC = ({ c }) => {
  const wk = walkX(c.f, 20, 120, 820, 600);
  return (
    <>
      <Bg src={S.colorado} dur={c.dur} from={1.0} to={1.1} ox="30% 50%" />
      <Tag text="Colorado Springs, 1899" x={70} y={480} at={c.w(109, "Colorado")} size={58} />
      <Puppet rig="nt" x={wk.x} y={FEET} h={640} walk={wk.walk} flip seed={1} />
      <Bolt x1={290} y1={330} x2={180} y2={140} at={c.w(109, "စမ်းသပ်မှု")} d={10} seed={2} w={7} />
      <Steps f0={20} f1={120} /><Sfx name="snap" at={c.w(109, "စမ်းသပ်မှု")} vol={0.35} rate={1.2} />
    </>
  );
};

// ── line 110 (6.3 s): there his Tesla coil threw out huge electric sparks and streaks of light (Tesla small in a chair below) ──
const Coil: ShotC = ({ c }) => {
  const coil = c.w(110, "Coil"), sp = c.w(110, "မီးပွား");
  const zaps = Array.from({ length: 9 }, (_, k) => sp - 20 + k * 9);
  const ends: [number, number][] = [[140, 520], [880, 600], [200, 900], [860, 980], [520, 440], [100, 700], [900, 760], [300, 560], [760, 480]];
  return (
    <>
      <Bg src={S.colorado} dur={c.dur} from={1.2} to={1.25} ox="30% 70%" filter="brightness(0.25) saturate(0.6)" />
      <Haze color="rgba(147,197,253,0.35)" o={ease(c.f, sp - 20, sp)} />
      <Prop name="lg_tesla_coil" x={520} y={1080} w={330} />
      {zaps.map((a, k) => <Bolt key={k} x1={520} y1={760} x2={ends[k][0]} y2={ends[k][1]} at={a} d={10} seed={k + 1} w={9} color="#C7D2FE" />)}
      <Flash at={[sp - 20, sp + 7, sp + 34]} max={0.45} />
      <Puppet rig="nt" x={220} y={1560} h={460} look={0.8} mood="raised" seed={1} />
      <Tag text="Tesla coil" x={600} y={1400} at={coil} size={56} />
      {zaps.map((a, k) => <Sfx key={k} name="snap" at={a} vol={0.3} rate={0.8 + (k % 3) * 0.25} />)}
    </>
  );
};

// ── line 111 (6.5 s): he tested ways to send energy and information without wires (waves carry a bulb and a letter) ──
const Waves: ShotC = ({ c }) => {
  const en = c.w(111, "လျှပ်စစ်စွမ်းအင်"), info = c.w(111, "သတင်းအချက်အလက်");
  const bx = interpolate(c.f, [en, en + 70], [330, 820], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const lx = interpolate(c.f, [info, info + 70], [330, 820], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Bg src={S.colorado} dur={c.dur} from={1.0} to={1.05} filter="brightness(0.5)" />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[0, 1, 2, 3].map((k) => {
          const t = ((c.f / 30) + k / 4) % 1;
          return <circle key={k} cx={290} cy={330} r={80 + t * 700} fill="none" stroke="#93C5FD" strokeWidth={8} opacity={(1 - t) * 0.8} />;
        })}
      </svg>
      {c.f >= en && <Bulb x={bx} y={700 - Math.sin((bx - 330) / 80) * 40} w={110} on={1} />}
      {c.f >= info && <Prop name="lg_letter" x={lx} y={1000 - Math.sin((lx - 330) / 80) * 40} w={170} />}
      <Sfx name="whoosh" at={en} vol={0.3} /><Sfx name="whoosh" at={info} vol={0.3} rate={1.2} />
    </>
  );
};

// ── line 112 (4.8 s): his ideas went beyond the engineering of his time (far ahead on the timeline) ──
const Ahead: ShotC = ({ c }) => {
  const go = c.w(112, "ကျော်လွန်");
  const tx = interpolate(c.f, [c.w(112, "Tesla"), go + 20], [300, 800], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Backdrop src={S.lab} dur={c.dur} />
      <TimeArrow y={1250} at={4} />
      {[160, 240, 320].map((x, k) => <PersonIcon key={k} x={x} y={1150} size={80} fill="#9CA3AF" />)}
      <Puppet rig="nt" x={tx} y={closeY("nt", 560, 680)} h={560} mouth="smile" seed={1} />
      <Spark x={tx + 140} y={700} at={go + 20} />
      <Sfx name="whoosh" at={go} vol={0.3} /><Sfx name="ding" at={go + 20} vol={0.25} />
    </>
  );
};

/** padlock that opens (rotate the shackle look by swapping to lg_padlock opened = the picture already shows an open lock) */
const Lock: React.FC<{ x: number; y: number; at: number; open: number; label: string; f: number }> = ({ x, y, at: a, open, label, f }) => {
  if (f < a) return null;
  return (
    <>
      <div style={{ position: "absolute", left: x - 70, top: y - 110, width: 140, height: 220, filter: open < 1 ? "grayscale(1) brightness(0.7)" : undefined, transform: `scale(${Math.min(1, ease(f, a, a + 8) * 1.1)})` }}>
        <Prop name="lg_padlock" x={70} y={110} w={140} />
      </div>
      <div style={{ position: "absolute", left: x - 140, width: 280, top: y + 120, textAlign: "center", fontFamily: NUNITO, fontWeight: 900, fontSize: 40, color: "#fff" }}>{label}</div>
    </>
  );
};

// ── lines 113–115: an idea is not enough for a world project → it needs money, technology, engineering teams and investors' trust → he decides to start his biggest project yet (draws a tower) ──
const Needs: ShotC = ({ c }) => {
  const l114 = c.at(114), l115 = c.at(115), trust = c.w(114, "ယုံကြည်မှု");
  const items: [string, string][] = [["ငွေကြေး", "money"], ["နည်းပညာ", "technology"], ["အင်ဂျင်နီယာ", "engineers"], ["ရင်းနှီး", "investors"]];
  if (c.f < l115) {
    return (
      <>
        <Backdrop src={S.lab} dur={l115} />
        <Glass x={70} y={470} w={830} h={1060} at={0} />
        <Bulb x={CX} y={680} w={150} on={lightUp(c.f, c.w(113, "စိတ်ကူးတစ်ခု"))} />
        {c.f < l114 && <Mark ok={false} x={680} y={640} at={c.w(113, "မလုံလောက်")} size={110} />}
        {items.map(([w, label], k) => {
          const a = c.w(114, w);
          return <Lock key={k} x={200 + (k % 2) * 560 - (k % 2) * 0} y={1000 + Math.floor(k / 2) * 300} at={a} open={c.f >= trust ? 1 : 0} label={label} f={c.f} />;
        })}
        {items.map(([w], k) => <Sfx key={k} name="pop" at={c.w(114, w)} vol={0.3} />)}
        <Sfx name="ding" at={c.w(113, "စိတ်ကူးတစ်ခု")} vol={0.25} /><Sfx name="thud" at={c.w(113, "မလုံလောက်")} vol={0.3} /><Sfx name="lock" at={trust} vol={0.4} />
      </>
    );
  }
  // draws a tall tower (lattice + dome) line by line
  const t = ease(c.f, l115 + 6, c.dur - 10);
  const seg = (k: number, n: number) => Math.max(0, Math.min(1, t * n - k));
  const lines: string[] = [];
  for (let i = 0; i < 6; i++) lines.push(`M${400 - i * 6},${1400 - i * 130} L${560 + i * 6},${1400 - (i + 1) * 130}`, `M${560 + i * 6},${1400 - i * 130} L${400 - i * 6},${1400 - (i + 1) * 130}`);
  return (
    <>
      <Backdrop start={l115} src={S.warden} dur={c.dur - l115} tint="rgba(20,30,60,0.7)" />
      <Glass x={190} y={500} w={580} h={1000} at={l115} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M380,1420 L460,620 M580,1420 L500,620" stroke="#93C5FD" strokeWidth={8} strokeDasharray={820} strokeDashoffset={820 * (1 - seg(0, 3))} fill="none" />
        {lines.map((d, k) => <path key={k} d={d} stroke="#93C5FD" strokeWidth={5} fill="none" strokeDasharray={200} strokeDashoffset={200 * (1 - seg(k / 12 * 1.0 + 1, 3))} />)}
        <path d="M400,620 Q480,480 560,620 Z" stroke="#93C5FD" strokeWidth={8} fill="rgba(147,197,253,0.15)" strokeDasharray={400} strokeDashoffset={400 * (1 - seg(2, 3))} />
      </svg>
      <Puppet rig="nt" x={790} y={FEET} h={560} armL={mixPose(POSE.down, POSE.point, ease(c.f, l115, l115 + 10))} look={-0.8} seed={1} flip />
      <Sfx name="pen" at={l115 + 6} vol={0.3} /><Sfx name="pen" at={l115 + 30} vol={0.3} /><Sfx name="pen" at={l115 + 60} vol={0.3} /><Sfx name="ding" at={c.w(115, "ဆုံးဖြတ်")} vol={0.25} />
    </>
  );
};

export const CH8: ShotRow[] = [
  [106, 108, BiggerDream],
  [109, 109, Colorado],
  [110, 110, Coil],
  [111, 111, Waves],
  [112, 112, Ahead],
  [113, 115, Needs],
];
