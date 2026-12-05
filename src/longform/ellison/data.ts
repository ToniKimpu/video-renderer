import { chapterWord, layoutChapters } from "../_paper/LongformKit";
import { ATLAS_SUBSCRIBE_FRAMES } from "../../brand/AtlasSubscribe";
import ch1 from "./ch1/narration-timings.json";
import ch2 from "./ch2/narration-timings.json";
import ch3 from "./ch3/narration-timings.json";
import ch4 from "./ch4/narration-timings.json";
import ch5 from "./ch5/narration-timings.json";
import ch6 from "./ch6/narration-timings.json";

/**
 * AtlasBrief long-form 11: "How Larry Ellison Became the Richest Man Alive. Twice." (16:9, Gemini Fenrir, 6 chapters).
 * Chapters were voiced one by one (scripts/generate_longform_narration.py ellison …), so word frames are
 * chapter-relative; w() returns global frames. Script, facts, shot plan: out/AtlasBrief/longform/11_ellison/.
 * Word lookup is by prefix (w(1, "bill") also matches "billion"): pass nth or a longer word.
 */
export const CHAPTER_TITLES = ["RICHEST FOR AN AFTERNOON", "THE CIA'S DATABASE", "SELLING TOMORROW", "THE MAN HE WANTED TO BEAT", "THE CUSTOMER WHO'S AFRAID", "THE BILL"];

const RAW = [ch1, ch2, ch3, ch4, ch5, ch6] as unknown as Parameters<typeof layoutChapters>[0];
export const GAP = 20;
export const CHAPTERS = layoutChapters(RAW, CHAPTER_TITLES, GAP);
const wf = chapterWord("ellison");
/** Global frame of the nth spoken word starting with `word` in chapter `ch` (1-based). */
export const w = (ch: number, word: string, nth = 1) => CHAPTERS[ch - 1].from + wf(CHAPTERS[ch - 1], word, nth);
/** Global frame of a chapter start (1-based). */
export const c = (ch: number) => CHAPTERS[ch - 1].from;

export const SPEECH_END = CHAPTERS[5].from + CHAPTERS[5].duration - GAP;
export const SUBSCRIBE_AT = SPEECH_END + 30;
export const TOTAL_FRAMES = SUBSCRIBE_AT + ATLAS_SUBSCRIBE_FRAMES + 30;
