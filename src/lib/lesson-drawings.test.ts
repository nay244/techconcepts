import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { drawNetMap, type NetMapData } from '../art/scenes/net-map';
import { getLesson } from '../content/registry';
import { tracks } from '../content/tracks';
import { DRIVERS } from '../scenes/drivers';
import { lessonFigures, PART_FACE, PART_LIGHT, SHOT } from './lesson-drawings';

// A drawing is every one of its figure's parts in jsdom: seconds each on a busy machine.
vi.setConfig({ testTimeout: 600_000 });

const slugs = [...new Set(tracks.flatMap((t) => t.parts.flatMap((p) => p.lessons.map((l) => l.slug))))].filter((s) => getLesson(s));
const parts = tracks.flatMap((t) => t.parts);
const DOM = ['window', 'document', 'SVGElement', 'SVGSVGElement', 'Element', 'HTMLElement', 'Node', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame'] as const;
const domGlobals = () => DOM.map((name) => [name, Object.getOwnPropertyDescriptor(globalThis, name)]);

afterEach(() => vi.restoreAllMocks());

test('every lesson has a chosen step that it still has, and on the network map a route that exists', () => {
  expect(Object.keys(SHOT).sort()).toStrictEqual([...slugs].sort());
  for (const [slug, [step, way]] of Object.entries(SHOT)) {
    const lesson = getLesson(slug)!, unit = lesson.units[0]!;
    expect(step >= 1 && step <= unit.steps.length, `${slug} has no step ${step}`).toBe(true);
    expect(way !== undefined && lesson.figure !== 'net-map', `${slug} rides and is not on the network map`).toBe(false);
    if (way === undefined) continue;
    const { routes } = drawNetMap(unit.scene.layers).data as NetMapData;
    const stops = way.split('>');
    for (const [i, to] of stops.slice(1).entries()) expect(routes[`${stops[i]}>${to}`], `${slug} has no route ${stops[i]}>${to}`).toBeDefined();
  }
});

test('every part has one light and one face, the face is a lesson of that part, and nothing else is keyed', () => {
  const ids = parts.map((p) => p.id).sort();
  expect(Object.keys(PART_LIGHT).sort()).toStrictEqual(ids);
  expect(Object.keys(PART_FACE).sort()).toStrictEqual(ids);
  for (const part of parts) {
    const { slug } = PART_FACE[part.id]!;
    expect(part.lessons.map((l) => l.slug), `the face of ${part.id} is ${slug}`).toContain(slug);
  }
});

test('the drawings come in the order given, each in the store once, with every shared part it points at', () => {
  const given = [...slugs].reverse();
  const { figures, store, packet } = lessonFigures(given);
  expect(figures.map((f) => f.slug)).toStrictEqual(given);
  for (const f of figures) {
    expect(store.split(`id="f-${f.slug}"`).length - 1, f.slug).toBe(1);
    expect(f.figure, f.slug).toBe(getLesson(f.slug)!.figure);
    expect(f.ride === null, f.slug).toBe(SHOT[f.slug]![1] === undefined);
    if (f.ride) expect(f.ride.under.length, f.slug).toBe(f.ride.on.length);
    expect(f.label, f.slug).toBeTruthy();
  }
  const ids = [...store.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]!);
  expect(new Set(ids).size).toBe(ids.length);
  const used = [...store.matchAll(/url\(#([^)"]+)\)|href="#([^"]+)"/g)].map((m) => (m[1] ?? m[2])!);
  expect(used.length).toBeGreaterThan(0);
  for (const id of used) if (!id.startsWith('lm-')) expect(ids, id).toContain(id);
  // A shared part is matched by its own class, not by its place on the page.
  for (const m of store.matchAll(/<g id="s\d+"([^>]*)>/g)) expect(m[1]).toContain('class="');
  expect(store).not.toMatch(/<title|<desc[ >]|data-part|data-hidden|data-layer/);
  expect(packet).toContain('<');
  expect(packet).not.toMatch(/<text| id=|data-lit/);
});

test('the drawing is the figure at the chosen step: it differs from another step of the same lesson', () => {
  const osi = (store: string) => store.split('\n').find((line) => line.includes('id="f-osi-model"'))!;
  const step = SHOT['osi-model']![0];
  const chosen = osi(lessonFigures(['osi-model']).store);
  SHOT['osi-model']![0] = 1;
  try {
    expect(osi(lessonFigures(['osi-model', 'switch']).store)).not.toBe(chosen);
  } finally {
    SHOT['osi-model']![0] = step;
  }
});

test('a second call for the same lessons draws nothing again', () => {
  const first = lessonFigures(['vpn']);
  const create = vi.spyOn(DRIVERS['net-map'], 'create');
  expect(lessonFigures(['vpn'])).toBe(first);
  expect(create).not.toHaveBeenCalled();
});

test('the DOM globals are as they were afterwards: absent ones stay absent', () => {
  const before = domGlobals();
  lessonFigures(['nat']);
  expect(domGlobals()).toStrictEqual(before);
  expect('document' in globalThis).toBe(false);
});

test('a document that was there is put back', () => {
  const mine = { mine: true };
  Object.defineProperty(globalThis, 'document', { configurable: true, writable: true, value: mine });
  try {
    lessonFigures(['arp']);
    expect((globalThis as { document?: unknown }).document).toBe(mine);
  } finally {
    delete (globalThis as { document?: unknown }).document;
  }
});

test('the globals are put back when a drawing throws, and the failure is not kept', () => {
  const before = domGlobals();
  const create = vi.spyOn(DRIVERS['net-map'], 'create').mockImplementation(() => {
    throw new Error('a driver broke');
  });
  expect(() => lessonFigures(['proxies'])).toThrow('a driver broke');
  expect(domGlobals()).toStrictEqual(before);
  create.mockRestore();
  expect(lessonFigures(['proxies']).figures).toHaveLength(1);
});

test('a lesson with no chosen drawing, or a route its map lacks, fails by name', () => {
  expect(() => lessonFigures(['constructor'])).toThrow('"constructor"');
  const way = SHOT.ports![1];
  SHOT.ports![1] = 'laptop>nowhere';
  try {
    expect(() => lessonFigures(['ports'])).toThrow(/"ports".*laptop>nowhere/);
  } finally {
    SHOT.ports![1] = way;
  }
});

test('only pages rendered at build time import the module, so jsdom stays out of the browser', () => {
  const files = readdirSync('src', { recursive: true, encoding: 'utf8' }).filter((f) => /\.(tsx?|astro|mjs|js)$/.test(f) && !/\.test\./.test(f));
  const importers = files.filter((f) => /['"][./]*(lib\/)?lesson-drawings(\.ts)?['"]/.test(readFileSync(join('src', f), 'utf8')));
  expect(importers.filter((f) => !f.endsWith('.astro'))).toStrictEqual([]);
});
