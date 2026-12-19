import React from "react";
import { continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";

/** wait for a puppet picture before the frame is captured (SVG <image> has no built-in delayRender) */
const loaded = new Set<string>();
const usePicture = (src: string) => {
  const [h] = React.useState(() => (loaded.has(src) ? null : delayRender(`puppet ${src}`)));
  React.useEffect(() => {
    if (h === null) return;
    const img = new Image();
    const done = () => { loaded.add(src); continueRender(h); };
    img.onload = done; img.onerror = done;
    img.src = src;
  }, [h, src]);
};

/**
 * Legacy Tales page puppet. Google Flow draws each character with NO arms, NO legs and a blank face
 * (public/legacy/characters/*.png); this draws the rest in code, Crayon-Capital-like:
 *   arms  thin black strokes with an elbow worked out by 2-bone IK from a hand target (`armL`/`armR`,
 *         in arm-segment units from the shoulder; +x = outward from the body, +y = down). Presets in POSE.
 *   legs  thin strokes + small black shoes; `walk` = phase in radians (advance it while the body moves).
 *   face  dot eyes (blink every few seconds, `look` -1..1), eyebrows by `mood`, mouth (`talk` flaps it).
 *   body  gentle breathing / sway when idle, bob when walking.
 * Position: `x`,`y` = point between the feet on the floor; `h` = drawn height of the Flow picture in px.
 * Rig numbers are measured on the picture (see RIGS); add a rig per new character.
 */
export type Pt = { x: number; y: number };
export type Rig = {
  src: string; w: number; h: number;
  eyes: [Pt, Pt]; eyeR: number; brow: number; browLen: number;
  mouth: Pt; mouthW: number;
  shoulders: [Pt, Pt]; hips: [Pt, Pt];
  arm: number; leg: number; stroke: number; skin: string;
  /** Face already drawn in the picture (a real person's likeness): the code only blinks (skin lids over `eyes`)
   *  and, while talking or when `mouth` is set, covers the drawn mouth with a skin patch and draws its own. */
  face?: { skin: string; eyes: [Ell, Ell]; mouth: Ell; /** the picture has no eyes: draw dot eyes */ dots?: boolean };
  /** default thick sleeves + trousers for this rig (a `dressed` prop on <Puppet> still wins) */
  dressed?: { sleeve: string; legs: string };
};
export type Ell = { x: number; y: number; rx: number; ry: number };

const C = "legacy/characters/";
export const RIGS = {
  morgan: { src: "legacy/characters/lg_morgan_ref.png", w: 425, h: 739, eyes: [{ x: 166, y: 293 }, { x: 260, y: 293 }], eyeR: 9, brow: 21, browLen: 26,
    mouth: { x: 213, y: 414 }, mouthW: 30, shoulders: [{ x: 118, y: 494 }, { x: 296, y: 494 }], hips: [{ x: 182, y: 676 }, { x: 248, y: 676 }],
    arm: 86, leg: 100, stroke: 6, skin: "#F4C7A8" },
  morganSide: { src: "legacy/characters/lg_morgan_side.png", w: 579, h: 1080, eyes: [{ x: 304, y: 430 }, { x: 428, y: 430 }], eyeR: 12, brow: 28, browLen: 34,
    mouth: { x: 396, y: 604 }, mouthW: 40, shoulders: [{ x: 148, y: 698 }, { x: 418, y: 698 }], hips: [{ x: 258, y: 1015 }, { x: 330, y: 1015 }],
    arm: 125, leg: 145, stroke: 8, skin: "#F4C7A8" },
  banker: { src: "legacy/characters/lg_banker.png", w: 457, h: 881, eyes: [{ x: 168, y: 309 }, { x: 290, y: 309 }], eyeR: 11, brow: 25, browLen: 30,
    mouth: { x: 229, y: 458 }, mouthW: 34, shoulders: [{ x: 106, y: 558 }, { x: 336, y: 558 }], hips: [{ x: 196, y: 816 }, { x: 264, y: 816 }],
    arm: 104, leg: 120, stroke: 7, skin: "#F4C7A8" },
  broker: { src: "legacy/characters/lg_broker.png", w: 625, h: 1017, eyes: [{ x: 236, y: 354 }, { x: 378, y: 354 }], eyeR: 12, brow: 28, browLen: 34,
    mouth: { x: 307, y: 530 }, mouthW: 40, shoulders: [{ x: 186, y: 618 }, { x: 426, y: 618 }], hips: [{ x: 274, y: 952 }, { x: 342, y: 952 }],
    arm: 118, leg: 135, stroke: 8, skin: "#F4C7A8" },
  ma: { src: "legacy/characters/lg_ma_ref.png", w: 691, h: 1236, eyes: [{ x: 295, y: 390 }, { x: 478, y: 380 }], eyeR: 18, brow: 40, browLen: 60,
    mouth: { x: 391, y: 521 }, mouthW: 200, shoulders: [{ x: 178, y: 800 }, { x: 538, y: 800 }], hips: [{ x: 312, y: 1150 }, { x: 402, y: 1150 }],
    arm: 165, leg: 170, stroke: 10, skin: "#FFCAA8",
    face: { skin: "#FFCAA8", eyes: [{ x: 296, y: 389, rx: 56, ry: 22 }, { x: 478, y: 380, rx: 54, ry: 24 }], mouth: { x: 391, y: 521, rx: 120, ry: 23 } } },
  ma90s: { src: "legacy/characters/lg_ma_90s.png", w: 692, h: 1237, eyes: [{ x: 297, y: 396 }, { x: 476, y: 380 }], eyeR: 18, brow: 40, browLen: 60,
    mouth: { x: 391, y: 521 }, mouthW: 200, shoulders: [{ x: 178, y: 800 }, { x: 535, y: 800 }], hips: [{ x: 312, y: 1150 }, { x: 402, y: 1150 }],
    arm: 165, leg: 170, stroke: 10, skin: "#FFC9A6",
    face: { skin: "#FFC9A6", eyes: [{ x: 297, y: 395, rx: 54, ry: 22 }, { x: 476, y: 380, rx: 52, ry: 22 }], mouth: { x: 391, y: 521, rx: 116, ry: 23 } } },
  young: { src: "legacy/characters/lg_ma_young.png", w: 467, h: 1057, eyes: [{ x: 218, y: 270 }, { x: 322, y: 266 }], eyeR: 12, brow: 30, browLen: 40,
    mouth: { x: 268, y: 348 }, mouthW: 100, shoulders: [{ x: 112, y: 505 }, { x: 355, y: 505 }], hips: [{ x: 200, y: 975 }, { x: 270, y: 975 }],
    arm: 150, leg: 160, stroke: 9, skin: "#FFC5A0",
    face: { skin: "#FFC5A0", eyes: [{ x: 218, y: 270, rx: 32, ry: 15 }, { x: 322, y: 266, rx: 31, ry: 15 }], mouth: { x: 268, y: 348, rx: 55, ry: 14 } } },
  manager: { src: "legacy/characters/lg_kfc_manager.png", w: 595, h: 1152, eyes: [{ x: 230, y: 320 }, { x: 368, y: 320 }], eyeR: 14, brow: 35, browLen: 50,
    mouth: { x: 300, y: 447 }, mouthW: 120, shoulders: [{ x: 140, y: 600 }, { x: 455, y: 600 }], hips: [{ x: 260, y: 1065 }, { x: 335, y: 1065 }],
    arm: 150, leg: 150, stroke: 9, skin: "#F4C7A8",
    face: { skin: "#F4C7A8", eyes: [{ x: 230, y: 322, rx: 17, ry: 24 }, { x: 368, y: 322, rx: 17, ry: 24 }], mouth: { x: 300, y: 447, rx: 66, ry: 13 } } },
  son: { src: "legacy/characters/lg_son.png", w: 668, h: 1118, eyes: [{ x: 245, y: 345 }, { x: 432, y: 345 }], eyeR: 14, brow: 40, browLen: 60,
    mouth: { x: 338, y: 472 }, mouthW: 160, shoulders: [{ x: 165, y: 690 }, { x: 480, y: 690 }], hips: [{ x: 300, y: 1035 }, { x: 370, y: 1035 }],
    arm: 140, leg: 150, stroke: 9, skin: "#F4C7A8",
    face: { skin: "#F4C7A8", eyes: [{ x: 245, y: 345, rx: 43, ry: 18 }, { x: 432, y: 345, rx: 42, ry: 18 }], mouth: { x: 338, y: 472, rx: 86, ry: 17 } } },
  official: { src: "legacy/characters/lg_official.png", w: 582, h: 1193, eyes: [{ x: 209, y: 377 }, { x: 380, y: 377 }], eyeR: 14, brow: 40, browLen: 60,
    mouth: { x: 294, y: 544 }, mouthW: 140, shoulders: [{ x: 150, y: 690 }, { x: 440, y: 690 }], hips: [{ x: 260, y: 1110 }, { x: 330, y: 1110 }],
    arm: 150, leg: 150, stroke: 9, skin: "#F2C6A3",
    face: { skin: "#EEC9AC", eyes: [{ x: 209, y: 377, rx: 36, ry: 15 }, { x: 380, y: 377, rx: 36, ry: 15 }], mouth: { x: 294, y: 544, rx: 72, ry: 12 } } },
  huang: { src: "legacy/characters/lg_huang_ref.png", w: 705, h: 1284, eyes: [{ x: 262, y: 491 }, { x: 455, y: 491 }], eyeR: 19, brow: 42, browLen: 62,
    mouth: { x: 360, y: 655 }, mouthW: 125, shoulders: [{ x: 165, y: 890 }, { x: 545, y: 890 }], hips: [{ x: 310, y: 1195 }, { x: 394, y: 1195 }],
    arm: 171, leg: 177, stroke: 10, skin: "#FCB587",
    face: { skin: "#FCB587", eyes: [{ x: 262, y: 491, rx: 38, ry: 19 }, { x: 455, y: 491, rx: 38, ry: 19 }], mouth: { x: 360, y: 655, rx: 92, ry: 14 } } },
  huang93: { src: "legacy/characters/lg_huang_93.png", w: 705, h: 1284, eyes: [{ x: 262, y: 491 }, { x: 455, y: 491 }], eyeR: 19, brow: 42, browLen: 62,
    mouth: { x: 360, y: 655 }, mouthW: 125, shoulders: [{ x: 165, y: 890 }, { x: 545, y: 890 }], hips: [{ x: 310, y: 1195 }, { x: 394, y: 1195 }],
    arm: 171, leg: 177, stroke: 10, skin: "#FDB082",
    face: { skin: "#FDB082", eyes: [{ x: 262, y: 491, rx: 38, ry: 19 }, { x: 455, y: 491, rx: 38, ry: 19 }], mouth: { x: 360, y: 655, rx: 92, ry: 14 } } },
  huangTeen: { src: "legacy/characters/lg_huang_teen.png", w: 699, h: 1277, eyes: [{ x: 250, y: 490 }, { x: 447, y: 490 }], eyeR: 19, brow: 41, browLen: 62,
    mouth: { x: 350, y: 640 }, mouthW: 124, shoulders: [{ x: 165, y: 890 }, { x: 525, y: 890 }], hips: [{ x: 307, y: 1190 }, { x: 389, y: 1190 }],
    arm: 170, leg: 176, stroke: 10, skin: "#FBB486",
    face: { skin: "#FBB486", eyes: [{ x: 250, y: 490, rx: 46, ry: 18 }, { x: 447, y: 490, rx: 46, ry: 18 }], mouth: { x: 350, y: 640, rx: 106, ry: 20 } } },
  huangBoy: { src: "legacy/characters/lg_huang_boy.png", w: 691, h: 1235, eyes: [{ x: 242, y: 453 }, { x: 445, y: 453 }], eyeR: 18, brow: 40, browLen: 60,
    mouth: { x: 352, y: 606 }, mouthW: 120, shoulders: [{ x: 140, y: 900 }, { x: 545, y: 900 }], hips: [{ x: 305, y: 1148 }, { x: 385, y: 1148 }],
    arm: 165, leg: 170, stroke: 10, skin: "#FCB386",
    face: { skin: "#FCB386", eyes: [{ x: 242, y: 453, rx: 46, ry: 28 }, { x: 445, y: 453, rx: 46, ry: 28 }], mouth: { x: 352, y: 606, rx: 96, ry: 18 } } },
  brother: { src: "legacy/characters/lg_brother.png", w: 685, h: 1217, eyes: [{ x: 240, y: 439 }, { x: 445, y: 439 }], eyeR: 18, brow: 39, browLen: 59,
    mouth: { x: 342, y: 599 }, mouthW: 118, shoulders: [{ x: 150, y: 820 }, { x: 520, y: 820 }], hips: [{ x: 306, y: 1130 }, { x: 384, y: 1130 }],
    arm: 162, leg: 167, stroke: 10, skin: "#FCB07F",
    face: { skin: "#FCB07F", eyes: [{ x: 240, y: 439, rx: 48, ry: 25 }, { x: 445, y: 439, rx: 48, ry: 25 }], mouth: { x: 342, y: 599, rx: 72, ry: 11 } } },
  teacher: { src: "legacy/characters/lg_strict_teacher.png", w: 608, h: 1112, eyes: [{ x: 217, y: 371 }, { x: 398, y: 371 }], eyeR: 16, brow: 36, browLen: 54,
    mouth: { x: 306, y: 510 }, mouthW: 108, shoulders: [{ x: 122, y: 700 }, { x: 482, y: 700 }], hips: [{ x: 269, y: 1025 }, { x: 341, y: 1025 }],
    arm: 148, leg: 153, stroke: 9, skin: "#F5C8AB",
    face: { skin: "#F5C8AB", eyes: [{ x: 217, y: 371, rx: 24, ry: 24 }, { x: 398, y: 371, rx: 24, ry: 24 }], mouth: { x: 306, y: 510, rx: 76, ry: 17 } } },
  engA: { src: "legacy/characters/lg_engineer_a.png", w: 585, h: 1036, eyes: [{ x: 203, y: 318 }, { x: 382, y: 318 }], eyeR: 15, brow: 34, browLen: 50,
    mouth: { x: 295, y: 441 }, mouthW: 101, shoulders: [{ x: 110, y: 640 }, { x: 470, y: 640 }], hips: [{ x: 258, y: 950 }, { x: 326, y: 950 }],
    arm: 138, leg: 142, stroke: 8, skin: "#F4C6AC",
    face: { skin: "#F4C6AC", eyes: [{ x: 203, y: 318, rx: 20, ry: 28 }, { x: 382, y: 318, rx: 20, ry: 28 }], mouth: { x: 295, y: 441, rx: 60, ry: 13 } } },
  engB: { src: "legacy/characters/lg_engineer_b.png", w: 671, h: 1275, eyes: [{ x: 252, y: 503 }, { x: 430, y: 503 }], eyeR: 19, brow: 41, browLen: 62,
    mouth: { x: 342, y: 667 }, mouthW: 124, shoulders: [{ x: 150, y: 880 }, { x: 520, y: 880 }], hips: [{ x: 297, y: 1188 }, { x: 379, y: 1188 }],
    arm: 170, leg: 175, stroke: 10, skin: "#F5C7AD",
    face: { skin: "#F5C7AD", eyes: [{ x: 252, y: 503, rx: 24, ry: 30 }, { x: 430, y: 503, rx: 24, ry: 30 }], mouth: { x: 342, y: 667, rx: 72, ry: 11 } } },
  professor: { src: "legacy/characters/lg_professor.png", w: 768, h: 1165, eyes: [{ x: 312, y: 428 }, { x: 475, y: 428 }], eyeR: 17, brow: 38, browLen: 57,
    mouth: { x: 395, y: 592 }, mouthW: 113, shoulders: [{ x: 210, y: 780 }, { x: 570, y: 780 }], hips: [{ x: 354, y: 1078 }, { x: 430, y: 1078 }],
    arm: 156, leg: 160, stroke: 9, skin: "#F7C8AE",
    face: { skin: "#F7C8AE", eyes: [{ x: 312, y: 428, rx: 32, ry: 28 }, { x: 475, y: 428, rx: 32, ry: 28 }], mouth: { x: 395, y: 592, rx: 36, ry: 10 } } },
  student: { src: "legacy/characters/lg_student.png", w: 615, h: 1146, eyes: [{ x: 222, y: 370 }, { x: 395, y: 370 }], eyeR: 17, brow: 37, browLen: 56,
    mouth: { x: 308, y: 480 }, mouthW: 111, shoulders: [{ x: 125, y: 720 }, { x: 490, y: 720 }], hips: [{ x: 271, y: 1058 }, { x: 345, y: 1058 }],
    arm: 153, leg: 158, stroke: 9, skin: "#F7C9AF",
    face: { skin: "#F7C9AF", eyes: [{ x: 222, y: 370, rx: 20, ry: 28 }, { x: 395, y: 370, rx: 20, ry: 28 }], mouth: { x: 308, y: 480, rx: 70, ry: 18 } } },
  researcher: { src: "legacy/characters/lg_researcher.png", w: 562, h: 1142, eyes: [{ x: 205, y: 315 }, { x: 352, y: 315 }], eyeR: 17, brow: 37, browLen: 55,
    mouth: { x: 282, y: 435 }, mouthW: 111, shoulders: [{ x: 105, y: 650 }, { x: 450, y: 650 }], hips: [{ x: 243, y: 1055 }, { x: 317, y: 1055 }],
    arm: 152, leg: 157, stroke: 9, skin: "#F6C8AE",
    face: { skin: "#F6C8AE", eyes: [{ x: 205, y: 315, rx: 20, ry: 26 }, { x: 352, y: 315, rx: 20, ry: 26 }], mouth: { x: 282, y: 435, rx: 48, ry: 12 } } },
  senator: { src: "legacy/characters/lg_senator.png", w: 614, h: 1141, eyes: [{ x: 220, y: 382 }, { x: 398, y: 382 }], eyeR: 17, brow: 37, browLen: 55,
    mouth: { x: 308, y: 531 }, mouthW: 111, shoulders: [{ x: 135, y: 720 }, { x: 495, y: 720 }], hips: [{ x: 273, y: 1054 }, { x: 347, y: 1054 }],
    arm: 152, leg: 157, stroke: 9, skin: "#F6C7AD",
    face: { skin: "#F6C7AD", eyes: [{ x: 220, y: 382, rx: 24, ry: 24 }, { x: 398, y: 382, rx: 24, ry: 24 }], mouth: { x: 308, y: 531, rx: 72, ry: 18 } } },
  secretary: { src: "legacy/characters/lg_secretary.png", w: 708, h: 1063, eyes: [{ x: 277, y: 350 }, { x: 437, y: 350 }], eyeR: 15, brow: 34, browLen: 52,
    mouth: { x: 358, y: 463 }, mouthW: 103, shoulders: [{ x: 175, y: 660 }, { x: 525, y: 660 }], hips: [{ x: 321, y: 976 }, { x: 389, y: 976 }],
    arm: 142, leg: 146, stroke: 9, skin: "#F5C6AC",
    face: { skin: "#F5C6AC", eyes: [{ x: 277, y: 350, rx: 26, ry: 28 }, { x: 437, y: 350, rx: 26, ry: 28 }], mouth: { x: 358, y: 463, rx: 62, ry: 14 } } },
  spokesman: { src: "legacy/characters/lg_cn_spokesman.png", w: 615, h: 1095, eyes: [{ x: 225, y: 349 }, { x: 392, y: 349 }], eyeR: 16, brow: 35, browLen: 53,
    mouth: { x: 308, y: 497 }, mouthW: 106, shoulders: [{ x: 125, y: 700 }, { x: 490, y: 700 }], hips: [{ x: 275, y: 1008 }, { x: 345, y: 1008 }],
    arm: 146, leg: 151, stroke: 9, skin: "#F5C9A2",
    face: { skin: "#F5C9A2", eyes: [{ x: 225, y: 349, rx: 33, ry: 21 }, { x: 392, y: 349, rx: 33, ry: 21 }], mouth: { x: 308, y: 497, rx: 66, ry: 16 } } },
  // Legacy 03 — Elon Musk (2026-12-10)
  musk: { src: "legacy/characters/lg_musk_ref.png", w: 646, h: 1313, eyes: [{ x: 258, y: 415 }, { x: 450, y: 418 }], eyeR: 18, brow: 50, browLen: 70,
    mouth: { x: 355, y: 615 }, mouthW: 150, shoulders: [{ x: 150, y: 880 }, { x: 495, y: 880 }], hips: [{ x: 290, y: 1215 }, { x: 362, y: 1215 }],
    arm: 170, leg: 172, stroke: 10, skin: "#F3BE9C",
    face: { skin: "#F3BE9C", eyes: [{ x: 258, y: 415, rx: 46, ry: 20 }, { x: 450, y: 418, rx: 46, ry: 20 }], mouth: { x: 355, y: 617, rx: 98, ry: 22 } } },
  muskYoung: { src: "legacy/characters/lg_musk_young.png", w: 675, h: 1313, eyes: [{ x: 289, y: 415 }, { x: 479, y: 418 }], eyeR: 18, brow: 50, browLen: 70,
    mouth: { x: 384, y: 618 }, mouthW: 150, shoulders: [{ x: 185, y: 875 }, { x: 530, y: 875 }], hips: [{ x: 320, y: 1215 }, { x: 392, y: 1215 }],
    arm: 170, leg: 172, stroke: 10, skin: "#F5BD9C",
    face: { skin: "#F5BD9C", eyes: [{ x: 289, y: 415, rx: 46, ry: 20 }, { x: 479, y: 418, rx: 46, ry: 20 }], mouth: { x: 384, y: 620, rx: 98, ry: 22 } } },
  muskToday: { src: "legacy/characters/lg_musk_today.png", w: 646, h: 1313, eyes: [{ x: 259, y: 415 }, { x: 451, y: 418 }], eyeR: 18, brow: 50, browLen: 70,
    mouth: { x: 364, y: 620 }, mouthW: 150, shoulders: [{ x: 150, y: 880 }, { x: 500, y: 880 }], hips: [{ x: 290, y: 1215 }, { x: 362, y: 1215 }],
    arm: 170, leg: 172, stroke: 10, skin: "#F5BD9A",
    face: { skin: "#F5BD9A", eyes: [{ x: 259, y: 415, rx: 46, ry: 20 }, { x: 451, y: 418, rx: 46, ry: 20 }], mouth: { x: 364, y: 622, rx: 98, ry: 22 } } },
  kimball: { src: "legacy/characters/lg_kimball.png", w: 646, h: 1313, eyes: [{ x: 258, y: 415 }, { x: 452, y: 418 }], eyeR: 18, brow: 50, browLen: 70,
    mouth: { x: 355, y: 622 }, mouthW: 150, shoulders: [{ x: 150, y: 880 }, { x: 495, y: 880 }], hips: [{ x: 290, y: 1215 }, { x: 362, y: 1215 }],
    arm: 170, leg: 172, stroke: 10, skin: "#F4BE9C",
    face: { skin: "#F4BE9C", eyes: [{ x: 258, y: 415, rx: 46, ry: 20 }, { x: 452, y: 418, rx: 46, ry: 20 }], mouth: { x: 355, y: 624, rx: 100, ry: 30 } } },
  ruDesigner: { src: "legacy/characters/lg_ru_designer.png", w: 652, h: 1347, eyes: [{ x: 232, y: 425 }, { x: 421, y: 425 }], eyeR: 18, brow: 50, browLen: 70,
    mouth: { x: 329, y: 610 }, mouthW: 140, shoulders: [{ x: 160, y: 880 }, { x: 500, y: 880 }], hips: [{ x: 296, y: 1245 }, { x: 370, y: 1245 }],
    arm: 172, leg: 175, stroke: 10, skin: "#F2C4A3",
    face: { skin: "#F2C4A3", eyes: [{ x: 232, y: 425, rx: 42, ry: 19 }, { x: 421, y: 425, rx: 42, ry: 19 }], mouth: { x: 329, y: 610, rx: 80, ry: 16 } } },
  supplier: { src: "legacy/characters/lg_supplier.png", w: 646, h: 1343, eyes: [{ x: 217, y: 425 }, { x: 412, y: 422 }], eyeR: 18, brow: 50, browLen: 70,
    mouth: { x: 322, y: 600 }, mouthW: 140, shoulders: [{ x: 160, y: 880 }, { x: 490, y: 880 }], hips: [{ x: 294, y: 1245 }, { x: 366, y: 1245 }],
    arm: 172, leg: 175, stroke: 10, skin: "#F1C3A2",
    face: { skin: "#F1C3A2", eyes: [{ x: 217, y: 425, rx: 44, ry: 19 }, { x: 412, y: 422, rx: 44, ry: 19 }], mouth: { x: 322, y: 600, rx: 92, ry: 18 } } },
  silhouette: { src:"legacy/characters/lg_silhouette.png", w: 665, h: 1137, eyes: [{ x: 230, y: 300 }, { x: 430, y: 300 }], eyeR: 17, brow: 37, browLen: 55,
    mouth: { x: 330, y: 420 }, mouthW: 110, shoulders: [{ x: 190, y: 830 }, { x: 482, y: 830 }], hips: [{ x: 293, y: 1050 }, { x: 367, y: 1050 }],
    arm: 152, leg: 156, stroke: 9, skin: "#000000",
    face: { skin: "#000000", eyes: [{ x: 230, y: 300, rx: 40, ry: 20 }, { x: 430, y: 300, rx: 40, ry: 20 }], mouth: { x: 330, y: 420, rx: 60, ry: 15 } } },
  // Legacy 04 — Warren Buffett (2026-12-13): faces are drawn in the pictures
  wbRef: { src: "legacy/characters/lg_wb_ref.png", w: 409, h: 698, eyes: [{ x: 152, y: 226 }, { x: 259, y: 226 }], eyeR: 11, brow: 26, browLen: 38,
    mouth: { x: 205, y: 312 }, mouthW: 116, shoulders: [{ x: 102, y: 450 }, { x: 308, y: 450 }], hips: [{ x: 176, y: 622 }, { x: 234, y: 622 }],
    arm: 100, leg: 100, stroke: 6, skin: "#F7C7A5",
    face: { skin: "#F7C7A5", eyes: [{ x: 152, y: 226, rx: 17, ry: 12 }, { x: 259, y: 226, rx: 17, ry: 12 }], mouth: { x: 205, y: 312, rx: 58, ry: 14 } } },
  wbYoung: { src: "legacy/characters/lg_wb_young.png", w: 409, h: 712, eyes: [{ x: 152, y: 240 }, { x: 258, y: 240 }], eyeR: 11, brow: 26, browLen: 38,
    mouth: { x: 205, y: 328 }, mouthW: 116, shoulders: [{ x: 105, y: 460 }, { x: 306, y: 460 }], hips: [{ x: 176, y: 636 }, { x: 234, y: 636 }],
    arm: 100, leg: 100, stroke: 6, skin: "#F7C7A5",
    face: { skin: "#F7C7A5", eyes: [{ x: 152, y: 240, rx: 16, ry: 12 }, { x: 258, y: 240, rx: 16, ry: 12 }], mouth: { x: 205, y: 328, rx: 58, ry: 14 } } },
  wbBoy: { src: "legacy/characters/lg_wb_boy.png", w: 425, h: 702, eyes: [{ x: 163, y: 245 }, { x: 270, y: 245 }], eyeR: 11, brow: 26, browLen: 38,
    mouth: { x: 213, y: 322 }, mouthW: 104, shoulders: [{ x: 105, y: 450 }, { x: 320, y: 450 }], hips: [{ x: 185, y: 628 }, { x: 242, y: 628 }],
    arm: 100, leg: 100, stroke: 6, skin: "#F6C6A6",
    face: { skin: "#F6C6A6", eyes: [{ x: 163, y: 245, rx: 25, ry: 19 }, { x: 270, y: 245, rx: 25, ry: 19 }], mouth: { x: 213, y: 322, rx: 52, ry: 14 } } },
  wbTeen: { src: "legacy/characters/lg_wb_teen.png", w: 425, h: 729, eyes: [{ x: 159, y: 255 }, { x: 266, y: 255 }], eyeR: 11, brow: 26, browLen: 38,
    mouth: { x: 214, y: 345 }, mouthW: 120, shoulders: [{ x: 105, y: 480 }, { x: 320, y: 480 }], hips: [{ x: 185, y: 648 }, { x: 242, y: 648 }],
    arm: 100, leg: 100, stroke: 6, skin: "#F6C6A6",
    face: { skin: "#F6C6A6", eyes: [{ x: 159, y: 255, rx: 17, ry: 12 }, { x: 266, y: 255, rx: 17, ry: 12 }], mouth: { x: 214, y: 345, rx: 60, ry: 16 } } },
  wbMid: { src: "legacy/characters/lg_wb_mid.png", w: 409, h: 698, eyes: [{ x: 151, y: 226 }, { x: 258, y: 226 }], eyeR: 11, brow: 26, browLen: 38,
    mouth: { x: 205, y: 313 }, mouthW: 116, shoulders: [{ x: 102, y: 450 }, { x: 308, y: 450 }], hips: [{ x: 176, y: 620 }, { x: 234, y: 620 }],
    arm: 100, leg: 100, stroke: 6, skin: "#F7C7A5",
    face: { skin: "#F7C7A5", eyes: [{ x: 151, y: 226, rx: 17, ry: 12 }, { x: 258, y: 226, rx: 17, ry: 12 }], mouth: { x: 205, y: 313, rx: 58, ry: 14 } } },
  wbDoris: { src: "legacy/characters/lg_wb_doris.png", w: 477, h: 666, eyes: [{ x: 177, y: 228 }, { x: 300, y: 228 }], eyeR: 11, brow: 26, browLen: 38,
    mouth: { x: 240, y: 303 }, mouthW: 72, shoulders: [{ x: 140, y: 440 }, { x: 340, y: 440 }], hips: [{ x: 210, y: 588 }, { x: 268, y: 588 }],
    arm: 100, leg: 100, stroke: 6, skin: "#F8CBAE",
    face: { skin: "#F8CBAE", eyes: [{ x: 177, y: 228, rx: 24, ry: 11 }, { x: 300, y: 228, rx: 24, ry: 11 }], mouth: { x: 240, y: 303, rx: 36, ry: 11 } } },
  wbGraham: { src: "legacy/characters/lg_wb_graham.png", w: 407, h: 669, eyes: [{ x: 151, y: 212 }, { x: 256, y: 212 }], eyeR: 11, brow: 26, browLen: 38,
    mouth: { x: 204, y: 287 }, mouthW: 64, shoulders: [{ x: 112, y: 420 }, { x: 298, y: 420 }], hips: [{ x: 176, y: 592 }, { x: 232, y: 592 }],
    arm: 100, leg: 100, stroke: 6, skin: "#F6C6A9",
    face: { skin: "#F6C6A9", eyes: [{ x: 151, y: 212, rx: 14, ry: 12 }, { x: 256, y: 212, rx: 14, ry: 12 }], mouth: { x: 204, y: 287, rx: 32, ry: 10 } } },
  wbCleaner: { src: "legacy/characters/lg_wb_cleaner.png", w: 473, h: 768, eyes: [{ x: 179, y: 286 }, { x: 297, y: 286 }], eyeR: 11, brow: 26, browLen: 38,
    mouth: { x: 238, y: 392 }, mouthW: 60, shoulders: [{ x: 138, y: 510 }, { x: 342, y: 510 }], hips: [{ x: 206, y: 700 }, { x: 266, y: 700 }],
    arm: 100, leg: 100, stroke: 6, skin: "#E5AE7F",
    face: { skin: "#E5AE7F", eyes: [{ x: 179, y: 286, rx: 15, ry: 15 }, { x: 297, y: 286, rx: 15, ry: 15 }], mouth: { x: 238, y: 392, rx: 30, ry: 24 } } },
  wbDavidson: { src: "legacy/characters/lg_wb_davidson.png", w: 429, h: 747, eyes: [{ x: 165, y: 255 }, { x: 265, y: 255 }], eyeR: 11, brow: 26, browLen: 38,
    mouth: { x: 217, y: 360 }, mouthW: 100, shoulders: [{ x: 112, y: 500 }, { x: 322, y: 500 }], hips: [{ x: 186, y: 668 }, { x: 242, y: 668 }],
    arm: 100, leg: 100, stroke: 6, skin: "#F6C6A9",
    face: { skin: "#F6C6A9", eyes: [{ x: 165, y: 255, rx: 13, ry: 19 }, { x: 265, y: 255, rx: 13, ry: 19 }], mouth: { x: 217, y: 360, rx: 50, ry: 14 } } },
  wbStanton: { src: "legacy/characters/lg_wb_stanton.png", w: 429, h: 746, eyes: [{ x: 158, y: 251 }, { x: 272, y: 251 }], eyeR: 11, brow: 26, browLen: 38,
    mouth: { x: 215, y: 348 }, mouthW: 92, shoulders: [{ x: 108, y: 480 }, { x: 322, y: 480 }], hips: [{ x: 186, y: 668 }, { x: 242, y: 668 }],
    arm: 100, leg: 100, stroke: 6, skin: "#F7C3A5",
    face: { skin: "#F7C3A5", eyes: [{ x: 158, y: 251, rx: 12, ry: 12 }, { x: 272, y: 251, rx: 12, ry: 12 }], mouth: { x: 215, y: 348, rx: 46, ry: 10 } } },
  wbDirector: { src: "legacy/characters/lg_wb_director.png", w: 438, h: 708, eyes: [{ x: 170, y: 212 }, { x: 268, y: 212 }], eyeR: 11, brow: 26, browLen: 38,
    mouth: { x: 219, y: 290 }, mouthW: 136, shoulders: [{ x: 112, y: 460 }, { x: 332, y: 460 }], hips: [{ x: 190, y: 645 }, { x: 246, y: 645 }],
    arm: 100, leg: 100, stroke: 6, skin: "#F8C6AD",
    face: { skin: "#F8C6AD", eyes: [{ x: 170, y: 212, rx: 11, ry: 11 }, { x: 268, y: 212, rx: 11, ry: 11 }], mouth: { x: 219, y: 290, rx: 68, ry: 16 }, dots: true } },
  wbMunger: { src: "legacy/characters/lg_wb_munger.png", w: 495, h: 741, eyes: [{ x: 175, y: 220 }, { x: 320, y: 220 }], eyeR: 11, brow: 26, browLen: 38,
    mouth: { x: 248, y: 317 }, mouthW: 92, shoulders: [{ x: 118, y: 470 }, { x: 382, y: 470 }], hips: [{ x: 218, y: 662 }, { x: 276, y: 662 }],
    arm: 100, leg: 100, stroke: 6, skin: "#F5C4A8",
    face: { skin: "#F5C4A8", eyes: [{ x: 175, y: 220, rx: 22, ry: 11 }, { x: 320, y: 220, rx: 22, ry: 11 }], mouth: { x: 248, y: 317, rx: 46, ry: 10 } } },
  // Legacy 05 — Nikola Tesla (2026-12-14): faces drawn in the pictures (ChatGPT likeness → Flow)
  nt: { src: "legacy/characters/lg_nt_ref.png", w: 611, h: 1302, eyes: [{ x: 222, y: 362 }, { x: 397, y: 362 }], eyeR: 16, brow: 36, browLen: 54,
    mouth: { x: 300, y: 553 }, mouthW: 92, shoulders: [{ x: 122, y: 790 }, { x: 489, y: 790 }], hips: [{ x: 263, y: 1240 }, { x: 347, y: 1240 }],
    arm: 165, leg: 175, stroke: 10, skin: "#F3C8A6",
    face: { skin: "#F3C8A6", eyes: [{ x: 222, y: 362, rx: 28, ry: 14 }, { x: 397, y: 362, rx: 28, ry: 14 }], mouth: { x: 300, y: 553, rx: 46, ry: 12 } } , dressed: { sleeve: "#2B2A2E", legs: "#2B2A2E" } },
  ntBoy: { src: "legacy/characters/lg_nt_boy.png", w: 619, h: 1310, eyes: [{ x: 219, y: 406 }, { x: 387, y: 406 }], eyeR: 16, brow: 36, browLen: 54,
    mouth: { x: 300, y: 537 }, mouthW: 104, shoulders: [{ x: 123, y: 800 }, { x: 496, y: 800 }], hips: [{ x: 267, y: 1248 }, { x: 351, y: 1248 }],
    arm: 165, leg: 175, stroke: 10, skin: "#F6C8A6",
    face: { skin: "#F6C8A6", eyes: [{ x: 219, y: 406, rx: 32, ry: 20 }, { x: 387, y: 406, rx: 32, ry: 20 }], mouth: { x: 300, y: 537, rx: 52, ry: 14 } } , dressed: { sleeve: "#3B302A", legs: "#3B302A" } },
  ntStudent: { src: "legacy/characters/lg_nt_student.png", w: 612, h: 1302, eyes: [{ x: 219, y: 365 }, { x: 400, y: 365 }], eyeR: 16, brow: 36, browLen: 54,
    mouth: { x: 306, y: 545 }, mouthW: 88, shoulders: [{ x: 122, y: 790 }, { x: 490, y: 790 }], hips: [{ x: 264, y: 1240 }, { x: 348, y: 1240 }],
    arm: 165, leg: 175, stroke: 10, skin: "#F4C7A6",
    face: { skin: "#F4C7A6", eyes: [{ x: 219, y: 365, rx: 28, ry: 14 }, { x: 400, y: 365, rx: 28, ry: 14 }], mouth: { x: 306, y: 545, rx: 44, ry: 12 } } , dressed: { sleeve: "#3A332E", legs: "#2E2A27" } },
  ntWorker: { src: "legacy/characters/lg_nt_worker.png", w: 630, h: 1321, eyes: [{ x: 231, y: 388 }, { x: 406, y: 388 }], eyeR: 16, brow: 36, browLen: 54,
    mouth: { x: 318, y: 565 }, mouthW: 90, shoulders: [{ x: 126, y: 800 }, { x: 504, y: 800 }], hips: [{ x: 273, y: 1259 }, { x: 357, y: 1259 }],
    arm: 165, leg: 175, stroke: 10, skin: "#F3C7A4",
    face: { skin: "#F3C7A4", eyes: [{ x: 231, y: 388, rx: 30, ry: 14 }, { x: 406, y: 388, rx: 30, ry: 14 }], mouth: { x: 318, y: 565, rx: 45, ry: 12 } } , dressed: { sleeve: "#6B5A45", legs: "#4A3F33" } },
  ntOld: { src: "legacy/characters/lg_nt_old.png", w: 611, h: 1302, eyes: [{ x: 221, y: 365 }, { x: 391, y: 365 }], eyeR: 16, brow: 36, browLen: 54,
    mouth: { x: 306, y: 556 }, mouthW: 88, shoulders: [{ x: 122, y: 790 }, { x: 489, y: 790 }], hips: [{ x: 263, y: 1240 }, { x: 347, y: 1240 }],
    arm: 165, leg: 175, stroke: 10, skin: "#EEC2A0",
    face: { skin: "#EEC2A0", eyes: [{ x: 221, y: 365, rx: 28, ry: 14 }, { x: 391, y: 365, rx: 28, ry: 14 }], mouth: { x: 306, y: 556, rx: 44, ry: 12 } } , dressed: { sleeve: "#2B2A2E", legs: "#2B2A2E" } },
  dane: { src: "legacy/characters/lg_nt_dane.png", w: 612, h: 1306, eyes: [{ x: 216, y: 378 }, { x: 391, y: 378 }], eyeR: 16, brow: 36, browLen: 54,
    mouth: { x: 306, y: 540 }, mouthW: 128, shoulders: [{ x: 122, y: 800 }, { x: 490, y: 800 }], hips: [{ x: 264, y: 1244 }, { x: 348, y: 1244 }],
    arm: 165, leg: 175, stroke: 10, skin: "#F5C5A0",
    face: { skin: "#F5C5A0", eyes: [{ x: 216, y: 378, rx: 26, ry: 20 }, { x: 391, y: 378, rx: 26, ry: 20 }], mouth: { x: 306, y: 540, rx: 64, ry: 16 } } , dressed: { sleeve: "#F3EEE4", legs: "#2E3A55" } },
  ntFather: { src: "legacy/characters/lg_nt_father.png", w: 592, h: 1281, eyes: [{ x: 225, y: 506 }, { x: 372, y: 506 }], eyeR: 16, brow: 36, browLen: 54,
    mouth: { x: 300, y: 631 }, mouthW: 60, shoulders: [{ x: 112, y: 800 }, { x: 480, y: 800 }], hips: [{ x: 254, y: 1219 }, { x: 338, y: 1219 }],
    arm: 160, leg: 170, stroke: 10, skin: "#F3C5AA",
    face: { skin: "#F3C5AA", eyes: [{ x: 225, y: 506, rx: 15, ry: 17 }, { x: 372, y: 506, rx: 15, ry: 17 }], mouth: { x: 300, y: 631, rx: 30, ry: 10 } } , dressed: { sleeve: "#1F1F22", legs: "#1F1F22" } },
  ntMother: { src: "legacy/characters/lg_nt_mother.png", w: 601, h: 1239, eyes: [{ x: 231, y: 331 }, { x: 365, y: 331 }], eyeR: 16, brow: 36, browLen: 54,
    mouth: { x: 306, y: 431 }, mouthW: 68, shoulders: [{ x: 120, y: 660 }, { x: 481, y: 660 }], hips: [{ x: 258, y: 1177 }, { x: 342, y: 1177 }],
    arm: 155, leg: 165, stroke: 9, skin: "#F4C6AE",
    face: { skin: "#F4C6AE", eyes: [{ x: 231, y: 331, rx: 14, ry: 14 }, { x: 365, y: 331, rx: 14, ry: 14 }], mouth: { x: 306, y: 431, rx: 34, ry: 9 } } , dressed: { sleeve: "#7A2E2E", legs: "#3A2A2A" } },
  batchelor: { src: "legacy/characters/lg_batchelor.png", w: 589, h: 1017, eyes: [{ x: 212, y: 281 }, { x: 377, y: 281 }], eyeR: 16, brow: 36, browLen: 54,
    mouth: { x: 294, y: 400 }, mouthW: 100, shoulders: [{ x: 106, y: 620 }, { x: 483, y: 620 }], hips: [{ x: 252, y: 955 }, { x: 336, y: 955 }],
    arm: 140, leg: 150, stroke: 9, skin: "#F3C4AB",
    face: { skin: "#F3C4AB", eyes: [{ x: 212, y: 281, rx: 13, ry: 17 }, { x: 377, y: 281, rx: 13, ry: 17 }], mouth: { x: 294, y: 400, rx: 50, ry: 12 } } , dressed: { sleeve: "#5A4636", legs: "#4A3A2E" } },
  edison: { src: "legacy/characters/lg_edison_ref.png", w: 671, h: 1262, eyes: [{ x: 237, y: 429 }, { x: 431, y: 429 }], eyeR: 16, brow: 36, browLen: 54,
    mouth: { x: 337, y: 619 }, mouthW: 120, shoulders: [{ x: 127, y: 780 }, { x: 544, y: 780 }], hips: [{ x: 293, y: 1200 }, { x: 377, y: 1200 }],
    arm: 165, leg: 175, stroke: 10, skin: "#F7CBA8",
    face: { skin: "#F7CBA8", eyes: [{ x: 237, y: 429, rx: 38, ry: 16 }, { x: 431, y: 429, rx: 38, ry: 16 }], mouth: { x: 337, y: 619, rx: 60, ry: 12 } } , dressed: { sleeve: "#232326", legs: "#232326" } },
  westinghouse: { src: "legacy/characters/lg_westinghouse_ref.png", w: 623, h: 1304, eyes: [{ x: 198, y: 331 }, { x: 341, y: 328 }], eyeR: 16, brow: 36, browLen: 54,
    mouth: { x: 287, y: 592 }, mouthW: 100, shoulders: [{ x: 118, y: 780 }, { x: 505, y: 780 }], hips: [{ x: 269, y: 1242 }, { x: 353, y: 1242 }],
    arm: 165, leg: 175, stroke: 10, skin: "#F0BF9F",
    face: { skin: "#F0BF9F", eyes: [{ x: 198, y: 331, rx: 25, ry: 16 }, { x: 341, y: 328, rx: 25, ry: 16 }], mouth: { x: 287, y: 592, rx: 50, ry: 14 } } , dressed: { sleeve: "#232326", legs: "#232326" } },
  // Legacy 06 Robert Downey Jr. (2026-12-15)
  rdj: { src: "legacy/characters/lg_rdj_ref.png", w: 811, h: 1576, eyes: [{ x: 362, y: 555 }, { x: 590, y: 555 }], eyeR: 26, brow: 42, browLen: 64,
    mouth: { x: 475, y: 772 }, mouthW: 200, shoulders: [{ x: 105, y: 1100 }, { x: 725, y: 1100 }], hips: [{ x: 370, y: 1500 }, { x: 460, y: 1500 }],
    arm: 197, leg: 205, stroke: 13, skin: "#FED4AB",
    face: { skin: "#FED4AB", eyes: [{ x: 362, y: 555, rx: 58, ry: 26 }, { x: 590, y: 555, rx: 58, ry: 26 }], mouth: { x: 475, y: 772, rx: 100, ry: 14 } }, dressed: { sleeve: "#262E45", legs: "#262E45" } },
  rdjYoung: { src: "legacy/characters/lg_rdj_young.png", w: 715, h: 1285, eyes: [{ x: 310, y: 475 }, { x: 500, y: 475 }], eyeR: 22, brow: 38, browLen: 55,
    mouth: { x: 390, y: 650 }, mouthW: 184, shoulders: [{ x: 160, y: 880 }, { x: 560, y: 880 }], hips: [{ x: 315, y: 1220 }, { x: 405, y: 1220 }],
    arm: 161, leg: 167, stroke: 10, skin: "#F7C9A7",
    face: { skin: "#F7C9A7", eyes: [{ x: 310, y: 475, rx: 50, ry: 24 }, { x: 500, y: 475, rx: 50, ry: 24 }], mouth: { x: 390, y: 650, rx: 92, ry: 14 } }, dressed: { sleeve: "#3A3F4E", legs: "#2E3240" } },
  rdjBoy: { src: "legacy/characters/lg_rdj_boy.png", w: 701, h: 1370, eyes: [{ x: 318, y: 485 }, { x: 515, y: 485 }], eyeR: 22, brow: 42, browLen: 55,
    mouth: { x: 410, y: 660 }, mouthW: 190, shoulders: [{ x: 95, y: 950 }, { x: 610, y: 950 }], hips: [{ x: 310, y: 1300 }, { x: 400, y: 1300 }],
    arm: 171, leg: 178, stroke: 11, skin: "#FED3A8",
    face: { skin: "#FED3A8", eyes: [{ x: 318, y: 485, rx: 50, ry: 26 }, { x: 515, y: 485, rx: 50, ry: 26 }], mouth: { x: 410, y: 660, rx: 95, ry: 16 } }, dressed: { sleeve: "#D9822B", legs: "#3B4A6B" } },
  rdjChaplin: { src: "legacy/characters/lg_rdj_chaplin.png", w: 638, h: 1266, eyes: [{ x: 290, y: 487 }, { x: 460, y: 487 }], eyeR: 22, brow: 35, browLen: 53,
    mouth: { x: 365, y: 650 }, mouthW: 156, shoulders: [{ x: 110, y: 880 }, { x: 510, y: 880 }], hips: [{ x: 265, y: 1205 }, { x: 355, y: 1205 }],
    arm: 158, leg: 165, stroke: 10, skin: "#FED3A6",
    face: { skin: "#FED3A6", eyes: [{ x: 290, y: 487, rx: 48, ry: 22 }, { x: 460, y: 487, rx: 48, ry: 22 }], mouth: { x: 365, y: 650, rx: 78, ry: 10 } }, dressed: { sleeve: "#1E1E1E", legs: "#1E1E1E" } },
  rdjDark: { src: "legacy/characters/lg_rdj_dark.png", w: 747, h: 1373, eyes: [{ x: 340, y: 490 }, { x: 540, y: 490 }], eyeR: 25, brow: 38, browLen: 61,
    mouth: { x: 437, y: 682 }, mouthW: 150, shoulders: [{ x: 125, y: 900 }, { x: 640, y: 900 }], hips: [{ x: 345, y: 1310 }, { x: 435, y: 1310 }],
    arm: 172, leg: 178, stroke: 11, skin: "#FDD4A8",
    face: { skin: "#FDD4A8", eyes: [{ x: 340, y: 490, rx: 55, ry: 24 }, { x: 540, y: 490, rx: 55, ry: 24 }], mouth: { x: 437, y: 682, rx: 75, ry: 12 } }, dressed: { sleeve: "#3C4446", legs: "#2F3436" } },
  rdjTux: { src: "legacy/characters/lg_rdj_tux.png", w: 694, h: 1364, eyes: [{ x: 305, y: 480 }, { x: 505, y: 480 }], eyeR: 22, brow: 35, browLen: 55,
    mouth: { x: 400, y: 668 }, mouthW: 180, shoulders: [{ x: 95, y: 950 }, { x: 610, y: 950 }], hips: [{ x: 310, y: 1300 }, { x: 400, y: 1300 }],
    arm: 170, leg: 177, stroke: 11, skin: "#FED3A8",
    face: { skin: "#FED3A8", eyes: [{ x: 305, y: 480, rx: 50, ry: 22 }, { x: 505, y: 480, rx: 50, ry: 22 }], mouth: { x: 400, y: 668, rx: 90, ry: 24 } }, dressed: { sleeve: "#1C1C1E", legs: "#1C1C1E" } },
  rdjSr: { src: "legacy/characters/lg_rdj_sr.png", w: 632, h: 1285, eyes: [{ x: 237, y: 400 }, { x: 392, y: 398 }], eyeR: 14, brow: 22, browLen: 33,
    mouth: { x: 320, y: 540 }, mouthW: 150, shoulders: [{ x: 85, y: 820 }, { x: 550, y: 820 }], hips: [{ x: 270, y: 1220 }, { x: 360, y: 1220 }],
    arm: 161, leg: 167, stroke: 10, skin: "#F4BC97",
    face: { skin: "#F4BC97", eyes: [{ x: 237, y: 400, rx: 30, ry: 14 }, { x: 392, y: 398, rx: 30, ry: 14 }], mouth: { x: 320, y: 540, rx: 75, ry: 12 } }, dressed: { sleeve: "#6B4226", legs: "#2B2622" } },
  gibson: { src: "legacy/characters/lg_rdj_gibson.png", w: 835, h: 1566, eyes: [{ x: 295, y: 545 }, { x: 500, y: 540 }], eyeR: 25, brow: 35, browLen: 61,
    mouth: { x: 410, y: 755 }, mouthW: 190, shoulders: [{ x: 125, y: 1080 }, { x: 720, y: 1080 }], hips: [{ x: 380, y: 1490 }, { x: 470, y: 1490 }],
    arm: 196, leg: 204, stroke: 13, skin: "#FBCFA4",
    face: { skin: "#FBCFA4", eyes: [{ x: 295, y: 545, rx: 55, ry: 22 }, { x: 500, y: 540, rx: 55, ry: 22 }], mouth: { x: 410, y: 755, rx: 95, ry: 18 } }, dressed: { sleeve: "#22252E", legs: "#22252E" } },
  favreau: { src: "legacy/characters/lg_rdj_favreau.png", w: 629, h: 1237, eyes: [{ x: 218, y: 395 }, { x: 400, y: 395 }], eyeR: 19, brow: 29, browLen: 46,
    mouth: { x: 315, y: 550 }, mouthW: 170, shoulders: [{ x: 75, y: 820 }, { x: 555, y: 820 }], hips: [{ x: 270, y: 1175 }, { x: 360, y: 1175 }],
    arm: 155, leg: 161, stroke: 10, skin: "#FAB782",
    face: { skin: "#FAB782", eyes: [{ x: 218, y: 395, rx: 42, ry: 18 }, { x: 400, y: 395, rx: 42, ry: 18 }], mouth: { x: 315, y: 550, rx: 85, ry: 28 } }, dressed: { sleeve: "#2E2626", legs: "#2E2626" } },
  susan: { src: "legacy/characters/lg_rdj_susan.png", w: 614, h: 1053, eyes: [{ x: 228, y: 320 }, { x: 388, y: 320 }], eyeR: 8, brow: 35, browLen: 20,
    mouth: { x: 308, y: 432 }, mouthW: 110, shoulders: [{ x: 110, y: 650 }, { x: 500, y: 650 }], hips: [{ x: 262, y: 990 }, { x: 352, y: 990 }],
    arm: 132, leg: 137, stroke: 8, skin: "#F2C3A7",
    face: { skin: "#F2C3A7", eyes: [{ x: 228, y: 320, rx: 18, ry: 22 }, { x: 388, y: 320, rx: 18, ry: 22 }], mouth: { x: 308, y: 432, rx: 55, ry: 12 } }, dressed: { sleeve: "#2A2A2A", legs: "#2A2A2A" } },
  // Legacy 07 J.P. Morgan (2026-12-17): faces drawn in the pictures (ChatGPT from public-domain photos)
  jpm: { src: "legacy/characters/lg_jpm_ref.png", w: 941, h: 1655, eyes: [{ x: 360, y: 385 }, { x: 530, y: 383 }], eyeR: 22, brow: 45, browLen: 66,
    mouth: { x: 437, y: 604 }, mouthW: 80, shoulders: [{ x: 150, y: 930 }, { x: 802, y: 930 }], hips: [{ x: 432, y: 1540 }, { x: 522, y: 1540 }],
    arm: 207, leg: 215, stroke: 13, skin: "#FBCCA5",
    face: { skin: "#FBCCA5", eyes: [{ x: 360, y: 385, rx: 44, ry: 20 }, { x: 530, y: 383, rx: 44, ry: 20 }], mouth: { x: 437, y: 604, rx: 40, ry: 12 } }, dressed: { sleeve: "#33302F", legs: "#33302F" } },
  jpmCarnegie: { src: "legacy/characters/lg_jpm_carnegie.png", w: 786, h: 1543, eyes: [{ x: 309, y: 444 }, { x: 522, y: 444 }], eyeR: 24, brow: 42, browLen: 62,
    mouth: { x: 429, y: 640 }, mouthW: 184, shoulders: [{ x: 140, y: 965 }, { x: 645, y: 965 }], hips: [{ x: 350, y: 1405 }, { x: 440, y: 1405 }],
    arm: 193, leg: 201, stroke: 12, skin: "#FCD1AE",
    face: { skin: "#FCD1AE", eyes: [{ x: 309, y: 444, rx: 50, ry: 22 }, { x: 522, y: 444, rx: 50, ry: 22 }], mouth: { x: 429, y: 640, rx: 92, ry: 10 } }, dressed: { sleeve: "#332E2D", legs: "#332E2D" } },
  jpmJunius: { src: "legacy/characters/lg_jpm_junius.png", w: 863, h: 1637, eyes: [{ x: 335, y: 512 }, { x: 574, y: 512 }], eyeR: 24, brow: 44, browLen: 65,
    mouth: { x: 459, y: 745 }, mouthW: 216, shoulders: [{ x: 178, y: 1060 }, { x: 690, y: 1060 }], hips: [{ x: 388, y: 1505 }, { x: 478, y: 1505 }],
    arm: 205, leg: 213, stroke: 13, skin: "#FDD1AE",
    face: { skin: "#FDD1AE", eyes: [{ x: 335, y: 512, rx: 54, ry: 22 }, { x: 574, y: 512, rx: 54, ry: 22 }], mouth: { x: 459, y: 745, rx: 108, ry: 12 } }, dressed: { sleeve: "#36322E", legs: "#36322E" } },
  jpmDrexel: { src: "legacy/characters/lg_jpm_drexel.png", w: 781, h: 1549, eyes: [{ x: 307, y: 434 }, { x: 529, y: 434 }], eyeR: 22, brow: 42, browLen: 62,
    mouth: { x: 419, y: 674 }, mouthW: 100, shoulders: [{ x: 140, y: 965 }, { x: 655, y: 965 }], hips: [{ x: 352, y: 1412 }, { x: 442, y: 1412 }],
    arm: 194, leg: 201, stroke: 12, skin: "#FDD3AD",
    face: { skin: "#FDD3AD", eyes: [{ x: 307, y: 434, rx: 52, ry: 20 }, { x: 529, y: 434, rx: 52, ry: 20 }], mouth: { x: 419, y: 674, rx: 50, ry: 8 } }, dressed: { sleeve: "#403C3B", legs: "#403C3B" } },
  jpmSide: { src: "legacy/characters/lg_jpm_side.png", w: 677, h: 1267, eyes: [{ x: 384, y: 255 }, { x: 513, y: 253 }], eyeR: 18, brow: 34, browLen: 51,
    mouth: { x: 464, y: 443 }, mouthW: 48, shoulders: [{ x: 77, y: 706 }, { x: 597, y: 706 }], hips: [{ x: 301, y: 1171 }, { x: 381, y: 1171 }],
    arm: 158, leg: 165, stroke: 10, skin: "#FBCBA2",
    face: { skin: "#FBCBA2", eyes: [{ x: 384, y: 255, rx: 30, ry: 16 }, { x: 513, y: 253, rx: 24, ry: 16 }], mouth: { x: 464, y: 443, rx: 24, ry: 9 } }, dressed: { sleeve: "#363030", legs: "#363030" } },
  jpmHat: { src: "legacy/characters/lg_jpm_hat.png", w: 664, h: 1319, eyes: [{ x: 236, y: 320 }, { x: 378, y: 318 }], eyeR: 19, brow: 36, browLen: 53,
    mouth: { x: 300, y: 509 }, mouthW: 60, shoulders: [{ x: 85, y: 726 }, { x: 577, y: 726 }], hips: [{ x: 290, y: 1219 }, { x: 370, y: 1219 }],
    arm: 165, leg: 171, stroke: 11, skin: "#FAC9A0",
    face: { skin: "#FAC9A0", eyes: [{ x: 236, y: 320, rx: 36, ry: 17 }, { x: 378, y: 318, rx: 36, ry: 17 }], mouth: { x: 300, y: 509, rx: 30, ry: 10 } }, dressed: { sleeve: "#2D2E29", legs: "#2D2E29" } },
  jpmYoung: { src: "legacy/characters/lg_jpm_young.png", w: 689, h: 1316, eyes: [{ x: 246, y: 296 }, { x: 394, y: 292 }], eyeR: 20, brow: 36, browLen: 53,
    mouth: { x: 321, y: 472 }, mouthW: 124, shoulders: [{ x: 77, y: 729 }, { x: 615, y: 729 }], hips: [{ x: 305, y: 1221 }, { x: 385, y: 1221 }],
    arm: 164, leg: 171, stroke: 11, skin: "#FBCAA1",
    face: { skin: "#FBCAA1", eyes: [{ x: 246, y: 296, rx: 36, ry: 18 }, { x: 394, y: 292, rx: 36, ry: 18 }], mouth: { x: 321, y: 472, rx: 62, ry: 9 } }, dressed: { sleeve: "#443F3B", legs: "#443F3B" } },
  jpmBoy: { src: "legacy/characters/lg_jpm_boy.png", w: 689, h: 1316, eyes: [{ x: 246, y: 296 }, { x: 394, y: 292 }], eyeR: 20, brow: 36, browLen: 53,
    mouth: { x: 317, y: 470 }, mouthW: 124, shoulders: [{ x: 67, y: 734 }, { x: 619, y: 734 }], hips: [{ x: 305, y: 1221 }, { x: 385, y: 1221 }],
    arm: 164, leg: 171, stroke: 11, skin: "#FAC79C",
    face: { skin: "#FAC79C", eyes: [{ x: 246, y: 296, rx: 36, ry: 18 }, { x: 394, y: 292, rx: 36, ry: 18 }], mouth: { x: 317, y: 470, rx: 62, ry: 9 } }, dressed: { sleeve: "#45403C", legs: "#45403C" } },
  jpmMid: { src: "legacy/characters/lg_jpm_mid.png", w: 686, h: 1298, eyes: [{ x: 244, y: 277 }, { x: 391, y: 275 }], eyeR: 20, brow: 35, browLen: 52,
    mouth: { x: 310, y: 477 }, mouthW: 60, shoulders: [{ x: 75, y: 723 }, { x: 617, y: 723 }], hips: [{ x: 301, y: 1204 }, { x: 381, y: 1204 }],
    arm: 162, leg: 169, stroke: 10, skin: "#FACAA2",
    face: { skin: "#FACAA2", eyes: [{ x: 244, y: 277, rx: 36, ry: 18 }, { x: 391, y: 275, rx: 36, ry: 18 }], mouth: { x: 310, y: 477, rx: 30, ry: 10 } }, dressed: { sleeve: "#36312E", legs: "#36312E" } },
  // Legacy 08 Zuckerberg (2026-12-19): ChatGPT bean cartoon from the F8 2019 photo (CC BY 2.0); face drawn in the picture
  zk: { src: "legacy/characters/lg_zk_ref.png", w: 774, h: 1502, eyes: [{ x: 295, y: 425 }, { x: 515, y: 425 }], eyeR: 20, brow: 70, browLen: 70,
    mouth: { x: 402, y: 645 }, mouthW: 190, shoulders: [{ x: 128, y: 975 }, { x: 650, y: 975 }], hips: [{ x: 345, y: 1425 }, { x: 430, y: 1425 }],
    arm: 200, leg: 190, stroke: 13, skin: "#FDD0AF",
    face: { skin: "#FDD0AF", eyes: [{ x: 295, y: 425, rx: 56, ry: 24 }, { x: 515, y: 425, rx: 56, ry: 24 }], mouth: { x: 402, y: 648, rx: 108, ry: 28 } }, dressed: { sleeve: "#9A98A0", legs: "#3A4150" } },
  // Legacy 08 Zuckerberg poses from Flow (attach lg_zk_ref); measured 2026-12-19
  zkSide: { src: "legacy/characters/lg_zk_side.png", w: 600, h: 1238, eyes: [{ x: 105, y: 345 }, { x: 250, y: 345 }], eyeR: 17, brow: 50, browLen: 55,
    mouth: { x: 185, y: 530 }, mouthW: 140, shoulders: [{ x: 110, y: 830 }, { x: 490, y: 830 }], hips: [{ x: 264, y: 1173 }, { x: 336, y: 1173 }],
    arm: 165, leg: 157, stroke: 11, skin: "#FDD0AF",
    face: { skin: "#FDD0AF", eyes: [{ x: 105, y: 345, rx: 26, ry: 15 }, { x: 250, y: 345, rx: 26, ry: 15 }], mouth: { x: 185, y: 530, rx: 70, ry: 14 } }, dressed: { sleeve: "#9A98A0", legs: "#3A4150" } },
  zkShock: { src: "legacy/characters/lg_zk_shock.png", w: 639, h: 1238, eyes: [{ x: 240, y: 345 }, { x: 425, y: 345 }], eyeR: 17, brow: 50, browLen: 55,
    mouth: { x: 330, y: 545 }, mouthW: 90, shoulders: [{ x: 131, y: 825 }, { x: 511, y: 825 }], hips: [{ x: 285, y: 1173 }, { x: 357, y: 1173 }],
    arm: 165, leg: 157, stroke: 11, skin: "#FDD0AF",
    face: { skin: "#FDD0AF", eyes: [{ x: 240, y: 345, rx: 40, ry: 26 }, { x: 425, y: 345, rx: 40, ry: 26 }], mouth: { x: 330, y: 545, rx: 45, ry: 34 } }, dressed: { sleeve: "#9A98A0", legs: "#3A4150" } },
  zkWorried: { src: "legacy/characters/lg_zk_worried.png", w: 639, h: 1238, eyes: [{ x: 240, y: 345 }, { x: 425, y: 345 }], eyeR: 17, brow: 50, browLen: 55,
    mouth: { x: 330, y: 535 }, mouthW: 150, shoulders: [{ x: 131, y: 825 }, { x: 511, y: 825 }], hips: [{ x: 285, y: 1173 }, { x: 357, y: 1173 }],
    arm: 165, leg: 157, stroke: 11, skin: "#FDD0AF",
    face: { skin: "#FDD0AF", eyes: [{ x: 240, y: 345, rx: 40, ry: 22 }, { x: 425, y: 345, rx: 40, ry: 22 }], mouth: { x: 330, y: 535, rx: 75, ry: 15 } }, dressed: { sleeve: "#9A98A0", legs: "#3A4150" } },
  zkYoung: { src: "legacy/characters/lg_zk_young.png", w: 659, h: 1259, eyes: [{ x: 245, y: 370 }, { x: 425, y: 370 }], eyeR: 17, brow: 50, browLen: 55,
    mouth: { x: 340, y: 540 }, mouthW: 160, shoulders: [{ x: 140, y: 840 }, { x: 520, y: 840 }], hips: [{ x: 294, y: 1194 }, { x: 366, y: 1194 }],
    arm: 168, leg: 159, stroke: 11, skin: "#FDD0AF",
    face: { skin: "#FDD0AF", eyes: [{ x: 245, y: 370, rx: 42, ry: 22 }, { x: 425, y: 370, rx: 42, ry: 22 }], mouth: { x: 340, y: 540, rx: 80, ry: 16 } }, dressed: { sleeve: "#A8A296", legs: "#3A4150" } },
  zkBoy: { src: "legacy/characters/lg_zk_boy.png", w: 659, h: 1259, eyes: [{ x: 250, y: 375 }, { x: 430, y: 375 }], eyeR: 17, brow: 50, browLen: 55,
    mouth: { x: 330, y: 540 }, mouthW: 160, shoulders: [{ x: 140, y: 840 }, { x: 520, y: 840 }], hips: [{ x: 294, y: 1194 }, { x: 366, y: 1194 }],
    arm: 168, leg: 159, stroke: 11, skin: "#FDD0AF",
    face: { skin: "#FDD0AF", eyes: [{ x: 250, y: 375, rx: 42, ry: 22 }, { x: 430, y: 375, rx: 42, ry: 22 }], mouth: { x: 330, y: 540, rx: 80, ry: 18 } }, dressed: { sleeve: "#3E4E70", legs: "#3A4150" } },
  zkSuit: { src: "legacy/characters/lg_zk_suit.png", w: 640, h: 1238, eyes: [{ x: 250, y: 348 }, { x: 430, y: 348 }], eyeR: 17, brow: 50, browLen: 55,
    mouth: { x: 335, y: 530 }, mouthW: 140, shoulders: [{ x: 133, y: 825 }, { x: 513, y: 825 }], hips: [{ x: 287, y: 1173 }, { x: 359, y: 1173 }],
    arm: 165, leg: 157, stroke: 11, skin: "#FDD0AF",
    face: { skin: "#FDD0AF", eyes: [{ x: 250, y: 348, rx: 40, ry: 22 }, { x: 430, y: 348, rx: 40, ry: 22 }], mouth: { x: 335, y: 530, rx: 70, ry: 14 } }, dressed: { sleeve: "#232A40", legs: "#232A40" } },
  zkMeta: { src: "legacy/characters/lg_zk_meta.png", w: 639, h: 1257, eyes: [{ x: 250, y: 360 }, { x: 425, y: 360 }], eyeR: 17, brow: 50, browLen: 55,
    mouth: { x: 335, y: 540 }, mouthW: 180, shoulders: [{ x: 131, y: 835 }, { x: 511, y: 835 }], hips: [{ x: 285, y: 1192 }, { x: 357, y: 1192 }],
    arm: 167, leg: 159, stroke: 11, skin: "#FDD0AF",
    face: { skin: "#FDD0AF", eyes: [{ x: 250, y: 360, rx: 40, ry: 22 }, { x: 425, y: 360, rx: 40, ry: 22 }], mouth: { x: 335, y: 540, rx: 90, ry: 18 } }, dressed: { sleeve: "#26262A", legs: "#3A4150" } },
  zkVr: { src: "legacy/characters/lg_zk_vr.png", w: 642, h: 1238, eyes: [{ x: 250, y: 330 }, { x: 425, y: 330 }], eyeR: 17, brow: 50, browLen: 55,
    mouth: { x: 330, y: 560 }, mouthW: 160, shoulders: [{ x: 131, y: 825 }, { x: 511, y: 825 }], hips: [{ x: 285, y: 1173 }, { x: 357, y: 1173 }],
    arm: 165, leg: 157, stroke: 11, skin: "#FDD0AF",
    face: { skin: "#FDD0AF", eyes: [{ x: 250, y: 330, rx: 1, ry: 1 }, { x: 425, y: 330, rx: 1, ry: 1 }], mouth: { x: 330, y: 560, rx: 80, ry: 30 } }, dressed: { sleeve: "#9A98A0", legs: "#3A4150" } },
} satisfies Record<string, Rig>;
export type RigName = keyof typeof RIGS;

/** Hand targets (arm-segment units; +x outward, +y down; reach is 2). */
export const POSE = {
  down: { x: 0.25, y: 1.9 },
  relaxed: { x: 0.55, y: 1.75 },
  hip: { x: 0.15, y: 1.25 },
  forward: { x: 1.25, y: 1.1 },
  desk: { x: 0.55, y: 1.45 },
  point: { x: 1.9, y: -0.35 },
  up: { x: 0.55, y: -1.85 },
  panic: { x: 1.05, y: -1.55 },
  wave: { x: 1.0, y: -1.45 },
  ear: { x: 0.45, y: -1.75 },
  shrug: { x: 1.35, y: -0.6 },
} satisfies Record<string, Pt>;
export const mixPose = (a: Pt, b: Pt, t: number): Pt => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

export type Mood = "calm" | "angry" | "worried" | "raised" | "sad";
type Props = {
  rig: RigName; x: number; y: number; h: number;
  flip?: boolean; armL?: Pt; armR?: Pt; walk?: number | null; talk?: boolean;
  mood?: Mood; mouth?: "flat" | "smile" | "frown" | "o"; look?: number; seed?: number; // mouth: drawn-face rigs leave it unset to keep the drawn smile
  holdR?: React.ReactNode; holdL?: React.ReactNode; tint?: string; opacity?: number; still?: boolean;
  /** eyes closed the whole time (asleep) */
  sleep?: boolean;
  /** thick sleeves + hands and trousers + shoes instead of stick limbs (for thumbnails / close-ups); colours of sleeve and trousers */
  dressed?: { sleeve: string; legs: string };
};

function ik(s: Pt, t: Pt, L: number, side: 1 | -1): { e: Pt; h: Pt } {
  // t in outward units -> picture px
  let dx = t.x * side * L, dy = t.y * L;
  let d = Math.hypot(dx, dy);
  const max = 2 * L * 0.995;
  if (d > max) { dx *= max / d; dy *= max / d; d = max; }
  const hgt = Math.sqrt(Math.max(0, L * L - (d / 2) ** 2));
  let nx = -dy / (d || 1), ny = dx / (d || 1);
  if (nx * side < 0) { nx = -nx; ny = -ny; } // elbow bends outward
  return { e: { x: s.x + dx / 2 + nx * hgt, y: s.y + dy / 2 + ny * hgt }, h: { x: s.x + dx, y: s.y + dy } };
}

export const Puppet: React.FC<Props> = ({ rig: rn, x, y, h, flip, armL = POSE.down, armR = POSE.down, walk = null, talk, mood = "calm",
  mouth: mouthSet, look = 0, seed = 0, holdR, holdL, tint, opacity = 1, still, sleep, dressed: dressedProp }) => {
  const f = useCurrentFrame();
  const r: Rig = RIGS[rn];
  const dressed = dressedProp ?? r.dressed;
  const mouth = mouthSet ?? "flat";
  const k = h / r.h;
  const feetY = r.hips[0].y + r.leg;
  const mx = r.w * 0.75, top = 0, W = r.w + mx * 2, H = feetY + r.stroke * 3;
  const cx = (r.hips[0].x + r.hips[1].x) / 2;

  // body motion
  const walking = walk !== null && walk !== undefined;
  const ph = walking ? (walk as number) : 0;
  const bob = walking ? -Math.abs(Math.sin(ph)) * r.leg * 0.12 : 0;
  const breath = still ? 0 : Math.sin((f + seed * 37) / 17) * 0.008;
  const sway = still ? 0 : walking ? Math.sin(ph) * 2.2 : Math.sin((f + seed * 53) / 41) * 0.8;

  // legs
  const stride = r.leg * 0.45, lift = r.leg * 0.22;
  const feet = r.hips.map((hp, i) => {
    const s = i === 0 ? 1 : -1;
    const fx = walking ? stride * Math.sin(ph) * s : (i === 0 ? -r.leg * 0.08 : r.leg * 0.08);
    const fy = walking ? -lift * Math.max(0, Math.cos(ph) * s) : 0;
    return { x: hp.x + fx, y: feetY + fy };
  });

  // blink
  const period = 95 + (seed % 5) * 13;
  const blink = !!sleep || (!still && ((f + seed * 29) % period) < 4);
  // mouth open amount
  const open = talk ? Math.abs(Math.sin(f * 0.85 + seed) * 0.6 + Math.sin(f * 1.63 + seed * 2) * 0.4) : 0;

  const lk = look * r.eyeR * 0.55;
  const midX = (r.eyes[0].x + r.eyes[1].x) / 2;
  const browTilt = { calm: 0, angry: 0.35, worried: -0.35, raised: 0, sad: -0.25 }[mood];
  const browLift = mood === "raised" ? r.brow * 0.45 : mood === "worried" ? r.brow * 0.15 : 0;
  const sw = r.stroke;

  usePicture(staticFile(r.src));
  const arms = [
    { s: r.shoulders[0], t: armL, side: -1 as const, hold: holdL },
    { s: r.shoulders[1], t: armR, side: 1 as const, hold: holdR },
  ].map((a) => ({ ...a, ...ik(a.s, a.t, r.arm, a.side) }));

  return (
    <div style={{ position: "absolute", left: x - (cx + mx) * k, top: y - feetY * k + bob * k, width: W * k, height: H * k, opacity,
      transform: `${flip ? "scaleX(-1) " : ""}rotate(${sway}deg)`, transformOrigin: `${(cx + mx) * k}px ${feetY * k}px` }}>
      <svg width={W * k} height={H * k} viewBox={`${-mx} ${top} ${W} ${H}`} style={{ overflow: "visible" }}>
        {/* legs */}
        {r.hips.map((hp, i) => {
          const ft = feet[i];
          const kx = (hp.x + ft.x) / 2 + (walking ? r.leg * 0.06 : 0), ky = (hp.y + ft.y) / 2;
          return (
            <g key={i}>
              {dressed ? (<>
                <path d={`M${hp.x},${hp.y - 30} Q${kx},${ky} ${ft.x},${ft.y - sw * 2}`} fill="none" stroke="#111" strokeWidth={sw * 6.4} strokeLinecap="round" />
                <path d={`M${hp.x},${hp.y - 30} Q${kx},${ky} ${ft.x},${ft.y - sw * 2}`} fill="none" stroke={dressed.legs} strokeWidth={sw * 4.6} strokeLinecap="round" />
                <path d={`M${ft.x - sw * 2.6 + (i === 0 ? -sw * 2 : 0)},${ft.y} Q${ft.x - sw * 2.4 + (i === 0 ? -sw * 2 : 0)},${ft.y - sw * 3.2} ${ft.x + (i === 0 ? -sw * 0.4 : sw * 1.2)},${ft.y - sw * 3.2} Q${ft.x + sw * 2.8 + (i === 0 ? 0 : sw * 2)},${ft.y - sw * 2.6} ${ft.x + sw * 3 + (i === 0 ? 0 : sw * 2)},${ft.y} Z`}
                  fill="#1F1B16" stroke="#111" strokeWidth={sw * 0.8} strokeLinejoin="round" />
              </>) : (<>
              <path d={`M${hp.x},${hp.y - 10} Q${kx},${ky} ${ft.x},${ft.y - sw}`} fill="none" stroke="#111" strokeWidth={sw} strokeLinecap="round" />
              <ellipse cx={ft.x + (i === 0 ? -sw * 0.6 : sw * 0.6)} cy={ft.y - sw * 0.6} rx={sw * 2.1} ry={sw * 1.05} fill="#111" />
              </>)}
            </g>
          );
        })}
        {/* body picture */}
        <g transform={`translate(0 ${feetY}) scale(1 ${1 + breath}) translate(0 ${-feetY})`}>
          <image href={staticFile(r.src)} x={0} y={0} width={r.w} height={r.h} style={tint ? { filter: tint } : undefined} />
          {r.face ? <DrawnFace r={r} blink={blink} open={talk ? open : 0} mouth={mouthSet} /> : (<>
          {/* eyes */}
          {r.eyes.map((e, i) => blink
            ? <line key={i} x1={e.x - r.eyeR + lk} y1={e.y} x2={e.x + r.eyeR + lk} y2={e.y} stroke="#111" strokeWidth={sw * 0.7} strokeLinecap="round" />
            : <ellipse key={i} cx={e.x + lk} cy={e.y} rx={r.eyeR * 0.82} ry={r.eyeR} fill="#111" />)}
          {/* brows */}
          {r.eyes.map((e, i) => {
            const inner = e.x < midX ? 1 : -1; // direction towards the nose
            const by = e.y - r.brow - browLift;
            const ix = e.x + inner * r.browLen * 0.5, ox = e.x - inner * r.browLen * 0.5;
            return <line key={i} x1={ox} y1={by - browTilt * r.browLen * 0.3} x2={ix} y2={by + browTilt * r.browLen * 0.3}
              stroke="#111" strokeWidth={sw * 0.75} strokeLinecap="round" />;
          })}
          {/* mouth */}
          {talk && open > 0.12
            ? <ellipse cx={r.mouth.x} cy={r.mouth.y} rx={r.mouthW * 0.38} ry={r.mouthW * 0.32 * open + 2} fill="#5B1E1E" stroke="#111" strokeWidth={sw * 0.6} />
            : mouth === "o" ? <ellipse cx={r.mouth.x} cy={r.mouth.y} rx={r.mouthW * 0.2} ry={r.mouthW * 0.26} fill="#5B1E1E" stroke="#111" strokeWidth={sw * 0.6} />
            : <path d={mouth === "smile" ? `M${r.mouth.x - r.mouthW / 2},${r.mouth.y - 3} Q${r.mouth.x},${r.mouth.y + r.mouthW * 0.35} ${r.mouth.x + r.mouthW / 2},${r.mouth.y - 3}`
                : mouth === "frown" ? `M${r.mouth.x - r.mouthW / 2},${r.mouth.y + 4} Q${r.mouth.x},${r.mouth.y - r.mouthW * 0.3} ${r.mouth.x + r.mouthW / 2},${r.mouth.y + 4}`
                : `M${r.mouth.x - r.mouthW * 0.4},${r.mouth.y} L${r.mouth.x + r.mouthW * 0.4},${r.mouth.y}`}
                fill="none" stroke="#111" strokeWidth={sw * 0.7} strokeLinecap="round" />}
          </>)}
        </g>
        {/* arms + held things (in front of the body) */}
        {arms.map((a, i) => (
          <g key={i}>
            {dressed ? (<>
              <polyline points={`${a.s.x},${a.s.y} ${a.e.x},${a.e.y} ${a.h.x},${a.h.y}`} fill="none" stroke="#111" strokeWidth={sw * 5.6} strokeLinecap="round" strokeLinejoin="round" />
              <polyline points={`${a.s.x},${a.s.y} ${a.e.x},${a.e.y} ${a.h.x},${a.h.y}`} fill="none" stroke={dressed.sleeve} strokeWidth={sw * 4} strokeLinecap="round" strokeLinejoin="round" />
              {a.hold && <g transform={`translate(${a.h.x} ${a.h.y})`}>{a.hold}</g>}
              <circle cx={a.h.x} cy={a.h.y} r={sw * 2.9} fill={r.skin} stroke="#111" strokeWidth={sw * 0.8} />
              <ellipse cx={a.h.x + (a.h.x - a.e.x) * 0.22} cy={a.h.y + (a.h.y - a.e.y) * 0.22} rx={sw * 1.1} ry={sw * 1.5} fill={r.skin} stroke="#111" strokeWidth={sw * 0.7}
                transform={`rotate(${(Math.atan2(a.h.y - a.e.y, a.h.x - a.e.x) * 180) / Math.PI - 90} ${a.h.x + (a.h.x - a.e.x) * 0.22} ${a.h.y + (a.h.y - a.e.y) * 0.22})`} />
            </>) : (<>
            <polyline points={`${a.s.x},${a.s.y} ${a.e.x},${a.e.y} ${a.h.x},${a.h.y}`} fill="none" stroke="#111" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
            {a.hold && <g transform={`translate(${a.h.x} ${a.h.y})`}>{a.hold}</g>}
            <circle cx={a.h.x} cy={a.h.y} r={sw * 1.5} fill={r.skin} stroke="#111" strokeWidth={sw * 0.6} />
            </>)}
          </g>
        ))}
      </svg>
    </div>
  );
};

const DrawnFace: React.FC<{ r: Rig; blink: boolean; open: number; mouth?: string }> = ({ r, blink, open, mouth }) => {
  const F = r.face!, m = F.mouth, sw = r.stroke;
  const talking = open > 0.12;
  return (
    <g>
      {F.dots && !blink && F.eyes.map((e, i) => <ellipse key={`d${i}`} cx={e.x} cy={e.y} rx={e.rx * 0.8} ry={e.ry} fill="#111" />)}
      {blink && F.eyes.map((e, i) => (
        <g key={i}>
          <ellipse cx={e.x} cy={e.y} rx={e.rx} ry={e.ry} fill={F.skin} />
          <path d={`M${e.x - e.rx * 0.8},${e.y} Q${e.x},${e.y + e.ry * 0.7} ${e.x + e.rx * 0.8},${e.y}`} fill="none" stroke="#1a1a1a" strokeWidth={sw * 0.8} strokeLinecap="round" />
        </g>
      ))}
      {(talking || mouth) && <ellipse cx={m.x} cy={m.y} rx={m.rx} ry={m.ry} fill={F.skin} />}
      {talking
        ? <path d={`M${m.x - m.rx * 0.78},${m.y - m.ry * 0.35} Q${m.x},${m.y + m.ry * 0.35} ${m.x + m.rx * 0.78},${m.y - m.ry * 0.45}
                    Q${m.x + m.rx * 0.2},${m.y + m.ry * (0.6 + open * 2.6)} ${m.x - m.rx * 0.78},${m.y - m.ry * 0.35} Z`}
            fill="#5B1E1E" stroke="#1a1a1a" strokeWidth={sw * 0.8} strokeLinejoin="round" />
        : mouth === "frown" ? <path d={`M${m.x - m.rx * 0.55},${m.y + m.ry * 0.5} Q${m.x},${m.y - m.ry * 0.6} ${m.x + m.rx * 0.55},${m.y + m.ry * 0.5}`} fill="none" stroke="#1a1a1a" strokeWidth={sw * 0.9} strokeLinecap="round" />
        : mouth === "flat" ? <path d={`M${m.x - m.rx * 0.5},${m.y} L${m.x + m.rx * 0.5},${m.y}`} fill="none" stroke="#1a1a1a" strokeWidth={sw * 0.9} strokeLinecap="round" />
        : mouth === "o" ? <ellipse cx={m.x} cy={m.y} rx={m.rx * 0.18} ry={m.ry * 0.7} fill="#5B1E1E" stroke="#1a1a1a" strokeWidth={sw * 0.7} />
        : mouth === "smile" ? <path d={`M${m.x - m.rx * 0.75},${m.y - m.ry * 0.4} Q${m.x},${m.y + m.ry * 0.7} ${m.x + m.rx * 0.75},${m.y - m.ry * 0.5}`} fill="none" stroke="#1a1a1a" strokeWidth={sw * 0.9} strokeLinecap="round" />
        : null}
    </g>
  );
};

/** Walk helper: position + phase for a character walking from x0 to x1 between frames f0..f1. */
export function walkX(f: number, f0: number, f1: number, x0: number, x1: number, stepsPerSec = 2.2) {
  const t = Math.min(1, Math.max(0, (f - f0) / (f1 - f0)));
  const e = t; // constant speed while walking
  const moving = f >= f0 && f < f1;
  return { x: x0 + (x1 - x0) * e, walk: moving ? ((f - f0) / 30) * stepsPerSec * Math.PI : null };
}
