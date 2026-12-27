// @vitest-environment jsdom
import { act, render, renderHook } from '@testing-library/react';
import { createRef } from 'react';
import { expect, test, vi } from 'vitest';
import arp from '../content/lessons/arp';
import nat from '../content/lessons/nat';
import packets from '../content/lessons/packets';
import ports from '../content/lessons/ports';
import proxies from '../content/lessons/proxies';
import router from '../content/lessons/router';
import tcpUdp from '../content/lessons/tcp-udp';
import vpn from '../content/lessons/vpn';
import dhcp from '../content/lessons/what-is-dhcp';
import dns from '../content/lessons/what-is-dns';
import http from '../content/lessons/what-is-http';
import imap from '../content/lessons/what-is-imap';
import ip from '../content/lessons/what-is-ip';
import smtp from '../content/lessons/what-is-smtp';
import tcp from '../content/lessons/what-is-tcp';
import udp from '../content/lessons/what-is-udp';
import type { Lesson, MessageEvent, SceneEvent } from '../content/schema';
import { deriveState } from '../engine/timeline';
import { playsInBeats, wordsIn } from '../scenes/beats';
import { keyOf, lookOf, SHORT_NAMES, windowOf } from './beats-windows';
import { TablePanel } from './panels/TablePanel';
import { tableMoments } from './pane-heights';
import { backOf, fitOf, hasHeight, htmlFor, kindOf, LANE, linesOf, rowsFit, SceneBeats, tagAt, useFit, WHOLE, widthOf, wordsOf, type Fit } from './SceneBeats';

/** Every lesson that plays in beats, by its unit. */
const others = new Map(Object.values(import.meta.glob<Lesson>(['../content/lessons/*.ts', '!../content/lessons/*.test.ts'], { import: 'default', eager: true })).filter((l) => l.figure === 'net-map' && l.units.some(playsInBeats)).map((l) => [l.slug, l]));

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
    // Measured in Chromium: 12px type is 7.584px a character, set 0.8px closer in the narrowest phones.
    const widest = Math.max(...lines.map((l) => l.length)) * (fit.room === 'narrow' ? 6.784 : 7.584);
    expect(widest, `${w}×${h}`).toBeLessThanOrEqual(fit.has - (fit.room === 'narrow' ? 12 : 16));
    expect(lines.length * (fit.close ? 14 : 17) + 19, `${w}×${h}`).toBeLessThanOrEqual(fit.side ? hasHeight(fit) : fit.band.height);
  }
});

/** A pane over the lesson's table, laid out as the browser does it: `under` is the height of the table that stands there now. */
const paneOver = (l: Lesson, under: (table: Element) => number, section = document.createElement('section')) => {
  const box = document.createElement('div');
  const table = document.createElement('div');
  section.append(box, table);
  document.body.append(section);
  table.outerHTML = '<div class="tpanel" style="color: red"><table><tbody></tbody></table></div>';
  const inPlace = () => [...section.querySelectorAll<HTMLElement>('.tpanel')].filter((t) => t.style.position !== 'absolute');
  const high = () => 352 - inPlace().reduce((sum, t) => sum + under(t), 0);
  Object.defineProperties(box, { clientWidth: { get: () => 650 }, clientHeight: { get: high } });
  box.getBoundingClientRect = () => ({ bottom: high() }) as DOMRect;
  section.getBoundingClientRect = () => ({ bottom: 352 }) as DOMRect;
  let resized = () => {};
  vi.stubGlobal('ResizeObserver', class { constructor(f: () => void) { resized = f; } observe() {} disconnect() {} });
  const hook = renderHook(({ step }: { step: number | null }) => useFit({ current: box }, true, l.units[0]!, step), { initialProps: { step: 1 as number | null } });
  /** The page's own table, as the step has it. */
  const hold = (rows: string) => act(() => {
    section.querySelector('.tpanel tbody')!.innerHTML = rows;
    resized();
  });
  return { ...hook, section, hold };
};

test('the pane is set for the lowest it gets in the step and in the lesson, whatever its table holds now, and the page is left as it was', () => {
  for (const l of others.values()) {
    const moments = tableMoments(l.units[0]!);
    // Rows that wrap where their words are long, and a most that the table grows to.
    const under = (t: Element) => Math.min(190, [...t.querySelectorAll('tr')].reduce((sum, tr) => sum + ([...tr.children].some((td) => td.textContent!.length > 16) ? 48 : 30), 61));
    const high = (rows: string) => {
      const t = document.createElement('table');
      t.innerHTML = rows;
      return 352 - under(t);
    };
    const { result, rerender, section, hold, unmount } = paneOver(l, under);
    const least = Math.min(...moments.flat().map(high));
    const page = section.innerHTML;
    moments.forEach((held, place) => {
      rerender({ step: place === 0 ? null : place });
      const fit = fitOf(650, Math.min(...held.map(high)), least, place === 0, kindOf(l.units[0]!));
      expect(result.current, `${l.slug} ${place}`).toEqual(fit);
      for (const rows of held) {
        hold(rows);
        expect(result.current, `${l.slug} ${place}`).toEqual(fit);
      }
    });
    hold('');
    expect(section.innerHTML).toBe(page);
    expect(document.documentElement.getAttribute('style') ?? '').toBe('');
    unmount();
    section.remove();
  }
  vi.unstubAllGlobals();
});

test('the keyboard stays on the table while the pane is measured: the table never leaves the page, which would lose its scroll too', () => {
  const { section, hold, unmount } = paneOver(tcp, () => 61);
  const table = section.querySelector<HTMLElement>('.tpanel')!;
  table.tabIndex = 0;
  table.focus();
  hold('<tr><td>a row</td></tr>');
  expect(document.activeElement === table).toBe(true);
  unmount();
  section.remove();
  vi.unstubAllGlobals();
});

test('the rows that are measured are the rows the table shows, at every moment of every lesson', () => {
  for (const l of others.values()) {
    const { panel } = l.units[0]!.scene;
    if (panel?.type !== 'table') continue;
    const shown = new Set<string>();
    l.units[0]!.steps.forEach((s, i) => {
      for (let played = 0; played <= s.events.length; played += 1) {
        const { container, unmount } = render(<TablePanel def={panel.table} state={deriveState(l, i + 1, played).tables[panel.table.id]!} />);
        container.querySelectorAll('.sr-only').forEach((el) => el.remove());
        container.querySelectorAll('tr').forEach((tr) => ['data-highlight', 'data-miss', 'data-candidate'].forEach((name) => tr.removeAttribute(name)));
        shown.add(container.querySelector('tbody')!.innerHTML.replace(/ (?=<\/td>)/g, ''));
        unmount();
      }
    });
    const measured = tableMoments(l.units[0]!).slice(1).flat().map((rows) => {
      const body = document.createElement('tbody');
      body.innerHTML = rows;
      return body.innerHTML;
    });
    expect([...new Set(measured)].sort(), l.slug).toEqual([...shown].sort());
  }
});

test('at a size the window is there or not, and beside the map or under it, for the whole lesson; and with it the map keeps its size', () => {
  const more = [0, 7, 40, 90, 170];
  for (const [slug, l] of [...others].filter(([slug]) => slug !== http.slug))
    for (const w of [560, 650, 720, 768, 844])
      for (let least = 120; least <= 330; least += 15) {
        const at = more.map((m) => fitOf(w, least + m, least, false, kindOf(l.units[0]!)));
        const said = at.map(({ side, alone, line, scale }) => (alone ? [side] : [side, line, scale]));
        expect(said, `${slug} ${w}×${least}`).toEqual(said.map(() => said[0]));
      }
});

test('HTTP’s window and its side are the lesson’s too, and its map is as large as each step’s own lowest pane lets it be', () => {
  let larger = 0;
  for (const w of [560, 650, 720, 768, 844])
    for (let least = 120; least <= 330; least += 15) {
      const at = [0, 7, 40, 90, 170].map((m) => fitOf(w, least + m, least));
      const said = at.map(({ side, alone, line }) => [side, alone, alone || line]);
      expect(said, `${w}×${least}`).toEqual(said.map(() => said[0]));
      if (!at[0]!.alone && at[4]!.scale > at[0]!.scale + 0.01) larger += 1;
      // On the same side, it is the map of a pane that is never lower than this.
      for (const [i, m] of [0, 7, 40, 90, 170].entries()) {
        const own = fitOf(w, least + m, least + m);
        if (!at[i]!.alone && !own.alone && at[i]!.side === own.side) expect(at[i]!.scale, `${w}×${least}+${m}`).toBe(own.scale);
      }
    }
  expect(larger).toBeGreaterThan(20);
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
        // Beside the map the line stands over it: who sent it to whom, on two rows or on one, and one line of the sentence at the least.
        if (fit.side) expect(band.height - hasHeight(fit), at).toBeGreaterThanOrEqual((fit.line === 'row' ? 17 : 33) + 16);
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

/** The servers' names that are longer than "Web server", each letter 8.06px wide. */
const LONGER: Record<string, [string, number]> = { pop3: ['Your mailbox', 96.7], imap: ['Your mailbox', 96.7], udp: ['Voice server', 96.7], dns: ['Name servers', 96.7], ftp: ['File server', 88.7] };
/** The width of each place's name at 12px, and where its two ends are: `at` in the figure's units and `px` from there, as the browser had them for beats.css. */
const nameEnds = (own: string, { alone, over, side, low, nameShift: { laptop, server } }: Fit): [name: string, wide: number, at: number, px: number][] => {
  const middle = alone && over;
  const far: [string, number, number, number] = own in LONGER ? [...LONGER[own]!, middle ? 446 : 523, middle ? server - LONGER[own]![1] / 2 : -LONGER[own]![1]] : ['Web server', 80.7, 443, server - 40.3];
  return [
    ['Your laptop', 88.7, alone ? (over ? -4 : 160) : side || !low ? -64 : -4, alone ? (over ? laptop - 44.4 : -88.7) : side || !low ? 0 : -44.4],
    ...(own === 'smtp' ? ([['Your mail server', 129, over ? 355 : 380, server], ['Sam’s mail server', 137, over ? 523 : 495, over ? -137 : 0]] as [string, number, number, number][]) : [far]),
  ];
};

test('each place’s name stands in the pane, and clear of the next and of the line beside the map: every phone, both ways up, and low panes', () => {
  const out: string[] = [];
  for (const l of others.values()) {
    const own = l.units[0]!;
    // Phones held upright, 480 to 800px high; low, wide panes; and phones on their side.
    for (const [ws, from, to] of [[[320, 335, 345, 360, 375], 120, 232], [[412, 430, 470, 480, 540], 104, 260], [[561, 568, 600, 640, 667, 740, 844, 932], 64, 130]] as const)
      for (const w of ws)
        for (let h = from; h <= to; h += 3)
          for (const bare of [true, false]) {
            const fit = fitOf(w, h, h, bare, kindOf(own));
            // SMTP with its window has names and places of its own (`NAME`, above).
            if (own.id === 'smtp' && !fit.alone) continue;
            if (!(fit.scale > 0.07 && fit.scale < 1.2)) out.push(`${own.id} ${bare ? 'Overview' : 'step'} ${w}×${h}: a map of ${fit.scale.toFixed(3)}`);
            const left = fit.side && !bare ? fit.band.left + fit.band.width : 0;
            const ends = nameEnds(own.id, fit).map(([name, wide, at, px]) => ({ name, l: fit.x + at * fit.scale + px, r: fit.x + at * fit.scale + px + wide }));
            const at = `${own.id} ${bare ? 'Overview' : 'step'} ${w}×${h}`;
            for (const { name, l, r } of ends) if (l < left + (left > 0 && fit.alone ? 2 : -0.6) || r > w + 0.6) out.push(`${at}: ${name} ${l.toFixed(1)} to ${r.toFixed(1)}`);
            if (ends[1]!.l < ends[0]!.r + (fit.alone ? 2.5 : -0.5)) out.push(`${at}: ${ends[0]!.name} and ${ends[1]!.name}`);
          }
  }
  expect(out).toEqual([]);
});

test('HTTP’s address fits its window in every phone’s width, and its page stands whole', () => {
  const own = http.units[0]!;
  for (let w = 364; w <= 523; w += 1)
    for (const h of [250, 330]) {
      const fit = fitOf(w, h, h, false, kindOf(own));
      if (fit.alone || fit.side) continue;
      // "Connection" beside the address, as the browser had them: 62.2px and 65px at 13px, and 0.632 of the type's size a character.
      const size = fit.close || !rowsFit(own, fit) ? 12 : 13;
      expect((65 / 13) * size + 8 + 12 * 0.632 * size + 10, `${w}×${h}`).toBeLessThanOrEqual(fit.has);
    }
  for (const [w, least] of [[470, 100], [650, 120]] as const)
    for (let h = least; h <= 260; h += 1) {
      const fit = fitOf(w, h, h, false, kindOf(own));
      // The bar, its line, the edges and the lines of 14px, which may pass their own box by a pixel at each end: a letter is lower.
      if (fit.side && !fit.alone) expect(19 + 1 + 1 + 14 * htmlFor(fit).length, `${w}×${h}`).toBeLessThanOrEqual(hasHeight(fit));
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

/** The sizes of the pane the lessons have at the windows people have, from 320px wide up, with the least a step leaves it. */
const PANES = [[320, 152, 152], [320, 177, 177], [320, 231, 231], [344, 259, 259], [360, 177, 177], [360, 211, 211], [375, 186, 186], [375, 235, 235], [390, 246, 246], [430, 276, 276], [470, 324, 211], [470, 491, 491], [480, 265, 265], [514, 132, 105], [540, 204, 204], [543, 251, 171], [543, 251, 230], [550, 339, 219], [550, 339, 318], [568, 68, 68], [600, 285, 285], [638, 300, 279], [640, 81, 81], [650, 252, 171], [650, 324, 303], [715, 300, 198], [744, 344, 344], [768, 369, 369], [769, 498, 498], [800, 471, 471], [820, 431, 431], [862, 372, 237], [1006, 630, 630], [1886, 1020, 1020]] as const;

test('a line of type takes no more than the lines worked out for it: what the browser gave, for the longest sentences', () => {
  const longest = (id: string) => kindOf([...others.values()].find((l) => l.units[0]!.id === id)!.units[0]!).says.map((m) => m.plain).sort((a, b) => b.length - a.length)[0]!;
  // [lesson, type, width, the lines it took in Chromium]
  for (const [id, size, width, took] of [['imap', 16, 390, 3], ['imap', 14, 390, 2], ['imap', 13, 340, 2], ['pop3', 16, 390, 2], ['pop3', 13, 230, 3], ['https', 14, 230, 3], ['smtp', 13, 340, 2], ['tcp', 13, 240, 2]] as const) {
    expect(linesOf(longest(id), size, width), `${id} ${size}px in ${width}px`).toBeGreaterThanOrEqual(took);
    expect(linesOf(longest(id), size, width), `${id} ${size}px in ${width}px`).toBeLessThanOrEqual(took + 1);
  }
});

test('every sentence of every lesson stands whole in its place, at every size, with the window or without it', () => {
  // A character is 0.45 of the type's size at the least, over a sentence: what this says is too long is too long.
  const lines = (text: string, size: number, width: number) => Math.ceil((text.length * 0.45 * size) / width);
  for (const [id, l] of others) {
    const kind = kindOf(l.units[0]!);
    for (const [w, h, least] of PANES) {
      const fit = fitOf(w, h, least, false, kind);
      const { band, room, side, alone, line } = fit;
      const column = side || alone ? band.width : band.width - fit.has - (room === 'wide' ? 16 : 10);
      const [size, high] = line === 'small' || (!alone && !side && room !== 'wide') ? [12, 14] : room === 'wide' ? (line === 'full' ? [16, 22] : [14, 18]) : side && line === 'full' ? [14, 18] : [13, 16];
      const free = band.height - (side && !alone ? hasHeight(fit) : 0) - (room === 'wide' ? 22 : 15);
      for (const { plain } of kind.says) expect(lines(plain, size, column) * high, `${id} ${w}×${h}: ${plain}`).toBeLessThanOrEqual(free + 1);
      expect(band.top + band.height, `${id} ${w}×${h}`).toBeLessThanOrEqual(h - 5.9);
      expect(fit.scale, `${id} ${w}×${h}`).toBeGreaterThan(0.15);
    }
  }
});

test('under the map the additions start below its last name: a mailbox has its port on a third line, the name servers four, and your router its own under the laptop', () => {
  for (const [id, last] of [['what-is-tcp', 250], ['what-is-pop3', 266], ['what-is-imap', 266], ['what-is-smtp', 300], ['what-is-udp', 250], ['what-is-dns', 282], ['what-is-ip', 294], ['what-is-dhcp', 294]] as const)
    for (const [w, h, least] of PANES) {
      const fit = fitOf(w, h, least, false, kindOf(others.get(id)!.units[0]!));
      if (fit.side || fit.names) continue;
      expect(fit.band.top, `${id} ${w}×${h}`).toBeGreaterThanOrEqual(fit.y + last * fit.scale + 4);
    }
});

test('SMTP: to and from Sam’s server the words keep off the internet’s name, both its lines, and off the message', () => {
  const e = { from: 'out', to: 'in' } as MessageEvent;
  for (const [w, h] of [[769, 498], [1006, 630], [1886, 1020], [800, 471], [820, 431], [834, 437], [912, 506], [1024, 505], [470, 491], [650, 303], [543, 230]] as const) {
    const fit = fitOf(w, h, h, false, SMTP);
    const at = (x: number, y: number) => [fit.x + x * fit.scale, fit.y + y * fit.scale] as const;
    // "routers pass messages along" ends at 200, and "THE INTERNET", over it, has its letters' tops at 223.
    const [end, tops] = at(201, 222);
    for (const width of [58, 128, 152])
      for (let i = 0; i <= 60; i += 1) {
        const [x, y] = [237 + (169 * i) / 60, 177 + (91 * i) / 60];
        const [left, top] = tagAt(e, [x, y], [width, 27], fit, w);
        const say = `${w}×${h}, ${width}px, ${i}`;
        expect(fit.low || left >= end || top + 27 <= tops, say).toBe(true);
        const [l, t] = at(x - 20, y - 10);
        expect(fit.side || left + width <= l + 3 || top + 27 <= t, say).toBe(true);
      }
  }
});

/** What the window's names and words take at 12px, in px, as Chromium measured them: in the page's type, and in its bold. A mono character is 0.632 of its size. */
const SANS: Record<string, number> = { 'Reply from': 56.7, 'not saved yet': 69.7, 'not asked yet': 69.9, 'not decrypted yet': 91.7, 'not read yet': 62.6, 'found by router b': 89.9, IP: 12.8, 'IP address': 56.7, 'not known yet': 73.1, Connection: 60.2, 'not open yet': 65.7, Request: 43.1, 'not sent yet': 61.7, Page: 26.6, 'nothing yet': 58.8, 'asked for': 48.2, 'sent, 120 bytes': 78.9, closing: 37.6, 'both closing': 64.7, 'Watcher sees': 71.1, 'open, not encrypted': 105, 'not encrypted': 72.6, 'setting up encryption': 111.8, 'setting up': 52.9, Certificate: 54.9, received: 44.3, 'Shared keys': 63.7, 'not made yet': 68.9, Server: 34.1, 'not checked yet': 83.3, 'public half sent': 81.1, 'certificate checked': 100.2, 'cert. checked': 70.5, Login: 29.3, 'not yet': 35.9, 'methods agreed': 86.2, 'making keys': 65, 'host key matches': 91.7, 'key matches': 65.7, 'asked, as alex': 73.4, 'key allowed': 61.1, 'signature sent': 74.8, Session: 41.1, 'shell asked for': 76.5, Message: 47.1, 'password sent': 75.4, From: 27.4, To: 12.3, 'on its way': 52.2, 'Next stop': 50.6, 'being looked up': 84.8, 'encryption asked for': 107.1, 'TLS asked for': 71.8, 'On the server': 71.4, 'not checked': 64.3, 'name sent': 55.2, 'On this laptop': 74.5, 'none yet': 45.2, 'not opened yet': 79, 'not opened': 60, 'On screen': 53.5, ', waiting': 43.5, 'Your voice': 53.6, Acknowledged: 76.9, none: 26.2, 'Packet 5': 45.8, 'Sam’s voice': 61.3, Report: 35.5, Encoding: 48.8, 'being worked out': 91, 'MAC address asked for': 121.4, 'MAC asked for': 76.5, TTL: 20.1, 'your router': 57.2, 'starts fresh': 59.8, '.app': 22.4, 'techconcepts.app': 92.5, 'Your laptop': 60, 'hasn’t asked yet': 84.4, 'not asked': 51, 'waiting for the address': 120.2, waiting: 37.7, 'ask 192.0.2.20': 75.7, 'ask ns1, 198.51.100.40': 118, 'ask ns1': 38.2, Address: 42.7, Router: 34.7, DNS: 23.5, '192.168.1.100 offered': 110.4, offered: 37.4, '192.168.1.100 requested': 125.9, requested: 52.9, Lease: 31.2, 'asked to renew': 79.5, 'Ping to': 37.4, 'example.net': 64.5, Answer: 38.4, 'Round trip': 55.3, 'waiting for it': 65.2, 'Route to': 44.2, 'Hops found': 60.5, 'Hop 1': 30, 'probe sent': 56.4, ', 1 ms': 29.9, 'Hop 2': 31.6, ', 9 ms': 32.2, 'Hop 3': 32, ', 18 ms': 37.3, 'Hop 4': 32.4, ', 27 ms': 37.7, 'Hop 5': 32.1, ', 31 ms': 36.8, '203.0.113.99': 67.2, 'Answer from': 66.1, 'nobody yet': 57.5, 'For commands': 78.4, 'no connection yet': 93.6, 'For the file': 57.3, 'Watcher reads': 75.8, 'will use port 50000': 106.3, 'port 50000': 63.3, 'sending report.pdf': 97.3, 'sending it': 52.1, 'The site': 42, 'Packet to': 49.1, ', TTL 64': 43.7, 'Route that fits': 74.4, Route: 30.5, 'not looked up yet': 91, 'Next hop': 47.8, ', the default': 62.7, 'two: a /24 and a /0': 100.9, 'a /24 and a /0': 76.4, ', the longer': 59.8, 'The packet': 58.2, 'Sent back': 52.2, 'Sent by': 39.3, ', TTL 63': 43.2, ', TTL 62': 42.9, 'found in its own table': 113.3, found: 29.8, ', TTL 61': 41, ', TTL 60': 44.1, 'Packet from': 63.3, 'NAT table': 51.6, empty: 32.6, 'Reply to': 42.5, 'Port 61023': 58.3, 'Port 63847': 60.3, 'Port 80': 40.5, 'asked for from outside': 118.1, Packet: 35.4, 'MAC not known yet': 101.2, 'ARP cache': 56.1, 'no answer yet': 72.4, 'another, waiting': 83.1, ', no request needed': 105.1, 'entry removed': 75.6, 'MAC not known': 82.4, 'not known': 54.1, 'no answer': 53.8, 'web server, listening': 107.4, 'web server': 57.3, 'Port 443': 47.1, 'Port 22': 38.4, 'SSH server, listening': 108.6, 'SSH server': 58.5, 'Port 3389': 53.3, 'nothing listening': 88.3, ', accepts': 46.2, 'Remote Desktop, listening': 137.7, 'Remote Desktop': 86.9, 'not asked for yet': 87.2, Arrived: 38.1, 'In order': 42.7, 'Cut into': 41.3, 'Browser has': 63.9, Handshake: 58.7, 'Page, TCP': 53.4, 'Voice, UDP': 57.8, 'SYN sent': 47.8, accepted: 47.7, 'Site sees': 47.9, Proxy: 28.6, 'Can read it': 57.8, ', your home': 61.2, 'asked to connect': 89.7, asked: 30.7, ', the proxy': 54.5, 'Reverse proxy': 73.5, 'has it, encrypted': 86.9, 'has it': 28.7, 'Server sees': 61.4, ', reverse proxy': 76.2, 'In a header': 61, ', you': 24.1, 'not there yet': 66.6, 'Café’s Wi-Fi': 61.8, 'VPN server': 58.5, 'not used yet': 64.5, 'On the way': 58.5, 'agreeing on keys': 89.2, 'After it': 35.7 };
const BOLD: Record<string, number> = { 'UDP: none': 58.4, '203.0.113.80:80': 91.2, '203.0.113.80': 72.6, open: 27.7, 'all arrived': 57.5, complete: 52.1, closed: 36.9, 'the name': 52.7, '198.51.100.7': 68.9, 'name and address': 103.1, 'name, IP': 50.4, 'both addresses': 86.2, addresses: 57, checked: 46.5, encrypted: 56, 'which site, not the page': 135.4, 'which site': 57, received: 47.4, made: 31, 'alex, with a key': 87.7, alex: 23.5, 'on your laptop': 81.6, accepted: 50.5, 'alex@example.net': 102.2, 'sam@example.org': 102.2, 'on your server': 80.4, 'mx.example.org': 89.7, 'on Sam’s server': 89.1, '2 messages': 66.8, empty: 35.2, 'the list': 39.6, 'message 2': 60.7, 'new mail': 50.6, '60': 15.4, '61': 12.5, '63': 14.7, '64': 15, none: 27.4, lost: 21.1, 'not sent again': 80.6, 'not resent': 57.3, '1 of 6 lost': 56.4, adapted: 45.7, '192.168.1.100': 74.2, '00:00:5E:00:53:01': 105.7, '198.51.100.23': 76.6, 'has the address': 89.2, 'has it': 31.4, '192.168.1.1': 58.4, '192.0.2.53': 57.7, '24 hours, renewed': 103.4, renewed: 47.1, 'a reply': 38.5, '31 ms': 32.9, '198.51.100.1': 67.4, '198.51.100.129': 81.2, '203.0.113.1': 62.1, 'example.net': 69.3, 'can’t be reached': 93.3, unreachable: 68.7, 'the greeting': 68.9, 'your user name': 86.3, 'name and password': 111.8, 'your password': 80.6, 'report.pdf sent': 84.4, 'file sent': 46.4, 'password and file': 99.5, 'the file too': 62.3, 'user name': 57.5, '0.0.0.0/0': 54.6, 'your router': 61.4, 'the provider’s router': 115.3, 'provider’s': 56, '203.0.113.0/24': 84.7, 'router b': 44.3, 'the server itself': 89.4, 'the server': 56.8, delivered: 52.2, dropped: 46.6, 'destination unreachable': 135.8, 'router a': 43.8, 'router c': 43.3, '192.0.2.77': 56.8, '192.168.1.100:50422': 114, 'your laptop': 63.9, '198.51.100.23:61023': 114.4, 'port 61023': 61.6, '192.168.1.101:50613': 109.7, '192.168.1.101': 71.6, 'your phone': 62.3, '198.51.100.23:63847': 116, 'port 63847': 63.3, 'no row, no device': 97.8, 'no row': 37.4, sent: 24.2, 'has the answer': 84.5, 'web server': 61.2, 'SSH server': 61.7, refused: 42.3, 'Remote Desktop': 92.8, 'the whole page': 86.1, 'the page': 49.5, done: 27.7, 'none for UDP': 74.2, 'only the two ends': 99.7, 'the two ends': 72.5, '203.0.113.30': 72.3, 'tunnel open': 67, 'can’t read it': 67.5, 'decrypts it': 60.5, 'the reverse proxy too': 119.3, 'the proxy too': 74.4, '10.0.0.2': 45.8, 'proxy and server too': 115.3, 'server too': 56.6, 'can read it': 60, 'tunnel ready': 70.4 };

test('the window’s words fit it, at every size', () => {
  const own = imap.units[0]!;
  const window = windowOf(own);
  const shows = (w: number, h: number) => {
    const { rows } = lookOf(window, ['m5 TLS HELLO', 'm18 + IDLING']);
    const words = wordsOf(rows[0]!, rows, fitOf(w, h, h, false, kindOf(own)))!;
    return words.text + words.then;
  };
  expect([shows(769, 498), shows(543, 230), shows(375, 235)]).toEqual(['encrypted, waiting', 'encrypted, waiting', 'encrypted']);
  for (const l of others.values()) {
    const unit = l.units[0]!;
    // And a column beside the map of every width, from 224px to 300px.
    for (const [w, h, least] of [...PANES, ...Array.from({ length: 60 }, (_, i) => [650, 252, 150 + i] as const)]) {
      const fit = fitOf(w, h, least, false, kindOf(unit));
      if (fit.alone) continue;
      const keys = unit.steps.flatMap((s) => s.events).map(keyOf);
      keys.forEach((key, i) => {
        const { rows, screen } = lookOf(windowOf(unit), keys.slice(0, i + 1));
        if (screen !== null) return;
        for (const row of rows) {
          const words = wordsOf(row, rows, fit);
          const narrow = fit.room === 'narrow';
          if (Array.isArray(row.value)) {
            // Each chip's mono, its edges and the 3px between two; its word under a map only where there is width for it (beats.css).
            const word = fit.side || fit.room === 'wide' ? { missing: 42.1, held: 23.6, unread: 37.4, lost: 20 } : {};
            const wide = row.value.reduce((sum, c) => sum + 3 + 10 + c.n.length * 0.632 * 12 + (c.word !== undefined && c.word in word ? 4 + word[c.word as keyof typeof word]! : 0), -3);
            const label = Math.max(...(narrow ? [row] : rows).map((r) => (SANS[r.label]! / 12) * (fit.room === 'wide' && !fit.close ? 13 : 12)));
            expect(wide + label + (narrow ? 5 + 12 : fit.room === 'phone' ? 6 + 16 : (fit.close ? 10 : 12) + 18), `${unit.id} ${key} ${w}×${h}: ${row.label}`).toBeLessThanOrEqual(fit.has);
            continue;
          }
          if (words === null) continue;
          const size = fit.room === 'wide' && !fit.close ? 13 : 12;
          const type = (text: string, table: Record<string, number> = SANS) => (table[text]! / 12) * size;
          const wide = (row.value.tone !== 'is' ? type(words.text) : narrow ? type(words.text, BOLD) : words.text.length * 0.632 * size) + (words.then === '' ? 0 : type(words.then));
          // Every name stands in one column, but in the narrowest phones; then the gap, and the window's edges (beats.css).
          const names = Math.max(...(narrow ? [row] : rows).map((r) => type(narrow ? (SHORT_NAMES[r.label] ?? r.label) : r.label)));
          const round = narrow ? 5 + 12 : fit.room === 'phone' ? 6 + 16 : (fit.close ? 10 : 12) + 18;
          expect(wide + names + round, `${unit.id} ${key} ${w}×${h}: ${row.label} ${words.text}`).toBeLessThanOrEqual(fit.has);
        }
      });
    }
  }
});

test('beside a window on a phone, the longest word of who sent it to whom is whole, with its mark on its row', () => {
  // Measured in Chromium at 12px, in the page's type.
  const host = 111.9;
  for (let w = 320; w <= 520; w += 1) {
    const { alone, room, band, has } = fitOf(w, 330, 330, false, kindOf(dns.units[0]!));
    if (!alone) expect(host + 20, String(w)).toBeLessThanOrEqual(band.width - has - (room === 'narrow' ? 8 : 10));
  }
});

test('IMAP: the end of the wait is not told as something new, and its start is', () => {
  const own = imap.units[0]!;
  const draw = (id: string) => {
    const step = own.steps.findIndex((s) => s.events.some((e) => e.id === id));
    const index = own.steps[step]!.events.findIndex((e) => e.id === id);
    return render(<SceneBeats unit={own} step={own.steps[step]!} derived={deriveState(imap, step + 1, index)} flight={own.steps[step]!.events[index]!} taken speed={1} fit={fitOf(769, 498, 498, false, kindOf(own))} tag={createRef()} />).container;
  };
  const news = (box: Element) => [box.querySelector('.beats__has')!.hasAttribute('data-new'), ...[...box.querySelectorAll('dd[data-fresh]')].map((el) => el.textContent)];
  expect(news(draw('m18'))).toEqual([true, 'encrypted, waiting']);
  expect(news(draw('m22'))).toEqual([false]);
  expect(news(draw('m24'))).toEqual([true, 'the list']);
});

test('SMTP’s window says what it is in a sentence', () => {
  const own = smtp.units[0]!;
  const box = render(<SceneBeats unit={own} step={own.steps[0]!} derived={deriveState(smtp, 1, 0)} flight={null} taken={false} speed={1} fit={fitOf(769, 498)} tag={createRef()} />).container;
  expect(has(box)).toBe('Your message, “Saturday?”: Message on your laptop, connection not open yet, login not yet.');
});

test('TCP: the piece asked for again is marked until it is taken in, and not after', () => {
  const own = tcp.units[0]!;
  const step = own.steps.findIndex((s) => s.events.some((e) => e.id === 'm10'));
  const index = own.steps[step]!.events.findIndex((e) => e.id === 'm10');
  const asked = (taken: boolean) =>
    [...render(<SceneBeats unit={own} step={own.steps[step]!} derived={deriveState(tcp, step + 1, index)} flight={own.steps[step]!.events[index]!} taken={taken} speed={1} fit={fitOf(769, 498)} tag={createRef()} />).container.querySelectorAll('[data-asked]')].map((el) => el.firstChild!.textContent);
  expect(asked(false)).toEqual(['2']);
  expect(asked(true)).toEqual([]);
});

/** D33 (prototypes/d33-beats.md): a message of a lesson, by its id, on its way or taken in. */
const during = (lesson: Lesson, id: string, taken: boolean, size: [number, number] = [769, 498]) => {
  const own = lesson.units[0]!;
  const step = own.steps.findIndex((s) => s.events.some((e) => e.id === id));
  const index = own.steps[step]!.events.findIndex((e) => e.id === id);
  return render(<SceneBeats unit={own} step={own.steps[step]!} derived={deriveState(lesson, step + 1, index)} flight={own.steps[step]!.events[index]!} taken={taken} speed={1} fit={fitOf(...size, size[1], false, kindOf(own))} tag={createRef()} />).container;
};
const news = (box: Element) => [...box.querySelectorAll('dd[data-fresh]')].map((el) => el.textContent);

test('back from the Sequence view while the step’s first message is on its way, its mark does not say it is lost', () => {
  for (const [slug, n, id, mark] of [['what-is-udp', 3, 'm5', 'Request'], ['tcp-udp', 5, 's5-s2', 'Sent to your laptop']] as const) {
    const lesson = others.get(slug)!;
    const own = lesson.units[0]!;
    const back = (played: number) => line(render(<SceneBeats unit={own} step={own.steps[n - 1]!} derived={deriveState(lesson, n, played)} flight={null} taken={false} speed={1} fit={fitOf(769, 498, 498, false, kindOf(own))} tag={createRef()} />).container);
    expect(back(0)[0], slug).toBe(mark);
    // It says what it says on its way, and once it is lost, that.
    expect(back(0), slug).toEqual(line(during(lesson, id, false)));
    expect(back(1)[0], slug).toBe('Lost on the way');
  }
});

test('UDP: the packet is not said to be lost before it is, and then nothing asks for it', () => {
  expect(line(during(udp, 'm5', false)).slice(0, 4)).toEqual(['Request', 'Laptop to Voice server', '1 of 2', 'Sends the next 20 milliseconds.']);
  expect(has(during(udp, 'm5', false))).not.toContain('lost');
  expect(line(during(udp, 'm5', true))).toEqual(['Lost on the way', 'Laptop to Voice server', '1 of 2', 'Sends the next 20 milliseconds. This one is lost.']);
  expect(has(during(udp, 'm5', true))).toContain('Packet 5 lost');
  expect(has(during(udp, 'm6', false))).toContain('Packet 5 lost');
  expect(has(during(udp, 'm6', true))).toContain('Packet 5 not sent again');
});

test('IP: what a router writes shows as it sends the packet on, and is not told again as it lands', () => {
  expect(news(during(ip, 'm4', false))).toEqual(['198.51.100.23', '63']);
  // The provider's router takes nothing of it away by landing: what is new stays new.
  expect(news(during(ip, 'm4', true))).toEqual(['198.51.100.23', '63']);
  // At the web server only the TTL is.
  expect(news(during(ip, 'm5', true))).toEqual(['60']);
  // On the way back your router's 61 is new as the reply gets to it: who it is from and for was told as it set off.
  expect(news(during(ip, 'm6', true))).toEqual(['61']);
  const reply = during(ip, 'm6', false);
  expect([reply.querySelector('.beats__bar')!.textContent, ...news(reply)]).toEqual(['The reply', '203.0.113.80', '198.51.100.23', 'starts fresh']);
  // The laptop does not have the reply until it lands.
  expect([false, true].map((taken) => during(ip, 'm7', taken, [543, 330]).querySelector('.beats__lead') !== null)).toEqual([false, true]);
});

test('at full size your router’s three lines stand between the laptop and the window, and no line runs through them', () => {
  for (const [lesson, id] of [[ip, 'm7'], [dhcp, 'm2'], [dhcp, 'm4']] as const) {
    const lead = (size: [number, number]) => during(lesson, id, true, size).querySelector('.beats__lead') !== null;
    expect([lead([769, 498]), lead([543, 330])], `${lesson.slug} ${id}`).toEqual([false, true]);
  }
  // A lesson without those lines has it at both.
  expect(during(tcp, 'm2', true).querySelector('.beats__lead')).not.toBeNull();
  // And the call is not the laptop's alone: a line to it would say that the laptop knows what is lost.
  for (const id of ['m1', 'm5', 'm10']) expect(during(udp, id, true).querySelector('.beats__lead'), id).toBeNull();
});

test('a broadcast goes to every device, in a word and in the line', () => {
  for (const [lesson, id] of [[dhcp, 'm1'], [dhcp, 'm3'], [ip, 'm1']] as const) {
    const box = during(lesson, id, false);
    expect(line(box).slice(0, 2)).toEqual(['Broadcast', 'Laptop to every device']);
    expect(box.querySelector('.beats__tag')).toHaveAttribute('data-kind', 'broadcast');
  }
});

test('the name servers step back while the resolver talks to the laptop, then the two it does not ask; a router on the way is no server', () => {
  expect([1, 2, 3, 4, 5].map((p) => backOf(dns.units[0]!, deriveState(dns, p, 0)))).toEqual(['site', 'tld auth laptop', 'root auth laptop', 'root tld laptop', 'site']);
  expect(backOf(ip.units[0]!, deriveState(ip, 2, 0)).split(' ')).toContain('site');
  expect(backOf(ip.units[0]!, deriveState(ip, 4, 0)).split(' ')).not.toContain('site');
});

/** D34 (prototypes/d34-beats.md): the eight lessons of Networking Concepts on this map. */
test('who sent it to whom is said by the map’s own names, small in the middle; a note says where it happens, with no count', () => {
  expect(line(during(router, 's3-packet', false)).slice(0, 3)).toEqual(['Packet', 'Provider’s router to router b', '1 of 1']);
  expect(line(during(nat, 's5-stranger', false)).slice(0, 2)).toEqual(['Packet', 'Someone else to your router']);
  expect(line(during(router, 's1-match', true)).slice(0, 3)).toEqual(['Routing table', 'Your laptop', '']);
  const note = line(during(packets, 's1-cut', true));
  expect([note[0], note[2], note[3]]).toEqual(['', '', wordsIn(packets.units[0]!.steps[0]!.events.find((e) => e.id === 's1-cut')!)]);
});

test('NAT: the row the router looks in is marked while it looks and until the reply is passed on', () => {
  const asked = (id: string, taken: boolean) => [...during(nat, id, taken).querySelectorAll('dd[data-asked]')].map((el) => el.previousElementSibling!.textContent);
  expect([asked('s2-in', true), asked('s2-match', true), asked('s2-back', false), asked('s2-back', true)]).toEqual([[], ['Port 61023'], ['Port 61023'], []]);
});

test('the phone, and each server and named router, steps back in a step that does not touch it', () => {
  const back = (l: Lesson) => l.units[0]!.steps.map((_, i) => backOf(l.units[0]!, deriveState(l, i + 1, 0)).split(' '));
  expect(back(nat).map((b) => b.includes('phone'))).toEqual([true, true, false, false, true]);
  expect(back(nat).map((b) => b.includes('stranger') || b.includes('site'))).toEqual([true, true, true, true, false]);
  expect(back(tcpUdp).map((b) => [b.includes('web'), b.includes('voice')])).toEqual([[false, true], [false, true], [false, true], [true, false], [true, false]]);
  expect(back(router).map((b) => ['a', 'b', 'c'].filter((r) => !b.includes(r)).join(''))).toEqual(['', '', 'b', 'bc', 'a']);
  expect(back(vpn)[0]).toContain('vpn');
});

test('where the routers have their names the words pass under router d’s, and where they do not, in the lane', () => {
  const e = { from: 'laptop', to: 'web' } as MessageEvent;
  const top = (l: Lesson, w: number, h: number) => {
    const fit = fitOf(w, h, h, false, kindOf(l.units[0]!));
    return [fit.names, (tagAt(e, [300, 150], [80, 21], fit, w)[1] - fit.y) / fit.scale] as const;
  };
  const [names, at] = top(router, 769, 498);
  expect([names, Math.round(at)]).toEqual([false, 189]);
  expect(Math.round(top(nat, 769, 498)[1])).toBe(LANE);
  expect(top(router, 375, 235)[1]).toBeLessThanOrEqual(LANE);
});

test('a server that stands beside the web server does not lend it the room of its own longer name', () => {
  expect([tcpUdp, nat].map((l) => kindOf(l.units[0]!).mail)).toEqual([false, false]);
  expect(kindOf(udp.units[0]!).mail).toBe(true);
});

test('ARP, ports, packets, TCP/UDP: the row or the piece in question is marked from its look or its request until the answer is taken in', () => {
  const asked = (l: Lesson, id: string, taken: boolean) => [...during(l, id, taken).querySelectorAll('[data-asked]')].map((el) => (el.tagName === 'DD' ? el.previousElementSibling! : el.firstChild!).textContent);
  const both = (l: Lesson, id: string) => [asked(l, id, false), asked(l, id, true)];
  expect([...['s1-miss', 's4-hit', 's5-remove', 's5-miss'].map((id) => asked(arp, id, true)), ...both(arp, 's2-answer')]).toEqual([['ARP cache'], ['ARP cache'], ['ARP cache'], ['ARP cache'], [], []]);
  for (const [step, port] of [['s1', 'Port 80'], ['s2', 'Port 443'], ['s3', 'Port 22'], ['s5', 'Port 3389']] as const) expect([asked(ports, `${step}-match`, true), ...both(ports, `${step}-synack`)], step).toEqual([[port], [port], []]);
  // A refusal is an answer too.
  expect([asked(ports, 's4-nomatch', true), ...both(ports, 's4-rst')]).toEqual([['Port 3389'], ['Port 3389'], []]);
  for (const [id, n] of [['s2-p1', '1'], ['s3-p2', '2'], ['s4-p3', '3'], ['s4-p4', '4'], ['s4-p2', '2']] as const) expect(both(packets, id), id).toEqual([[n], []]);
  expect([...both(tcpUdp, 's2-ack'), ...both(tcpUdp, 's3-p2')]).toEqual([['2'], ['2'], ['2'], []]);
});

test('on a large map the words follow a message up to a place that stands higher, and on a small one they keep to their lane', () => {
  const level = (l: Lesson, place: string, w: number, h: number) => {
    const fit = fitOf(w, h, h, false, kindOf(l.units[0]!));
    const [, top] = tagAt({ from: 'laptop', to: place } as MessageEvent, [400, 40], [80, 21], fit, w);
    return (top - fit.y) / fit.scale;
  };
  for (const [l, place] of [[nat, 'stranger'], [tcpUdp, 'voice'], [proxies, 'proxy'], [vpn, 'vpn'], [vpn, 'vpn-out']] as const) {
    expect(level(l, place, 769, 498), place).toBeCloseTo(40 + 17);
    expect(level(l, place, 375, 235), place).toBeGreaterThan(150);
    expect(level(l, 'web', 769, 498), place).toBeCloseTo(LANE);
  }
});
