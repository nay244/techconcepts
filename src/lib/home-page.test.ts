// Home rendered with Astro's container and parsed with jsdom (prototypes/d27-home.md): the sections and their words, the
// links, the images and the scripts. Vitest runs before any build, so this reads the render, not dist/.
import { getContainerRenderer } from '@astrojs/react/container-renderer';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { loadRenderers } from 'astro:container';
// @ts-expect-error - no @types/node; vitest runs under node
import { readFileSync } from 'node:fs';
// @ts-expect-error - no @types/jsdom in this project; jsdom is already here for the component tests
import { JSDOM } from 'jsdom';
import { beforeAll, describe, expect, test } from 'vitest';
import Home from '../pages/index.astro';

let html = '';
let doc: Document;
beforeAll(async () => {
  const container = await AstroContainer.create({ renderers: await loadRenderers([getContainerRenderer()]) });
  html = await container.renderToString(Home);
  doc = new JSDOM(html).window.document;
});

const squash = (text: string | null | undefined): string => (text ?? '').replace(/\s+/g, ' ').trim();
const texts = (selector: string): string[] => [...doc.querySelectorAll(selector)].map((el) => squash(el.textContent));
const main = (): Element => doc.querySelector('main')!;

describe('the page', () => {
  test('M12: the prototype’s title and description', () => {
    expect(doc.title).toBe('TechConcepts: you press Enter, then what?');
    expect(doc.querySelector('meta[name="description"]')!.getAttribute('content')).toBe('Short lessons you watch: how a web page, an email or a message really gets where it is going, one step at a time.');
  });

  test('one h1, and the sections’ headings in order', () => {
    expect(texts('main h1')).toEqual(['You press Enter. Then what?']);
    expect(texts('main h2:not(.step h2)')).toEqual([
      'A lesson looks like this.',
      'New to IT? Start here.',
      'Know the basics? Go inside the network.',
      'Where the facts come from',
      'This one did too.',
    ]);
    expect(texts('.note h3')).toEqual(['Watch it happen', 'Read what it was', 'Check the log', 'Test yourself']);
  });

  test('the words the spec gives', () => {
    const all = squash(main().textContent);
    for (const words of [
      'TechConcepts slows it down, so you can watch each step and then learn its name.',
      'Free. No account.',
      'That was lesson 1.',
      'The whole lesson keeps a log of every message, goes deeper where you want it to, and ends with two questions.',
      'How the Internet Works is 14 short lessons, from opening a web page to sending email, written for people starting out.',
      'Networking Concepts is 20 lessons on how devices find each other and talk. Some of what they show:',
      'That sentence is from lesson 1, and that is the document it rests on. Every lesson has been through an independent check of every claim against its sources, and lists them at the end.',
      'When you open a web page, your browser requests it from a web server and the server sends it back.',
    ]) {
      expect(all, words).toContain(words);
    }
    expect(doc.querySelector('footer.site-foot')!.getAttribute('data-light')).toBe('orange');
  });

  test('33: no Continue link, no exam tag, no time figure', () => {
    const all = squash(main().textContent);
    expect(all).not.toMatch(/continue|resume|pick up where|where you left|Network\+|Security\+|CCNA|lessons done|in progress/i);
    expect(all).not.toMatch(/\b\d+ ?min\b|\bminutes\b|one sitting/i);
  });
});

describe('36. links', () => {
  test('Open lesson 1 twice, every row to its lesson, and the three places on other pages', () => {
    const hrefs = [...main().querySelectorAll('a')].map((a) => [squash(a.textContent), a.getAttribute('href')]);
    expect(hrefs.filter(([t]) => t === 'Open lesson 1').map(([, h]) => h)).toEqual(['/how-the-internet-works/what-is-http', '/how-the-internet-works/what-is-http']);
    expect(hrefs.filter(([t]) => t!.startsWith('See all'))).toEqual([
      ['See all 14 lessons', '/tracks#how-the-internet-works'],
      ['See all 20 lessons', '/tracks#networking'],
    ]);
    expect(hrefs).toContainEqual(['How a lesson is made and checked', '/about#facts']);
    expect(hrefs).toContainEqual(['Or pick another lesson', '/tracks']);
    for (const a of main().querySelectorAll('.rows a, .flow a')) expect(a.getAttribute('href')).toMatch(/^\/(how-the-internet-works|networking)\/[a-z-]+$/);
    expect(main().querySelectorAll('a[href="#"], a[data-href]')).toHaveLength(0);
  });

  test('the bar is a link to the steps, named for what it does', () => {
    const bar = doc.querySelector('#enter')!;
    expect([bar.getAttribute('href'), bar.getAttribute('aria-label')]).toEqual(['#steps', 'Press Enter and watch example.net load']);
    expect(doc.querySelector('#steps')).not.toBeNull();
  });
});

describe('the parts the scene and the captures need', () => {
  test('35: every capture has its size and is lazy, in both themes', () => {
    // Held in a <template> that a script opens: a browser with scripts off would fetch every one, lazy or not.
    const images = [...main().querySelectorAll('template')].flatMap((t) => [...t.content.querySelectorAll('img')]);
    expect(images).toHaveLength(12);
    for (const img of images) {
      expect(Number(img.getAttribute('width'))).toBeGreaterThan(300);
      expect(Number(img.getAttribute('height'))).toBeGreaterThan(50);
      expect(img.getAttribute('loading')).toBe('lazy');
      expect(img.getAttribute('src')).not.toMatch(/^data:/);
      expect(img.getAttribute('alt')!.length).toBeGreaterThan(10);
    }
    expect(images.filter((i) => i.classList.contains('night'))).toHaveLength(6);
    expect(images.filter((i) => i.classList.contains('day'))).toHaveLength(6);
  });

  test('35: with no script each capture asks for one width’s file, in the system’s theme', () => {
    // jsdom parses a <noscript> as a browser with scripts off does.
    const pictures = [...main().querySelectorAll('noscript picture')];
    expect(pictures).toHaveLength(6);
    for (const picture of pictures) {
      const [width, night] = [...picture.querySelectorAll('source')];
      const desk = picture.closest('.cut')!.classList.contains('desk');
      expect([width!.getAttribute('media'), width!.getAttribute('srcset')]).toEqual([desk ? '(max-width: 999px)' : '(min-width: 1000px)', 'about:blank']);
      expect(night!.getAttribute('media')).toBe('(prefers-color-scheme: dark)');
      expect(night!.getAttribute('srcset')).toContain('-dark');
      const day = picture.querySelector('img')!;
      expect(day.getAttribute('src')).toContain('-light');
      expect([day.getAttribute('class'), Number(day.getAttribute('width')) > 300, day.getAttribute('alt')!.length > 10]).toEqual(['shot', true, true]);
    }
  });

  test('38: every id on the page is there once', () => {
    const ids = [...doc.querySelectorAll('[id]')].map((el) => el.id);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  });

  test('34: no island; the engine’s data is small and reads back', () => {
    expect(html).not.toContain('astro-island');
    const engine = doc.querySelector('#engine')!.textContent!;
    expect(engine).not.toContain('<');
    expect(engine.length).toBeLessThan(4000);
    expect(JSON.parse(engine).messages).toHaveLength(5);
  });

  test('five steps and the end, five picks, and the live region', () => {
    expect([...doc.querySelectorAll('.step')].map((s) => s.getAttribute('data-step'))).toEqual(['1', '2', '3', '4', '5', '6']);
    expect([...doc.querySelectorAll('.pick')].map((p) => p.getAttribute('aria-label'))).toEqual([
      'Step 1: Client Request',
      'Step 2: DNS Resolution',
      'Step 3: TCP Connection',
      'Step 4: HTTP Exchange',
      'Step 5: Render Page',
    ]);
    expect(doc.querySelector('#live')!.getAttribute('aria-live')).toBe('polite');
    expect(doc.querySelector('#over')!.getAttribute('aria-hidden')).toBe('true');
  });
});

// ---------------------------------------------------------------- the styles, read as source (the built CSS is minified)

const css = ['home.css', 'home-picture.css'].map((f) => readFileSync(`src/styles/${f}`, 'utf8') as string).join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
const DARK = "[data-theme='dark']";

interface Rule {
  media: string;
  selector: string;
  body: string;
}
function rules(source: string, media = ''): Rule[] {
  const out: Rule[] = [];
  let i = 0;
  while (i < source.length) {
    const open = source.indexOf('{', i);
    if (open < 0) break;
    const prelude = source.slice(i, open).trim();
    let depth = 1;
    let end = open + 1;
    for (; depth > 0 && end < source.length; end++) depth += source[end] === '{' ? 1 : source[end] === '}' ? -1 : 0;
    const body = source.slice(open + 1, end - 1);
    if (prelude.startsWith('@media')) out.push(...rules(body, prelude.replace(/^@media\s*/, '')));
    else out.push({ media, selector: prelude.replace(/\s+/g, ' '), body });
    i = end;
  }
  return out;
}
const declarations = (body: string): string => body.split(';').map((d) => d.trim()).filter(Boolean).sort().join(';');
function withoutTwin(source: string): string[] {
  const all = rules(source);
  const twins = all.filter((r) => r.media === '(prefers-color-scheme: dark)');
  return all
    .filter((r) => r.media === '' && r.selector.includes(DARK))
    .filter((r) => {
      const wanted = r.selector.split(',').map((s) => s.trim().replace(DARK, ':root:not([data-theme])'));
      return !twins.some((t) => declarations(t.body) === declarations(r.body) && wanted.every((w) => t.selector.split(',').map((s) => s.trim()).includes(w)));
    })
    .map((r) => r.selector);
}

test('S6: every dark rule of Home’s styles has its twin for no script, and one taken out is found by name', () => {
  expect(rules(css).filter((r) => r.selector.includes(DARK)).length).toBeGreaterThanOrEqual(5);
  expect(withoutTwin(css)).toEqual([]);
  expect(withoutTwin(css.replace(':root:not([data-theme]) .shot.day { display: none; }', ''))).toEqual(["[data-theme='dark'] .shot.day"]);
});
