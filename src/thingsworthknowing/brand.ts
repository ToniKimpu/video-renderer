import { loadFont } from "@remotion/google-fonts/NotoSansMyanmar";

loadFont("normal", { weights: ["700", "900"], subsets: ["myanmar"] });

/** Western digits to Burmese digits. */
export const mm = (v: string | number) => String(v).replace(/\d/g, (d) => "၀၁၂၃၄၅၆၇၈၉"[Number(d)]);

/** The Subscribe & Follow card for the Page သိချင်စရာ. */
export const BRAND = { name: "သိချင်စရာ", tagline: "ဗဟုသုတ ရစရာလေးတွေ", button: "SUBSCRIBE & FOLLOW", done: "FOLLOWING ✓", avatar: "thingsworthknowing/brand/avatar.png", nameSize: 36, buttonSize: 22 };
