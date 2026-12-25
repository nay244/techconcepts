// @vitest-environment jsdom
import { render } from '@testing-library/react';
import { createRef } from 'react';
import { expect, test } from 'vitest';
import http from '../content/lessons/what-is-http';
import type { SceneEvent } from '../content/schema';
import { deriveState } from '../engine/timeline';
import { backOf, fitOf, SceneBeats } from './SceneBeats';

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

test('the map stands as it did at 1440×900 and keeps to a low pane', () => {
  // console.css: a box at most 940 by 440 in the pane's middle, the drawing in the middle of it.
  const wide = fitOf(769, 498);
  expect(wide.scale).toBeCloseTo(769 / 685);
  expect(wide.top + wide.height / 2).toBeCloseTo(498 / 2);
  expect(wide.names).toBe(false);
  // The pane at 1366×768 loses height as the table grows (300, 309, 249): the callouts stay the same kind throughout.
  expect([300, 309, 249].map((h) => fitOf(715, h).names)).toEqual([true, true, true]);
  for (const [w, h] of [[769, 498], [715, 300], [715, 249], [768, 369], [470, 333], [375, 235], [375, 186], [320, 152]] as const) {
    const { band } = fitOf(w, h);
    expect(band.top + band.height, `${w}×${h}`).toBeLessThanOrEqual(h - 7.9);
    expect(band.height, `${w}×${h}`).toBeGreaterThan(50);
  }
});
