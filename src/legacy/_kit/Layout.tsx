import React from "react";
import { AbsoluteFill, getRemotionEnvironment } from "remotion";
import { RIGS, RigName } from "./Puppet";
import { SAFE } from "./Boards";

/**
 * Overlap guard for Legacy shots (user rule after Jack Ma: no label / stamp / board / speech box may cover
 * another one, or a face). Every shot lists the boxes it puts on screen; `solveLayout` keeps fixed ones
 * (faces, props, boards) where they are and nudges movable ones (tags, chips, stamps, legal pills) until
 * nothing that is on screen at the same time touches. Positions are worked out once per shot, not per frame.
 *
 *   const L = solveLayout([
 *     headBox("huang", 480, 1500, 900, "face"),                       // fixed obstacle
 *     { id: "year", x: 70, y: 600, w: estW("2025", 70) + 60, h: 100, from: 10, until: 90 },
 *     { id: "legal", x: 70, y: 1380, w: 420, h: 70, from: 30, until: 200 },
 *   ]);
 *   <NameTag pill text="2025" x={L.year.x} y={L.year.y} … />
 *
 * Boxes are top-left x,y + w,h in screen px; from/until are local frames (default: whole shot).
 * In Studio, add <LayoutDebug boxes={…} /> to see them; unresolved overlaps are logged with console.warn.
 */
export type LBox = { id: string; x: number; y: number; w: number; h: number; from?: number; until?: number; fixed?: boolean; pad?: number };
export type Placed = Record<string, { x: number; y: number; w: number; h: number }>;

const hit = (a: LBox, b: LBox, pad: number) =>
  a.x < b.x + b.w + pad && b.x < a.x + a.w + pad && a.y < b.y + b.h + pad && b.y < a.y + a.h + pad;
const live = (a: LBox, b: LBox) => (a.from ?? -1e9) < (b.until ?? 1e9) && (b.from ?? -1e9) < (a.until ?? 1e9);

/** rough text width in px (Latin/digits ≈ 0.56 em, Burmese ≈ 0.9 em) */
export const estW = (text: string, size: number) => {
  let w = 0;
  for (const ch of text) w += /[က-႟]/.test(ch) ? 0.9 : /[A-Z0-9$%]/.test(ch) ? 0.66 : 0.56;
  return Math.ceil(w * size);
};

/** face box (or whole-body box) of a puppet drawn with <Puppet rig x y h> — use as a fixed obstacle */
export const headBox = (rig: RigName, x: number, y: number, h: number, part: "face" | "body" = "face", id = `${rig}-${part}`): LBox => {
  const r = RIGS[rig];
  const k = h / r.h;
  const top = y - (r.hips[0].y + r.leg - 55) * k; // same maths as closeY
  const left = x - (r.w / 2) * k;
  const bottom = part === "face" ? top + r.shoulders[0].y * k : top + r.h * k;
  return { id, x: left, y: top, w: r.w * k, h: bottom - top, fixed: true };
};

export function solveLayout(boxes: LBox[], opts: { pad?: number; step?: number } = {}): Placed {
  const pad = opts.pad ?? 16, step = opts.step ?? 12;
  const placed: LBox[] = [];
  const out: Placed = {};
  const fixed = boxes.filter((b) => b.fixed), movable = boxes.filter((b) => !b.fixed);
  for (const b of fixed) { placed.push(b); out[b.id] = { x: b.x, y: b.y, w: b.w, h: b.h }; }
  for (const b0 of movable) {
    const p = b0.pad ?? pad;
    const clash = (c: LBox) => placed.some((o) => live(c, o) && hit(c, o, p));
    const inSafe = (c: LBox) => c.x >= SAFE.left && c.y >= SAFE.top && c.x + c.w <= SAFE.right && c.y + c.h <= SAFE.bottom;
    let best: LBox | null = null;
    // try the asked spot, then rings of offsets (down/up first, then sideways)
    for (let r = 0; r <= 60 && !best; r++) {
      const d = r * step;
      const tries = r === 0 ? [[0, 0]] : [[0, d], [0, -d], [d, 0], [-d, 0], [d, d], [-d, d], [d, -d], [-d, -d]];
      for (const [dx, dy] of tries) {
        const c = { ...b0, x: b0.x + dx, y: b0.y + dy };
        if (inSafe(c) && !clash(c)) { best = c; break; }
      }
    }
    if (!best) {
      best = b0;
      if (!getRemotionEnvironment().isRendering) console.warn(`[layout] could not free "${b0.id}"`);
    }
    placed.push(best);
    out[b0.id] = { x: best.x, y: best.y, w: best.w, h: best.h };
  }
  return out;
}

/** Studio-only outlines of the layout boxes (red = fixed, cyan = moved). */
export const LayoutDebug: React.FC<{ placed: Placed; fixed?: string[] }> = ({ placed, fixed = [] }) => {
  if (getRemotionEnvironment().isRendering) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Object.entries(placed).map(([id, b]) => (
        <div key={id} style={{ position: "absolute", left: b.x, top: b.y, width: b.w, height: b.h, border: `2px dashed ${fixed.includes(id) ? "#f44" : "#3ff"}`,
          color: "#fff", fontSize: 20, fontFamily: "monospace" }}>{id}</div>
      ))}
    </AbsoluteFill>
  );
};
