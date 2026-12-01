import { getInputProps } from "remotion";

/**
 * Background music per platform. YouTube Audio Library tracks (standard licence) are for YouTube;
 * Meta Sound Collection tracks are licensed only for Meta's apps (Facebook, Instagram). So a
 * ThingsWorthKnowing video renders once with the Meta track for Facebook, and the YouTube copy only
 * swaps its audio: `python scripts/twk_youtube_audio.py <CompositionId> <facebook.mp4>`.
 *
 * Meta tracks live in public/thingsworthknowing/music/ (loudness-matched to the old tracks, about
 * -12 LUFS; untouched downloads in raw/, sources in credits.json).
 */
export type MusicSet = "meta" | "youtube";

export type Track = { src: string; startS: number };

export const pickMusic = (set: MusicSet, tracks: { meta: Track; youtube: Track }): Track => tracks[set];

/** True when the render was started with `--props='{"music":"youtube"}'` (the YouTube audio swap). */
export const twkYouTube = (): boolean => (getInputProps() as { music?: MusicSet }).music === "youtube";
/** The Meta track normally; the YouTube Audio Library track for the YouTube copy (picked at render time). */
export const twkMusic = (meta: string, youtube: string): string => (twkYouTube() ? youtube : meta);
/** True for the sound-only pass (`--props='{"audioOnly":true}'`): components skip all pictures. */
export const twkAudioOnly = (): boolean => !!(getInputProps() as { audioOnly?: boolean }).audioOnly;
