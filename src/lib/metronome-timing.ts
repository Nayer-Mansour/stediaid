/**
 * Timing maths for the metronome, kept free of React so it is easy to test.
 *
 * Why not just setInterval? JavaScript timers are never exactly on time.
 * With setInterval, each small delay adds up ("drift"), so after a minute the
 * beat can be noticeably slower than intended. Instead, we work out when each
 * beat *should* happen, measured from the start time, and wait exactly until
 * then. A late beat is followed by a shorter wait, so errors never add up.
 */

/** Milliseconds between beats, e.g. 110 per minute -> about 545 ms. */
export function beatIntervalMs(beatsPerMinute: number): number {
  return 60_000 / beatsPerMinute;
}

/**
 * How long to wait from `now` until beat number `beatIndex` is due.
 * Beat 0 happens at `startTime`. Never returns a negative number.
 */
export function delayUntilBeat(
  startTime: number,
  beatIndex: number,
  intervalMs: number,
  now: number,
): number {
  const dueAt = startTime + beatIndex * intervalMs;
  return Math.max(0, dueAt - now);
}
