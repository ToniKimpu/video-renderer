import React from "react";
import { NUNITO, Sfx, pop } from "../_kit/Stage";
import { Stamp } from "../_kit/Widgets";
import { POSE, mixPose } from "../_kit/Puppet";
import { Back, Banner, Big, CYAN, GOLD, GREEN, Glow, Half, INK, Item, Lab, Man, Profile, RED, Scn, Svg, WHITE, glide, heldPhone, tween } from "./kit";
import { Feed, Joiners, Phone, PriceTag, Rise, Tile, Towers } from "./devices";
import { FLOOR, P, S, ShotC, ShotRow } from "./shared";

/** sec2 Instagram (lines 36–60): phones take over, Instagram's simple idea, the $1B deal in April 2012, kept as its own brand. */

// a sunset photo drawn in code (w x w)
const Sunset: React.FC<{ w: number; filter?: number }> = ({ w, filter = 0 }) => (
  <div style={{ width: w, height: w, position: "relative", overflow: "hidden", borderRadius: 8, background: `linear-gradient(180deg, hsl(${210 - 180 * filter},60%,${55 + 10 * filter}%), hsl(${30 - 10 * filter},90%,${62 + 6 * filter}%))` }}>
    <div style={{ position: "absolute", left: w * 0.35, top: w * 0.42, width: w * 0.3, height: w * 0.3, borderRadius: "50%", background: `hsl(${45 - 15 * filter},100%,${65 + 5 * filter}%)` }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: w * 0.62, bottom: 0, background: `hsl(${220 - 40 * filter},45%,${25 + 8 * filter}%)` }} />
    {filter > 0 && <div style={{ position: "absolute", inset: 0, background: `rgba(255,170,80,${0.18 * filter})`, mixBlendMode: "multiply" }} />}
  </div>
);
const IG_PHONE = { x: 1250, y: 520, h: 760 };

// 36 — 2012: Facebook used around the world
const S36: ShotC = ({ c }) => <>
  <Scn src={S.office} dur={c.dur} from={1.0} to={1.06} />
  <Banner title="2012" sub="Silicon Valley" at={c.w(36, "၂၀၁၂")} icon="📅" x={520} w={520} until={c.dur - 16} />
  <Phone x={1300} y={545} h={680}>{(sw, sh) => <><Feed sw={sw} sh={sh} top={sh * 0.3} /><Tile app="fb" x={sw / 2} y={sh * 0.15} w={sw * 0.3} name={false} glow /></>}</Phone>
  <Man x={460} y={FLOOR} h={560} armR={POSE.forward} holdR={heldPhone()} />
  <Lab text="ကမ္ဘာတစ်ဝန်း" x={1300} y={115} at={c.w(36, "ကမ္ဘာ")} size={46} />
</>;

// 37 — the way people use the internet is changing
const S37: ShotC = ({ c }) => <>
  <Scn src={S.street} dur={c.dur} from={1.0} to={1.08} ox="45% 50%" />
  <Man rig="side" x={300} y={FLOOR + 40} h={430} armL={POSE.hip} armR={POSE.relaxed} />
  <Lab text="Internet အသုံးပြုပုံ" x={1150} y={120} at={c.w(37, "Internet")} size={52} />
</>;

// 38 — apps on phones, more than websites on computers
const S38: ShotC = ({ c }) => {
  const app = c.w(38, "App"), t = glide(c.f, app - 6, app + 16);
  return <>
    <Back src={S.street} dur={c.dur} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - 0.55 * t, transform: `scale(${1 - 0.3 * t})`, transformOrigin: "520px 520px" }}>
      <Item name="lg_old_computer" x={520} y={500} w={520} at={-20} />
    </div>
    <Lab text="Website" x={520} y={110} at={c.w(38, "Website")} size={52} cross={app} />
    <Phone x={1360} y={560} h={420 + 220 * t} at={app - 8}>{(sw, sh) => <>{(["fb", "ig", "wa", "ms", "new", "sms"] as const).map((a, i) => <Tile key={a} app={a} at={app + i * 3} x={(sw / 3) * (i % 3) + sw / 6} y={sh * 0.2 + Math.floor(i / 3) * sw * 0.42} w={sw * 0.24} name={false} />)}</>}</Phone>
    <Lab text="App" x={1360} y={110} at={app} tone="blue" size={56} />
  </>;
};

// 39 — Instagram, a photo-sharing app, appears
const S39: ShotC = ({ c }) => {
  const ig = c.w(39, "Instagram");
  return <>
    <Scn src={S.street} dur={c.dur} from={1.08} to={1.14} ox="45% 50%" />
    {[[420, 520], [820, 470], [1180, 540], [1560, 500], [640, 700], [1380, 720]].map(([x, y], k) => <Tile key={k} app="ig" x={x} y={y - 150} w={70} at={ig + k * 4} name={false} glow />)}
    <Lab text="Instagram" x={960} y={120} at={ig} size={60} />
    <Lab text="Photo Sharing App" x={960} y={230} at={c.w(39, "Photo")} tone="blue" size={46} />
    <Sfx name="pop" at={ig + 4} vol={0.2} /><Sfx name="pop" at={ig + 12} vol={0.2} />
  </>;
};

// 40 — founded in 2010 by Kevin Systrom and Mike Krieger
const S40: ShotC = ({ c }) => <>
  <Back src={S.igOffice} dur={c.dur} />
  <Banner title="2010" sub="San Francisco" at={c.w(40, "၂၀၁၀")} icon="📷" x={960} w={560} until={c.dur - 14} />
  <Profile {...P.systrom} x={640} y={500} w={320} at={c.w(40, "Kevin")} rot={-3} sub="Instagram" />
  <Profile {...P.krieger} x={1280} y={500} w={320} at={c.w(40, "Mike")} rot={3} sub="Instagram" />
  <Man x={1740} y={FLOOR} h={300} armR={POSE.relaxed} />
</>;

// 41–44 — the idea is simple: take a photo, add a filter, share
const S41: ShotC = ({ c }) => {
  const shot = c.at(42), fil = c.at(43), sh = c.at(44);
  const filT = glide(c.f, fil, fil + 16);
  return <>
    <Back src={S.igOffice} dur={c.dur} />
    <Glow x={IG_PHONE.x} y={IG_PHONE.y} color="225,48,108" />
    <Phone {...IG_PHONE} at={-20} glow="#1A1030">{(sw, sh2) => <>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: sh2 * 0.09, background: "rgba(255,255,255,0.08)" }} />
      {c.f >= shot && <div style={{ position: "absolute", left: sw * 0.06, top: sh2 * 0.18, transform: `scale(${pop(c.f, shot, 8)})` }}><Sunset w={sw * 0.88} filter={filT} /></div>}
      {c.f >= fil && <div style={{ position: "absolute", left: 0, right: 0, top: sh2 * 0.72, display: "flex", justifyContent: "space-around" }}>{[0, 1, 2, 3].map((k) => <div key={k} style={{ width: sw * 0.18, height: sw * 0.18, borderRadius: 10, border: k === 2 ? `4px solid ${WHITE}` : undefined, background: `hsl(${20 + k * 60},70%,60%)`, transform: `scale(${pop(c.f, fil + k * 3, 6)})` }} />)}</div>}
      {c.f < shot && <div style={{ position: "absolute", left: sw / 2 - 50, top: sh2 * 0.8, width: 100, height: 100, borderRadius: 50, border: `8px solid ${WHITE}` }} />}
    </>}</Phone>
    {c.f >= shot && c.f < shot + 5 && <div style={{ position: "absolute", inset: 0, background: "#fff", opacity: 0.6 }} />}
    <Sfx name="click" at={shot} vol={0.55} />
    {c.f >= sh && Array.from({ length: 8 }, (_, k) => { const t = ((c.f - sh - k * 4) % 40) / 40; return c.f - sh - k * 4 < 0 ? null : <div key={k} style={{ position: "absolute", left: IG_PHONE.x + 220 + k * 40 - 260 * t, top: 300 + (k % 3) * 120 - 100 * t, fontSize: 60, opacity: 1 - t, color: "#FF3B6B" }}>♥</div>; })}
    <Man x={460} y={FLOOR} h={540} armR={POSE.forward} armL={POSE.hip} />
    <Lab text="ရိုးရှင်း" x={460} y={130} at={c.w(41, "ရိုးရှင်း")} tone="gold" size={60} until={shot - 4} />
    <Lab text="① ဓာတ်ပုံ" x={820} y={130} at={shot} size={46} />
    <Lab text="② Filter" x={820} y={230} at={fil} size={46} />
    <Lab text="③ မျှဝေ" x={820} y={330} at={sh} size={46} />
  </>;
};

// 45 — so simple it got popular fast
const S45: ShotC = ({ c }) => <>
  <Back src={S.igOffice} dur={c.dur} />
  <Rise x0={760} y0={820} x1={1760} y1={170} p={glide(c.f, 4, c.dur - 10)} color="#E1306C" />
  <Tile app="ig" x={760 + 1000 * glide(c.f, 4, c.dur - 10)} y={820 - 650 * Math.pow(glide(c.f, 4, c.dur - 10), 1.4)} w={120} name={false} glow />
  <Joiners x={820} y={560} w={600} h={260} p={glide(c.f, 4, c.dur)} color="#E1306C" size={30} />
  <Man rig="shock" x={430} y={FLOOR} h={540} armR={POSE.shrug} armL={POSE.shrug} />
  <Lab text="လူကြိုက်များ" x={1100} y={120} at={c.w(45, "လူကြိုက်")} tone="gold" size={56} />
</>;

// 46 — Facebook already had photo features
const S46: ShotC = ({ c }) => <>
  <Back src={S.office} dur={c.dur} />
  <Phone x={1200} y={545} h={680}>{(sw, sh) => <>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: sh * 0.09, background: "#1877F2" }} />
    {Array.from({ length: 12 }, (_, k) => <div key={k} style={{ position: "absolute", left: sw * 0.05 + (k % 3) * sw * 0.31, top: sh * 0.13 + Math.floor(k / 3) * sw * 0.31, width: sw * 0.28, height: sw * 0.28, borderRadius: 6, background: `hsl(${(k * 53) % 360},45%,60%)`, transform: `scale(${pop(c.f, 4 + k * 2, 6)})` }} />)}
  </>}</Phone>
  <Man x={460} y={FLOOR} h={560} armR={POSE.forward} holdR={heldPhone()} />
  <Lab text="Photo Feature" x={1200} y={115} at={c.w(46, "Feature")} tone="blue" size={46} />
</>;

// 47 — Instagram is built only for sharing photos on the phone
const S47: ShotC = ({ c }) => {
  const ig = c.w(47, "Instagram");
  return <>
    <Back src={S.office} dur={c.dur} />
    <Phone x={760} y={540} h={560} o={0.75}>{(sw, sh) => <>{Array.from({ length: 12 }, (_, k) => <div key={k} style={{ position: "absolute", left: sw * 0.05 + (k % 3) * sw * 0.31, top: sh * 0.12 + Math.floor(k / 3) * sw * 0.31, width: sw * 0.28, height: sw * 0.28, borderRadius: 6, background: `hsl(${(k * 53) % 360},35%,55%)` }} />)}</>}</Phone>
    <Phone x={1360} y={545} h={680} at={ig} glow="#1A1030">{(sw, sh) => <Feed sw={sw} sh={sh} kind="ig" speed={3} top={sh * 0.08} />}</Phone>
    <Tile app="fb" x={760} y={190} w={90} name={false} />
    <Tile app="ig" x={1620} y={250} w={90} name={false} at={ig} />
    <Lab text="ဖုန်းပေါ်မှာ ဓာတ်ပုံ" x={1360} y={115} at={c.w(47, "ဖုန်း")} tone="dark" size={44} />
    <Man rig="side" x={260} y={FLOOR} h={480} armR={POSE.point} />
  </>;
};

// 48 — Zuckerberg makes a decision
const S48: ShotC = ({ c }) => <>
  <Scn src={S.office} dur={c.dur} from={1.04} to={1.18} ox="30% 55%" />
  <Man x={560} y={FLOOR} h={580} armR={POSE.hip} armL={POSE.hip} />
  <Lab text="ဆုံးဖြတ်ချက်" x={1300} y={300} at={c.w(48, "ဆုံးဖြတ်")} tone="gold" size={70} />
</>;

// 49 — instead of competing, buy the whole company
const S49: ShotC = ({ c }) => {
  const buy = c.w(49, "ဝယ်ယူ");
  return <>
    <Back src={S.office} dur={c.dur} />
    <Half side="left" light={tween(c.f, buy - 6, buy + 6, 1, 0.45)}>
      <Back src={S.office} dur={c.dur} />
      <div style={{ position: "absolute", left: 480, top: 420, transform: "translate(-50%,-50%)", fontSize: 220 }}>🥊</div>
      <Lab text="ယှဉ်ပြိုင်" x={480} y={130} at={c.w(49, "ယှဉ်ပြိုင်")} cross={c.w(49, "အစား")} size={56} />
    </Half>
    <Half side="right" light={tween(c.f, buy - 6, buy + 6, 0.45, 1)}>
      <Back src={S.office} dur={c.dur} />
      <Item name="lg_handshake" x={1440} y={420} w={420} at={buy} />
      <Lab text="ဝယ်ယူ" x={1440} y={130} at={buy} tone="gold" size={60} />
    </Half>
    <Man x={960} y={FLOOR} h={420} armR={mixPose(POSE.relaxed, POSE.point, glide(c.f, buy - 6, buy + 4))} armL={POSE.hip} />
  </>;
};

// 50 — April 2012: Facebook agrees to buy Instagram for ~$1B
const S50: ShotC = ({ c }) => {
  const d = c.w(50, "ဒေါ်လာ"), grab = glide(c.f, c.w(50, "သဘောတူ") - 8, c.w(50, "သဘောတူ") + 12);
  return <>
    <Scn src={S.office} dur={c.dur} from={1.04} to={1.1} />
    <Banner title="April 2012" sub="Facebook × Instagram" at={c.w(50, "ဧပြီ")} icon="🤝" x={1300} w={620} until={c.dur - 16} />
    <Phone x={760} y={600} h={520}>{(sw, sh) => <><Tile app="fb" x={sw / 6} y={sh * 0.17} w={sw * 0.24} name={false} />{grab > 0.95 && <Tile app="ig" x={sw / 2} y={sh * 0.17} w={sw * 0.24} name={false} at={c.w(50, "သဘောတူ") + 12} glow />}</>}</Phone>
    {grab < 0.95 && <Tile app="ig" x={1420 - (1420 - 760) * grab} y={430 + 30 * grab} w={200 - 120 * grab} name={false} glow />}
    {grab < 0.4 && <PriceTag x={1420} y={330} text="$1B" at={d} size={100} />}
    <Man x={360} y={FLOOR} h={540} armR={mixPose(POSE.point, POSE.forward, grab)} />
  </>;
};

// 51 — Instagram had only a few staff; tiny next to Facebook
const S51: ShotC = ({ c }) => {
  const sm = c.w(51, "သေးငယ်");
  return <>
    <Scn src={S.igOffice} dur={c.dur} from={1.0} to={1.06} />
    <Lab text="ဝန်ထမ်း ၁၃ ယောက်" x={480} y={130} at={c.w(51, "ဝန်ထမ်း")} tone="gold" size={54} />
    {c.f >= sm - 6 && <>
      <div style={{ position: "absolute", left: 1020, top: 230, width: 820, height: 560, borderRadius: 30, background: "rgba(10,12,40,0.86)", border: "3px solid rgba(160,220,255,0.6)", transform: `scale(${pop(c.f, sm - 6, 9)})` }} />
      <Joiners x={1060} y={270} w={360} h={480} p={1} size={30} color="#1877F2" />
      <Joiners x={1560} y={660} w={160} h={60} p={1} size={30} color="#E1306C" />
      <Tile app="fb" x={1240} y={790} w={60} name={false} at={sm} /><Tile app="ig" x={1640} y={790} w={60} name={false} at={sm} />
    </>}
  </>;
};

// 52 — many thought it was far too expensive
const S52: ShotC = ({ c }) => <>
  <Back src={S.office} dur={c.dur} />
  {[0, 1, 2].map((k) => <Item key={k} name="lg_newspaper" x={1050 + k * 260} y={460 + (k % 2) * 50} w={330} at={4 + k * 6} rot={-8 + k * 8} />)}
  <Stamp text="TOO EXPENSIVE?" x={1300} y={470} at={c.w(52, "ဈေး")} size={90} rot={-8} />
  <Man x={420} y={FLOOR} h={540} armR={POSE.hip} armL={POSE.hip} />
  <Lab text="ဈေးအလွန်ကြီး?" x={1300} y={130} at={c.w(52, "ဈေး") + 6} tone="red" size={56} />
</>;

// 53 — he didn't mean to fold Instagram into Facebook
const S53: ShotC = ({ c }) => {
  const stop = c.w(53, "မရည်ရွယ်"), t = Math.min(glide(c.f, 6, stop), 0.55), back = glide(c.f, stop, stop + 14);
  return <>
    <Back src={S.office} dur={c.dur} />
    <Tile app="fb" x={1500} y={460} w={260} name={false} />
    <Tile app="ig" x={900 + 600 * t * (1 - back) - 140 * back} y={460} w={200} name={false} o={1 - 0.6 * t * (1 - back)} glow={back > 0.5} />
    <Man x={430} y={FLOOR} h={560} armR={mixPose(POSE.relaxed, POSE.forward, back)} />
    <Lab text="ပေါင်းထည့်?" x={1220} y={150} at={c.w(53, "ပေါင်းထည့်")} cross={stop} size={54} />
  </>;
};

// 54 — keep its own brand and let it grow separately
const S54: ShotC = ({ c }) => {
  const b = c.w(54, "Brand"), g = glide(c.f, c.w(54, "ကြီးထွား") - 6, c.dur);
  return <>
    <Back src={S.office} dur={c.dur} />
    <Svg><ellipse cx={1250} cy={800} rx={260} ry={46} fill="rgba(63,208,255,0.25)" stroke={CYAN} strokeWidth={5} /></Svg>
    <Tile app="ig" x={1250} y={620 - 140 * g} w={200 + 140 * g} at={-20} glow />
    <Lab text="ကိုယ်ပိုင် Brand" x={1250} y={110} at={b} tone="gold" size={56} />
    <Man x={430} y={FLOOR} h={560} armR={POSE.relaxed} armL={POSE.hip} />
  </>;
};

// 55 — this decision mattered
const S55: ShotC = ({ c }) => <>
  <Back src={S.office} dur={c.dur} />
  <Stamp text="IMPORTANT" x={1250} y={460} at={c.w(55, "အရေးကြီး")} size={120} rot={-6} color="#C47A0A" />
  <Man x={430} y={FLOOR} h={560} armR={POSE.point} armL={POSE.hip} />
</>;

// 56–57 — they don't do the same thing: friends & family vs photos & video
const S56: ShotC = ({ c }) => {
  const ff = c.w(57, "မိတ်ဆွေ"), pv = c.w(57, "ဓာတ်ပုံ");
  return <>
    <Back src={S.office} dur={c.dur} />
    <Phone x={560} y={470} h={600}>{(sw, sh) => <>
      <Tile app="fb" x={sw / 2} y={sh * 0.12} w={sw * 0.22} name={false} />
      {c.f >= ff && [0, 1, 2, 3].map((k) => <div key={k} style={{ position: "absolute", left: k % 2 ? sw * 0.3 : sw * 0.08, top: sh * 0.26 + k * sh * 0.15, width: sw * 0.62, height: sh * 0.1, borderRadius: 18, background: k % 2 ? "#1877F2" : "rgba(255,255,255,0.18)", transform: `scale(${pop(c.f, ff + k * 4, 6)})` }} />)}
    </>}</Phone>
    <Phone x={1360} y={470} h={600} glow="#1A1030">{(sw, sh) => <>
      <Tile app="ig" x={sw / 2} y={sh * 0.12} w={sw * 0.22} name={false} />
      {c.f >= pv && <div style={{ position: "absolute", left: 0, top: sh * 0.22, width: sw, height: sh * 0.78 }}><Feed sw={sw} sh={sh * 0.78} kind="ig" speed={3} /></div>}
    </>}</Phone>
    <Lab text="မိတ်ဆွေ · မိသားစု" x={560} y={830} at={ff} tone="blue" size={42} />
    <Lab text="ဓာတ်ပုံ · ဗီဒီယို" x={1360} y={830} at={pv} tone="dark" size={42} />
    <Lab text="မတူ" x={960} y={120} at={c.w(56, "မဟုတ်")} tone="gold" size={56} until={ff - 4} />
    <Man x={960} y={FLOOR} h={380} armR={POSE.relaxed} armL={POSE.relaxed} />
  </>;
};

// 58 — Instagram becomes one of the biggest social platforms
const S58: ShotC = ({ c }) => <>
  <Back src={S.street} dur={c.dur} />
  <Towers x={1250} base={880} apps={["ig"]} h={[700]} grow={glide(c.f, 4, c.dur - 20)} w={260} />
  <Man x={430} y={FLOOR} h={560} armR={POSE.wave} armL={POSE.hip} />
  <Lab text="ကမ္ဘာ့အကြီးဆုံး" x={430} y={130} at={c.w(58, "ကမ္ဘာ့")} tone="gold" size={56} />
</>;

// 59 — looking back, his decision is fascinating
const S59: ShotC = ({ c }) => {
  const r = c.w(59, "နောက်ကြောင်း");
  return <>
    <Back src={S.office} dur={c.dur} tint="rgba(10,12,40,0.7)" />
    <Svg>{Array.from({ length: 10 }, (_, k) => <line key={k} x1={0} x2={1920} y1={120 + k * 90} y2={120 + k * 90} stroke={CYAN} strokeOpacity={0.15} strokeWidth={4} strokeDasharray="60 40" strokeDashoffset={c.f * 12} />)}</Svg>
    <PriceTag x={1250} y={250} text="$1B · 2012" at={r} size={80} />
    <Tile app="ig" x={1250} y={170} w={150} name={false} at={r - 6} />
    <Man rig="side" x={460} y={FLOOR} h={540} armR={POSE.hip} />
  </>;
};

// 60 — but his next purchase was even more surprising
const S60: ShotC = ({ c }) => {
  const drop = c.w(60, "အံ့အားသင့်") - 8, y = -200 + 660 * glide(c.f, drop, drop + 10);
  return <>
    <Back src={S.office} dur={c.dur} />
    {c.f >= drop && <Tile app="wa" x={1250} y={y} w={240} name={false} glow={c.f > drop + 10} />}
    {c.f >= drop + 9 && <Sfx name="thud" at={drop + 9} vol={0.5} />}
    {c.f >= drop + 12 && <Big x={1560} y={300} at={drop + 12} text="!" size={240} color={GREEN} />}
    <Man rig="shock" x={460} y={FLOOR} h={560} armR={POSE.panic} armL={POSE.panic} mouth="o" />
    <Lab text="နောက်ထပ် ဝယ်ယူမှု" x={1250} y={120} at={c.w(60, "နောက်ထပ်")} size={52} />
  </>;
};

export const CH2: ShotRow[] = [[36, 36, S36], [37, 37, S37], [38, 38, S38], [39, 39, S39], [40, 40, S40], [41, 44, S41], [45, 45, S45], [46, 46, S46], [47, 47, S47],
  [48, 48, S48], [49, 49, S49], [50, 50, S50], [51, 51, S51], [52, 52, S52], [53, 53, S53], [54, 54, S54], [55, 55, S55], [56, 57, S56], [58, 58, S58], [59, 59, S59], [60, 60, S60]];
void GOLD; void INK; void RED; void NUNITO;
