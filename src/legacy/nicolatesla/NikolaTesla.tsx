import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { GOLD, HANDWRITE, NUNITO, Sfx, Sub, pop } from "../_kit/Stage";
import { chunks, MusicBed } from "../_kit/Widgets";
import { FADE, FadeIn, ShotHost } from "../_kit/Shots";
import { L, ShotRow, VOICE_TOTAL, wordAt, wordsOf } from "./shared";
import { CH1 } from "./ch1";
import { CH2 } from "./ch2";
import { CH3 } from "./ch3";
import { CH4 } from "./ch4";
import { CH5 } from "./ch5";
import { CH6 } from "./ch6";
import { CH7 } from "./ch7";
import { CH8 } from "./ch8";
import { CH9 } from "./ch9";
import { CH10 } from "./ch10";
import { CH11 } from "./ch11";

/**
 * Legacy Tales 05 — Nikola Tesla: the man who lit the world and died alone in a hotel room. 9:16, 15:32, Burmese.
 * Script (written by the page owner): out/LegacyTales/05_nicolatesla/script-mm.md (148 numbered lines); shot plan + label table: shots.md.
 * Voice: Gemini Iapetus via scripts/legacy_voice.py -> voice.json; word cues: scripts/legacy_word_times.py -> words.json.
 * Pictures: Google Flow (scenes public/legacy/nicolatesla/scenes, props public/legacy/props, characters public/legacy/characters).
 * Likeness references (credits in the post caption): Tesla by Napoleon Sarony c. 1890 (PD), Edison 1878 (PD), Westinghouse by Joseph G. Gessford (PD).
 * Music: Meta Sound Collection (Facebook-only page). Shared kit: src/legacy/_kit. Chapters: ch1 (intro) … ch11 (ending).
 */
const END = 105;
export const TESLA_FRAMES = VOICE_TOTAL + END;

const SHOTS: ShotRow[] = [...CH1, ...CH2, ...CH3, ...CH4, ...CH5, ...CH6, ...CH7, ...CH8, ...CH9, ...CH10, ...CH11];
const start = (i: number) => (i === 0 ? 0 : L(SHOTS[i][0]).from - 3);
const end = (i: number) => (i === SHOTS.length - 1 ? VOICE_TOTAL : start(i + 1));

/** narrator subtitles for this shot, split into short chunks (top of the frame, y 250) */
const Subs: React.FC<{ i: number }> = ({ i }) => {
  const s0 = start(i);
  const out: React.ReactNode[] = [];
  for (let n = SHOTS[i][0]; n <= SHOTS[i][1]; n++) {
    const l = L(n);
    const cs = chunks(l.text, 46);
    const ws = wordsOf(n);
    let wi = 0;
    const starts = cs.map((s) => { const t = ws[Math.min(wi, ws.length - 1)]?.[1] ?? 0; wi += s.split(/\s+/).filter(Boolean).length; return t; });
    cs.forEach((s, k) => {
      const a = l.from - s0 + starts[k];
      const b = k === cs.length - 1 ? l.from - s0 + l.dur + 4 : l.from - s0 + starts[k + 1];
      out.push(<Sub key={`${n}-${k}`} text={s} at={a} until={b} y={250} />);
    });
  }
  return <>{out}</>;
};

const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#1E2A44", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", marginLeft: -60, transform: `scale(${pop(f, 4, 10)})` }}>
        <div style={{ fontFamily: NUNITO, fontWeight: 900, fontSize: 120, color: "#F3EBDD" }}>Legacy Tales</div>
        <div style={{ fontFamily: HANDWRITE, fontWeight: 700, fontSize: 110, color: GOLD, marginTop: 20 }}>Like &amp; Follow</div>
        <div style={{ fontSize: 140, marginTop: 30, transform: `rotate(${Math.sin(f / 6) * 8}deg)` }}>👍</div>
      </div>
      <Sfx name="pop" at={4} vol={0.35} /><Sfx name="ding" at={14} vol={0.25} />
    </AbsoluteFill>
  );
};

const MUSIC = [
  { src: "thingsworthknowing/music/echo_in_the_canyon.m4a", from: 0, to: L(40).from },
  { src: "thingsworthknowing/music/hero_journey.m4a", from: L(40).from - 30, to: L(76).from },
  { src: "thingsworthknowing/music/main_quest.m4a", from: L(76).from - 30, to: L(106).from },
  { src: "thingsworthknowing/music/cosmic_pulse.m4a", from: L(106).from - 30, to: L(128).from },
  { src: "thingsworthknowing/music/long_distance.m4a", from: L(128).from - 30, to: TESLA_FRAMES },
];

export const NikolaTesla: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SHOTS.map((row, i) => {
      const s0 = start(i);
      const dur = end(i) - s0;
      return (
        <Sequence key={i} from={s0} durationInFrames={dur + (i < SHOTS.length - 1 ? FADE : 0)}>
          <FadeIn on={i > 0}>
            <ShotHost C={row[2]} dur={dur} at={(n, p = 0) => L(n).from - s0 + Math.round(L(n).dur * p)} w={(n, word, nth = 0) => L(n).from - s0 + wordAt(n, word, nth)} />
            <Subs i={i} />
          </FadeIn>
          {i > 0 && <Sfx name="whoosh_soft" at={0} vol={0.15} />}
        </Sequence>
      );
    })}
    <Sequence from={VOICE_TOTAL} durationInFrames={END}><EndCard /></Sequence>
    <Audio src={staticFile("legacy/nicolatesla/nicolatesla_voice.mp3")} />
    <MusicBed parts={MUSIC} />
  </AbsoluteFill>
);
