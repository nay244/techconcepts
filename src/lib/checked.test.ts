import { expect, test } from 'vitest';
import { checkedOn, getEntries } from '../content/registry';
import { tracks } from '../content/tracks';
import { lessonCheckCounts } from './checked';

test('the four lessons Networking shares with the tour count once: 30 ready, 30 checked', () => {
  expect(lessonCheckCounts()).toEqual({ checked: 30, total: 30 });
});

test('counts every ready lesson once, and how many of them have passed the fact-check', () => {
  const slugs = new Set(tracks.flatMap((t) => getEntries(t.id)).flatMap((e) => (e.available ? [e.slug] : [])));
  const checked = [...slugs].filter((slug) => checkedOn(slug) !== null);
  expect(lessonCheckCounts()).toEqual({ checked: checked.length, total: slugs.size });
  // A lesson builds only with a passing report, so OSI Model is among them.
  expect(checked).toContain('osi-model');
  expect(lessonCheckCounts().checked).toBeLessThanOrEqual(lessonCheckCounts().total);
});

test('every ready lesson has a check date', () => {
  const slugs = new Set(tracks.flatMap((t) => getEntries(t.id)).flatMap((e) => (e.available ? [e.slug] : [])));
  for (const slug of slugs) {
    expect(checkedOn(slug), slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  }
});
