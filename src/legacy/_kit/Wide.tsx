import React from "react";
import { AbsoluteFill, Audio, Sequence, getRemotionEnvironment, getStaticFiles, staticFile, useCurrentFrame } from "remotion";
import { GOLD, HANDWRITE, MYANMAR, NUNITO, Sfx, ease, pop } from "./Stage";
import { MusicBed, MusicPart, chunks } from "./Widgets";
import { Ctx, FADE, FadeIn, ShotHost, ShotRow } from "./Shots";

/**
 * 16:9 (1920x1080) Legacy player, shared from Legacy 07 on: shots laid on the voice, subtitles in a band at the bottom, music, end card.
 * A video only supplies its voice lines, words, shot rows and colours. Keep text above y 880 (subtitles start at 905).
 */
export const WIDE = { W: 1920, H: 1080, SUB_Y: 905, FLOOR: 880 };

/** Is this public/ file there yet? Pictures still to be made show a labelled stand-in, and switch by themselves once imported. */
let seen: unknown = null, names = new Set<string>();
export const hasFile = (path: string): boolean => {
  if (typeof document === "undefined") return true;
  const files = getStaticFiles();
  if (files !== seen) { seen = files; names = new Set(files.map((x) => x.name.replace(/\\/g, "/"))); }
  return files.length >= 9999 || names.has(path); // Remotion lists at most 10,000 files: then trust the path
};
export const inStudio = () => !getRemotionEnvironment().isRendering;

export type VoiceLine = { n: number; speaker: string; text: string; from: number; dur: number };
export type WordMap = Record<string, [string, number][]>;

/** line and word lookups for one video */
export const voiceOf = (voice: { lines: VoiceLine[]; total: number }, words: WordMap) => {
  const L = (n: number): VoiceLine => {
    const l = voice.lines.find((x) => x.n === n);
    if (!l) throw new Error(`voice line ${n} missing`);
    return l;
  };
  const wordsOf = (n: number) => words[String(n)] ?? [];
  /** frame (into line n) where the nth word containing `word` starts */
  const wordAt = (n: number, word: string, nth = 0): number => {
    const hits = wordsOf(n).filter(([w]) => w.includes(word));
    if (!hits[nth]) throw new Error(`word "${word}" (#${nth}) not in line ${n}`);
    return hits[nth][1];
  };
  return { L, wordsOf, wordAt, total: voice.total };
};
type Voice = ReturnType<typeof voiceOf>;

/** where each shot starts and ends, and the cue helpers it gets */
export const shotTimes = (shots: ShotRow[], v: Voice) => {
  const start = (i: number) => (i === 0 ? 0 : v.L(shots[i][0]).from - 3);
  const end = (i: number) => (i === shots.length - 1 ? v.total : start(i + 1));
  const ctx = (i: number): Omit<Ctx, "f"> => {
    const s0 = start(i);
    return { dur: end(i) - s0, at: (n, p = 0) => v.L(n).from - s0 + Math.round(v.L(n).dur * p), w: (n, word, nth = 0) => v.L(n).from - s0 + v.wordAt(n, word, nth) };
  };
  return { start, end, ctx };
};

const WideSub: React.FC<{ text: string; at: number; until: number }> = ({ text, at, until }) => {
  const f = useCurrentFrame();
  if (f < at || f > until) return null;
  const o = Math.min(ease(f, at, at + 4), 1 - ease(f, until - 4, until));
  return (
    <div style={{ position: "absolute", left: 160, width: 1600, top: WIDE.SUB_Y, textAlign: "center", opacity: o, fontFamily: MYANMAR, fontWeight: 900, fontSize: 52,
      lineHeight: 1.7, color: "#fff", wordBreak: "keep-all",
      textShadow: "0 0 6px #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000, -3px -3px 0 #000" }}>{text}</div>
  );
};

/** narrator subtitles of one shot, split into short chunks timed by word */
const Subs: React.FC<{ row: ShotRow; s0: number; v: Voice }> = ({ row, s0, v }) => {
  const out: React.ReactNode[] = [];
  for (let n = row[0]; n <= row[1]; n++) {
    const l = v.L(n), cs = chunks(l.text, 58), ws = v.wordsOf(n);
    let wi = 0;
    const starts = cs.map((s) => { const t = ws[Math.min(wi, ws.length - 1)]?.[1] ?? 0; wi += s.split(/\s+/).filter(Boolean).length; return t; });
    cs.forEach((s, k) => out.push(<WideSub key={`${n}-${k}`} text={s} at={l.from - s0 + starts[k]} until={l.from - s0 + (k === cs.length - 1 ? l.dur + 4 : starts[k + 1])} />));
  }
  return <>{out}</>;
};

const EndCard: React.FC<{ bg: string }> = ({ bg }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: bg, alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", transform: `scale(${pop(f, 4, 10)})` }}>
        <div style={{ fontFamily: NUNITO, fontWeight: 900, fontSize: 130, color: "#F3EBDD" }}>Legacy Tales</div>
        <div style={{ fontFamily: HANDWRITE, fontWeight: 700, fontSize: 110, color: GOLD, marginTop: 10 }}>Like &amp; Follow</div>
        <div style={{ fontSize: 140, marginTop: 20, transform: `rotate(${Math.sin(f / 6) * 8}deg)` }}>👍</div>
      </div>
      <Sfx name="pop" at={4} vol={0.35} /><Sfx name="ding" at={14} vol={0.25} />
    </AbsoluteFill>
  );
};

export const END_CARD = 105;
/** music: "meta" = Meta Sound Collection parts (Facebook), "youtube" = one looped YouTube Audio Library track (render sound-only and swap it in) */
export const WideShow: React.FC<{ shots: ShotRow[]; v: Voice; audio: string; music: "meta" | "youtube"; meta: MusicPart[]; youtube: string; endBg: string }> = ({ shots, v, audio, music, meta, youtube, endBg }) => {
  const t = shotTimes(shots, v), frames = v.total + END_CARD;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {shots.map((row, i) => {
        const c = t.ctx(i);
        return (
          <Sequence key={i} name={`line ${row[0]}${row[1] > row[0] ? `-${row[1]}` : ""}`} from={t.start(i)} durationInFrames={c.dur + (i < shots.length - 1 ? FADE : 0)}>
            <FadeIn on={i > 0}>
              <ShotHost C={row[2]} dur={c.dur} at={c.at} w={c.w} />
              <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 78%, rgba(6,5,12,0.55) 88%, rgba(6,5,12,0.7) 100%)", pointerEvents: "none" }} />
              <Subs row={row} s0={t.start(i)} v={v} />
            </FadeIn>
            {i > 0 && <Sfx name="whoosh_soft" at={0} vol={0.15} />}
          </Sequence>
        );
      })}
      <Sequence from={v.total} durationInFrames={END_CARD}><EndCard bg={endBg} /></Sequence>
      <Audio src={staticFile(audio)} />
      {music === "youtube"
        ? <Audio loop src={staticFile(youtube)} volume={(f) => 0.063 * Math.min(1, f / 30, Math.max(0, (frames - f) / 45))} />
        : <MusicBed parts={meta} />}
    </AbsoluteFill>
  );
};
