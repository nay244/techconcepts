// The Lessons page's list and end words, from content (prototypes/d28-cases.md cases 4 to 6, H17).
import { describe, expect, test } from 'vitest';
import { getEntries } from '../content/registry';
import { internetTrack, networkingTrack } from '../content/tracks';
import { assertAllChecked, comingWords, lessonList } from './lessons-page';
import { knownOf, lessonsState } from './lessons-state';
import { emptyProgress } from '../progress/store';

test('14 and 20 rows in content order, each with its own track’s address, number, name and purpose line', () => {
  const { tracks } = lessonList();
  expect(tracks.map((t) => t.lessons.length)).toEqual([14, 20]);
  for (const track of tracks) {
    const entries = getEntries(track.id);
    expect(track.lessons.map((l) => [l.number, l.url, l.title, l.subtitle])).toEqual(
      entries.map((e) => (e.available ? [e.number, e.url, e.title, e.subtitle] : [])),
    );
  }
});

test('the lessons both tracks have are named from content, in the second track’s order', () => {
  expect(lessonList().shared).toEqual(['DNS', 'HTTP', 'HTTPS', 'TLS/SSL']);
});

describe('a lesson fewer changes the counts, and one with no file is left out', () => {
  const without = (id: string) =>
    getEntries(id).map((e) => (e.slug === 'vpn' ? { available: false as const, key: e.key, trackId: e.trackId, slug: e.slug, number: e.number, title: e.title, partTitle: e.partTitle } : e));
  const { tracks } = lessonList([internetTrack, networkingTrack], without);

  test('19 rows and 29 lessons', () => {
    expect(tracks[1]!.lessons).toHaveLength(19);
    expect(tracks[1]!.lessons.some((l) => l.slug === 'vpn')).toBe(false);
    const state = lessonsState(tracks, emptyProgress());
    expect(state.tracks[1]!.count).toBe('19 lessons');
    expect(state.opening.line).toBe('29 lessons in two tracks. If IT is new to you, take the first track from the top.');
  });

  test('the last position of each lesson is known', () => {
    const udp = getEntries(internetTrack.id).find((e) => e.slug === 'what-is-udp')!;
    expect(udp.available && knownOf(tracks)['what-is-udp']).toBe(udp.available && udp.maxPosition);
  });
});

test('the end names what is being written and what is planned', () => {
  expect(comingWords()).toEqual({
    planned: 'CompTIA A+',
    blurb: 'Hardware, operating systems, networking and troubleshooting, mapped to the A+ exam objectives.',
    later: 'Cryptography, AI Concepts, Privilege Escalation and Threat & Vulnerability Management',
  });
});

test('the page does not build while a lesson is unchecked', () => {
  expect(() => assertAllChecked({ checked: 29, total: 30 })).toThrow(/1 have not/);
  expect(() => assertAllChecked({ checked: 30, total: 30 })).not.toThrow();
});
