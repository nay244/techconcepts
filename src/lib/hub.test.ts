import { describe, expect, it } from 'vitest';
import type { AvailableSummary } from '../content/registry';
import { STATUS_WORDS, UP_NEXT_KICKER, lessonLine } from './hub';

function ready(key: string, n: number, maxPosition = 12): AvailableSummary {
  return {
    available: true,
    key,
    trackId: 't',
    slug: key,
    url: `/t/${key}`,
    canonical: `/t/${key}`,
    number: n,
    title: key,
    subtitle: '',
    partTitle: 'P',
    summary: '',
    certTags: [],
    stepCount: 5,
    units: 1,
    maxPosition,
  };
}
it('pins the status words and the up-next kickers', () => {
  expect(STATUS_WORDS).toEqual({ 'not-started': 'Not started', 'in-progress': 'In progress', done: '✓ Done', 'not-ready': 'Not ready yet' });
  expect(UP_NEXT_KICKER).toEqual({ start: 'First lesson', next: 'Up next', 'done-so-far': '✓ Done so far' });
});

describe('lessonLine', () => {
  it('is the two-digit lesson number and the subtitle', () => {
    expect(lessonLine({ ...ready('a', 9), subtitle: 'Getting an address automatically' })).toBe('Lesson 09 · Getting an address automatically');
    expect(lessonLine({ ...ready('b', 12), subtitle: 'x' })).toBe('Lesson 12 · x');
  });
});
