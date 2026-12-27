// @vitest-environment jsdom
import { act, fireEvent, render, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import dhcp from '../content/lessons/dhcp';
import router from '../content/lessons/router';
import http from '../content/lessons/what-is-http';
import tcp from '../content/lessons/what-is-tcp';
import { buildEntries, type AvailableSummary } from '../content/registry';
import type { Lesson } from '../content/schema';
import { internetTrack as track } from '../content/tracks';
import { deriveState } from '../engine/timeline';
import type { PlayOptions } from '../scenes/driver';
import LessonConsole from './LessonConsole';
import { ScenePanel } from './ScenePanel';

/** D31, attack cases 3 and 8: what the driver says reaches the pane, and the console gives a message the time of its beats. */
const fake = vi.hoisted(() => {
  const driver = { show: vi.fn(), play: vi.fn((..._: unknown[]) => new Promise<void>(() => {})), destroy: vi.fn() };
  return { driver, module: { create: vi.fn(() => driver), duration: vi.fn((..._: unknown[]) => 1000) } };
});
vi.mock('../scenes/drivers', () => ({ DRIVERS: { 'net-map': fake.module } }));

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(769);
  vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(498);
});
afterEach(() => {
  vi.restoreAllMocks();
  window.history.replaceState({}, '', '/');
});

const entries = buildEntries(track, { 'what-is-http': http }, () => track.id);
const entry = entries.find((e): e is AvailableSummary => e.available)!;
const FIGURE = <svg data-figure="net-map" role="img" aria-label="The map" />;
const playing = (lesson: Lesson, step: number, eventIndex: number) => {
  const playback = { position: step, eventIndex, mode: 'step' as const, speed: 1 as const };
  const { container } = render(
    <ScenePanel unit={lesson.units[0]!} figure={FIGURE} figureData={{ routes: {} }} derived={deriveState(lesson, step, eventIndex)} playback={playback} reducedMotion={false} />,
  );
  const has = () => container.querySelector('.beats__has')!.getAttribute('aria-label');
  return { container, has, say: () => container.querySelector('.beats__say')!.textContent, driver: fake.driver.play.mock.lastCall![2] as PlayOptions };
};

test.each([['HTTP', http, 3], ['TCP', tcp, 1]] as const)('%s: the laptop’s connection is open from the moment the SYN-ACK is taken in, and not before', (_, lesson, step) => {
  const synAck = playing(lesson, step, 1);
  expect(synAck.has()).toMatch(/connection (not open yet|asked for)/i);
  act(() => synAck.driver.onLand!());
  expect(synAck.has()).toMatch(/connection open[,.]/i);
  // The ACK on its way: the line says the connection is open, and so does the window.
  const ack = playing(lesson, step, 2);
  expect(ack.say()).toContain('The connection is open.');
  expect(ack.has()).toMatch(/connection open[,.]/i);
});

test('the message’s words show from the moment the driver says where the message is', () => {
  const { container, driver } = playing(http, 3, 1);
  const tag = container.querySelector<HTMLElement>('.beats__tag')!;
  expect(tag.style.visibility).toBe('');
  act(() => driver.onSeat!(400, 150));
  expect(tag.style.visibility).toBe('visible');
  expect(tag.style.transform).toMatch(/^translate\(\d/);
});

test('the console asks for the time of a message’s beats, which its step’s messages share', () => {
  window.history.replaceState({}, '', '/how-the-internet-works/what-is-http?step=3');
  render(<LessonConsole trackId={track.id} trackTitle={track.title} lesson={http} entry={entry} total={entries.length} next={null} nextFigure={null} entries={entries} figure={FIGURE} figureData={{ routes: {} }} />);
  const { events } = http.units[0]!.steps[2]!;
  expect(fake.module.duration).toHaveBeenCalledWith(events[0], expect.anything(), events);
});

test('going on to a lesson that plays without beats leaves nothing of the beats on its figure', () => {
  const panel = (lesson: Lesson) => (
    <ScenePanel unit={lesson.units[0]!} figure={FIGURE} figureData={{ routes: {} }} derived={deriveState(lesson, 1, 0)} playback={{ position: 1, eventIndex: 0, mode: 'step', speed: 1 }} reducedMotion={false} />
  );
  const { container, rerender } = render(panel(tcp));
  const figure = container.querySelector('.stage__figure')!;
  expect(figure.getAttributeNames()).toContain('data-beats');
  rerender(panel({ ...dhcp, units: [{ ...dhcp.units[0]!, id: 'other' }] }));
  expect(figure.getAttributeNames()).toEqual(['class']);
});

/** To the Sequence view and back while the step's first message is on its way: it is not replayed. */
const awayAndBack = () => {
  const { container, say } = playing(http, 3, 0);
  const view = (name: string) => fireEvent.click(within(container).getByRole('button', { name }));
  expect(container.querySelector('.beats__tag')).not.toBeNull();
  view('Sequence');
  view('Network');
  return { container, say };
};

test('back from the Sequence view in mid-flight, no words stand on the map with no message under them', () => {
  const plays = fake.driver.play.mock.calls.length;
  const { container } = awayAndBack();
  expect(fake.driver.play.mock.calls.length).toBe(plays + 1);
  expect(container.querySelector('.beats__tag')).toBeNull();
});

test('back from the Sequence view in mid-flight, the line still says what the step’s first message is', () => {
  const { say } = awayAndBack();
  const [first] = http.units[0]!.steps[2]!.events;
  expect(say()).toBe(first!.type === 'message' ? first!.plain : null);
});

/** D34 (prototypes/d34-beats.md): a look in a table is a beat of its own. */
test('a look in the table is said, by whose table it is, and marks the row it finds from its start: window, line and table tell one moment', () => {
  const at = router.units[0]!.steps[2]!.events.findIndex((e) => e.id === 's3-winner');
  const { container, has, say } = playing(router, 3, at);
  expect([say(), container.querySelector('.beats__way')!.textContent, container.querySelector('.beats__kind')!.textContent]).toEqual(['The longer one, 203.0.113.0/24, wins: next hop router b.', 'Provider’s router', 'Routing table']);
  expect(has()).toContain('next hop router b');
  expect(container.querySelector('.tpanel [data-highlight="matched"] td')!.textContent).toContain('203.0.113.0/24');
  // Nothing moves, so there are no words on the map.
  expect(container.querySelector('.beats__tag')).toBeNull();
});

test('a table that only changes hands is no beat: the line is already on the look that comes next', () => {
  const { say } = playing(router, 2, 0);
  expect(say()).toBe('Only the default route matches: next hop 198.51.100.1.');
});

test('a dropped packet is said by who drops it', () => {
  const at = router.units[0]!.steps[4]!.events.findIndex((e) => e.id === 's5-drop');
  const { container, has } = playing(router, 5, at);
  expect([container.querySelector('.beats__kind')!.textContent, container.querySelector('.beats__way')!.textContent]).toEqual(['Dropped', 'Router a']);
  expect(has()).toContain('the packet dropped');
});
