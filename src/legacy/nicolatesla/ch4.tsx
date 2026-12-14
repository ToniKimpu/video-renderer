import React from "react";
import { interpolate } from "remotion";
import { POSE, Puppet, mixPose } from "../_kit/Puppet";
import { Backdrop, Bg, Prop, Sfx, ease } from "../_kit/Stage";
import { CX, Flashes, Mark, Stamp, closeY, flashSfx } from "../_kit/Widgets";
import { Glass } from "../_kit/Boards";
import { S, ShotC, ShotRow } from "./shared";
import { Bubble, Bulb, Coins, Hedge, Spark, Tag, flickOut, held, lightUp } from "./kit";

/**
 * Chapter 3 · America (lines 40–55): June 1884, aged 27, New York; little money, big plans; the Batchelor letter
 * ("people say" it praised him), the door it opened; Edison, famous and admired; Tesla respected him (school ✗, experiments ✓✓✓);
 * hired; he thought his dreams could start → but it did not last.
 */

const FEET = 1520;

// ── lines 40–41: June 1884 → the steamship comes in → Tesla, 27, arrives in New York ──
const Arrive: ShotC = ({ c }) => {
  const l41 = c.at(41);
  const sx = interpolate(c.f, [0, l41 + 20], [-380, 250], { extrapolateRight: "clamp" });
  const rock = Math.sin(c.f / 12) * 2;
  return (
    <>
      <Bg src={S.harbor} dur={c.dur} from={1.0} to={1.07} ox="40% 60%" />
      <div style={{ position: "absolute", inset: 0, transform: `rotate(${rock}deg)`, transformOrigin: `${sx}px 1150px` }}>
        <Prop name="lg_steamship" x={sx} y={1080} w={520} />
      </div>
      <Tag text="June 1884" x={80} y={480} at={c.w(40, "၁၈၈၄")} size={70} />
      {c.f >= l41 && <Puppet rig="ntStudent" x={700} y={FEET + 20} h={760} look={-0.5} armR={mixPose(POSE.down, POSE.wave, ease(c.f, l41 + 30, l41 + 42))} seed={4} />}
      <Tag text="27" x={590} y={620} at={c.w(41, "၂၇")} size={80} />
      <Tag text="New York" x={80} y={600} at={c.w(41, "New")} />
      <Sfx name="bigbell" at={6} vol={0.2} rate={0.7} /><Sfx name="splash" at={20} vol={0.15} />
    </>
  );
};

// ── line 42 (10 s): he brought little money (cash ✗) → a few coins, his skill and experience → big plans for the future ──
const LittleMoney: ShotC = ({ c }) => {
  const no = c.w(42, "မပါလာ"), few = c.w(42, "ငွေအနည်းငယ်"), skill = c.w(42, "ပညာရပ်"), plans = c.w(42, "အနာဂတ်");
  return (
    <>
      <Backdrop src={S.harbor} dur={c.dur} />
      {c.f < few && <Prop name="lg_cash_stack" x={CX} y={980} w={420} scale={Math.min(1, ease(c.f, 4, 12) * 1.1)} />}
      {c.f < few && <Mark ok={false} x={CX} y={980} at={no} size={220} />}
      {c.f >= few && (
        <>
          <Prop name="lg_hand" x={330} y={1200} w={380} rot={-6} />
          <Coins x={340} y={1150} n={3} at={few + 4} d={12} r={30} />
        </>
      )}
      {c.f >= skill && <Prop name="lg_nt_book" x={720} y={1240} w={230} scale={Math.min(1, ease(c.f, skill, skill + 8) * 1.1)} />}
      <Bubble x={560} y={720} w={520} h={340} at={plans} tail={[420, 1000]}>
        <Bulb x={150} y={190} w={110} on={lightUp(c.f, plans + 10)} />
        <div style={{ position: "absolute", left: 230, top: 60 }}><Prop name="lg_ac_motor" x={120} y={130} w={200} /></div>
      </Bubble>
      <Sfx name="cash" at={4} vol={0.25} /><Sfx name="thud" at={no} vol={0.3} /><Sfx name="coin" at={few + 6} vol={0.3} /><Sfx name="coin" at={few + 12} vol={0.25} />
      <Sfx name="paper" at={skill} vol={0.3} /><Sfx name="pop" at={plans} vol={0.3} /><Sfx name="ding" at={plans + 10} vol={0.25} />
    </>
  );
};

// ── lines 43–46: a very important letter in his hand → written by his old boss Charles Batchelor to Thomas Edison →
//    people say it praised Tesla highly → it became an important door to his American life ──
const Letter: ShotC = ({ c }) => {
  const l44 = c.at(44), l45 = c.at(45), l46 = c.at(46), door = c.w(46, "တံခါး");
  if (c.f < l44) {
    const h = 1250, lift = ease(c.f, c.w(43, "စာတစ်စောင်") - 10, c.w(43, "စာတစ်စောင်"));
    return (
      <>
        <Bg src={S.harbor} dur={l44} from={1.2} to={1.25} filter="blur(5px) brightness(0.8)" />
        <Puppet rig="ntStudent" x={420} y={closeY("ntStudent", h, 560)} h={h} armR={mixPose(POSE.down, POSE.forward, lift)} look={0.6} seed={4}
          holdR={lift > 0.3 ? held("lg_letter", 360, 0.85, -8) : undefined} />
        <Spark x={760} y={1150} at={c.w(43, "စာတစ်စောင်") + 4} />
        <Sfx name="paper" at={c.w(43, "စာတစ်စောင်") - 6} vol={0.4} />
      </>
    );
  }
  if (c.f < l46) {
    const write = c.f < l45 ? Math.sin(c.f / 3) * 0.15 : 0;
    return (
      <>
        <Bg start={l44} src={S.office} dur={l46 - l44} from={1.0} to={1.05} />
        <Puppet rig="batchelor" x={360} y={FEET} h={760} armR={{ x: 1.0 + write, y: 1.2 }} look={0.6} seed={7} />
        <Prop name="lg_letter" x={700} y={1180} w={300} rot={-6} />
        <Tag text="Charles Batchelor" x={80} y={480} at={c.w(44, "Charles")} />
        <Tag text="to Thomas Edison" x={420} y={600} at={c.w(44, "Thomas")} size={54} />
        <Hedge text="people say" x={80} y={1440} at={l45} />
        {c.f >= c.w(45, "ချီးကျူး") && [0, 1, 2].map((k) => <Spark key={k} x={600 + k * 110} y={1020 - (k % 2) * 60} at={c.w(45, "ချီးကျူး") + k * 6} size={60} />)}
        <Sfx name="pen" at={l44 + 6} vol={0.3} /><Sfx name="pen" at={l44 + 20} vol={0.3} /><Sfx name="ding" at={c.w(45, "ချီးကျူး")} vol={0.25} />
      </>
    );
  }
  const open = ease(c.f, door, door + 18);
  return (
    <>
      <Backdrop start={l46} src={S.works} dur={c.dur - l46} />
      <div style={{ position: "absolute", left: CX - 170, top: 640, width: 340, height: 640, background: "radial-gradient(ellipse, #FFF4CF, #FDE68A 50%, #F59E0B)", opacity: open, boxShadow: `0 0 ${120 * open}px rgba(253,230,138,0.8)` }} />
      {c.f < door - 6 && <Prop name="lg_letter" x={CX} y={960} w={320} scale={1 - ease(c.f, door - 20, door - 6) * 0.6} />}
      {c.f >= door - 8 && (
        <div style={{ position: "absolute", left: CX - 170, top: 640, width: 340, height: 640, transformOrigin: "0% 50%", transform: `perspective(1200px) rotateY(${-75 * open}deg)` }}>
          <Prop name="lg_door" x={170} y={320} w={340} />
        </div>
      )}
      <Sfx name="whoosh" at={door - 8} vol={0.3} /><Sfx name="lock" at={door} vol={0.35} /><Sfx name="ding" at={door + 14} vol={0.25} />
    </>
  );
};

// ── lines 47–48: Edison was already very famous → he built electric lighting and power stations as a business and won wide respect ──
const Edison: ShotC = ({ c }) => {
  const lite = c.w(48, "လျှပ်စစ်မီး"), resp = c.w(48, "လူအများ");
  return (
    <>
      <Bg src={S.works} dur={c.dur} from={1.0} to={1.08} ox="50% 60%" />
      <Puppet rig="edison" x={CX} y={FEET} h={840} armL={POSE.hip} armR={POSE.hip} mouth="smile" seed={8} />
      <Tag text="Thomas Edison" x={90} y={480} at={c.w(47, "Thomas")} size={66} />
      <Bulb x={170} y={880} w={110} on={lightUp(c.f, lite)} />
      <Bulb x={800} y={880} w={110} on={lightUp(c.f, lite + 8)} />
      {c.f >= resp && <Prop name="lg_newspaper" x={180} y={1300} w={250} rot={-10} scale={Math.min(1, ease(c.f, resp, resp + 8) * 1.1)} />}
      {c.f >= resp + 10 && <Prop name="lg_newspaper" x={790} y={1260} w={240} rot={8} scale={Math.min(1, ease(c.f, resp + 10, resp + 18) * 1.1)} />}
      <Flashes at={[resp + 4, resp + 16, resp + 30, resp + 44]} area={[80, 1150, 880, 1500]} />
      {flashSfx([resp + 4, resp + 16, resp + 30, resp + 44])}
      <Sfx name="pop" at={c.w(47, "Thomas")} vol={0.3} /><Sfx name="ding" at={lite} vol={0.25} /><Sfx name="ding" at={lite + 8} vol={0.2} />
    </>
  );
};

// ── lines 49–52: meeting Edison was a huge chance → Tesla did not see him as an enemy; he admired him →
//    Edison had little schooling (✗) but experiments, persistence (✓✓✓) made him world-famous ──
const Admire: ShotC = ({ c }) => {
  const l52 = c.at(52);
  if (c.f < l52) {
    const chance = c.w(49, "အခွင့်အရေး"), resp = c.w(51, "လေးစား");
    return (
      <>
        <Bg src={S.works} dur={l52} from={1.04} to={1.1} />
        <Puppet rig="ntStudent" x={260} y={FEET} h={720} look={0.9} mood="raised" seed={4} />
        <Puppet rig="edison" x={690} y={FEET} h={860} look={-0.6} seed={8} />
        {[0, 1, 2].map((k) => <Spark key={k} x={180 + k * 90} y={720 - (k % 2) * 40} at={chance + k * 6} size={56} />)}
        {c.f >= resp && <svg width={120} height={110} viewBox="0 0 120 110" style={{ position: "absolute", left: 210, top: 640, transform: `scale(${Math.min(1, ease(c.f, resp, resp + 8) * 1.15)})` }}>
          <path d="M60,104 C10,64 0,40 14,20 C28,2 52,8 60,28 C68,8 92,2 106,20 C120,40 110,64 60,104 Z" fill="#F43F5E" stroke="#1A1726" strokeWidth={7} />
        </svg>}
        <Sfx name="ding" at={chance} vol={0.25} /><Sfx name="pop" at={resp} vol={0.3} />
      </>
    );
  }
  const sch = c.w(52, "တက္ကသိုလ်"), t1 = c.w(52, "လက်တွေ့"), t2 = c.w(52, "မဆုတ်"), t3 = c.w(52, "ကမ္ဘာကျော်");
  return (
    <>
      <Backdrop start={l52} src={S.works} dur={c.dur - l52} />
      <Glass x={70} y={470} w={830} h={1060} at={l52}>
        <Puppet rig="edison" x={200} y={closeY("edison", 460, 40)} h={460} seed={8} />
      </Glass>
      {c.f >= sch && <Prop name="lg_exam_paper" x={650} y={700} w={190} rot={6} />}
      <Mark ok={false} x={650} y={700} at={sch + 8} size={140} />
      {[t1, t2, t3].map((a, k) => (
        <React.Fragment key={k}>
          {c.f >= a && <Bulb x={230 + k * 250} y={1180} w={120} on={lightUp(c.f, a)} />}
          <Mark ok x={230 + k * 250} y={1380} at={a + 6} size={110} />
        </React.Fragment>
      ))}
      <Sfx name="thud" at={sch + 8} vol={0.3} />
      {[t1, t2, t3].map((a, k) => <Sfx key={k} name="ding" at={a + 6} vol={0.25} rate={1 + k * 0.1} />)}
    </>
  );
};

// ── line 53 (6.9 s): after they met, Edison saw Tesla's engineering skill and hired him ──
const Hired: ShotC = ({ c }) => {
  const met = c.w(53, "တွေ့ဆုံပြီး"), hire = c.w(53, "အလုပ်ခန့်");
  return (
    <>
      <Backdrop src={S.works} dur={c.dur} />
      <Prop name="lg_handshake" x={CX} y={1000} w={680} scale={Math.min(1, ease(c.f, met, met + 10) * 1.08)} />
      <Stamp text="HIRED" x={CX + 40} y={1320} at={hire} size={120} rot={-8} />
      <Sfx name="swish" at={met} vol={0.3} />
    </>
  );
};

// ── lines 54–55: Tesla thought the time to build his dreams had come (bulb in his dream) → but it did not last (flicker) ──
const Dreams: ShotC = ({ c }) => {
  const dream = c.w(54, "အိပ်မက်"), out = c.w(55, "ကြာရှည်");
  const on = c.f < out ? lightUp(c.f, dream + 6) : flickOut(c.f, out, 30);
  return (
    <>
      <Bg src={S.works} dur={c.dur} from={1.0} to={1.06} filter={`brightness(${0.75 + 0.25 * on})`} />
      <Puppet rig="ntStudent" x={330} y={FEET} h={820} look={0.6} mood={c.f > out ? "worried" : "raised"} seed={4} />
      <Bubble x={690} y={760} w={420} h={340} at={dream} tail={[460, 980]}>
        <Bulb x={210} y={190} w={140} on={on} />
      </Bubble>
      <Sfx name="pop" at={dream} vol={0.3} /><Sfx name="ding" at={dream + 6} vol={0.25} /><Sfx name="click" at={out} vol={0.3} /><Sfx name="click" at={out + 8} vol={0.25} />
    </>
  );
};

export const CH4: ShotRow[] = [
  [40, 41, Arrive],
  [42, 42, LittleMoney],
  [43, 46, Letter],
  [47, 48, Edison],
  [49, 52, Admire],
  [53, 53, Hired],
  [54, 55, Dreams],
];
