// BaseLayout's layout props, checked in its rendered markup: `footer={false}` leaves the footer out, and `main={false}`
// leaves its `<main>` to the page. The defaults keep the footer and the wrapper.
import { getContainerRenderer } from '@astrojs/react/container-renderer';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { loadRenderers } from 'astro:container';
// @ts-expect-error - no @types/jsdom in this project; jsdom is already here for the component tests
import { JSDOM } from 'jsdom';
import { expect, test } from 'vitest';
import BaseLayout from './BaseLayout.astro';

async function render(props: Record<string, unknown> = {}): Promise<Document> {
  const container = await AstroContainer.create({ renderers: await loadRenderers([getContainerRenderer()]) });
  const html = await container.renderToString(BaseLayout, {
    props: { title: 'T', description: 'D', ...props },
    slots: { default: '<p>page</p>' },
  });
  return new JSDOM(html).window.document;
}

test('by default the footer follows the page and the body carries no class', async () => {
  const doc = await render();
  expect(doc.querySelector('footer')).not.toBeNull();
  expect(doc.body.hasAttribute('class')).toBe(false);
});

test('footer={false} leaves the footer out but keeps the header', async () => {
  const doc = await render({ footer: false });
  expect(doc.querySelector('footer')).toBeNull();
  expect(doc.querySelector('.site-head')).not.toBeNull();
});

test('by default the layout wraps the page in one <main id="main">; main={false} leaves its wrapper out and keeps the header (D19 case 50)', async () => {
  const wrapped = await render();
  expect(wrapped.querySelectorAll('main')).toHaveLength(1);
  expect(wrapped.querySelector('main#main p')).not.toBeNull();
  const own = await render({ main: false });
  expect(own.querySelectorAll('main')).toHaveLength(0);
  expect(own.querySelector('#main')).toBeNull();
  expect(own.querySelector('.site-head')).not.toBeNull();
  // The skip link still points at #main: the page marks its own.
  expect(own.querySelector('a.skip-link')!.getAttribute('href')).toBe('#main');
});

test('the header holds the mark and three places, and no menu, no Start button and no link into Home (job 31, B45)', async () => {
  const doc = await render();
  const head = doc.querySelector('header.site-head')!;
  expect(head.querySelector('a.brand')!.getAttribute('aria-label')).toBe('TechConcepts home');
  const nav = head.querySelector('nav[aria-label="Site"]')!;
  expect([...nav.querySelectorAll('a')].map((a) => [a.textContent, a.getAttribute('href')])).toEqual([['Lessons', '/tracks'], ['Glossary', '/glossary'], ['About', '/about']]);
  expect(head.querySelectorAll('button')).toHaveLength(1);
  expect(head.querySelector('button')!.matches('#theme-toggle.theme-toggle')).toBe(true);
  expect(doc.querySelectorAll('nav[aria-label="Site menu"], a[href^="/#"]')).toHaveLength(0);
});

test('the footer says where progress is kept and links the same three places, in no light unless the page gives one', async () => {
  const plain = (await render()).querySelector('footer.site-foot')!;
  expect(plain.querySelector('p')!.textContent).toBe('TechConcepts. Your progress is saved only in this browser.');
  expect([...plain.querySelectorAll('a')].map((a) => [a.textContent, a.getAttribute('href')])).toEqual([['Lessons', '/tracks'], ['Glossary', '/glossary'], ['About', '/about']]);
  expect(plain.hasAttribute('data-light')).toBe(false);
  expect((await render({ footerLight: 'orange' })).querySelector('footer.site-foot')!.getAttribute('data-light')).toBe('orange');
});

test('the skip link is the body’s first link, in the header’s words', async () => {
  const skip = (await render()).querySelector('a')!;
  expect([skip.className, skip.getAttribute('href'), skip.textContent]).toEqual(['skip-link', '#main', 'Skip to the page']);
});

test('the Patch tokens are written only for a page that asks for them', async () => {
  const written = (doc: Document): boolean => [...doc.querySelectorAll('style')].some((s) => s.textContent!.includes('--ink-strong:'));
  expect(written(await render())).toBe(false);
  expect(written(await render({ tokens: true }))).toBe(true);
});

// "page" only on the link's own address, with or without a trailing slash; "true" inside its section; nothing elsewhere.
test.each([
  ['tracks', '/tracks', 'Lessons', 'page'],
  ['tracks', '/tracks/', 'Lessons', 'page'],
  ['tracks', '/how-the-internet-works/what-is-http', 'Lessons', 'true'],
  ['tracks', '/networking/dhcp', 'Lessons', 'true'],
  ['glossary', '/glossary/', 'Glossary', 'page'],
  ['about', '/about', 'About', 'page'],
  [undefined, '/', null, null],
  [undefined, '/404', null, null],
] as const)('current %s at %s marks %s with %s', async (current, path, name, value) => {
  const container = await AstroContainer.create({ renderers: await loadRenderers([getContainerRenderer()]) });
  const html = await container.renderToString(BaseLayout, { props: { title: 'T', description: 'D', current }, request: new Request(`http://localhost${path}`) });
  const marked = [...new JSDOM(html).window.document.querySelectorAll('.site-head [aria-current]')] as Element[];
  expect(marked.map((a) => [a.textContent, a.getAttribute('aria-current')])).toEqual(name === null ? [] : [[name, value]]);
});
