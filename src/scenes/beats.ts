import type { SceneEvent, Unit } from '../content/schema';

/**
 * The units whose Network pane plays one beat at a time (src/lesson/SceneBeats.tsx; prototypes/d31-network-pane.md, d32-beats.md, d33-beats.md, d34-beats.md), by
 * unit id. This is the one switch: a unit that is not here plays as it always has. It is kept out of the lesson files,
 * whose fact-checks cover every field in them, and it changes no fact. One id is two units': Networking's `dhcp` has a figure
 * of its own, with no words on it from its scene, where the map of How the Internet Works always has some (`labels`).
 */
const IN_BEATS: ReadonlySet<string> = new Set([
  'http', 'tcp', 'https', 'tls', 'ssh', 'smtp', 'pop3', 'imap', 'udp', 'ip', 'dns', 'dhcp', 'icmp', 'ftp',
  'router', 'nat', 'arp', 'ports', 'packets', 'tcp-udp', 'proxies', 'vpn',
]);

export const playsInBeats = (unit: Unit): boolean => IN_BEATS.has(unit.id) && Object.keys(unit.scene.labels).length > 0;

/**
 * What has a beat of its own: every message, every note, and a device looking in its table, or an entry leaving it. A row that a
 * message brings lands with it, and a table that only changes hands (`by`) is there for the beat after it.
 */
export const isBeat = (e: SceneEvent): boolean => e.type !== 'table' || e.op === 'match' || e.op === 'remove' || (e.op === 'replace' && e.by === undefined);

/** What a beat says, in the lesson's own words: its sentence in the log, or its table's. */
export const wordsIn = (e: SceneEvent): string => (e.type === 'table' ? e.summary : e.plain);
