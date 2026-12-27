import type { SceneEvent, Unit } from '../content/schema';

/**
 * The units whose Network pane plays one beat at a time (src/lesson/SceneBeats.tsx; prototypes/d31-network-pane.md, d32-beats.md, d33-beats.md, d34-beats.md, d35-beats.md), by
 * unit id. This is the one switch: a unit that is not here plays as it always has. It is kept out of the lesson files,
 * whose fact-checks cover every field in them, and it changes no fact.
 */
const IN_BEATS: ReadonlySet<string> = new Set([
  'http', 'tcp', 'https', 'tls', 'ssh', 'smtp', 'pop3', 'imap', 'udp', 'ip', 'dns', 'dhcp', 'icmp', 'ftp',
  'router', 'nat', 'arp', 'ports', 'packets', 'tcp-udp', 'proxies', 'vpn',
  'firewalls', 'ip-address', 'load-balancers', 'mac-address', 'osi', 'subnetting', 'switch',
]);

export const playsInBeats = (unit: Unit): boolean => IN_BEATS.has(unit.id);

/**
 * The unit has a figure of its own, which shows each device's state beside it, not the network map. The map always has words from its scene
 * (`labels`), and of the others the OSI Model's alone has some. So one id is two units': `dhcp`, in Networking and in How the Internet Works.
 */
export const hasOwnFigure = (unit: Unit): boolean => unit.id === 'osi' || Object.keys(unit.scene.labels).length === 0;

/**
 * What has a beat of its own: every message, every note, and a device looking in its table, or an entry leaving it. A row that a
 * message brings lands with it, and a table that only changes hands (`by`) is there for the beat after it.
 */
export const isBeat = (e: SceneEvent): boolean => e.type !== 'table' || e.op === 'match' || e.op === 'remove' || (e.op === 'replace' && e.by === undefined);
/** On a figure of its own a row that is written has a beat too, for the figure changes with it. The firewall's list is moved by the note that says so. */
export const isFigureBeat = (e: SceneEvent): boolean => e.type !== 'table' || (e.op !== 'clear' && e.table !== 'rules');
export const beatsOf = (unit: Unit): ((e: SceneEvent) => boolean) => (hasOwnFigure(unit) ? isFigureBeat : isBeat);

/** What a beat says, in the lesson's own words: its sentence in the log, or its table's. */
export const wordsIn = (e: SceneEvent): string => (e.type === 'table' ? e.summary : e.plain);
