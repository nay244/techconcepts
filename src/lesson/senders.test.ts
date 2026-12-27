import { expect, test } from 'vitest';
import type { Lesson } from '../content/schema';
import { senderAt } from './senders';

const lessons = Object.values(import.meta.glob<Lesson>(['../content/lessons/*.ts', '!../content/lessons/*.test.ts'], { import: 'default', eager: true }));
const art = Object.values(import.meta.glob<string>('../art/scenes/*.ts', { query: '?raw', import: 'default', eager: true })).join('\n').toLowerCase();
/** Every place a message is sent from, in every lesson. */
const senders = lessons.flatMap((lesson) =>
  lesson.units.flatMap((unit, u) => {
    const from = unit.steps.flatMap((s) => s.events.flatMap((e) => (e.type === 'message' ? [e.from] : [])));
    return [...new Set(from)].map((place) => ({ lesson, place, name: senderAt(lesson, u, place) }));
  }),
);

test('in every lesson, whoever sends a message has a name to be said by', () => {
  expect(lessons).toHaveLength(30);
  expect(senders.filter((s) => s.name === undefined).map((s) => `${s.lesson.slug}: ${s.place}`)).toEqual([]);
});

test('in Ports “the server” answers, for more than its web server does', () => {
  expect(senders.filter((s) => s.lesson.slug === 'ports').map((s) => s.name)).toEqual(['Your laptop', 'The server']);
});

test('every name is in its lesson’s own words, or written on a drawing', () => {
  const strange = senders.filter(({ lesson, name }) => {
    const said = name!.toLowerCase();
    return !JSON.stringify(lesson).toLowerCase().includes(said) && !art.includes(said);
  });
  expect(strange.map((s) => `${s.lesson.slug}: ${s.name}`)).toEqual([]);
});
