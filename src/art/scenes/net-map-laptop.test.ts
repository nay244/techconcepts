// The laptop with its page on it (job 31, B45; D29's R2): one function for Home (B46) and About (B48).
// @ts-expect-error - no @types/jsdom in this project; jsdom is already here for the component tests
import { JSDOM } from 'jsdom';
import { expect, test } from 'vitest';
import { drawNetMap, laptopWithPage } from './net-map';

const parse = (html: string): Element => new JSDOM(`<body>${html}</body>`).window.document.body.firstElementChild!;

test('it is the laptop the network map draws, with techconcepts.app in its bar and its screen lit', () => {
  const svg = parse(laptopWithPage('a'));
  expect(svg.querySelector('.nm-url')!.textContent).toBe('techconcepts.app');
  expect(svg.querySelector('.nm-glow')!.getAttribute('class')).toBe('nm-glow on');
  expect(svg.getAttribute('aria-hidden')).toBe('true');
  // The same five drawn parts, path for path, as the ones that end at the map's address bar.
  const map = parse(drawNetMap(['http:web']).svg);
  let part = map.querySelector('#nm-url')!;
  while (!part.parentElement!.classList.contains('lm-body')) part = part.parentElement!;
  const parts = [part];
  while (parts.length < 5) parts.unshift(parts[0]!.previousElementSibling!);
  const paths = (els: Element[]): string[] => els.flatMap((el) => [...el.querySelectorAll('path')].map((p) => p.getAttribute('d')!));
  expect(svg.children).toHaveLength(5);
  expect(paths([...svg.children])).toEqual(paths(parts));
  expect(paths(parts).length).toBeGreaterThan(5);
});

test('the tag scopes every id, so two copies on a page share none', () => {
  const ids = (tag: string): string[] => [...parse(laptopWithPage(tag)).querySelectorAll('[id]')].map((el) => el.id);
  expect(ids('one').length).toBeGreaterThan(0);
  expect(ids('one').every((id) => id.endsWith('-one'))).toBe(true);
  expect(ids('one').filter((id) => ids('two').includes(id))).toEqual([]);
});
