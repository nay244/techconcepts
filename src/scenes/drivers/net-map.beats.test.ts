// @vitest-environment jsdom
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { drawNetMap, type NetMapData } from '../../art/scenes/net-map';
import packets from '../../content/lessons/packets';
import router from '../../content/lessons/router';
import dhcp from '../../content/lessons/what-is-dhcp';
import http from '../../content/lessons/what-is-http';
import tcp from '../../content/lessons/what-is-tcp';
import type { Lesson, MessageEvent } from '../../content/schema';
import { deriveState } from '../../engine/timeline';
import { isBeat, playsInBeats, wordsIn } from '../beats';
import { sceneViewOf, type PlayOptions } from '../driver';
import { netMapDriver } from './net-map';

/** D31 to D34: a unit in src/scenes/beats.ts plays one beat at a time. */
const lessons = Object.values(import.meta.glob<Lesson>(['../../content/lessons/*.ts', '!../../content/lessons/*.test.ts'], { import: 'default', eager: true }));
const drawn = drawNetMap();
const data = drawn.data as NetMapData;
const unit = http.units[0]!;

beforeEach(() => vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'requestAnimationFrame', 'cancelAnimationFrame', 'performance'] }));
afterEach(() => vi.useRealTimers());

function playing(step: number, index: number, beats: boolean, reducedMotion = false, lesson = http, speed: PlayOptions['speed'] = 1) {
  const unit = lesson.units[0]!;
  document.body.innerHTML = drawn.svg;
  const root = document.querySelector<SVGSVGElement>('svg[data-figure="net-map"]')!;
  const driver = netMapDriver.create(root, data);
  const own = beats ? unit : { ...unit, id: 'other' };
  const event = unit.steps[step - 1]!.events[index]!;
  const view = sceneViewOf(own, deriveState(lesson, step, index));
  const seats: [number, number][] = [];
  const onLand = vi.fn();
  const over = vi.fn();
  driver.show(view);
  const controller = new AbortController();
  void driver.play(event, view, { speed, reducedMotion, signal: controller.signal, onSeat: (x, y) => seats.push([x, y]), onLand }).then(over);
  return { root, event, seats, onLand, over, controller, driver, own };
}

test('the lessons whose words have passed play in beats, and only their scene views say so', () => {
  expect(lessons.filter((l) => l.units.some((u) => playsInBeats(u))).map((l) => l.slug)).toEqual(['arp', 'nat', 'packets', 'ports', 'proxies', 'router', 'tcp-udp', 'vpn', ...['dhcp', 'dns', 'ftp', 'http', 'https', 'icmp', 'imap', 'ip', 'pop3', 'smtp', 'ssh', 'tcp', 'tls', 'udp'].map((s) => `what-is-${s}`)]);
  // Every lesson on the network map does: no lesson is left that plays on it the old way.
  expect(lessons.filter((l) => l.figure === 'net-map').every((l) => l.units.every(playsInBeats))).toBe(true);
  // Networking's DHCP has the same unit id, and a figure of its own: it plays as it always has.
  expect(lessons.filter((l) => l.units.some((u) => u.id === 'dhcp')).map((l) => [l.slug, l.figure, playsInBeats(l.units[0]!)])).toEqual([['dhcp', 'dhcp', false], ['what-is-dhcp', 'net-map', true]]);
  expect(sceneViewOf(unit, deriveState(http, 2, 0)).beats).toBe(unit.steps[1]!.events);
  expect(sceneViewOf({ ...unit, id: 'other' }, deriveState(http, 1, 0))).not.toHaveProperty('beats');
});

test('a message in beats takes its reading, its ride, its landing and a rest; a table event takes what it took', () => {
  const [get, ok] = unit.steps[3]!.events as [never, never];
  const step = unit.steps[3]!.events;
  const ride = netMapDriver.duration(get, data) - 450;
  expect(netMapDriver.duration(get, data, step)).toBeCloseTo(1000 + ride + 650 + 250 + 400);
  expect(netMapDriver.duration(ok, data, step)).toBeCloseTo(1000 + ride + 650 + 250 + 1100);
  const row = unit.steps[3]!.events[2]!;
  expect(netMapDriver.duration(row, data, step)).toBe(netMapDriver.duration(row, data));
});

test.each([false, true])('it stands at the sender, lands at the receiver, and ends on what show draws (reduced motion %s)', async (rm) => {
  const { root, event, seats, onLand, over, driver, own } = playing(4, 1, true, rm);
  const total = netMapDriver.duration(event, data, unit.steps[3]!.events);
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

/** What a step's messages take, one after another, as they play in beats. */
const inBeats = lessons.filter((l) => l.units.some((u) => playsInBeats(u))).flatMap((l) => l.units[0]!.steps.map((step, i) => ({ at: `${l.slug} ${i + 1}`, step, ms: step.events.map((e) => netMapDriver.duration(e, data, step.events)) })));

test('no step passes 21 seconds, and every beat stays long enough for its sentence to be read', () => {
  for (const { at, step, ms } of inBeats) {
    expect(ms.reduce((a, b) => a + b, 0), at).toBeLessThan(21_000);
    step.events.forEach((e, i) => {
      if (isBeat(e)) expect(ms[i], `${at} ${e.id}`).toBeGreaterThanOrEqual(449 + 240 * wordsIn(e).split(/\s+/).length);
    });
  }
});

test('HTTP takes exactly the time the owner approved', () => {
  const of = (e: MessageEvent, rest: number) => netMapDriver.duration(e, data) - 450 + 1000 + 650 + 250 + rest;
  for (const step of http.units[0]!.steps)
    for (const e of step.events) if (e.type === 'message') expect(netMapDriver.duration(e, data, step.events), e.id).toBeCloseTo(of(e, e.to === 'laptop' || e.cues?.some((c) => c.cue === 'conn') ? 1100 : 400));
});

test.each(lessons.filter((l) => l.units.some((u) => playsInBeats(u))).map((l) => [l.slug, l] as const))('%s: every message plays, in its own time, to what show draws', async (_, lesson) => {
  const own = lesson.units[0]!;
  document.body.innerHTML = drawNetMap(own.scene.layers).svg;
  const root = document.querySelector<SVGSVGElement>('svg[data-figure="net-map"]')!;
  const driver = netMapDriver.create(root, data);
  for (const [s, step] of own.steps.entries())
    for (const [i, event] of step.events.entries()) {
      if (event.type !== 'message') continue;
      const view = sceneViewOf(own, deriveState(lesson, s + 1, i));
      const [onLand, over] = [vi.fn(), vi.fn()];
      driver.show(view);
      // Without the ride's hundreds of frames: the beats and the end are the same (the test above plays them).
      void driver.play(event, view, { speed: 1, reducedMotion: true, signal: new AbortController().signal, onLand }).then(over);
      await vi.advanceTimersByTimeAsync(netMapDriver.duration(event, data, step.events) + 120);
      expect([over, onLand].map((f) => f.mock.calls.length), event.id).toEqual([1, 1]);
      const ended = root.outerHTML;
      driver.show(sceneViewOf(own, deriveState(lesson, s + 1, i + 1)));
      expect(root.outerHTML === ended, `${event.id} ends on what show draws`).toBe(true);
    }
});

test.each([false, true])('a lost message stops short, is marked lost, and never lights the laptop (reduced motion %s)', async (rm) => {
  const { root, event, seats, onLand } = playing(3, 2, true, rm, tcp);
  expect((event as MessageEvent).outcome).toBe('dropped');
  const lost = () => root.querySelector<SVGElement>('#nm-drop')!.style.opacity;
  await vi.advanceTimersByTimeAsync(900);
  expect([lost(), onLand.mock.calls.length]).toEqual(['0', 0]);
  await vi.advanceTimersByTimeAsync(1300);
  expect([lost(), onLand.mock.calls.length]).toEqual(['1', 1]);
  expect(seats.at(-1)![0]).toBeGreaterThan(100);
  expect(root.querySelectorAll('#nm-busy-laptop.on')).toHaveLength(0);
});

test('one end is lit at a time: the sender until its message has left it, then the receiver as it arrives, before it is taken in', async () => {
  const { root, event, onLand } = playing(4, 0, true);
  const lit = (place: string) => root.querySelectorAll(`[id$="-busy-${place}"].on`).length > 0;
  const { from, to } = event as MessageEvent;
  const total = netMapDriver.duration(event, data, unit.steps[3]!.events);
  await vi.advanceTimersByTimeAsync(900);
  expect([lit(from), lit(to)]).toEqual([true, false]);
  // The ride is what is left between the reading and the taking in (650 ms), the fading (250 ms) and the rest (400 ms).
  const ride = total - 1000 - 650 - 250 - 400;
  await vi.advanceTimersByTimeAsync(100 + ride / 2);
  expect([lit(from), lit(to)]).toEqual([false, false]);
  await vi.advanceTimersByTimeAsync(ride / 2 + 300);
  expect([lit(from), lit(to), onLand.mock.calls.length]).toEqual([false, true, 0]);
});

test('the name of what carries the message is not on the map, for the words beside it have it in the log', async () => {
  const { root, event } = playing(4, 0, true);
  expect((event as MessageEvent).over).toBeDefined();
  for (let ms = 0; ms < 2400; ms += 400) {
    expect(root.querySelector<SVGElement>('#nm-over')!.style.opacity, `${ms} ms`).toBe('0');
    await vi.advanceTimersByTimeAsync(400);
  }
});

test.each([0.5, 1, 2] as const)('at %s× every beat takes its share of the time', async (speed) => {
  const { event, seats, onLand, over } = playing(4, 1, true, false, http, speed);
  const total = netMapDriver.duration(event, data, unit.steps[3]!.events) / speed;
  const landing = total - 1350 / speed;
  await vi.advanceTimersByTimeAsync(940 / speed);
  expect(new Set(seats.map(String)).size).toBe(1);
  await vi.advanceTimersByTimeAsync(landing - 940 / speed - 80);
  expect(onLand).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(160);
  expect(onLand).toHaveBeenCalledTimes(1);
  expect(over).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(1350 / speed + 40);
  expect(over).toHaveBeenCalledTimes(1);
});

test.each([false, true])('a broadcast’s ring spreads as its message rides, and it is gone by the end (reduced motion %s)', async (rm) => {
  const { root, over } = playing(2, 0, true, rm, dhcp);
  const ring = root.querySelector<SVGElement>('#nm-ring')!;
  const at = () => [ring.getAttribute('transform')!, Number(ring.style.opacity)] as const;
  await vi.advanceTimersByTimeAsync(900);
  const start = at();
  await vi.advanceTimersByTimeAsync(400);
  // It goes with the ride; with reduced motion it does not spread, and shows still once the message is there.
  if (!rm) expect(at()[0]).not.toBe(start[0]);
  await vi.advanceTimersByTimeAsync(rm ? 500 : 0);
  expect(at()[1]).toBeGreaterThan(0.1);
  const seen = at()[0];
  await vi.advanceTimersByTimeAsync(100);
  if (rm) expect(at()[0]).toBe(seen);
  await vi.advanceTimersByTimeAsync(5000);
  expect(over).toHaveBeenCalled();
  expect(at()[1]).toBe(0);
});

/** D34 (prototypes/d34-beats.md): what a device looks up, and what a note says, is a beat too. */
test('a look in a table takes its reading and a moment to see what it found; a table that changes hands takes what it took', () => {
  const { events } = router.units[0]!.steps[0]!;
  const [table, look] = [events[0]!, events[1]!];
  expect([table, look].map(isBeat)).toEqual([false, true]);
  expect(netMapDriver.duration(look, data, events)).toBeCloseTo(450 + 240 * wordsIn(look).split(/\s+/).length + 600);
  expect(netMapDriver.duration(table, data, events)).toBe(netMapDriver.duration(table, data));
  // The packet dropped at router a is a note, and says so for as long.
  const last = router.units[0]!.steps[4]!.events;
  const drop = last.find((e) => e.id === 's5-drop')!;
  expect(netMapDriver.duration(drop, data, last)).toBeGreaterThanOrEqual(450 + 240 * wordsIn(drop).split(/\s+/).length);
});

test.each([false, true])('a piece that stays where it lands slides into its bay once it is taken in, and is never away (reduced motion %s)', async (rm) => {
  const { root, onLand, over } = playing(2, packets.units[0]!.steps[1]!.events.findIndex((e) => e.id === 's2-p1'), true, rm, packets);
  // The moving tag, or the parked one: at each moment one of them shows, at its full strength.
  const shown = () => [...root.querySelectorAll<SVGElement>('#nm-l-tags .nm-tag, #nm-l-tags .nm-park')].filter((t) => t.textContent!.includes('PIECE 1') && Number(t.style.opacity === '' ? 1 : t.style.opacity) > 0.9);
  const places = new Set<string | null>();
  while (over.mock.calls.length === 0) {
    if (onLand.mock.calls.length > 0) {
      expect(shown()).toHaveLength(1);
      if (shown()[0]!.classList.contains('nm-tag')) places.add(shown()[0]!.getAttribute('transform'));
    }
    await vi.advanceTimersByTimeAsync(20);
  }
  // It goes there step by step, or under reduced motion at once.
  if (!rm) expect(places.size).toBeGreaterThan(5);
  expect(shown().map((t) => t.getAttribute('class'))).toEqual(['nm-park']);
});

test('a piece that is kept on the way is new to look at, so the map rests on it as on what the laptop gets', () => {
  const { events } = packets.units[0]!.steps[2]!;
  const piece = events.find((e) => e.id === 's3-p2')!;
  const ride = netMapDriver.duration(piece, data) - 450;
  expect(netMapDriver.duration(piece, data, events)).toBeCloseTo(1000 + ride + 650 + 250 + 1100);
});
