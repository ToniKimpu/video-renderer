import React from "react";
import { END_CARD, WideShow } from "../_kit/Wide";
import { MusicPart } from "../_kit/Widgets";
import { CH0 } from "./ch0";
import { CH1 } from "./ch1";
import { CH2 } from "./ch2";
import { CH3 } from "./ch3";
import { CH4 } from "./ch4";
import { CH5 } from "./ch5";
import { CH6 } from "./ch6";
import { CH7 } from "./ch7";
import { ShotRow, VOICE } from "./shared";

/**
 * Legacy Tales 08 — Mark Zuckerberg (16:9, 12:47 + end card). Script: out/LegacyTales/08_zuckerberg/script-mm.md, plan: shots.md.
 * Pictures and poses not made yet show a labelled stand-in and switch by themselves once imported (Scn, Item, Man in kit.tsx).
 * YouTube copy: sound-only render with --props='{"music":"youtube"}', swapped onto the finished MP4 (never a second picture render).
 */
export const ZK_SHOTS: ShotRow[] = [...CH0, ...CH1, ...CH2, ...CH3, ...CH4, ...CH5, ...CH6, ...CH7];
export const ZK_FRAMES = VOICE.total + END_CARD;

const at = (n: number) => VOICE.L(n).from;
const MUSIC: MusicPart[] = [
  { src: "thingsworthknowing/music/anthropy.m4a", from: 0, to: at(20) },
  { src: "thingsworthknowing/music/main_quest.m4a", from: at(20) - 30, to: at(36) },
  { src: "thingsworthknowing/music/cosmic_pulse.m4a", from: at(36) - 30, to: at(61) },
  { src: "thingsworthknowing/music/hero_journey.m4a", from: at(61) - 30, to: at(84) },
  { src: "thingsworthknowing/music/echo_in_the_canyon.m4a", from: at(84) - 30, to: at(106) },
  { src: "thingsworthknowing/music/long_distance.m4a", from: at(106) - 30, to: at(116) },
  { src: "thingsworthknowing/music/olympic.m4a", from: at(116) - 30, to: ZK_FRAMES },
];

export const Zuckerberg: React.FC<{ music?: "meta" | "youtube" }> = ({ music = "meta" }) => (
  <WideShow shots={ZK_SHOTS} v={VOICE} audio="legacy/zuckerberg/zuckerberg_voice.mp3" music={music} meta={MUSIC} youtube="alaska/audio/music_risen.mp3" endBg="#0D1030" />
);
