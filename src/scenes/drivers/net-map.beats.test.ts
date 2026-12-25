// @vitest-environment jsdom
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { drawNetMap, type NetMapData } from '../../art/scenes/net-map';
import http from '../../content/lessons/what-is-http';
import type { Lesson } from '../../content/schema';
import { deriveState } from '../../engine/timeline';
import { playsInBeats } from '../beats';
import { sceneViewOf } from '../driver';
import { netMapDriver } from './net-map';

/** D31: a unit in src/scenes/beats.ts plays one beat at a time. HTTP alone has it. */
const lessons = Object.values(import.meta.glob<Lesson>(['../../content/lessons/*.ts', '!../../content/lessons/*.test.ts'], { import: 'default', eager: true }));
const drawn = drawNetMap();
const data = drawn.data as NetMapData;
const unit = http.units[0]!;

beforeEach(() => vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'requestAnimationFrame', 'cancelAnimationFrame', 'performance'] }));
afterEach(() => vi.useRealTimers());

function playing(step: number, index: number, beats: boolean, reducedMotion = false) {
  document.body.innerHTML = drawn.svg;
  const root = document.querySelector<SVGSVGElement>('svg[data-figure="net-map"]')!;
  const driver = netMapDriver.create(root, data);
  const own = beats ? unit : { ...unit, id: 'other' };
  const event = unit.steps[step - 1]!.events[index]!;
  const view = sceneViewOf(own, deriveState(http, step, index));
  const seats: [number, number][] = [];
  const onLand = vi.fn();
  const over = vi.fn();
  driver.show(view);
  const controller = new AbortController();
  void driver.play(event, view, { speed: 1, reducedMotion, signal: controller.signal, onSeat: (x, y) => seats.push([x, y]), onLand }).then(over);
  return { root, event, seats, onLand, over, controller, driver, own };
}

test('only HTTP plays in beats, and only its scene view says so', () => {
  expect(lessons.filter((l) => l.units.some((u) => playsInBeats(u))).map((l) => l.slug)).toEqual(['what-is-http']);
  expect(sceneViewOf(unit, deriveState(http, 1, 0)).beats).toBe(true);
  expect(sceneViewOf({ ...unit, id: 'other' }, deriveState(http, 1, 0))).not.toHaveProperty('beats');
});

test('a message in beats takes its reading, its ride, its landing and a rest; a table event takes what it took', () => {
  const [get, ok] = unit.steps[3]!.events as [never, never];
  const ride = netMapDriver.duration(get, data) - 450;
  expect(netMapDriver.duration(get, data, true)).toBeCloseTo(1000 + ride + 650 + 250 + 400);
  expect(netMapDriver.duration(ok, data, true)).toBeCloseTo(1000 + ride + 650 + 250 + 1100);
  const row = unit.steps[3]!.events[2]!;
  expect(netMapDriver.duration(row, data, true)).toBe(netMapDriver.duration(row, data));
});

test.each([false, true])('it stands at the sender, lands at the receiver, and ends on what show draws (reduced motion %s)', async (rm) => {
  const { root, event, seats, onLand, over, driver, own } = playing(4, 1, true, rm);
  const total = netMapDriver.duration(event, data, true);
  await vi.advanceTimersByTimeAsync(990);
  expect(new Set(seats.map(String)).size).toBe(1);
  expect(root.querySelector('#nm-lapState')!.textContent).toBe('Waiting for the page');
  await vi.advanceTimersByTimeAsync(total - 990 - 1100 - 250 - 60);
  expect(onLand).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(120);
  expect(onLand).toHaveBeenCalledTimes(1);
  expect(root.querySelector('#nm-lapState')!.textContent).toBe('Reading the page');
  expect(seats.at(-1)![0]).toBeLessThan(seats[0]![0]);
  if (rm) expect(new Set(seats.map(String)).size).toBe(2);
  await vi.advanceTimersByTimeAsync(1400);
  expect(over).toHaveBeenCalled();
  const ended = root.outerHTML;
  driver.show(sceneViewOf(own, deriveState(http, 4, 2)));
  expect(root.outerHTML).toBe(ended);
});

test('without the switch it plays as it always has, and reports nothing', async () => {
  const { event, seats, onLand, over } = playing(4, 0, false);
  await vi.advanceTimersByTimeAsync(netMapDriver.duration(event, data) + 60);
  expect(over).toHaveBeenCalled();
  expect(seats).toEqual([]);
  expect(onLand).not.toHaveBeenCalled();
});

test('an abort stops it: nothing is reported after', async () => {
  const { seats, onLand, controller } = playing(4, 0, true);
  await vi.advanceTimersByTimeAsync(1500);
  controller.abort();
  const n = seats.length;
  await vi.advanceTimersByTimeAsync(4000);
  expect(seats.length).toBe(n);
  expect(onLand).not.toHaveBeenCalled();
});
