import type { Lesson } from '../content/schema';

/**
 * What each drawing calls the places its messages come from, for the live region (`announce.ts`). A unit that names its
 * own places (`scene.parties`) is said by those; these are for the ones that do not. A name says only what the reader can
 * already see or read: senders.test.ts looks each one up in its lesson's words or on its drawing.
 */
const HOME = { laptop: 'Your laptop', router: 'Your router', phone: 'Your phone' };
const SENDERS: Partial<Record<Lesson['figure'], Record<string, string>>> = {
  'net-map': {
    ...HOME,
    web: 'Web server',
    server: 'The server',
    origin: 'Web server',
    stranger: 'Someone else',
    proxy: 'Forward proxy',
    reverse: 'Reverse proxy',
    vpn: 'VPN server',
    'vpn-out': 'VPN server',
    isp: 'Provider’s router',
    a: 'Router a',
    b: 'Router b',
    c: 'Router c',
  },
  dhcp: HOME,
  osi: { ...HOME, server: 'Web server' },
  pool: { laptop: 'You', reader2: 'Reader 2', reader3: 'Reader 3', balancer: 'Load balancer', a: 'Server A', b: 'Server B', c: 'Server C' },
  switch: { ...HOME, printer: 'Printer' },
};

/** What the network map calls a place, for a unit that does not name its own. */
export const nameOnMap = (place: string): string | undefined => SENDERS['net-map']![place];

/** What a figure of its own calls a place, the same way. */
export const nameOnFigure = (figure: Lesson['figure'], place: string): string | undefined => SENDERS[figure]?.[place];

/** Who stands at `place` in a unit, or undefined when nothing names it. */
export function senderAt(lesson: Lesson, unit: number, place: string): string | undefined {
  return lesson.units[unit]!.scene.parties.find((p) => p.place === place)?.label ?? SENDERS[lesson.figure]?.[place];
}
