// @vitest-environment jsdom
// @ts-expect-error - no @types/node in this project; vitest runs under node
import { createHash } from 'node:crypto';
// @ts-expect-error - no @types/node in this project; vitest runs under node
import { readFileSync, writeFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { drawNetMap, type NetMapData } from '../../art/scenes/net-map';
import { routerFixture } from '../../content/router-fixture';
import type { Lesson } from '../../content/schema';
import { deriveState, slotsFor, stepEvents } from '../../engine/timeline';
import { groupsOf, withoutVpn } from '../../test/svg-groups';
import { sceneViewOf } from '../driver';
import { netMapDriver } from './net-map';

/**
 * D15a / B18a (E10, E21): what every existing net-map lesson drew, counted and timed on 86d0bf6, BEFORE the Proxies
 * patch, kept in net-map.snapshot.json. For each lesson (Router's fixture included), at every position and every event
 * index: the SHA-256 of `deriveState` (check 4), of the driver's figure after `show` with every layer group the unit
 * does not show cut, and its aria-label (check 4g); every event's duration (check 3); and the SHA-256 of today's SVG
 * (check 1). The states and figures of What is HTTP, What is TCP, What is HTTPS, What is TLS, What is SSH, What is SMTP, What is POP3, What is IMAP, What is UDP, What is IP, What is DNS, What is DHCP, What is ICMP, What is FTP, TCP/UDP, ARP, Ports, NAT, Packets and Router were recorded
 * again on 2026-12-25 and 26, when their words changed (docs/voice.md); the durations and every other lesson's are as they were.
 * The SVG, the still maps and the figures were recorded again on 2026-12-25 for one line of the drawing, under the DNS
 * resolver's name ("turns names into IP addresses"); the durations, the states and the aria-labels did not move. Recorded with `WRITE_SNAPSHOT=1 npx vitest run src/scenes/drivers/net-map.snapshot.test.ts`.
 */
const lessonModules = import.meta.glob<Lesson>(['../../content/lessons/*.ts', '!../../content/lessons/*.test.ts'], { import: 'default', eager: true });
const sha = (text: string): string => createHash('sha256').update(text).digest('hex');
const drawn = drawNetMap();
const data = drawn.data as NetMapData;
const lessons = [...Object.values(lessonModules).filter((l) => l.figure === 'net-map'), routerFixture()];
/** Layer groups the patches added are not in 86d0bf6's drawing; cutting them whole leaves today's SVG. */
const NEW_LAYERS = ['<g data-layer="proxies:site" display="none">', '<g data-layer="proxies:proxy" display="none">'];
/**
 * D15b / B18b (E21): VPN's two layers and the café's groups are cut too, and home's wrappers opened, in the drawing and in
 * the driver's figure: what is left is what 86d0bf6 drew.
 */
const without = (svg: string): string => withoutVpn(NEW_LAYERS.reduce((out, open) => groupsOf(out, open).rest, svg));

interface Snapshot {
  svg: { sha256: string; length: number };
  durations: Record<string, number>;
  states: Record<string, string>;
  figures: Record<string, { aria: string; sha256: string }>;
  /** Case 1d: `drawNetMap(layers).svg`, the still copy Home draws, for each layer set a unit uses. */
  layerSets: Record<string, string>;
}

/** The lessons the snapshot records: every one when it is written, else only those on file, so a new lesson does not turn it red. */
const recordedSlugs = (snap: Snapshot): Set<string> => new Set(Object.keys(snap.durations).map((key) => key.split('/')[0]!));

function take(slugs?: Set<string>): Snapshot {
  const svg = without(drawn.svg);
  const snap: Snapshot = { svg: { sha256: sha(svg), length: svg.length }, durations: {}, states: {}, figures: {}, layerSets: {} };
  for (const l of lessons.filter((lesson) => slugs === undefined || slugs.has(lesson.slug))) {
    for (const u of l.units) snap.layerSets[JSON.stringify(u.scene.layers)] = sha(withoutVpn(drawNetMap(u.scene.layers).svg));
    l.units.forEach((u, ui) => u.steps.forEach((s, si) => s.events.forEach((e) => (snap.durations[`${l.slug}/${ui}/${si}/${e.id}`] = netMapDriver.duration(e, data)))));
    const host = document.createElement('div');
    host.innerHTML = drawn.svg;
    document.body.append(host);
    const root = host.querySelector<SVGSVGElement>('svg[data-figure="net-map"]')!;
    const driver = netMapDriver.create(root, JSON.parse(JSON.stringify(data)));
    slotsFor(l).forEach((slot, p) => {
      const n = stepEvents(l, p).length;
      for (let i = -1; i <= n; i++) {
        const derived = deriveState(l, p, i);
        snap.states[`${l.slug}/${p}/${i}`] = sha(JSON.stringify(derived));
        if (i < 0) continue;
        const view = sceneViewOf(l.units[slot.unit]!, derived);
        driver.show(view);
        // Every recorded lesson predates the café and the VPN: home is never hidden, and no café is ever shown.
        expect(root.querySelector('[data-base="home"][data-hidden]'), `${l.slug}/${p}/${i}: home hidden`).toBeNull();
        expect(root.querySelector('[data-base="cafe"]:not([data-hidden])'), `${l.slug}/${p}/${i}: café shown`).toBeNull();
        const copy = root.cloneNode(true) as SVGSVGElement;
        for (const g of copy.querySelectorAll('[data-layer]')) if (!view.layers.includes(g.getAttribute('data-layer')!)) g.remove();
        for (const g of copy.querySelectorAll('[data-base="cafe"]')) g.remove();
        for (const g of copy.querySelectorAll('[data-base="home"]')) g.replaceWith(...g.childNodes);
        snap.figures[`${l.slug}/${p}/${i}`] = { aria: root.getAttribute('aria-label') ?? '', sha256: sha(copy.outerHTML) };
      }
    });
    driver.destroy();
    host.remove();
  }
  return snap;
}

const LAYER_SETS = 17;
const FILE = 'src/scenes/drivers/net-map.snapshot.json';

test('every existing net-map lesson draws, derives and times exactly as it did before the Proxies and VPN patches', () => {
  const onFile = (): Snapshot => JSON.parse(readFileSync(FILE, 'utf8')) as Snapshot;
  // @ts-expect-error - no @types/node in this project; vitest runs under node
  if (process.env.WRITE_SNAPSHOT === '1') writeFileSync(FILE, JSON.stringify(take(recordedSlugs(onFile())), null, 1) + '\n');
  const before = onFile();
  const now = take(recordedSlugs(before));
  // The 20 lessons give 409 events and 745 states; Router's fixture adds 20 events and 36 states.
  const real = (keys: string[]): number => keys.filter((k) => !k.startsWith('router-fixture/')).length;
  expect(real(Object.keys(before.durations))).toBe(409);
  expect(real(Object.keys(before.states))).toBe(745);
  expect(now.svg, 'check 1: the SVG without the new layers').toEqual(before.svg);
  expect(now.durations, 'check 3: durations').toEqual(before.durations);
  expect(now.states, 'check 4: deriveState').toEqual(before.states);
  expect(now.layerSets, 'case 1d: the still map for each layer set').toEqual(before.layerSets);
  expect(Object.keys(before.layerSets)).toHaveLength(LAYER_SETS);
  expect(now.figures, 'check 4g: the driver’s figure and aria-label').toEqual(before.figures);
}, 900_000);
