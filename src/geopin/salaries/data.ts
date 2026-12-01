import timing from "./lines.json";
import { GEOPIN_FOLLOW_FRAMES } from "../brand/GeoPinFollow";
import { lineTiming, type Line } from "../../thingsworthknowing/lineTiming";

/**
 * GeoPin 26: the 5 countries with the highest average salaries (OECD Taxing Wages 2026, 2025 gross average wage).
 * Gemini voice (Fenrir), times from forced alignment (scripts/twk_align.py salaries --page geopin --split 1,5,9,12).
 * After line 1 the narration pauses for the progress bar (BAR frames); later moments shift by BAR.
 */
const lt = lineTiming("salaries", timing.lines as Line[], timing.speechEnd);

export const BAR_AT = lt.cueAt(1) - 10;
export const BAR = 60;

const sh = (fr: number) => (fr >= BAR_AT ? fr + BAR : fr);
const cueAt = (i: number) => sh(lt.cueAt(i));
const wordAt = (i: number, w: string) => sh(lt.wordAt(i, w));

export const T = {
  q: cueAt(0),
  bar: BAR_AT,
  us: cueAt(1),
  usWord: wordAt(1, "အမေရိကန်"),
  look: wordAt(1, "ကိန်းဂဏန်း"),
  oecd: cueAt(2),
  oecdWord: wordAt(2, "OECD"),
  tax: wordAt(2, "အခွန်မဆောင်ခင်"),
  r5: cueAt(3),
  nld: wordAt(3, "နယ်သာလန်"),
  nldV: wordAt(3, "၇၈,၀၀၀"),
  r4: cueAt(4),
  dnk: wordAt(4, "ဒိန်းမတ်"),
  dnkV: wordAt(4, "၈၁,၀၀၀"),
  law: wordAt(4, "ဥပဒေ"),
  noLaw: wordAt(4, "မရှိဘဲ"),
  union: wordAt(4, "အလုပ်သမားသမဂ္ဂ"),
  agree: wordAt(4, "ညှိနှိုင်း"),
  r3: cueAt(5),
  lux: wordAt(5, "လူဇင်ဘတ်"),
  luxV: wordAt(5, "၈၈,၀၀၀"),
  eu: wordAt(5, "ဥရောပသမဂ္ဂ"),
  r2: cueAt(6),
  pop: wordAt(6, "၄၀၀,၀၀၀"),
  cold: wordAt(6, "ရာသီဥတုအေး"),
  isl: wordAt(6, "အိုက်စလန်"),
  islV: wordAt(6, "၉၇,၀၀၀"),
  r1: cueAt(7),
  euro: wordAt(7, "ယူရို"),
  only: wordAt(7, "တစ်ခုတည်း"),
  che: cueAt(8),
  cheV: wordAt(8, "၁၂၁,၀၀၀"),
  full: wordAt(8, "အချိန်ပြည့်"),
  half: wordAt(8, "တစ်ဝက်"),
  chf: wordAt(8, "ဆွစ်ဖရန့်"),
  usa: cueAt(9),
  usaV: wordAt(9, "၇၃,၀၀၀"),
  notTop: wordAt(9, "မပါပါဘူး"),
  catch: cueAt(10),
  prices: wordAt(10, "ကုန်ဈေးနှုန်း"),
  ppp: cueAt(11),
  pppOecd: wordAt(11, "OECD"),
  change: wordAt(11, "ပြောင်းလဲ"),
  islDrop: cueAt(12),
  islTo9: wordAt(12, "နံပါတ် ၉"),
  deu: cueAt(13),
  deuTo2: wordAt(13, "နံပါတ် ၂"),
  stay: cueAt(14),
  cheStay: wordAt(14, "ဆွစ်ဇာလန်"),
  ask: cueAt(15),
  comment: wordAt(15, "ကွန်မန့်"),
  end: sh(lt.speechEndFrame),
};

export const AUDIO_SPLIT = BAR_AT;
export const SUBSCRIBE_AT = T.end + 6;
export const TOTAL_FRAMES = SUBSCRIBE_AT + GEOPIN_FOLLOW_FRAMES;
