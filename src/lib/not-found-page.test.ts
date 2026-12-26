// The 404 page (job 31, B48c; prototypes/d29-pages.md "404", rulings H1, H14, H15 and H16 of d29-cases.md): where its
// address bar goes with what is typed, and what the page holds as served. The browser's side is e2e/not-found.spec.ts.
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
// @ts-expect-error - no @types/jsdom in this project; jsdom is already here for the component tests
import { JSDOM } from 'jsdom';
// @ts-expect-error - no @types/node in this project; vitest runs under node
import { readFileSync } from 'node:fs';
import { beforeAll, describe, expect, test } from 'vitest';
import NotFound from '../pages/404.astro';
import { enterAddress, onThisSite, SAME_ADDRESS, typedPath } from './not-found';
import { startLesson } from './start';

const ORIGIN = 'https://techconcepts.app';
const here = (address = '/how-the-internet-works/what-is-htp') => {
  const url = new URL(`${ORIGIN}${address}`);
  return { origin: url.origin, pathname: url.pathname, search: url.search };
};

describe('where Enter goes', () => {
  // N4 and H1: each stays on this site, at this address.
  test.each([
    ['//evil.example/x', '/evil.example/x'],
    ['///evil.example', '/evil.example'],
    ['/\\evil.example', '/evil.example'],
    ['\\\\evil.example', '/evil.example'],
    ['/\t/evil.example/x', '/evil.example/x'],
    ['/\t\\evil.example', '/evil.example'],
    ['\t//evil.example', '/evil.example'],
    ['/\r\n/evil.example', '/evil.example'],
    ['/\n/evil.example', '/evil.example'],
    ['  //evil.example  ', '/evil.example'],
    ['/ //evil.example', '/%20//evil.example'],
    ['https://evil.example', '/https://evil.example'],
    ['javascript:alert(1)', '/javascript:alert(1)'],
    ['/..//evil.example', '//evil.example'],
    ['@evil.example', '/@evil.example'],
    ['\u0000//evil.example', '/%00//evil.example'],
  ])('%j stays on this site', (typed, pathname) => {
    const to = enterAddress(typed, here())!;
    expect(to.startsWith(`${ORIGIN}/`), to).toBe(true);
    expect(new URL(to).origin).toBe(ORIGIN);
    expect(new URL(to).pathname).toBe(pathname);
  });

  test('an address that would leave the site is refused, whatever reached it', () => {
    expect(onThisSite('//evil.example', ORIGIN)).toBeNull();
    expect(onThisSite('https://evil.example/', ORIGIN)).toBeNull();
    expect(onThisSite('/glossary', ORIGIN)!.href).toBe(`${ORIGIN}/glossary`);
  });

  // N7: the nearest things to accept.
  test.each([
    ['glossary', `${ORIGIN}/glossary`],
    [' /glossary ', `${ORIGIN}/glossary`],
    ['/glossary#arp', `${ORIGIN}/glossary#arp`],
    ['/about/', `${ORIGIN}/about/`],
    ['', `${ORIGIN}/`],
  ])('%j goes to %s', (typed, to) => expect(enterAddress(typed, here())).toBe(to));

  // N8 and H14: the same address is decided on the path and the query, never on the text.
  test.each([
    ['/how-the-internet-works/what-is-htp', '/how-the-internet-works/what-is-htp'],
    ['/how-the-internet-works/what-is-htp', '  how-the-internet-works/what-is-htp '],
    ['/how-the-internet-works/what-is-htp', '/how-the-internet-works/what-is-htp#x'],
    ['/caf%C3%A9', '/café'],
    ['/a%20b', '/a b'],
    ['//evil.example/x', '//evil.example/x'],
    ['//evil.example/x', '/evil.example/x'],
    ['/nope?x=1', '/nope?x=1'],
  ])('at %s, %j is the same address', (address, typed) => expect(enterAddress(typed, here(address))).toBe('same'));

  test('a query added or dropped is another address', () => {
    expect(enterAddress('/nope?x=1', here('/nope'))).toBe(`${ORIGIN}/nope?x=1`);
    expect(enterAddress('/nope', here('/nope?x=1'))).toBe(`${ORIGIN}/nope`);
  });

  // N5: the encoded path, one letter added, stays here and stays encoded.
  test.each(['/%09/evil.example', '/%2F%2Fevil.example'])('%s with a letter added', (address) => {
    expect(enterAddress(`${here(address).pathname}x`, here(address))).toBe(`${ORIGIN}${address}x`);
  });

  test('what the field is left holding, and the words for an unchanged address', () => {
    expect(typedPath(' \t\\/glossary\r\n ')).toBe('/glossary');
    expect(SAME_ADDRESS).toBe('Same address. Change it, then press Enter.');
  });
});

const words = (el: Element | null): string => (el?.textContent ?? '').replace(/\s+/g, ' ').trim();
const source: string = readFileSync('src/pages/404.astro', 'utf8');
let doc: Document;
beforeAll(async () => {
  const container = await AstroContainer.create();
  doc = new JSDOM(await container.renderToString(NotFound)).window.document;
});

describe('the page as served', () => {
  test('one main, marked for the skip link and lit orange, with no canonical and its own title and description', () => {
    expect(doc.querySelectorAll('main')).toHaveLength(1);
    expect(doc.querySelector('main')!.matches('#main.lost[data-light="orange"][tabindex="-1"]')).toBe(true);
    expect(doc.title).toBe('Page not found · TechConcepts');
    expect(doc.querySelector('meta[name="description"]')!.getAttribute('content')).toBe('That page does not exist. Head back to the TechConcepts home page or the lessons.');
    expect(doc.querySelector('link[rel="canonical"]')).toBeNull();
    expect(doc.querySelector('meta[name="robots"]')).toBeNull();
  });

  test('the words, and lesson 1’s link from startLesson()', () => {
    const lesson = startLesson();
    expect(words(doc.querySelector('h1'))).toBe('Nothing is at this address.');
    expect(words(doc.querySelector('.t-lead'))).toBe('The link may be old, or the address may have a typo. Fix it above and press Enter.');
    expect(words(doc.querySelector('.t-lead .js-only'))).toBe('Fix it above and press Enter.');
    expect([...doc.querySelectorAll('.lost__do a')].map((a) => [words(a), a.getAttribute('href')])).toEqual([['Go to Home', '/'], ['See the lessons', '/tracks']]);
    expect(words(doc.querySelector('.lost__why'))).toBe(`The server is working, but it has nothing at this address. That is what the number 404 means. Lesson ${lesson.number}, ${lesson.title} shows where it comes from.`);
    expect(doc.querySelector('.lost__why a')!.getAttribute('href')).toBe(lesson.url);
  });

  test('the bar is served empty, named with the domain, and announces in a status of its own', () => {
    const input = doc.querySelector('input#path')!;
    expect(input.hasAttribute('value')).toBe(false);
    expect(words(input.closest('label'))).toBe('Address on this site techconcepts.app');
    expect(words(doc.querySelector('#again[role="status"]'))).toBe('');
    expect(doc.querySelector('form#enter button')!.textContent!.trim()).toBe('Enter');
  });

  test('H15: the address is written only as the field’s value, never as markup', () => {
    expect(source).toContain('path.value = location.pathname;');
    expect(source).not.toMatch(/innerHTML|outerHTML|insertAdjacentHTML|document\.write|decodeURI/);
    expect(source).not.toContain('Astro.url');
  });

  test('system.css and nothing of the old look', () => {
    expect(source).toContain("import '../styles/system.css';");
    expect(source).not.toMatch(/global\.css|card-stack|site\.css|\btokens\b/);
  });
});
