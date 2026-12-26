import { expect, test } from 'vitest';
import dhcp from '../content/lessons/dhcp';
import whatIsImap from '../content/lessons/what-is-imap';
import router from '../content/lessons/router';
import type { Lesson } from '../content/schema';
import { liftedFixture, makeLesson, makeUnitWithTwoTableChanges } from '../content/test-fixtures';
import { createPlaybackReducer, type PlaybackState } from '../engine/playback';
import { deriveState, positionOf, stepEvents, type Position } from '../engine/timeline';
import { stepAnnouncement } from './announce';

/** Positions: 0 Overview, 1 Neighbor Hello, 2 Neighbor Reply (m2, t-add), 3 Table Lookup (t-match, n1), 4 Lost Message. */
const FIXTURE: Lesson = liftedFixture(makeLesson());
/** The same, with Neighbor Reply playing m2, t-add, t-check and Table Lookup t-match, t-recheck, n1. */
const TWO: Lesson = liftedFixture(makeLesson({ units: [makeUnitWithTwoTableChanges()] }));

/** What the live region says at a step after its first `played` events. */
function said(lesson: Lesson, position: Position, played: number): string {
  const derived = deriveState(lesson, position, played);
  if (derived.slot.kind !== 'step') throw new Error(`Position ${position} is not a step.`);
  const unit = lesson.units[derived.unit]!;
  return stepAnnouncement(unit.steps[derived.slot.step - 1]!.title, derived, lesson);
}

test('before any event plays, a step says its title alone', () => {
  expect(said(FIXTURE, 2, 0)).toBe('Neighbor Reply');
  expect(said(FIXTURE, 3, 0)).toBe('Table Lookup');
});

test("a message's words come after the title, and a table change after them, not instead of them", () => {
  expect(said(FIXTURE, 2, 1)).toBe('Neighbor Reply. The router answers the laptop.');
  expect(said(FIXTURE, 2, 2)).toBe('Neighbor Reply. The router answers the laptop. The router remembers the laptop.');
});

test('with no row played yet, the title is followed by the table changes so far', () => {
  expect(said(FIXTURE, 3, 1)).toBe('Table Lookup. The router finds the laptop in its table.');
  expect(said(TWO, 3, 2)).toBe('Table Lookup. The router finds the laptop in its table. The row is still there.');
});

test('a row played after a table change is the latest thing said: the change before it is not repeated', () => {
  expect(said(FIXTURE, 3, 2)).toBe('Table Lookup. The router already knows the laptop.');
  expect(said(TWO, 3, 3)).toBe('Table Lookup. The router already knows the laptop.');
});

test('two table changes in a row are both said, in order, each as its own sentence', () => {
  // t-check's summary has no full stop, so one is added before the next sentence; the last part is left as written.
  expect(said(TWO, 2, 3)).toBe(
    'Neighbor Reply. The router answers the laptop. The router remembers the laptop. The router checks the row it wrote',
  );
  expect(said(TWO, 2, 2)).toBe('Neighbor Reply. The router answers the laptop. The router remembers the laptop.');
});

/** What the live region says for a playback state of `TWO`. */
const sayState = (s: PlaybackState) => said(TWO, s.position, s.eventIndex);

test('a jump (go, next or prev) says only where it lands, even after steps full of table changes', () => {
  const reducer = createPlaybackReducer(TWO);
  // Table Lookup played through, as a hand-played step leaves it.
  const played: PlaybackState = { position: 3, eventIndex: 3, mode: 'idle', speed: 1 };
  expect(sayState(reducer(played, { type: 'next' }))).toBe('Lost Message');
  expect(sayState(reducer(played, { type: 'prev' }))).toBe('Neighbor Reply');
  expect(sayState(reducer(played, { type: 'go', position: 3 }))).toBe('Table Lookup');
});

test('Pause, which plays the rest of the step at once, says it by the same rule', () => {
  const reducer = createPlaybackReducer(TWO);
  // A run part way through Neighbor Reply: only its message has played.
  const running: PlaybackState = { position: 2, eventIndex: 1, mode: 'run', speed: 1 };
  expect(sayState(running)).toBe('Neighbor Reply. The router answers the laptop.');
  const paused = reducer(running, { type: 'toggle' });
  expect(paused.mode).toBe('idle');
  expect(sayState(paused)).toBe(
    'Neighbor Reply. The router answers the laptop. The router remembers the laptop. The router checks the row it wrote',
  );
});

test("DHCP's Acknowledge, once played, says the ACK and then what the lease table wrote down", () => {
  const ack = positionOf(dhcp, 0, 'step', dhcp.units[0]!.steps.findIndex((s) => s.id === 'acknowledge') + 1);
  const all = stepEvents(dhcp, ack).length;
  expect(said(dhcp, ack, all)).toBe(
    'DHCP Acknowledge. The router confirms the address for 24 hours. ' +
      'The router records that 192.168.1.100 is lent to the laptop for 24 hours.',
  );
});

/** What the live region says at a step of `lesson`, by the step's id, after its first `played` events (all of them by default). */
function saidAt(lesson: Lesson, id: string, played?: number): string {
  const at = positionOf(lesson, 0, 'step', lesson.units[0]!.steps.findIndex((s) => s.id === id) + 1);
  return said(lesson, at, played ?? stepEvents(lesson, at).length);
}

test('a message whose words do not name its sender is said with it, as the log shows it beside them', () => {
  expect(saidAt(router, 'no-route')).toBe('No Route. From Router a: Sends a destination unreachable message back.');
});

test('a message whose words begin with its sender does not say it twice', () => {
  expect(saidAt(router, 'hop-by-hop')).toBe('Hop by Hop. Router c passes it straight to the server.');
  expect(saidAt(router, 'one-way-out')).toBe('One Way Out. Your router swaps in its own public address.');
  expect(saidAt(router, 'most-specific')).toBe('Most Specific Route. The provider’s router passes it to router b.');
});

test('a reply says who it is from too', () => {
  expect(saidAt(whatIsImap, 'folder-selection', 2)).toBe('Folder Selection. From Your mailbox: Replies * 2 EXISTS: the inbox holds 2 messages.');
});
