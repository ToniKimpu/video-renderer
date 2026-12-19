import V from "./voice.json";
import WORDS from "./words.json";
import { VoiceLine, WordMap, voiceOf } from "../_kit/Wide";
export type { Ctx, ShotC, ShotRow } from "../_kit/Shots";

/** Legacy Tales 08 — Mark Zuckerberg. Voice: VoxCPM own-voice clone at 1.12x (scripts/legacy_voxcpm_import.py) -> voice.json; word cues: scripts/legacy_word_times.py -> words.json. */
export const VOICE = voiceOf(V as unknown as { lines: VoiceLine[]; total: number }, WORDS as unknown as WordMap);

/** scene pictures (full paths written out: send-render collects assets by their literal path) */
export const S = {
  office: "legacy/zuckerberg/scenes/bg_zk_office_2012.png",
  yahoo: "legacy/zuckerberg/scenes/bg_zk_yahoo_exit.png",
  lobby: "legacy/zuckerberg/scenes/bg_zk_fb_lobby.png",
  road: "legacy/zuckerberg/scenes/bg_zk_road_split.png",
  small: "legacy/zuckerberg/scenes/bg_zk_small_office.png",
  dormNight: "legacy/zuckerberg/scenes/bg_zk_dorm_night.png",
  home: "legacy/zuckerberg/scenes/bg_zk_home_1990s.png",
  yard: "legacy/zuckerberg/scenes/bg_zk_harvard_yard.png",
  dorm: "legacy/zuckerberg/scenes/bg_zk_dorm_room.png",
  lawyers: "legacy/zuckerberg/scenes/bg_zk_lawyers.png",
  street: "legacy/zuckerberg/scenes/bg_zk_city_phones.png",
  igOffice: "legacy/zuckerberg/scenes/bg_zk_ig_office.png",
  meeting: "legacy/zuckerberg/scenes/bg_zk_meeting_room.png",
  court: "legacy/zuckerberg/scenes/bg_zk_courtroom.png",
  congress: "legacy/zuckerberg/scenes/bg_zk_congress_2018.png",
  holders: "legacy/zuckerberg/scenes/bg_zk_shareholders.png",
  stage: "legacy/zuckerberg/scenes/bg_zk_meta_stage.png",
  verse: "legacy/zuckerberg/scenes/bg_zk_metaverse.png",
  dc: "legacy/zuckerberg/scenes/bg_zk_ai_datacenter.png",
  earth: "legacy/zuckerberg/scenes/bg_zk_world_night.png",
};

/** real photos (Wikimedia Commons; credits in public/legacy/zuckerberg/photos/credits.json and the post caption) */
export const P = {
  koum: { src: "legacy/zuckerberg/photos/koum.jpg", credit: "Tech.eu · CC BY 2.0", ar: 801 / 1068, name: "Jan Koum" },
  saverin: { src: "legacy/zuckerberg/photos/saverin.jpg", credit: "Gravesv38 · CC BY-SA 3.0", ar: 824 / 1099, name: "Eduardo Saverin" },
  systrom: { src: "legacy/zuckerberg/photos/systrom.jpg", credit: "Christopher Michel · CC BY 2.0", ar: 1460 / 1881, name: "Kevin Systrom" },
  krieger: { src: "legacy/zuckerberg/photos/krieger.jpg", credit: "Christopher Michel · CC BY-SA 4.0", ar: 1920 / 2549, name: "Mike Krieger" },
  zuck: { src: "legacy/zuckerberg/photos/zuck_2019.jpg", credit: "Anthony Quintano · CC BY 2.0", ar: 1920 / 2559, name: "Mark Zuckerberg" },
};

export const FLOOR = 880;
