import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { wrapAtDots } from './wrapAtDots';

const html = (value: string): string => renderToStaticMarkup(<>{wrapAtDots(value)}</>);
const WHOLE = (part: string): string => `<span style="white-space:nowrap">${part}</span>`;

test('a line may break after a dot', () => {
  expect(html('192.0.2.1')).toBe('192.<wbr/>0.<wbr/>2.<wbr/>1');
});

test('a run with a slash is held whole, so no browser breaks it there (F31: Firefox broke "image/png" after its slash)', () => {
  expect(html('text/css, image/png')).toBe(`${WHOLE('text/css,')} ${WHOLE('image/png')}`);
  expect(html('GET /logo.png')).toBe(`GET ${WHOLE('/logo')}.<wbr/>png`);
});

test('the run ends at a dash, where a line may break', () => {
  expect(html('AES-128/GCM')).toBe(`AES-${WHOLE('128/GCM')}`);
});
