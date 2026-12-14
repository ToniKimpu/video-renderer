import timing from "./lines.json";
import { TWK_FOLLOW_FRAMES } from "../TWKFollow";
import { lineTiming, type Line } from "../lineTiming";

/**
 * ThingsWorthKnowing Taiwan: how a small island with nothing in the ground got rich (about 4:21).
 * Line starts and word times from forced alignment (scripts/twk_align.py taiwanrich --split 2,4,...,26).
 * Script: out/ThingsWorthKnowing/29_taiwanrich/script-mm.md, facts and both fact checks: facts.md there.
 * Plan: visual-plan.md there. Voice: Fenrir.
 */
const { cueAt, wordAt, speechEndFrame } = lineTiming("twrtwk", timing.lines as Line[], timing.speechEnd);

const L = (n: number) => cueAt(n - 1);
const W = (n: number, word: string) => wordAt(n - 1, word);

export const T = {
  l1: L(1), usd140: W(1, "၁၄၀"), taiwan1: W(1, "ထိုင်ဝမ်နိုင်ငံသား"), today1: W(1, "ဒီနေ့"), japan1: W(1, "ဂျပန်"), avg1: W(1, "ပျမ်းမျှ"), more1: W(1, "ပိုများ"),
  l2: L(2), x19: W(2, "၁၉"), oil2: W(2, "ရေနံ"), mount2: W(2, "တောင်တန်း"), island2: W(2, "ဒီကျွန်း"), how2: W(2, "ဘယ်လိုနည်း"),
  l3: L(3), y1949: W(3, "၁၉၄၉"), china3: W(3, "တရုတ်"), chiang: W(3, "ချန်ကေရှိတ်"), million3: W(3, "တစ်သန်း"), tw3: W(3, "ထိုင်ဝမ်ကျွန်း"), flee3: W(3, "ထွက်ပြေး"),
  l4: L(4), crowd4: W(4, "လူတွေပြည့်"), poor4: W(4, "ဆင်းရဲ"), fam4: W(4, "မိသားစု"), noland4: W(4, "ကိုယ်ပိုင်မြေ"), harvest4: W(4, "ထွက်သမျှ"), half4: W(4, "တစ်ဝက်"), landlord4: W(4, "မြေရှင်"),
  l5: L(5), reform5: W(5, "ပြုပြင်"), land5: W(5, "မြေယာ"), rent5: W(5, "မြေငှားခ"), p375: W(5, "၃၇"), limit5: W(5, "ကန့်သတ်"), gov5: W(5, "အစိုးရက"), buy5: W(5, "မြေကိုဝယ်"), farmers5: W(5, "လယ်သမားတွေဆီ"), sell5: W(5, "ပြန်ရောင်း"),
  l6: L(6), own6: W(6, "အပိုင်"), fam6: W(6, "မိသားစု"), save6: W(6, "ငွေစု"),
  l7: L(7), landlord7: W(7, "မြေရှင်"), shares7: W(7, "ရှယ်ယာ"), wealth7: W(7, "ကြွယ်ဝ"), rice7: W(7, "စပါးခင်း"), biz7: W(7, "စီးပွားရေး"),
  l8: L(8), asia8: W(8, "အာရှ"), commie: W(8, "ကွန်မြူနစ်"), usa8: W(8, "အမေရိကန်"), tw8: W(8, "ထိုင်ဝမ်ကို"), y15: W(8, "၁၅"), aid8: W(8, "အကူအညီငွေ"), usd8: W(8, "ဒေါ်လာ"),
  l9: L(9), end9: W(9, "ရပ်တန့်"), tw9: W(9, "ထိုင်ဝမ်အနေ"), feet9: W(9, "ကိုယ့်ခြေ"), must9: W(9, "မဖြစ်မနေ"),
  l10: L(10), world10: W(10, "တစ်ကမ္ဘာလုံး"), y1966: W(10, "၁၉၆၆"), kao: W(10, "ကောင်းရှုံ"), asia10: W(10, "အာရှ"), zone10: W(10, "ပို့ကုန်ဇုန်"), inzone: W(10, "အဲဒီဇုန်"), raw10: W(10, "ကုန်ကြမ်း"), taxfree: W(10, "အခွန်လွတ်"), make10: W(10, "ကုန်ချော"), ship10: W(10, "ပြန်လည်တင်ပို့"),
  l11: L(11), workers11: W(11, "အလုပ်သမား"), foreign11: W(11, "နိုင်ငံခြား"), soon11: W(11, "မကြာခင်"), thousands: W(11, "ထောင်နဲ့ချီ"), shops11: W(11, "အလုပ်ရုံ"),
  l12: L(12), umb: W(12, "ထီးတွေ"), shoes: W(12, "ဖိနပ်"), clothes: W(12, "အဝတ်"), toys: W(12, "ပလတ်စတစ်"), y1960: W(12, "၁၉၆၀"), y1980a: W(12, "၁၉၈၀"), biggest12: W(12, "ကမ္ဘာ့အကြီးဆုံး"), umbmaker: W(12, "ထီးထုတ်"),
  l13: L(13), export13: W(13, "ပို့ကုန်ဝင်ငွေ"), twothirds: W(13, "သုံးပုံနှစ်ပုံ"),
  l14: L(14), made: W(14, "Made"), parents: W(14, "သင့်မိဘ"), label14: W(14, "ဒီတံဆိပ်"),
  l15: L(15), wage15: W(15, "လုပ်အားခနဲ့"), landp: W(15, "မြေဈေး"), y1980b: W(15, "၁၉၈၀"), factories15: W(15, "စက်ရုံအများ"), china15: W(15, "တရုတ်"), move15: W(15, "ပြောင်းရွှေ့"),
  l16: L(16), cheaper16: W(16, "သူ့ထက်"), replaced: W(16, "အစားထိုး"), realize: W(16, "သဘောပေါက်"), noone: W(16, "ဘယ်သူမှ"), copy: W(16, "လိုက်တု"), labour16: W(16, "လုပ်အားအစား"), brain16: W(16, "ဦးနှောက်"),
  l17: L(17), y1973: W(17, "၁၉၇၃"), cos17: W(17, "ထိုင်ဝမ်ကုမ္ပဏီ"), tech17: W(17, "နည်းပညာ"), itri: W(17, "ITRI"),
  l18: L(18), y1980c: W(18, "၁၉၈၀"), usa18: W(18, "အမေရိကန်"), sv: W(18, "Silicon"), hsinchu: W(18, "Hsinchu"), abroad: W(18, "ပြည်ပ"), home18: W(18, "အိမ်ပြန်"),
  l19: L(19), invited19: W(19, "ဖိတ်ခေါ်"), texas: W(19, "Texas"), y25: W(19, "၂၅"), chip19: W(19, "ချစ်ပ်"), morris: W(19, "Morris"),
  l20: L(20), strange20: W(20, "ထူးဆန်း"), own20: W(20, "ကိုယ်ပိုင်"), others20: W(20, "တခြား"), company20: W(20, "ကုမ္ပဏီတစ်ခု"),
  l21: L(21), doubt: W(21, "သံသယ"), y1987: W(21, "၁၉၈၇"), age55: W(21, "အသက်"), govfund: W(21, "ရန်ပုံငွေ"), philips: W(21, "ဒတ်ခ်ျ"), tsmc21: W(21, "TSMC"),
  l22: L(22), industry22: W(22, "နည်းပညာလောက"), now22: W(22, "အခုဆိုရင်"), billions22: W(22, "ဘီလီယံချီ"), ownfab: W(22, "ကိုယ်ပိုင်စက်ရုံ"), design22: W(22, "ချစ်ပ်ဒီဇိုင်း"),
  l23: L(23), apple: W(23, "Apple"), nvidia: W(23, "Nvidia"), design23: W(23, "ဒီဇိုင်းဆွဲ"), tsmc23: W(23, "TSMC"),
  l24: L(24), advanced: W(24, "အဆင့်မြင့်"), ninety: W(24, "ဆယ်ပုံကိုးပုံ"), tsmc24: W(24, "TSMC"), usd24: W(24, "ဒေါ်လာ"), asia24: W(24, "အာရှ"),
  l25: L(25), ai: W(25, "AI"), y2024: W(25, "၂၀၂၄"), income25: W(25, "ပျမ်းမျှ"), japan25: W(25, "ဂျပန်"), pass25: W(25, "ကျော်တက်"),
  l26: L(26), gold26: W(26, "ရွှေ"), mount26: W(26, "တောင်တန်း"), step26: W(26, "တစ်ဆင့်ပြီး"), first26: W(26, "ပထမဆုံး"), umb26: W(26, "ထီးတွေ"), last26: W(26, "နောက်ဆုံး"), chips26: W(26, "ချစ်ပ်ပြား"),
  l27: L(27), now27: W(27, "အခု"), phone27: W(27, "ဖုန်း"), chip27: W(27, "ချစ်ပ်ပြားလေး"), all27: W(27, "အားလုံး"), island27: W(27, "ကျွန်းငယ်"),
} as const;

export const SPEECH_END = speechEndFrame;
export const SUBSCRIBE_AT = speechEndFrame + 12;
export const TOTAL_FRAMES = SUBSCRIBE_AT + TWK_FOLLOW_FRAMES + 20;

type LL = readonly [number, number];
/** Places (lon, lat). American places are given east of the date line (lon + 360) so Pacific shots show both sides. */
export const P = {
  taiwan: [120.95, 23.75], taipei: [121.53, 25.04], kaohsiung: [120.3, 22.62], hsinchu: [120.97, 24.79], westPlain: [120.45, 23.6],
  chinaCoast: [118.1, 24.8], mainland: [113, 30], fuzhou: [119.3, 26.07], japan: [138.5, 36.2], tokyo: [139.7, 35.7],
  myanmar: [96.0, 21.5], usa: [-98 + 360, 39], california: [-119.5 + 360, 37.0], sv: [-122.0 + 360, 37.4], dallas: [-96.8 + 360, 32.8],
} as const satisfies Record<string, LL>;
