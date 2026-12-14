/**
 * Timing for Burmese shorts. Each sentence start is measured from the recording. Moments inside a
 * sentence use measured phrase starts when lines.json has them (`phrases`, written by
 * scripts/twk_phrase_times.py from the pauses between phrases); otherwise a word is placed by where
 * it sits in the text, which drifts by up to a second or more in long sentences.
 * Captions are split on spaces and timed the same way.
 */
export type Line = { start: number; text: string; phrases?: [number, number][]; speechEndLine?: number };
const FPS = 30;

export const lineTiming = (name: string, lines: Line[], speechEnd: number) => {
  const endOf = (i: number) => lines[i + 1]?.start ?? speechEnd;
  const cueAt = (i: number) => Math.round(lines[i].start * FPS);

  /** Seconds at character index `idx` of line i. */
  const timeAt = (i: number, idx: number) => {
    const { text, start, phrases, speechEndLine } = lines[i];
    if (!phrases || phrases.length === 0) return start + (idx / text.length) * (endOf(i) - start);
    let k = 0;
    while (k + 1 < phrases.length && phrases[k + 1][0] <= idx) k++;
    const [c0, t0] = phrases[k];
    const c1 = k + 1 < phrases.length ? phrases[k + 1][0] : text.length;
    const t1 = k + 1 < phrases.length ? phrases[k + 1][1] : (speechEndLine ?? endOf(i));
    return t0 + ((idx - c0) / Math.max(1, c1 - c0)) * (t1 - t0);
  };

  const wordAt = (i: number, word: string) => {
    const idx = lines[i].text.indexOf(word);
    if (idx < 0) throw new Error(`${name}: "${word}" not found in line ${i}`);
    return Math.round(timeAt(i, idx) * FPS);
  };

  const captions = lines.flatMap((line, i) => {
    const parts: string[] = [];
    for (const word of line.text.split(" ")) {
      const prev = parts[parts.length - 1];
      if (prev !== undefined && prev.length + word.length < 26) parts[parts.length - 1] = `${prev} ${word}`;
      else parts.push(word);
    }
    let used = 0;
    return parts.map((text) => {
      const a = timeAt(i, used);
      used += text.length + 1;
      const b = used >= line.text.length ? endOf(i) : timeAt(i, used);
      return { text, a: Math.round(a * FPS), b: Math.round(b * FPS) - 6 };
    });
  });
  return { cueAt, wordAt, captions, speechEndFrame: Math.round(speechEnd * FPS) };
};
