// @vitest-environment jsdom
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { drawFigure } from '../../art/scenes';
import type { Lesson, SceneEvent } from '../../content/schema';
import { deriveState, positionOf } from '../../engine/timeline';
import { hasOwnFigure, isFigureBeat, playsInBeats, wordsIn } from '../beats';
import { sceneViewOf, type PanelMark, type PlayOptions } from '../driver';
import { dhcpDriver } from './dhcp';
import { firewallDriver } from './firewall';
import { DRIVERS } from './index';
import { osiDriver } from './osi';
import { poolDriver } from './pool';
import { subnetDriver } from './subnet';
import { switchDriver } from './switch';

/** D35: the lessons with a figure of their own play one beat at a time too (src/scenes/pace.ts, `inBeats`). */
const lessons = Object.values(import.meta.glob<Lesson>(['../../content/lessons/*.ts', '!../../content/lessons/*.test.ts'], { import: 'default', eager: true })).filter((l) => l.figure !== 'net-map');
const by = Object.fromEntries(lessons.map((l) => [l.slug, l]));
const steps = lessons.flatMap((lesson) => lesson.units[0]!.steps.map((step, i) => ({ at: `${lesson.slug} ${i + 1}`, lesson, step, n: i + 1 })));
const drawn = new Map(lessons.map((l) => [l.figure, drawFigure(l.figure)]));

/** A frame every 100 ms, not 16: every play of eight lessons is run here, and only where each one ends is looked at. */
const FRAME = 100;
beforeEach(() => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] });
  vi.stubGlobal('requestAnimationFrame', (draw: FrameRequestCallback) => setTimeout(() => draw(performance.now()), FRAME));
  vi.stubGlobal('cancelAnimationFrame', clearTimeout);
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  document.body.innerHTML = '';
});

const time = (lesson: Lesson, step: readonly SceneEvent[], e: SceneEvent) => DRIVERS[lesson.figure].duration(e, drawn.get(lesson.figure)!.data, step);

const sceneAt = (lesson: Lesson, n: number, played: number) => sceneViewOf(lesson.units[0]!, deriveState(lesson, positionOf(lesson, 0, 'step', n), played));
function mounted(lesson: Lesson) {
  const { svg, data } = drawn.get(lesson.figure)!;
  const host = document.createElement('div');
  host.innerHTML = svg;
  document.body.append(host);
  const root = host.querySelector<SVGSVGElement>('svg[data-figure]')!;
  return { root, driver: DRIVERS[lesson.figure].create(root, data) };
}
function playing(lesson: Lesson, n: number, index: number, o: Partial<PlayOptions> = {}) {
  const { root, driver } = mounted(lesson);
  const at = (played: number) => sceneAt(lesson, n, played);
  const step = lesson.units[0]!.steps[n - 1]!.events;
  const event = step[index]!;
  driver.show(at(index));
  const marks: PanelMark[] = [];
  const onLand = vi.fn();
  void driver.play(event, at(index), { speed: 1, reducedMotion: false, signal: new AbortController().signal, onMark: (m) => marks.push(m), onLand, ...o });
  return { root, driver, at, event, marks, onLand, ms: time(lesson, step, event) };
}
/** The figure as it looks: each inline style written the one way, and an empty style or class is none. */
function looks(root: SVGSVGElement): string {
  const copy = root.cloneNode(true) as SVGSVGElement;
  for (const el of copy.querySelectorAll<SVGElement>('[style]')) el.setAttribute('style', el.style.cssText);
  return copy.outerHTML.replace(/ (style|class)=""/g, '');
}

test('the eight have figures of their own, and every lesson plays one beat at a time', () => {
  expect(lessons.map((l) => l.slug).sort()).toEqual(['dhcp', 'firewalls', 'ip-address', 'load-balancers', 'mac-address', 'osi-model', 'subnetting', 'switch']);
  for (const l of lessons) for (const u of l.units) expect([l.slug, playsInBeats(u), hasOwnFigure(u)]).toEqual([l.slug, true, true]);
});

test('DRIVERS has each figure’s own driver, and outside a step in beats an event takes what it always has', () => {
  const own = { dhcp: dhcpDriver, firewall: firewallDriver, osi: osiDriver, pool: poolDriver, subnet: subnetDriver, switch: switchDriver };
  for (const { lesson, step } of steps) {
    const { data } = drawn.get(lesson.figure)!;
    for (const e of step.events) expect(DRIVERS[lesson.figure].duration(e, data), e.id).toBe(own[lesson.figure as keyof typeof own].duration(e, data));
  }
});

test.each(steps)('$at: within 20 seconds, and every beat has time for its sentence', ({ lesson, step }) => {
  const ms = step.events.map((e) => time(lesson, step.events, e));
  expect(ms.reduce((a, b) => a + b, 0)).toBeLessThanOrEqual(20_001);
  const beats = step.events.filter(isFigureBeat);
  step.events.forEach((e, i) => {
    if (!isFigureBeat(e)) return expect(ms[i]).toBe(0);
    // A word that the sentence before had too takes half the time.
    const was = wordsIn(beats[beats.indexOf(e) - 1] ?? e).split(/\s+/);
    const first = beats.indexOf(e) === 0;
    const words = wordsIn(e).split(/\s+/).reduce((sum, w) => sum + (!first && was.includes(w) ? 0.5 : 1), 0);
    expect(ms[i], e.id).toBeGreaterThanOrEqual(449 + 240 * words);
  });
});

// One figure is played all through the lesson, and one is only ever shown.
test.each(lessons.flatMap((lesson) => [false, true].map((reducedMotion) => ({ at: lesson.slug, lesson, reducedMotion }))))('$at: every event of every step ends on what show draws (reduced motion $reducedMotion)', async ({ lesson, reducedMotion }) => {
  const [played, shown] = [mounted(lesson), mounted(lesson)];
  for (const [i, step] of lesson.units[0]!.steps.entries()) {
    const at = (n: number) => sceneAt(lesson, i + 1, n);
    for (const [index, e] of step.events.entries()) {
      played.driver.show(at(index));
      void played.driver.play(e, at(index), { speed: 1, reducedMotion, signal: new AbortController().signal });
      await vi.advanceTimersByTimeAsync(time(lesson, step.events, e) + 10 * FRAME);
      played.driver.show(at(index + 1));
      shown.driver.show(at(index + 1));
      expect(looks(played.root), e.id).toBe(looks(shown.root));
    }
  }
});

test.each([['switch', 1, 0, '#sw-tag-frame'], ['firewalls', 1, 0, '.fw-tag[style*="opacity: 1"]'], ['dhcp', 1, 0, '#dh-tag-discover'], ['load-balancers', 1, 0, '#pl-tag-request'], ['osi-model', 7, 1, '#osi-tag']] as const)('%s: a message stands at its sender for a second, then sets off', async (slug, n, index, tag) => {
  const { root } = playing(by[slug]!, n, index);
  await vi.advanceTimersByTimeAsync(40);
  const placed = root.querySelector(tag)!.getAttribute('transform');
  expect(placed).not.toBeNull();
  await vi.advanceTimersByTimeAsync(930);
  expect(root.querySelector(tag)!.getAttribute('transform')).toBe(placed);
  await vi.advanceTimersByTimeAsync(1100);
  expect(root.querySelector(tag)!.getAttribute('transform')).not.toBe(placed);
});

test('Firewalls: a rule is read for two seconds, says whether it fits for one more, and the firewall decides after the last', async () => {
  const { marks, onLand, ms } = playing(by['firewalls']!, 2, 0);
  const seen: string[] = [];
  let decided = 0;
  for (let t = 0; t < ms; t += FRAME) {
    await vi.advanceTimersByTimeAsync(FRAME);
    while (seen.length < marks.length) seen.push(`${marks[seen.length]!.row} ${marks[seen.length]!.state} ${t}`);
    if (decided === 0 && onLand.mock.calls.length === 1) decided = t;
  }
  expect(seen.map((s) => s.split(' ').slice(0, 2).join(' '))).toEqual(['0 check', '0 miss', '1 check', '1 miss', '2 check', '2 deny']);
  const at = seen.map((s) => Number(s.split(' ')[2]));
  [2000, 1300, 2000, 1300, 2000].forEach((gap, i) => expect(Math.abs(at[i + 1]! - at[i]! - gap)).toBeLessThanOrEqual(FRAME));
  expect(Math.abs(decided - at[5]! - 1300)).toBeLessThanOrEqual(FRAME);
});

test.each([['switch', 3, 1, 'Printer'], ['switch', 3, 2, 'Laptop'], ['load-balancers', 3, 4, 'Server B'], ['mac-address', 2, 1, 'Phone'], ['dhcp', 4, 1, 'Laptop']] as const)('%s, step %i, event %i: the name of the device whose row it is is current, until the event has landed', (slug, n, index, name) => {
  const { root, driver, at } = playing(by[slug]!, n, index);
  const current = () => [...root.querySelectorAll('.focus')].filter((c) => c.closest('[display="none"]') === null).map((c) => c.querySelector('text')!.firstChild!.textContent!.trim());
  expect(current()).toEqual([name]);
  driver.show(at(index + 1));
  expect(current()).toEqual([]);
});

test('Switch: with no row for the address, the cables the frame went out of are lit, and the laptop’s is not', () => {
  const { root } = playing(by['switch']!, 1, 1);
  expect([...root.querySelectorAll('[data-on="ride"]')].map((t) => t.id).sort()).toEqual(['sw-trace-printer-4', 'sw-trace-router-1', 'sw-trace-tv-3']);
});

test('Switch: the row that is found lights the cable of its device', () => {
  const { root } = playing(by['switch']!, 3, 1);
  expect([...root.querySelectorAll('[data-on="ride"]')].map((t) => t.id)).toContain('sw-trace-printer-4');
});

test.each([['switch', '.sw-tag'], ['load-balancers', '.pl-tag']] as const)('%s: only the first leg of a message is held: what goes on from the middle goes at once', async (slug, tags) => {
  const { root, ms } = playing(by[slug]!, slug === 'switch' ? 1 : 1, 0);
  const at = () => [...root.querySelectorAll<SVGElement>(tags)].filter((t) => t.style.opacity === '1').map((t) => t.getAttribute('transform')).join();
  let still = 0;
  let longest = 0;
  let was = at();
  for (let t = 0; t < ms - 700; t += FRAME) {
    await vi.advanceTimersByTimeAsync(FRAME);
    const now = at();
    still = now === was ? still + FRAME : 0;
    was = now;
    if (t > 1500) longest = Math.max(longest, still);
  }
  expect(longest).toBeLessThan(600);
});
