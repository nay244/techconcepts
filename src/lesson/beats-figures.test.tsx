// @vitest-environment jsdom
import { cleanup, render } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { drawFigure } from '../art/scenes';
import type { Lesson } from '../content/schema';
import { deriveState, positionOf } from '../engine/timeline';
import type { PanelMark } from '../scenes/driver';
import { FigureBeats, figureFit, placeCalls, saysOf } from './beats-figures';

/** D35 (prototypes/d35-beats.md): the line on the figures of their own, and where it and the figure stand. */
const lessons = Object.values(import.meta.glob<Lesson>(['../content/lessons/*.ts', '!../content/lessons/*.test.ts'], { import: 'default', eager: true })).filter((l) => l.figure !== 'net-map');
const by = Object.fromEntries(lessons.map((l) => [l.slug, l]));
const slugs = Object.keys(by);
afterEach(cleanup);

/** The line at a step once `played` of its events have happened, with the next one on its way or not. */
function line(slug: string, n: number, played: number, o: { flight?: boolean; taken?: boolean; rule?: PanelMark } = {}): string {
  const lesson = by[slug]!;
  const unit = lesson.units[0]!;
  const step = unit.steps[n - 1]!;
  const { container } = render(
    <FigureBeats unit={unit} step={step} derived={deriveState(lesson, positionOf(lesson, 0, 'step', n), played)} flight={o.flight === true ? step.events[played]! : null} taken={o.taken ?? false} rule={o.rule} fit={figureFit(769, 498, 498, false, unit)} />,
  );
  const text = ['.beats__kind', '.beats__way', '.beats__count', '.beats__say'].map((s) => container.querySelector(s)?.textContent?.replace('\u00a0', ' ').replace('\u00a0', ' ') ?? '').join(' | ');
  const glyph = container.querySelector('.log__glyph')?.getAttribute('data-glyph');
  cleanup();
  return `${glyph}: ${text}`;
}

test('a message has its own word, who sends it to whom, and which of the step it is', () => {
  expect(line('dhcp', 1, 0, { flight: true })).toBe('broadcast: DISCOVER | Laptop to every device |  | The laptop broadcasts a request for an address.');
  expect(line('dhcp', 5, 1, { flight: true })).toBe('response: ACK | Router to Laptop | 2 of 2 | The router renews the lease for 24 hours.');
  // A request goes to the load balancer, and its sentence says which server that passes it to.
  expect(line('load-balancers', 2, 0, { flight: true })).toBe('request: REQUEST | Reader 2 to load balancer | 1 of 2 | Asks for the page. Passed to server B.');
});

test('a row has its table and whose it is; a note the log’s own words for what it is about', () => {
  expect(line('switch', 3, 1, { flight: true })).toBe('note: MAC table | Switch |  | Learned: 00:00:5E:00:53:13 is on port 4.');
  expect(line('mac-address', 2, 0, { flight: true })).toBe('note: Who keeps the frame |  |  | The router keeps the frame.');
  expect(line('osi-model', 9, 2, { flight: true })).toBe('note: 3 Network | Web server | 3 of 7 | Reads header 3 and removes it.');
  expect(line('subnetting', 4, 1, { flight: true })).toBe('request: Subnets | 4 × 64 addresses | 2 of 4 | Starting at .0, .64, .128 and .192');
  expect(line('ip-address', 1, 0, { flight: true })).toBe('request: 192.168.1.10 |  |  | Four octets, 32 bits');
  expect(line('load-balancers', 3, 3, { flight: true })).toBe('note: No answer in time | Server B | 4 of 6 | No answer from B in time.');
});

test('Firewalls: each rule as the list has it, whether it fits, and the decision only once it is made', () => {
  const at = (o: Parameters<typeof line>[3]) => line('firewalls', 2, 0, { flight: true, ...o });
  expect(at({})).toBe('request: SSH 22 | Visitor to Web server |  | Tries to log in, on port 22.');
  expect(at({ rule: { row: 0, state: 'check' } })).toBe('note: Rule 1 | Checking |  | Website (HTTPS): ALLOW, port TCP 443, source Any.');
  expect(at({ rule: { row: 0, state: 'miss' } })).toContain('Rule 1 | Doesn’t fit: wrong port |');
  expect(at({ rule: { row: 1, state: 'miss' } })).toContain('Rule 2 | Doesn’t fit: wrong source |');
  expect(at({ rule: { row: 2, state: 'deny' } })).toBe('blocked: Rule 3 | Fits → deny |  | Block everything else: DENY, port Any, source Any.');
  expect(at({ taken: true, rule: { row: 2, state: 'deny' } })).toBe('blocked: SSH 22 | Visitor to Web server | Denied · rule 3 | Tries to log in, on port 22.');
  // Settled, it says the same.
  expect(line('firewalls', 2, 1)).toBe(at({ taken: true }));
  // After the list has changed, rule 1 is the new one.
  expect(line('firewalls', 6, 3, { flight: true, rule: { row: 0, state: 'deny' } })).toContain('Rule 1 | Fits → deny |  | Block everything else: DENY');
});

test('Firewalls: back from the Sequence view while the step’s first message is on its way, the line does not say what the firewall decides', () => {
  for (const n of [1, 2, 3, 4, 5]) expect(line('firewalls', n, 0), `step ${n}`).not.toMatch(/Allowed|Denied|blocked/);
  // Once it has decided, it does.
  expect(line('firewalls', 2, 1)).toContain('Denied · rule 3');
});

test('Firewalls: the 3.3 s a rule has are enough to read it', () => {
  const rules = saysOf(by['firewalls']!.units[0]!).filter((s) => s.mark.startsWith('Rule '));
  expect(new Set(rules.map((r) => r.mark)).size).toBeGreaterThanOrEqual(3);
  for (const { plain } of rules) expect(450 + 240 * plain.split(' ').length, plain).toBeLessThanOrEqual(3300);
});

test('Firewalls’ facts name the same reasons', () => {
  const facts = by['firewalls']!.units[0]!.steps[1]!.facts.map((f) => f.value);
  expect(facts).toContain('Doesn’t fit: wrong port');
  expect(facts).toContain('Doesn’t fit: wrong source');
});

const SIZES = [[320, 152], [320, 192], [360, 250], [375, 235], [375, 275], [414, 330], [503, 280], [568, 180], [650, 171], [650, 205], [650, 240], [650, 277], [650, 324], [650, 375], [700, 420], [769, 449], [769, 498], [900, 520], [1000, 640]] as const;

test.each(slugs)('%s: at every size the callouts and the line are in the pane, and none is on another', (slug) => {
  const unit = by[slug]!.units[0]!;
  for (const [w, h] of SIZES) {
    const at = `${w}×${h}`;
    const { own, band, scale, x, y, side, line } = figureFit(w, h, h, false, unit);
    expect(scale, at).toBeGreaterThan(0.15);
    expect([band.left >= 0, band.top >= 0, band.left + band.width <= w, band.top + band.height <= h], at).toEqual([true, true, true, true]);
    expect(own!.lines === 'drawn', at).toBe(scale >= 12 / 11.5);
    if (own!.lines === 'drawn' || own!.calls === null) continue;
    const boxes = own!.calls.map((c) => ({ ...c, left: x + c.left, top: y + c.top, bottom: y + c.top + c.height }));
    for (const b of boxes) {
      expect([b.left > -1, b.left + b.width < w + 1, b.top > -1, b.bottom < h + 1], `${at} ${b.name}`).toEqual([true, true, true, true]);
      if (side) expect(b.left, `${at} ${b.name} beside the line`).toBeGreaterThan(band.left + band.width);
      else expect(b.bottom, `${at} ${b.name} over the line`).toBeLessThanOrEqual(band.top + 1);
    }
    boxes.forEach((a, i) => {
      for (const b of boxes.slice(i + 1)) expect(a.left < b.left + b.width && b.left < a.left + a.width && a.top < b.bottom && b.top < a.bottom, `${at} ${a.name} on ${b.name} (${line})`).toBe(false);
    });
  }
});

test.each([['switch', 703, 316], ['firewalls', 652, 319], ['dhcp', 668, 318], ['mac-address', 668, 318], ['osi-model', 507, 346], ['load-balancers', 589, 335], ['ip-address', 669, 366], ['subnetting', 669, 366]])('%s: at 1440×900 the figure is as large as it was, and as it is drawn', (slug, fw, fh) => {
  const [w, h] = slug === 'osi-model' ? [769, 449] : [769, 498];
  const { scale, own } = figureFit(w, h, h, false, by[slug]!.units[0]!);
  expect(scale).toBeCloseTo(Math.min(w / fw, h / fh, 440 / fh), 6);
  expect(own).toMatchObject({ lines: 'drawn', calls: null });
  expect(drawFigure(by[slug]!.figure).svg).toMatch(new RegExp(`viewBox="-?\\d+ -?\\d+ ${fw} ${fh}"`));
});

test('the size is the lowest pane’s in every step, and the figure stands in the middle of what the step has', () => {
  const unit = by['switch']!.units[0]!;
  const [low, high] = [figureFit(650, 277, 277, false, unit), figureFit(650, 333, 277, false, unit)];
  expect([high.scale, high.band.width]).toEqual([low.scale, low.band.width]);
  expect(high.y - low.y).toBeCloseTo(28, 6);
  expect(high.band.top - low.band.top).toBeCloseTo(28, 6);
});

test('placeCalls sets a callout’s words at 12px where the fit has them, and puts them back', () => {
  const unit = by['switch']!.units[0]!;
  document.body.innerHTML = drawFigure('switch').svg;
  const svg = document.querySelector<SVGSVGElement>('svg[data-figure]')!;
  const before = svg.outerHTML;
  const fit = figureFit(375, 275, 275, false, unit);
  placeCalls(svg, fit);
  const names = [...svg.querySelectorAll<SVGElement>('.sw-name')];
  expect(names).toHaveLength(5);
  for (const name of names) expect(name.style.transform, name.textContent!).toContain(`scale(${(1 / fit.scale).toFixed(4)})`);
  // With the names alone the address stays where it is, unseen (beats.css), and the verdict takes its row.
  placeCalls(svg, figureFit(769, 498, 498, false, unit));
  expect(svg.outerHTML.replace(/ style=""/g, '')).toBe(before);
});

test('every callout of a figure has a place in the table, and the line has a glyph and a mark for every beat', () => {
  for (const slug of slugs) {
    document.body.innerHTML = drawFigure(by[slug]!.figure).svg;
    const setup = slug === 'mac-address' ? '[data-setup="frames"] ' : slug === 'dhcp' ? '[data-setup="addresses"] ' : '';
    const drawn = [...document.querySelectorAll(`${setup}[class$="-call"]`)].map((c) => {
      const name = c.querySelector('text')!;
      // OSI Model's words come from its scene.
      return (name.firstChild?.textContent ?? by[slug]!.units[0]!.scene.labels[name.getAttribute('data-label')!])!.trim();
    }).sort();
    const { own } = figureFit(650, 277, 277, false, by[slug]!.units[0]!);
    expect(own!.calls!.map((c) => c.name).sort(), slug).toEqual(drawn);
    for (const s of saysOf(by[slug]!.units[0]!)) expect([s.plain, `${s.tag}${s.mark}`].every((t) => t !== '' && !t.includes('undefined')), `${slug} ${JSON.stringify(s)}`).toBe(true);
  }
});

test('OSI Model: the line in the pane’s corner is clear of the plate’s edge', () => {
  const unit = by['osi-model']!.units[0]!;
  const seen = new Set<string>();
  for (let w = 530; w <= 900; w += 10) {
    for (let h = 390; h <= 520; h += 10) {
      const { band, x, y, scale, own, line } = figureFit(w, h, h, false, unit);
      // Under the figure the line is wider than the corner's 330.
      if (own!.lines !== 'drawn' || band.width > 330) continue;
      expect(band.left).toBe(12);
      seen.add(line);
      // The plate's near left edge goes down from (7, 142) by 0.484 a unit.
      expect(band.top, `${w}×${h}`).toBeGreaterThanOrEqual(y + (142 + ((band.left + band.width - x) / scale - 7) * 0.484) * scale + 7.9);
    }
  }
  expect([...seen].sort()).toEqual(['full', 'short']);
});

test('with names and states alone, a state takes the row under its name, and an address is not placed', () => {
  document.body.innerHTML = drawFigure('pool').svg;
  const svg = document.querySelector<SVGSVGElement>('svg[data-figure]')!;
  const fit = figureFit(375, 235, 235, false, by['load-balancers']!.units[0]!);
  expect(fit.own!.lines).toBe('names');
  placeCalls(svg, fit);
  const call = svg.querySelector('#pl-call-a')!;
  const down = (el: Element | null) => Number(/translate\(\S+ (\S+)px\)/.exec((el as SVGElement).style.transform)![1]) * fit.scale;
  const name = call.querySelector('.pl-name');
  expect(down(call.querySelector(':scope > g')) - down(name)).toBeCloseTo(14, 1);
  expect((call.querySelector('.pl-addr') as SVGElement).style.transform).toBe('');
});

/** Which of its callouts' words each figure has, where the line is, the size the line is set at and how high it is, at each of these sizes. */
const STANDS = {
  firewalls: ['none over full 61', 'names over full 61', 'all over short 40', 'all beside full 87', 'names beside full 87', 'drawn over full 44'],
  dhcp: ['none over full 61', 'names over full 61', 'names over short 40', 'names beside full 87', 'all over full 44', 'drawn over full 44'],
  'mac-address': ['none over full 46', 'names over full 46', 'names over full 44', 'names beside full 69', 'all over full 44', 'drawn over full 44'],
  'osi-model': ['none over full 61', 'all over full 61', 'all beside full 87', 'all beside full 87', 'all beside full 87', 'drawn over full 84'],
  'load-balancers': ['none over full 61', 'all over full 46', 'all beside full 87', 'names beside full 87', 'all beside full 87', 'drawn over full 44'],
  'ip-address': ['none over full 46', 'names over full 46', 'names over full 44', 'names beside full 69', 'names beside full 69', 'drawn over full 44'],
  subnetting: ['none over full 46', 'names over full 46', 'names over full 44', 'names beside full 69', 'names beside full 69', 'drawn over full 44'],
  switch: ['none over full 46', 'all over full 46', 'names over full 44', 'names beside full 87', 'all beside full 87', 'drawn over full 44'],
};
test.each(Object.entries(STANDS))('%s: the figure and the line stand as they were chosen, from the smallest phone to 1440×900', (slug, stands) => {
  const sizes = [[320, 152], [375, 275], [530, 215], [650, 205], [650, 277], [769, 449]] as const;
  expect(sizes.map(([w, h]) => {
    const { own, side, line, band } = figureFit(w, h, h, false, by[slug]!.units[0]!);
    return `${own!.lines} ${side ? 'beside' : 'over'} ${line} ${Math.round(band.height)}`;
  })).toEqual(stands);
});

test('MAC Address: with names and states alone the laptop’s address and its verdict, never there together, have one row', () => {
  document.body.innerHTML = drawFigure('dhcp').svg;
  const svg = document.querySelector<SVGSVGElement>('svg[data-figure]')!;
  const fit = figureFit(375, 235, 235, false, by['mac-address']!.units[0]!);
  expect(fit.own!.lines).toBe('names');
  placeCalls(svg, fit);
  const address = svg.querySelector<SVGElement>('#dh-mac-laptop')!;
  const down = (el: Element) => Number(/translate\(\S+ (\S+)px\)/.exec((el as SVGElement).style.transform)![1]) * fit.scale;
  const verdict = [...address.closest('.dh-call')!.children].find((el) => el.matches('g:not(.dh-split)'))!;
  expect(down(verdict)).toBeCloseTo(down(address), 1);
});
