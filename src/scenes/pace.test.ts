import { expect, test, vi } from 'vitest';
import type { SceneEvent } from '../content/schema';
import type { DriverModule, PlayOptions, SceneView } from './driver';
import { inBeats } from './pace';

/** The time of one beat, and what the driver of the figure is asked for it: a play that takes a second, whatever it is. */
const words = (n: number): string => Array.from({ length: n }, (_, i) => `w${i}`).join(' ');
const message = (n: number, more = {}) => ({ type: 'message', id: `m${n}`, plain: words(n), ...more }) as unknown as SceneEvent;
const row = (n: number, id = 'r') => ({ type: 'table', id, op: 'add', table: 't', summary: words(n) }) as unknown as SceneEvent;
function made(event: SceneEvent, step: readonly SceneEvent[] = [event], speed = 1) {
  const play = vi.fn();
  const module = { duration: () => 1000, create: () => ({ show: vi.fn(), play, destroy: vi.fn() }) } as unknown as DriverModule;
  const own = inBeats(module);
  void own.create(null as never, null).play(event, { beats: step } as unknown as SceneView, { speed } as PlayOptions);
  return { ms: own.duration(event, null, step), ...(play.mock.calls[0]![2] as PlayOptions) };
}

test('a message: a second at its sender, its ride, and half a second after it', () => {
  expect(made(message(3))).toEqual({ ms: 2500, speed: 1, hold: 1000 });
  expect(made(message(3), undefined, 2)).toEqual({ ms: 2500, speed: 2, hold: 500 });
});

test('a quick message is held for half as long', () => {
  expect(made(message(3, { fast: true }))).toEqual({ ms: 2000, speed: 1, hold: 500 });
});

test('a message with a longer sentence rides more slowly, and at most 1.4 times', () => {
  // 450 + 240 × 10 = 2850 ms to read, of the 2500 it plays.
  const { ms, speed, hold } = made(message(10));
  expect(ms).toBe(2850);
  expect([1 / speed, hold! / 1000].map((n) => n.toFixed(3))).toEqual(['1.140', '1.140']);
  const long = made(message(20));
  expect(long.ms).toBe(5250);
  expect([1 / long.speed, long.hold]).toEqual([1.4, 1400]);
});

test('a row is read, and then seen for 600 ms', () => {
  expect(made(row(5))).toEqual({ ms: 450 + 240 * 5 + 600, speed: 1 });
});

test('where the step has less for a row than its play takes, it plays faster', () => {
  // Thirty-four rows of the same word: 570 ms to read each, and 20 s for them all.
  const step = Array.from({ length: 34 }, (_, i) => row(1, `r${i}`));
  const { ms, speed } = made(step[5]!, step);
  expect(ms).toBeLessThan(1000);
  expect(speed).toBeCloseTo(1000 / ms, 6);
});
