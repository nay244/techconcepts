import { expect, test } from 'vitest';
import { stampDate } from './stamp';

test('a date is said in words', () => {
  expect(stampDate('2026-11-08')).toBe('8 Nov 2026');
  expect(stampDate('2026-01-31')).toBe('31 Jan 2026');
});

test('a date that is not one is refused, not printed', () => {
  expect(() => stampDate('2026-13-01')).toThrow(RangeError);
});
