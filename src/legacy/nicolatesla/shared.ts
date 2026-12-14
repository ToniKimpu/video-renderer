import V from "./voice.json";
import WORDS from "./words.json";
import type { LBox } from "../_kit/Layout";
export type { Ctx, ShotC, ShotRow } from "../_kit/Shots";

/**
 * Legacy Tales 05 — Nikola Tesla. Shared timing for the chapter files (ch1.tsx … ch10.tsx).
 * Voice lines come from voice.json (scripts/legacy_voice.py); every line is the narrator. Look lines up with L(n).
 */
export type Line = { n: number; speaker: string; text: string; from: number; dur: number };
const LINES = V.lines as Line[];
export const L = (n: number): Line => {
  const l = LINES.find((x) => x.n === n);
  if (!l) throw new Error(`voice line ${n} missing`);
  return l;
};
export const VOICE_TOTAL = V.total as number;

/** estimated start (frames into line n) of each Burmese word — words.json from scripts/legacy_word_times.py */
export const wordsOf = (n: number): [string, number][] => ((WORDS as unknown as Record<string, [string, number][]>)[String(n)] ?? []);
/** frame (into line n) where the first word containing `word` starts; nth = which match (0 = first) */
export const wordAt = (n: number, word: string, nth = 0): number => {
  const hits = wordsOf(n).filter(([w]) => w.includes(word));
  if (!hits[nth]) throw new Error(`word "${word}" (#${nth}) not in line ${n}`);
  return hits[nth][1];
};

/** scene pictures (full paths written out: send-render collects assets by their literal path) */
export const S = {
  city: "legacy/nicolatesla/scenes/bg_nt_power_city.png",
  ny43: "legacy/nicolatesla/scenes/bg_nt_ny_1943.png",
  room: "legacy/nicolatesla/scenes/bg_nt_hotel_room.png",
  smiljan: "legacy/nicolatesla/scenes/bg_nt_smiljan.png",
  home: "legacy/nicolatesla/scenes/bg_nt_home.png",
  meadow: "legacy/nicolatesla/scenes/bg_nt_meadow.png",
  graz: "legacy/nicolatesla/scenes/bg_nt_graz_hall.png",
  budapest: "legacy/nicolatesla/scenes/bg_nt_budapest_park.png",
  harbor: "legacy/nicolatesla/scenes/bg_nt_ny_harbor_1884.png",
  works: "legacy/nicolatesla/scenes/bg_nt_edison_works.png",
  ditch: "legacy/nicolatesla/scenes/bg_nt_ny_street_ditch.png",
  lab: "legacy/nicolatesla/scenes/bg_nt_lab_1890s.png",
  chicago: "legacy/nicolatesla/scenes/bg_nt_chicago_fair.png",
  niagara: "legacy/nicolatesla/scenes/bg_nt_niagara.png",
  colorado: "legacy/nicolatesla/scenes/bg_nt_colorado.png",
  warden: "legacy/nicolatesla/scenes/bg_nt_wardenclyffe.png",
  park: "legacy/nicolatesla/scenes/bg_nt_bryant_park.png",
  office: "legacy/test_jpmorgan/scenes/bg_office.png",
};

/** subtitles sit at y 250 (two lines max) — every layout must treat this band as taken */
export const SUB_BAND: LBox = { id: "subs", x: 40, y: 230, w: 880, h: 200, fixed: true };
