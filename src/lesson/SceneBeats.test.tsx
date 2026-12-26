// @vitest-environment jsdom
import { act, render, renderHook } from '@testing-library/react';
import { createRef } from 'react';
import { expect, test, vi } from 'vitest';
import http from '../content/lessons/what-is-http';
import smtp from '../content/lessons/what-is-smtp';
import tcp from '../content/lessons/what-is-tcp';
import type { Lesson, MessageEvent, SceneEvent } from '../content/schema';
import { deriveState } from '../engine/timeline';
import { playsInBeats } from '../scenes/beats';
import { backOf, fitOf, hasHeight, htmlFor, kindOf, LANE, SceneBeats, tagAt, useFit, WHOLE } from './SceneBeats';

/** Every lesson that plays in beats, by its unit. */
const others = new Map(Object.values(import.meta.glob<Lesson>(['../content/lessons/*.ts', '!../content/lessons/*.test.ts'], { import: 'default', eager: true })).filter((l) => l.units.some(playsInBeats)).map((l) => [l.slug, l]));

/** D31 (prototypes/d31-network-pane.md): the Network pane one beat at a time. */
const unit = http.units[0]!;
const pane = (step: number, played: number, flight: SceneEvent | null = null, taken = false) =>
  render(
    <SceneBeats unit={unit} step={unit.steps[step - 1]!} derived={deriveState(http, step, played)} flight={flight} taken={taken} speed={1} fit={fitOf(769, 498)} tag={createRef()} />,
  ).container;
const has = (box: Element) => box.querySelector('.beats__has')!.getAttribute('aria-label');
const line = (box: Element) => [...box.querySelectorAll('.beats__line :is(.beats__kind, .beats__way, .beats__count, .beats__say)')].map((el) => el.textContent!.replaceAll('\u00a0', ' '));

test('each settled step says its last message and shows what the browser has', () => {
  const at = 'Your browser, at http://example.net: ';
  expect([has(pane(1, 0)), line(pane(1, 0))]).toEqual([`${at}IP address not known yet, connection not open yet.`, [unit.steps[0]!.idle]]);
  expect([has(pane(2, 9)), line(pane(2, 9))]).toEqual([`${at}IP address 203.0.113.80, connection not open yet.`, ['Reply', 'DNS resolver to Laptop', '2 of 2', 'Answers that example.net is at 203.0.113.80.']]);
  expect([has(pane(3, 9)), line(pane(3, 9))]).toEqual([`${at}IP address 203.0.113.80, connection open.`, ['Request', 'Laptop to Web server', '3 of 3', 'Confirms. The connection is open.']]);
  expect([has(pane(4, 9)), line(pane(4, 9))]).toEqual([`${at}the page as HTML.`, ['Reply', 'Web server to Laptop', '2 of 2', 'Answers 200 OK and sends the page as HTML.']]);
  expect([has(pane(5, 9)), line(pane(5, 9))]).toEqual([`${at}the page drawn, with its logo.`, ['Reply', 'Web server to Laptop', '4 of 4', 'Answers 200 OK and sends the logo.']]);
});

test('a message in flight has its words, and what it brings shows once it is taken in', () => {
  const reply = unit.steps[3]!.events[1]!;
  const going = pane(4, 1, reply);
  expect(going.querySelector('.beats__tag')!.textContent).toBe('200 OK');
  expect(has(going)).toContain('connection open');
  const taken = pane(4, 1, reply, true);
  expect(has(taken)).toContain('the page as HTML');
  expect(taken.querySelector('.beats__has')).toHaveAttribute('data-new');
  // A request that lands changes nothing the browser has, so nothing lights.
  expect(pane(4, 0, unit.steps[3]!.events[0]!, true).querySelector('.beats__has')).not.toHaveAttribute('data-new');
});

test('the file being fetched is marked in the HTML until its reply is taken in', () => {
  const [get] = unit.steps[4]!.events;
  const ok = unit.steps[4]!.events[1]!;
  for (const box of [pane(5, 0, get!), pane(5, 0, get!, true), pane(5, 1, ok)]) expect(box.querySelector('mark')!.textContent).toBe('/style.css');
  expect(pane(5, 1, ok, true).querySelector('mark')).toBeNull();
});

test('the places a step does not touch step back', () => {
  expect([0, 1, 2, 3, 4, 5, 6].map((p) => backOf(unit, deriveState(http, p, 0)))).toEqual(['', 'resolver site', 'site', 'resolver', 'resolver', 'resolver', '']);
});

test('the map stands as it did at 1440×900, with the additions under it', () => {
  // console.css: a box at most 940 by 440 in the pane's middle, the drawing in the middle of it.
  const wide = fitOf(769, 498);
  expect(wide).toMatchObject({ side: false, names: false, shift: 0 });
  expect(wide.scale).toBeCloseTo(769 / 685);
  expect(wide.top + wide.height / 2).toBeCloseTo(498 / 2);
});

test('in a short, wide pane the additions stand beside the map, and the map is larger than it was before them', () => {
  // The pane in step 5 and the width the map had there: 1280×720, 1280×800, 1366×768, 1173×719, and the owner's own window.
  for (const [w, h, was] of [[650, 201, 365], [650, 273, 495], [715, 249, 452], [543, 200, 363], [602, 156, 283]] as const) {
    const fit = fitOf(w, h);
    expect(fit.side, `${w}×${h}`).toBe(true);
    expect(fit.scale * 685, `${w}×${h}`).toBeGreaterThan(was);
    // The home plate starts clear of the column, and the server's plate ends in the pane.
    expect(fit.x - 75 * fit.scale).toBeGreaterThanOrEqual(fit.band.left + fit.band.width + 11.9);
    expect(fit.x + 523 * fit.scale).toBeLessThanOrEqual(w - 9.9);
  }
  // The lowest pane of the lesson picks, so a step with a higher one is not set the other way.
  expect(fitOf(650, 324, 273).side).toBe(true);
  expect(fitOf(650, 324, 273, true)).toMatchObject({ side: true, band: { width: 0 } });
});

const SIZES = [[769, 498], [715, 300], [715, 249], [650, 324], [650, 201], [602, 156], [543, 200], [768, 369], [470, 273], [375, 235], [375, 186], [320, 152]] as const;

test('the additions stay in the pane, and the moving words have room under everything they pass', () => {
  for (const [w, h] of SIZES) {
    const fit = fitOf(w, h);
    expect(fit.band.top + fit.band.height, `${w}×${h}`).toBeLessThanOrEqual(h - 5.9);
    if (w < 375) continue;
    // Words 27px high, or 21px on a small map; over the internet's name, or over the band where the map is too small for one.
    const words = fit.y + LANE * fit.scale + (fit.scale < 0.64 ? 21 : 27);
    const under = fit.low ? fit.band.top : fit.y + 232 * fit.scale - 9;
    expect(words, `${w}×${h}`).toBeLessThanOrEqual(under);
  }
});

test('the HTML fits the window whole, and always names both files', () => {
  for (const [w, h] of SIZES) {
    const fit = fitOf(w, h);
    const lines = htmlFor(fit);
    expect(lines.join('')).toMatch(/^<link rel=stylesheet href=\/style\.css><img src=\/logo\.png>/);
    // 12px type is 7.21px a character, set 0.6px closer in the narrowest phones.
    const widest = Math.max(...lines.map((l) => l.length)) * (fit.room === 'narrow' ? 6.61 : 7.21);
    expect(widest, `${w}×${h}`).toBeLessThanOrEqual(fit.has - 14);
    expect(lines.length * (fit.close ? 14 : 17) + 19, `${w}×${h}`).toBeLessThanOrEqual(fit.side ? hasHeight(fit) : fit.band.height);
  }
});

test('the map is set for the lowest the pane gets in the step, so the table’s first row does not move it', () => {
  // 1280×720: a pane of 252px over a table of 100px that has no row yet; the page adds one, which takes 30px and not 39px.
  let rows = 0;
  const box = document.createElement('div');
  const section = document.createElement('section');
  section.innerHTML = '<div class="tpanel"><table><tbody></tbody></table></div>';
  section.prepend(box);
  const pane = () => 352 - 61 - (rows === 0 ? 39 : 30 * rows);
  Object.defineProperties(box, { clientWidth: { get: () => 650 }, clientHeight: { get: pane } });
  box.getBoundingClientRect = () => ({ bottom: pane() }) as DOMRect;
  section.getBoundingClientRect = () => ({ bottom: 352 }) as DOMRect;
  let resized = () => {};
  vi.stubGlobal('ResizeObserver', class { constructor(f: () => void) { resized = f; } observe() {} disconnect() {} });
  const { result, rerender } = renderHook(({ step }) => useFit({ current: box }, true, unit, step), { initialProps: { step: 4 } });
  const grow = (n: number) => act(() => {
    rows = n;
    section.querySelector('tbody')!.innerHTML = '<tr><td></td></tr>'.repeat(n);
    resized();
  });
  const start = result.current;
  expect(start).toEqual(fitOf(650, 252, 201));
  grow(1);
  expect(result.current).toEqual(start);
  rerender({ step: 5 });
  const last = result.current;
  expect(last).toEqual(fitOf(650, 201));
  for (const n of [2, 3]) {
    grow(n);
    expect(result.current).toEqual(last);
  }
  vi.unstubAllGlobals();
});

/** D32 (prototypes/d32-beats.md): the lessons with three rows in the window, and SMTP's lower map. */
const THREE_ROWS = kindOf(tcp.units[0]!);
const SMTP = kindOf(smtp.units[0]!);
const PLAIN_KIND = kindOf(unit);

test('a window of three rows has its height, and a sentence of three lines room over it, down to the owner’s own window', () => {
  for (const [w, h] of [[650, 252], [650, 201], [650, 171], [602, 195], [602, 151]] as const) {
    for (const kind of [THREE_ROWS, SMTP]) {
      const fit = fitOf(w, h, Math.min(h, 171), false, kind);
      expect(fit.side, `${w}×${h}`).toBe(true);
      // Two lines of who and whom, then the sentence: 18px a line, or 16 in the lowest panes.
      const line = fit.band.height < 160 ? 2 * 16 : 3 * 18;
      expect(fit.band.height - hasHeight(fit), `${w}×${h}`).toBeGreaterThanOrEqual(33 + line);
      expect(fit.has).toBeGreaterThanOrEqual(224);
      expect(fit.x + 523 * fit.scale).toBeLessThanOrEqual(w - 9.9);
    }
  }
});

test('SMTP’s map comes down to Sam’s server and its name, inside the pane or over the band', () => {
  for (const [w, h] of [...SIZES, [650, 171]] as const) {
    const fit = fitOf(w, h, h, false, SMTP);
    const foot = fit.y + 300 * fit.scale;
    expect(foot, `${w}×${h}`).toBeLessThanOrEqual(fit.side ? h : fit.band.top);
    expect(fit.y - 30 * fit.scale, `${w}×${h}`).toBeGreaterThanOrEqual(10.9);
  }
});

test('to and from Sam’s server the words keep left of the message, over the server’s name, and move without a jump', () => {
  const fit = fitOf(650, 201, 171, false, SMTP);
  const e = { from: 'out', to: 'in' } as MessageEvent;
  // Your mail server, the middle routers, and down the cable to Sam's.
  const way = [[400, 140], [305, 146], [276, 150], [226, 171], [237, 177], [381, 254], [406, 242]] as const;
  const seats = way.slice(1).flatMap(([x, y], i) => Array.from({ length: 40 }, (_, k) => [way[i]![0] + ((x - way[i]![0]) * k) / 40, way[i]![1] + ((y - way[i]![1]) * k) / 40] as [number, number]));
  const at = seats.map((s) => tagAt(e, s, [70, 20], fit, 650));
  at.forEach(([left, top], i) => {
    expect(left).toBeGreaterThanOrEqual(fit.band.left + fit.band.width + 6);
    expect(top + 20).toBeLessThanOrEqual(fit.y + 300 * fit.scale - 9);
    if (i > 0) expect(Math.hypot(left - at[i - 1]![0], top - at[i - 1]![1]), String(seats[i])).toBeLessThan(8);
  });
});

test('a lost message says so only once it is lost, and the laptop’s window does not change', () => {
  const own = tcp.units[0]!;
  const event = own.steps[2]!.events.find((e) => e.type === 'message' && e.outcome === 'dropped')!;
  const draw = (taken: boolean) =>
    render(<SceneBeats unit={own} step={own.steps[2]!} derived={deriveState(tcp, 3, 2)} flight={event} taken={taken} speed={1} fit={fitOf(769, 498)} tag={createRef()} />).container;
  expect(line(draw(false))).toEqual(['Reply', 'Web server to Laptop', '2 of 3', 'Sends bytes 1461 to 2920.']);
  expect(line(draw(true))).toEqual(['Lost on the way', 'Web server to Laptop', '2 of 3', 'Sends bytes 1461 to 2920, which are lost on the way.']);
  expect(draw(true).querySelector('.beats__has')).not.toHaveAttribute('data-new');
});

test('of SMTP’s two servers, the one a step does not touch steps back', () => {
  expect([1, 4, 5].map((p) => backOf(smtp.units[0]!, deriveState(smtp, p, 0)))).toEqual(['resolver in', 'in laptop', 'resolver laptop']);
});

test('with three rows the map’s size and the window’s are the same however much of the pane a step’s table leaves, with 8px over the first name', () => {
  for (const kind of [THREE_ROWS, SMTP])
    for (const [w, most, least] of [[650, 252, 171], [769, 498, 416], [602, 216, 151]] as const) {
      const at = (h: number) => fitOf(w, h, least, false, kind);
      for (const h of [least, (least + most) / 2, most]) {
        const { scale, has, y } = at(h);
        expect([scale, has, hasHeight(at(h))], `${w}×${h}`).toEqual([at(least).scale, at(least).has, hasHeight(at(least))]);
        expect(y - at(least).y).toBeCloseTo((h - least) / 2);
        // The letters of a 12px name are 9px high.
        expect(y - 30 * scale - 9, `${w}×${h}`).toBeGreaterThanOrEqual(7.5);
      }
    }
});

test('in a pane of any height from 80 to 220px the window is whole, with the line clear of it, or it is not there', () => {
  let without = 0;
  for (const own of [...others.values()].map((l) => l.units[0]!)) {
    const kind = kindOf(own);
    for (const w of [296, 320, 351, 375, 543, 602, 640, 650, 720, 803])
      for (let h = 80; h <= 220; h += 1) {
        const fit = fitOf(w, h, h, false, kind);
        const at = `${own.id} ${w}×${h}`;
        const { band } = fit;
        expect(band.top + band.height, at).toBeLessThanOrEqual(h - 5.9);
        expect(band.left + band.width, at).toBeLessThanOrEqual(w - 9.9);
        if (fit.side) expect(fit.x - 75 * fit.scale, at).toBeGreaterThanOrEqual(band.left + band.width + 11.9);
        if (fit.alone) {
          without += 1;
          continue;
        }
        const [three, narrow] = [kind.three, fit.room === 'narrow'];
        expect(hasHeight(fit), at).toBeGreaterThanOrEqual(fit.side ? WHOLE.side[three ? 'three' : 'two'] : WHOLE.under[!three ? 'two' : narrow ? 'narrow' : 'three']);
        // Beside the map the line stands over it: who sent it to whom, and one line of the sentence at the least.
        if (fit.side) expect(band.height - hasHeight(fit), at).toBeGreaterThanOrEqual(33 + 16);
      }
  }
  expect(without).toBeGreaterThan(0);
});

test('without its window the pane has the line, with the message’s words in it, and no moving words', () => {
  const box = render(<SceneBeats unit={unit} step={unit.steps[2]!} derived={deriveState(http, 3, 1)} flight={unit.steps[2]!.events[1]!} taken={false} speed={1} fit={fitOf(720, 112)} tag={createRef()} />).container;
  expect(box.querySelector('.beats__has, .beats__tag, .beats__lead')).toBeNull();
  expect(box.querySelector('.beats__kind')!.textContent).toBe('SYN-ACK');
  expect(box.querySelector('.beats__say')!.textContent).toBe('Accepts the connection.');
});

test('SMTP: the message is on its way from the moment it sets off until the reply to it is taken in', () => {
  const own = smtp.units[0]!;
  const events = own.steps[2]!.events;
  const at = events.findIndex((e) => e.type === 'message' && e.tag === 'MESSAGE');
  const where = (index: number, taken: boolean) =>
    /Message ([^,]*)/.exec(has(render(<SceneBeats unit={own} step={own.steps[2]!} derived={deriveState(smtp, 3, index)} flight={events[index]!} taken={taken} speed={1} fit={fitOf(769, 498)} tag={createRef()} />).container)!)![1];
  expect([where(at - 1, true), where(at, false), where(at, true), where(at + 1, false), where(at + 1, true)]).toEqual(['on your laptop', 'on its way', 'on its way', 'on its way', 'on your server']);
});

test('SMTP: to and from the resolver the words keep off your mail server’s name', () => {
  const e = { from: 'resolver', to: 'out' } as MessageEvent;
  for (const [w, h] of [[650, 201], [602, 151], [375, 235], [470, 273]] as const) {
    const fit = fitOf(w, h, h, false, SMTP);
    const name = { l: fit.x + 526 * fit.scale - 128, t: fit.y + 76 * fit.scale - 9, b: fit.y + 76 * fit.scale };
    // Down from the resolver to the middle router, and along to the server.
    for (let i = 0; i <= 40; i += 1) {
      const [left, top] = tagAt(e, [226 + i * 0.3, 60 + i * 2.8], [120, 21], fit, w);
      expect(left + 120 <= name.l || top >= name.b || top + 21 <= name.t, `${w}×${h} ${i}`).toBe(true);
    }
  }
});

test('SMTP: to and from Sam’s server the words keep over his name, wherever the map is small', () => {
  const e = { from: 'in', to: 'out' } as MessageEvent;
  for (const [w, h] of [[375, 235], [375, 186], [320, 186], [650, 201], [602, 151]] as const) {
    const fit = fitOf(w, h, h, false, SMTP);
    // Along the cable, from his server to the router over it.
    for (let i = 0; i <= 40; i += 1) {
      const [left, top] = tagAt(e, [400 - i * 4.1, 265 - i * 2.2], [88, 21], fit, w);
      expect(top + 21, `${w}×${h} ${i}`).toBeLessThanOrEqual(fit.y + 300 * fit.scale - 9);
      expect(left).toBeGreaterThanOrEqual(fit.side ? fit.band.left + fit.band.width : 0);
    }
  }
});

test('once a pane holds the window, a higher one does too', () => {
  for (const kind of [PLAIN_KIND, THREE_ROWS, SMTP])
    for (const w of [320, 375, 602, 650, 720, 769, 900, 1050])
      for (let h = 156, held = false; h <= 600; h += 1) {
        const { alone } = fitOf(w, h, h, false, kind);
        expect(held && alone, `${w}×${h}`).toBe(false);
        held ||= !alone;
      }
});

test('on a small map the words keep over the internet’s name, and the lane is the lane where there is room', () => {
  const e = { from: 'laptop', to: 'mail' } as MessageEvent;
  for (const [w, h] of [[543, 151], [602, 151], [543, 178], [650, 201]] as const) {
    const fit = fitOf(w, h, h, false, THREE_ROWS);
    if (fit.low || !fit.names) continue;
    expect(tagAt(e, [150, 150], [80, 21], fit, w)[1] + 21, `${w}×${h}`).toBeLessThanOrEqual(fit.y + 232 * fit.scale - 9);
  }
  const roomy = fitOf(650, 260);
  expect(tagAt(e, [150, 150], [80, 21], roomy, 650)[1]).toBeCloseTo(roomy.y + LANE * roomy.scale);
});
