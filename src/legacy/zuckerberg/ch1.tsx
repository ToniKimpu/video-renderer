import React from "react";
import { NUNITO, Sfx, pop } from "../_kit/Stage";
import { Stamp } from "../_kit/Widgets";
import { POSE, mixPose, walkX } from "../_kit/Puppet";
import { Back, Banner, BLUE, CYAN, Card, GOLD, Glow, INK, Item, Lab, Man, Profile, RED, Scn, Svg, WHITE, glide, tween } from "./kit";
import { Joiners, Network, PersonCard, UsaMap, WorldMap } from "./devices";
import { FLOOR, P, S, ShotC, ShotRow } from "./shared";

/** sec1 Harvard (lines 20–35): born 1984, computers, Harvard, Facemash, TheFacebook, Saverin, the bigger goal. */

// a laptop screen in code (x,y = screen centre)
const Laptop: React.FC<{ x: number; y: number; w: number; children?: React.ReactNode; dark?: number }> = ({ x, y, w, children, dark = 0 }) => {
  const h = w * 0.62;
  return <>
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, boxSizing: "border-box", borderRadius: 22, background: "#1A1D2E", border: `6px solid ${INK}`, padding: 14, boxShadow: "0 0 70px rgba(63,208,255,0.35), 12px 16px 0 rgba(0,0,0,0.4)" }}>
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 10, overflow: "hidden", background: "#EEF2FA", filter: `brightness(${1 - dark * 0.85})` }}>{children}</div>
    </div>
    <div style={{ position: "absolute", left: x - w * 0.6, top: y + h / 2 - 4, width: w * 1.2, height: w * 0.05, borderRadius: "0 0 30px 30px", background: "#9AA0B8", border: `5px solid ${INK}` }} />
  </>;
};

// 20 — 1984, born in America
const S20: ShotC = ({ c }) => <>
  <Scn src={S.home} dur={c.dur} from={1.0} to={1.1} ox="60% 40%" />
  <Banner title="1984" sub="New York · USA" at={c.w(20, "၁၉၈၄")} icon="👶" x={960} w={560} />
  <Item name="lg_baby_crib" x={1500} y={700} w={300} at={c.w(20, "မွေးဖွား")} />
  <Lab text="Mark Zuckerberg" x={1500} y={480} at={c.w(20, "Mark")} size={50} />
</>;

// 21 — computers and programming since he was small
const S21: ShotC = ({ c }) => {
  const f = c.f;
  return <>
    <Back src={S.home} dur={c.dur} />
    <Item name="lg_old_computer" x={1230} y={540} w={560} at={0} />
    <Svg>{Array.from({ length: 7 }, (_, k) => { const y = 400 + ((k * 34 - f * 2) % 238 + 238) % 238; return <rect key={k} x={1110 + (k % 3) * 20} y={y} width={120 + ((k * 53) % 110)} height={12} rx={6} fill="#4BF08A" opacity={0.85} />; })}</Svg>
    <Man rig="boy" x={560} y={FLOOR} h={420} armR={POSE.forward} armL={POSE.desk} />
    <Lab text="Programming" x={1230} y={150} at={c.w(21, "Programming")} tone="blue" size={58} />
    <Sfx name="type" at={6} vol={0.25} /><Sfx name="type" at={14} vol={0.25} /><Sfx name="type" at={22} vol={0.25} />
  </>;
};

// 22 — he loved building software people could use
const S22: ShotC = ({ c }) => {
  const s = c.w(22, "Software");
  return <>
    <Back src={S.home} dur={c.dur} />
    <Item name="lg_old_computer" x={960} y={540} w={480} at={-20} />
    {[[420, 330, "🏠"], [1500, 330, "🩺"], [420, 720, "👨‍👩‍👦"], [1500, 720, "💬"]].map(([x, y, ic], k) => {
      const a = c.w(22, "အသုံးဝင်") + k * 6, t = glide(c.f, a, a + 14);
      return <div key={k} style={{ position: "absolute", left: 960 + ((x as number) - 960) * t - 60, top: 470 + ((y as number) - 470) * t - 50, width: 120, height: 100, borderRadius: 18, background: "#EEF2FA", border: `5px solid ${INK}`, display: c.f < a ? "none" : "flex", alignItems: "center", justifyContent: "center", fontSize: 54, boxShadow: "6px 8px 0 rgba(0,0,0,0.4)" }}>{ic}</div>;
    })}
    <Man rig="boy" x={240} y={FLOOR} h={380} armR={POSE.wave} armL={POSE.down} />
    <Lab text="Software" x={960} y={140} at={s} tone="blue" size={60} />
  </>;
};

// 23 — Harvard, Computer Science
const S23: ShotC = ({ c }) => {
  const wk = walkX(c.f, 4, 70, 1700, 1300);
  return <>
    <Scn src={S.yard} dur={c.dur} from={1.0} to={1.08} />
    <Man rig="young" x={wk.x} y={FLOOR} h={470} walk={wk.walk} flip armL={POSE.down} armR={POSE.down} />
    <Lab text="Harvard University" x={620} y={150} at={c.w(23, "Harvard")} size={58} />
    <Lab text="Computer Science" x={620} y={270} at={c.w(23, "Computer")} tone="blue" size={50} />
  </>;
};

// 24 — 2003, Facemash
const S24: ShotC = ({ c }) => <>
  <Scn src={S.dorm} dur={c.dur} from={1.02} to={1.1} ox="55% 55%" />
  <Banner title="2003" sub="Harvard" at={c.w(24, "၂၀၀၃")} icon="💻" x={960} w={520} until={c.dur - 16} />
  <Laptop x={1260} y={520} w={560}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 60, background: "#8B1E2B" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 110, textAlign: "center", fontFamily: NUNITO, fontWeight: 900, fontSize: 56, color: "#8B1E2B" }}>Facemash</div>
  </Laptop>
  <Man rig="young" x={520} y={FLOOR} h={480} armR={POSE.forward} armL={POSE.desk} />
  <Lab text="Facemash" x={1260} y={850 - 60} at={c.w(24, "Facemash")} size={50} />
</>;

// 25 — compare two students' photos and pick
const S25: ShotC = ({ c }) => {
  const pick = c.w(25, "ရွေးချယ်"), sc = Math.floor(tween(c.f, pick, pick + 40, 0, 12));
  return <>
    <Back src={S.dorm} dur={c.dur} />
    <Laptop x={1180} y={480} w={900}>
      <PersonCard x={230} y={250} w={210} at={c.w(25, "ဓာတ်ပုံ")} hue={200} />
      <PersonCard x={630} y={250} w={210} at={c.w(25, "ဓာတ်ပုံ") + 6} hue={30} />
      <div style={{ position: "absolute", left: 430, top: 250, transform: `translate(-50%,-50%) scale(${pop(c.f, c.w(25, "ယှဉ်"), 8)})`, fontFamily: NUNITO, fontWeight: 900, fontSize: 70, color: RED, display: c.f < c.w(25, "ယှဉ်") ? "none" : undefined }}>VS</div>
      {c.f >= pick && <div style={{ position: "absolute", left: 160, top: 400, fontFamily: NUNITO, fontWeight: 900, fontSize: 40, color: INK }}>★ {sc}</div>}
      {c.f >= pick && <div style={{ position: "absolute", left: 250 + 20 * Math.sin(c.f / 6), top: 260, fontSize: 60 }}>👆</div>}
    </Laptop>
    {c.f >= pick && <Sfx name="mouse" at={pick} vol={0.5} />}
    <Man rig="young" x={290} y={FLOOR} h={460} armR={POSE.desk} armL={POSE.desk} />
  </>;
};

// 26 — popular, but photos used without permission: trouble
const S26: ShotC = ({ c }) => {
  const ok = c.w(26, "ခွင့်ပြုချက်"), off = c.w(26, "ပြဿနာ");
  return <>
    <Back src={S.dorm} dur={c.dur} />
    <Laptop x={1180} y={470} w={900} dark={glide(c.f, off, off + 12)}>
      {Array.from({ length: 12 }, (_, k) => <PersonCard key={k} x={90 + (k % 6) * 145} y={140 + Math.floor(k / 6) * 210} w={110} at={4 + k * 3} hue={(k * 47) % 360} />)}
    </Laptop>
    <Stamp text="WITHOUT PERMISSION" x={1180} y={480} at={ok} size={72} rot={-8} />
    <Man rig="shock" x={290} y={FLOOR} h={460} armR={POSE.panic} armL={POSE.panic} mouth="o" />
    <Lab text="ခွင့်ပြုချက်မရှိဘဲ" x={1180} y={850 - 60} at={ok + 6} tone="red" size={50} />
  </>;
};

// 27 — he saw a platform that connects people online
const S27: ShotC = ({ c }) => <>
  <Back src={S.dorm} dur={c.dur} tint="rgba(6,8,28,0.8)" />
  <Network x={820} y={140} w={1000} h={640} p={glide(c.f, c.w(27, "ချိတ်ဆက်") - 10, c.dur)} dots={Math.min(1, c.f / 40)} />
  <Man rig="side" x={420} y={FLOOR} h={470} armR={POSE.ear} armL={POSE.hip} />
  <Lab text="ချိတ်ဆက်" x={1320} y={850 - 50} at={c.w(27, "ချိတ်ဆက်")} tone="dark" size={56} />
</>;

// 28 — February 2004, TheFacebook
const S28: ShotC = ({ c }) => {
  const go = c.w(28, "TheFacebook");
  return <>
    <Scn src={S.dorm} dur={c.dur} from={1.04} to={1.1} ox="55% 55%" />
    <Banner title="February 2004" sub="TheFacebook" at={c.w(28, "၂၀၀၄")} icon="💻" x={960} w={640} until={c.dur - 16} />
    <Laptop x={1250} y={520} w={620}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 64, background: "#3B5998", display: c.f < go ? "none" : undefined }}>
        <div style={{ fontFamily: NUNITO, fontWeight: 900, fontSize: 38, color: "#fff", padding: "6px 20px" }}>[ thefacebook ]</div></div>
      {c.f >= go && <div style={{ position: "absolute", left: 0, top: 70, width: 580, height: 290 }}><Joiners x={20} y={10} w={540} h={270} p={tween(c.f, go + 6, c.dur, 0, 1)} color={BLUE} size={30} /></div>}
    </Laptop>
    <Man rig="young" x={520} y={FLOOR} h={480} armR={POSE.forward} armL={POSE.desk} />
  </>;
};

// 29 — first Harvard only, soon other universities
const S29: ShotC = ({ c }) => {
  const o = c.w(29, "တခြား");
  return <>
    <Back src={S.yard} dur={c.dur} />
    <UsaMap x={560} y={180} w={1180} hub="harvard" lit={[["harvard", 4, "Harvard"], ["columbia", o, "Columbia"], ["stanford", o + 10, "Stanford"], ["yale", o + 20, "Yale"], ["princeton", o + 26], ["penn", o + 30], ["chicago", o + 34], ["michigan", o + 38], ["texas", o + 42], ["ucla", o + 46], ["duke", o + 50], ["washington", o + 54]]} />
    <Man rig="young" x={300} y={FLOOR} h={430} armR={POSE.point} armL={POSE.down} />
  </>;
};

// 30 — the relationship with co-founder Eduardo Saverin turns bad
const S30: ShotC = ({ c }) => {
  const cr = c.w(30, "ပြဿနာ");
  return <>
    <Back src={S.yard} dur={c.dur} />
    <Man rig="young" x={520} y={FLOOR} h={480} armR={POSE.down} armL={POSE.hip} />
    <Profile {...P.saverin} x={1380} y={430} w={330} at={c.w(30, "Eduardo")} rot={3} sub="co-founder" />
    <Svg><path d={`M960,80 L930,260 L990,420 L935,590 L985,760 L960,${80 + 760 * glide(c.f, cr, cr + 18)}`} fill="none" stroke={RED} strokeWidth={12} strokeLinejoin="round" pathLength={1} strokeDasharray={`${glide(c.f, cr, cr + 18)} 2`} /></Svg>
    {c.f >= cr && <Sfx name="snap" at={cr} vol={0.45} />}
  </>;
};

// 31 — ownership and shares; settled in court
const S31: ShotC = ({ c }) => {
  const sh = c.w(31, "ရှယ်ယာ"), tug = Math.sin(c.f / 5) * 10 * glide(c.f, sh, sh + 10);
  return <>
    <Scn src={S.lawyers} dur={c.dur} from={1.02} to={1.08} />
    <Card x={1060} y={140} w={600} h={500} at={sh - 4}>
      <svg width={600} height={500} style={{ position: "absolute", left: 0, top: 0 }}>
        <g transform={`translate(300,250) rotate(${tug})`}><circle r={180} fill={BLUE} stroke={INK} strokeWidth={8} /><path d="M0,0 L0,-180 A180,180 0 0,1 155,92 Z" fill={GOLD} stroke={INK} strokeWidth={8} transform={`translate(${tug},0)`} /></g>
      </svg>
    </Card>
    <Lab text="ရှယ်ယာ" x={1360} y={120} at={sh} tone="gold" size={56} />
    <Stamp text="SETTLED" x={1360} y={560} at={c.w(31, "ဖြေရှင်း")} size={110} rot={-10} color="#1E7A46" />
    <Man rig="worried" x={420} y={FLOOR} h={470} armR={POSE.hip} armL={POSE.hip} />
  </>;
};

// 32 — conflict between old friends behind the early success
const S32: ShotC = ({ c }) => {
  const t = glide(c.f, c.w(32, "ပဋိပက္ခ") - 6, c.w(32, "ပဋိပက္ခ") + 20);
  return <>
    <Back src={S.dorm} dur={c.dur} />
    <Joiners x={980} y={60} w={640} h={200} p={tween(c.f, 0, c.dur, 0.3, 1)} size={28} />
    {[-1, 1].map((s) => <div key={s} style={{ position: "absolute", left: 1300 + s * (130 + 120 * t) - 130, top: 330 + 60 * t, width: 260, height: 340, overflow: "hidden", transform: `rotate(${s * (4 + 14 * t)}deg)` }}>
      <div style={{ position: "absolute", left: s < 0 ? 0 : -260, width: 520, height: 340, background: "#F4F7FF", border: `8px solid ${WHITE}`, boxSizing: "border-box", boxShadow: "8px 10px 0 rgba(0,0,0,0.4)" }}>
        <PersonCard x={150} y={180} w={200} hue={210} /><PersonCard x={370} y={180} w={200} hue={30} />
      </div>
    </div>)}
    {t > 0 && <Sfx name="paper" at={c.w(32, "ပဋိပက္ခ") - 6} vol={0.5} />}
    <Man rig="worried" x={460} y={FLOOR} h={470} armR={POSE.down} armL={POSE.down} />
  </>;
};

// 33 — but his goal didn't stop here
const S33: ShotC = ({ c }) => {
  const wk = walkX(c.f, 0, 60, -200, 460);
  return <>
    <Scn src={S.office} dur={c.dur} from={1.0} to={1.06} />
    <Joiners x={880} y={160} w={840} h={400} p={tween(c.f, 0, c.dur, 0.2, 1)} size={36} />
    <Man x={wk.x} y={FLOOR} h={560} walk={wk.walk} armL={POSE.down} armR={POSE.down} />
    <Lab text="ရည်မှန်းချက်" x={1300} y={620} at={c.w(33, "ရည်မှန်းချက်")} tone="gold" size={58} />
  </>;
};

// 34 — not just a website for college students
const S34: ShotC = ({ c }) => {
  const open = glide(c.f, c.w(34, "မမြင်") - 10, c.w(34, "မမြင်") + 12);
  return <>
    <Back src={S.office} dur={c.dur} />
    <Network x={900} y={230} w={760} h={480} p={1} seed={4} />
    <Svg><rect x={870 - 120 * open} y={200} width={820 + 240 * open} height={540} rx={30} fill="none" stroke={GOLD} strokeWidth={10} strokeDasharray={open > 0.3 ? "40 30" : undefined} opacity={1 - 0.8 * open} /></Svg>
    <Lab text="တက္ကသိုလ်ကျောင်းသားတွေအတွက်ပဲ?" x={1280} y={120} at={c.w(34, "တက္ကသိုလ်")} cross={c.w(34, "မမြင်")} size={44} />
    <Man rig="side" x={470} y={FLOOR} h={540} armR={mixPose(POSE.forward, POSE.point, open)} armL={POSE.hip} />
  </>;
};

// 35 — a platform to connect everyone in the world
const S35: ShotC = ({ c }) => <>
  <Back src={S.earth} dur={c.dur} tint="rgba(6,8,28,0.5)" />
  <Glow x={1180} y={460} r={45} o={0.2} />
  <WorldMap x={560} y={210} w={1300} p={glide(c.f, c.w(35, "ကမ္ဘာ"), c.dur)} />
  <Man x={330} y={FLOOR} h={500} armL={POSE.wave} armR={POSE.wave} />
  <Lab text="ကမ္ဘာတစ်ဝန်း" x={1200} y={120} at={c.w(35, "ကမ္ဘာ")} tone="gold" size={60} />
</>;

export const CH1: ShotRow[] = [[20, 20, S20], [21, 21, S21], [22, 22, S22], [23, 23, S23], [24, 24, S24], [25, 25, S25], [26, 26, S26], [27, 27, S27], [28, 28, S28],
  [29, 29, S29], [30, 30, S30], [31, 31, S31], [32, 32, S32], [33, 33, S33], [34, 34, S34], [35, 35, S35]];
void CYAN;
