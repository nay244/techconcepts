// The Lessons page's progress rules (prototypes/d28-cases.md: cases 15 to 35, rulings R1 and R2, holes H5, H6, H10,
// H12). Progress is stored as a browser would have it and read back through the page's own path.
// @vitest-environment jsdom
import { beforeEach, describe, expect, test } from 'vitest';
import { loadProgress, sanitizeProgress } from '../progress/store';
import { createSafeStorage } from './storage';
import { seedProgress, seedV1Progress, type SeedLesson } from '../test/progress';
import { lessonList } from './lessons-page';
import { knownOf, lessonsState, rowHref } from './lessons-state';

const { tracks } = lessonList();
const known = knownOf(tracks);
const slugs = Object.keys(known);
const state = () => lessonsState(tracks, sanitizeProgress(loadProgress(createSafeStorage()), known));
const words = () => {
  const { heading, line, key, href } = state().opening;
  return [heading, line, key, href];
};
const done = (slug: string): SeedLesson => ({ status: 'finished', furthestPosition: known[slug]! });
const at = (position: number): SeedLesson => ({ status: 'in-progress', furthestPosition: position });
const finished = (...list: string[]) => Object.fromEntries(list.map((s) => [s, done(s)]));
/** Two records with their own times: `seedProgress` gives every record one time. */
const seedTimed = (records: Record<string, [number, string]>, lastLesson: string | null = null, lastTrack: string | null = null): void => {
  const lessons = Object.fromEntries(Object.entries(records).map(([k, [p, t]]) => [k, { status: 'in-progress', furthestPosition: p, lastOpened: t }]));
  window.localStorage.setItem('techconcepts:v2', JSON.stringify({ version: 2, lessons, lastLesson, lastTrack }));
};
const [internet, networking] = tracks as [(typeof tracks)[0], (typeof tracks)[0]];
const slugAt = (track: typeof internet, n: number) => track.lessons[n - 1]!.slug;

const NONE = [
  'Start at lesson\u00a01, or anywhere.',
  '30 lessons in two tracks. If IT is new to you, take the first track from the top.',
  'Start lesson 1',
  '/how-the-internet-works/what-is-http',
];

beforeEach(() => window.localStorage.clear());

describe('15 to 17: nothing finished', () => {
  test('nothing saved: the first visit, every row new, and no bar', () => {
    expect(words()).toEqual(NONE);
    const s = state();
    expect(s.anyDone).toBe(false);
    expect(Object.values(s.rows).every((r) => r.status === 'new')).toBe(true);
    expect(s.tracks.map((t) => t.count)).toEqual(['14 lessons', '20 lessons']);
    expect(s.opening.begin).toEqual({ track: 'how-the-internet-works', slug: 'what-is-http' });
  });

  test('a lesson opened and left at its Overview, so only the last lesson is saved', () => {
    seedProgress({}, 'what-is-udp', 'how-the-internet-works');
    expect(words()).toEqual(NONE);
  });

  test('one lesson part way and none finished: both counts plain, no bar', () => {
    seedProgress({ 'what-is-udp': at(3) });
    const s = state();
    expect(s.opening.heading).toBe('Carry on with UDP.');
    expect(s.tracks.map((t) => t.count)).toEqual(['14 lessons', '20 lessons']);
    expect(s.anyDone).toBe(false);
  });
});

describe('18 and 19: where a started lesson stands', () => {
  test('at a step, the key and the row open that step', () => {
    seedProgress({ 'what-is-udp': at(3) });
    expect(words()).toEqual(['Carry on with UDP.', 'You stopped at step 3 of 5. It is lesson 4 in How the Internet Works.', 'Go to step 3', '/how-the-internet-works/what-is-udp?step=3']);
    const row = state().rows['what-is-udp']!;
    expect(row).toEqual({ status: 'started', position: 3, place: 'step 3 of 5' });
    expect(rowHref('/how-the-internet-works/what-is-udp', row)).toBe('/how-the-internet-works/what-is-udp?step=3');
  });

  test('left at Learn or at Practice, in the Lesson page’s words, never "Step 6 of 5"', () => {
    seedProgress({ 'what-is-udp': at(6) });
    expect(words().slice(1, 3)).toEqual(['You stopped at Learn. It is lesson 4 in How the Internet Works.', 'Go to Learn']);
    seedProgress({ 'what-is-udp': at(7) });
    expect(words().slice(1, 3)).toEqual(['You stopped at Practice. It is lesson 4 in How the Internet Works.', 'Go to Practice']);
  });

  test('a position past the end is clamped to the lesson’s end', () => {
    seedProgress({ 'what-is-udp': at(99) });
    expect(state().rows['what-is-udp']).toEqual({ status: 'started', position: known['what-is-udp'], place: 'Practice' });
  });
});

describe('20 and 23: which lesson, and in which track', () => {
  test('of two part way, the one opened last', () => {
    seedTimed({ 'what-is-tcp': [2, '2026-11-01T00:00:00.000Z'], ports: [2, '2026-11-02T00:00:00.000Z'] });
    expect(state().opening.heading).toBe('Carry on with Ports.');
    seedTimed({ 'what-is-tcp': [2, '2026-11-03T00:00:00.000Z'], ports: [2, '2026-11-02T00:00:00.000Z'] });
    expect(state().opening.heading).toBe('Carry on with TCP.');
  });

  test('a shared lesson last opened in Networking is named, addressed and marked there', () => {
    seedProgress({ 'what-is-dns': at(2) }, 'what-is-dns', 'networking');
    expect(words().slice(1)).toEqual(['You stopped at step 2 of 5. It is lesson 13 in Networking Concepts.', 'Go to step 2', '/networking/what-is-dns?step=2']);
    expect(state().opening.begin).toEqual({ track: 'networking', slug: 'what-is-dns' });
  });

  test('with no track saved, the first track that lists it', () => {
    seedProgress({ 'what-is-dns': at(2) }, 'what-is-dns', null);
    expect(words()[1]).toBe('You stopped at step 2 of 5. It is lesson 6 in How the Internet Works.');
  });

  test('a last track saved for another lesson does not decide it', () => {
    seedTimed({ 'what-is-dns': [2, '2026-11-01T00:00:00.000Z'] }, 'ports', 'networking');
    expect(words()[1]).toBe('You stopped at step 2 of 5. It is lesson 6 in How the Internet Works.');
  });
});

describe('21 and 22: the next lesson', () => {
  test('a reader working in Networking is offered Networking’s next (R1)', () => {
    seedProgress(finished(...[1, 2, 3].map((n) => slugAt(networking, n))), slugAt(networking, 3), 'networking');
    const next = networking.lessons[3]!;
    expect(words()).toEqual([`Next is ${next.title}.`, `${next.subtitle}. It is lesson 4 in Networking Concepts.`, 'Start lesson 4', next.url]);
    expect(state().opening.begin).toEqual({ track: 'networking', slug: next.slug });
  });

  test('lessons 1, 2, 3 and 14 finished: UDP is next, not "all done"', () => {
    seedProgress(finished(...[1, 2, 3, 14].map((n) => slugAt(internet, n))));
    expect(words().slice(0, 3)).toEqual(['Next is UDP.', 'Quick, no guarantees. It is lesson 4 in How the Internet Works.', 'Start lesson 4']);
  });

  test('a last track with nothing left falls back to track order', () => {
    seedProgress(finished(...networking.lessons.map((l) => l.slug)), slugAt(networking, 20), 'networking');
    expect(state().opening.heading).toBe('Next is TCP.');
  });
});

describe('24 to 29: counts and done', () => {
  test('a shared lesson done once is done in both tracks and both counts', () => {
    seedProgress(finished('what-is-http'));
    const s = state();
    expect(s.rows['what-is-http']).toEqual({ status: 'done' });
    expect(s.tracks.map((t) => t.count)).toEqual(['1 of 14 done', '1 of 20 done']);
  });

  test('only TCP finished: the other track reads 0, and the bars are drawn (H10)', () => {
    seedProgress(finished('what-is-tcp'));
    const s = state();
    expect(s.tracks.map((t) => t.count)).toEqual(['1 of 14 done', '0 of 20 done']);
    expect(s.anyDone).toBe(true);
  });

  test('track 1 finished: All 14, the four shared in track 2, and OSI Model is next', () => {
    seedProgress(finished(...internet.lessons.map((l) => l.slug)));
    const s = state();
    expect(s.tracks.map((t) => t.count)).toEqual(['All 14 done', '4 of 20 done']);
    expect(s.opening.heading).toBe('Next is OSI Model.');
  });

  test('all 30 finished: the plain key to the Glossary, pointing at lesson 1 (H12)', () => {
    seedProgress(finished(...slugs));
    expect(words()).toEqual(['You have done all 30.', 'They stay open, so you can go back to any step of any lesson.', 'Look up a word', '/glossary']);
    expect(state().opening).toMatchObject({ plain: true, begin: { track: 'how-the-internet-works', slug: 'what-is-http' } });
  });

  test('29 finished and VPN part way: carry on with VPN', () => {
    seedProgress({ ...finished(...slugs.filter((s) => s !== 'vpn')), vpn: at(2) });
    expect(state().opening.heading).toBe('Carry on with VPN.');
  });

  test('a finished lesson opened again at step 2 stays done', () => {
    seedProgress({ 'what-is-udp': { status: 'finished', furthestPosition: 2 } });
    expect(state().rows['what-is-udp']).toEqual({ status: 'done' });
  });
});

describe('30 to 35: odd storage', () => {
  test('records for no lesson, one of them named like an object’s own property, are ignored', () => {
    seedProgress({ 'gone-lesson': at(2), constructor: at(2) }, 'constructor', 'networking');
    expect(words()).toEqual(NONE);
    expect(state().anyDone).toBe(false);
  });

  test.each(['{', '{"version":3,"lessons":{}}'])('%s reads as a first visit', (raw) => {
    window.localStorage.setItem('techconcepts:v2', raw);
    expect(words()).toEqual(NONE);
  });

  test('v1 alone, with DHCP part way', () => {
    seedV1Progress({ 'networking/dhcp': at(2) }, 'networking/dhcp');
    expect(state().opening).toMatchObject({ heading: 'Carry on with DHCP.', href: '/networking/dhcp?step=2' });
  });

  test('v1 with the old lesson 1 at position 30: the lessons before are done and the one holding it is part way', () => {
    seedV1Progress({ 'networking/how-the-internet-works': at(30) }, 'networking/how-the-internet-works');
    const s = state();
    expect(['what-is-http', 'what-is-https', 'what-is-tcp'].map((x) => s.rows[x]!.status)).toEqual(['done', 'done', 'done']);
    expect(s.opening.heading).toBe('Carry on with UDP.');
  });
});
