/**
 * HARD RULE (user, 2026-11-11): the Facebook / Instagram Reels app draws the Page name, caption, Follow button and
 * the progress bar over the bottom of a 1080×1920 video, and the like / comment / share buttons down the right side.
 * Nothing that matters (cartoons, photos, tags, numbers, stamps, red X) may sit there. Top text stays at y ≥ 320.
 *   bottom: lowest y for anything important (feet of a cartoon, bottom tip of a photo pin, bottom of a tag)
 *   right:  rightmost x for anything important
 * See src/thingsworthknowing/RULES.md.
 */
export const SAFE = { top: 320, bottom: 1560, left: 60, right: 920 } as const;

/** Clamp a centre point so a box of width w and height h stays inside the safe area. */
export const safeX = (x: number, w = 0) => Math.min(SAFE.right - w / 2, Math.max(SAFE.left + w / 2, x));
export const safeY = (y: number, h = 0) => Math.min(SAFE.bottom - h / 2, Math.max(SAFE.top + h / 2, y));
