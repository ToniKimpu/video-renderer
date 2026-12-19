import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { SfxMute, ease } from "./Stage";

/** Shot host with a short dissolve at every cut (between shots and inside a shot). Moved into the kit from Legacy 03. */
export type Ctx = { f: number; dur: number; at: (n: number, p?: number) => number; w: (n: number, word: string, nth?: number) => number };
export type ShotC = React.FC<{ c: Ctx }>;
export type ShotRow = [number, number, ShotC];

export const FADE = 8;
const typeIds = new WeakMap<object, number>();
let nextId = 1;
const tid = (t: unknown) => {
  if (typeof t === "string") return t;
  if (!t || (typeof t !== "object" && typeof t !== "function")) return "?";
  const o = t as object;
  if (!typeIds.has(o)) typeIds.set(o, nextId++);
  return String(typeIds.get(o));
};
/** rough fingerprint of what a shot shows: element types + picture names of its top-level children */
const sig = (node: React.ReactNode): string => {
  const kids = React.isValidElement(node) && node.type === React.Fragment ? React.Children.toArray((node.props as { children?: React.ReactNode }).children) : [node];
  return kids.map((k) => {
    if (!React.isValidElement(k)) return "t";
    const p = k.props as Record<string, unknown>;
    return `${tid(k.type)}:${String(p.src ?? p.name ?? p.rig ?? "")}`;
  }).join("|");
};

export const ShotHost: React.FC<{ C: ShotC; dur: number; at: Ctx["at"]; w: Ctx["w"] }> = ({ C, dur, at, w }) => {
  const f = useCurrentFrame();
  const Comp = C as unknown as (p: { c: Ctx }) => React.ReactNode;
  const mk = (ff: number): Ctx => ({ f: ff, dur, at, w });
  const cur = Comp({ c: mk(f) });
  const now = sig(cur);
  let j = 0;
  for (let k = 1; k <= FADE && f - k >= 0; k++) if (sig(Comp({ c: mk(f - k) })) !== now) { j = k; break; }
  return (
    <>
      <SfxMute.Provider value><Sequence from={FADE} layout="none">{f - FADE >= 0 ? Comp({ c: mk(f - FADE) }) : null}</Sequence></SfxMute.Provider>
      <AbsoluteFill style={{ opacity: j ? j / (FADE + 1) : 1 }}>{cur}</AbsoluteFill>
    </>
  );
};

export const FadeIn: React.FC<{ on: boolean; children: React.ReactNode }> = ({ on, children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: on ? ease(f, 0, FADE) : 1 }}>{children}</AbsoluteFill>;
};
