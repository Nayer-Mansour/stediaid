import { beatIntervalMs, delayUntilBeat } from '../metronome-timing';

describe('beatIntervalMs', () => {
  it('converts beats per minute to milliseconds between beats', () => {
    expect(beatIntervalMs(60)).toBe(1000);
    expect(beatIntervalMs(120)).toBe(500);
    expect(beatIntervalMs(110)).toBeCloseTo(545.45, 2);
  });
});

describe('delayUntilBeat', () => {
  const start = 10_000;
  const interval = 500;

  it('waits a full interval when the previous beat was on time', () => {
    expect(delayUntilBeat(start, 1, interval, start)).toBe(500);
  });

  it('waits less when the previous beat fired late', () => {
    // Beat 1 is due at 10,500. If it is now 10,030, wait 470.
    expect(delayUntilBeat(start, 1, interval, start + 30)).toBe(470);
  });

  it('never returns a negative delay, even if a beat is overdue', () => {
    expect(delayUntilBeat(start, 1, interval, start + 900)).toBe(0);
  });

  it('does not drift: lateness on every beat does not add up', () => {
    // Simulate 110 beats (one minute at 110 bpm) where every timer fires
    // 7 ms late, which is typical for JavaScript timers.
    const bpm = 110;
    const intervalMs = beatIntervalMs(bpm);
    const lateness = 7;

    let now = start;
    for (let beat = 1; beat <= bpm; beat += 1) {
      now += delayUntilBeat(start, beat, intervalMs, now) + lateness;
    }

    // The last beat should be only one timer's lateness behind schedule.
    // With setInterval it would be 110 x 7 = 770 ms behind.
    const dueAt = start + bpm * intervalMs;
    expect(now - dueAt).toBeCloseTo(lateness, 5);
  });
});
