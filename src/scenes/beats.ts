import type { Unit } from '../content/schema';

/**
 * The units whose Network pane plays one beat at a time (src/lesson/SceneBeats.tsx; prototypes/d31-network-pane.md, d32-beats.md), by
 * unit id. This is the one switch: a unit that is not here plays as it always has. It is kept out of the lesson files,
 * whose fact-checks cover every field in them, and it changes no fact.
 */
const IN_BEATS: ReadonlySet<string> = new Set(['http', 'tcp', 'https', 'tls', 'ssh', 'smtp', 'pop3', 'imap']);

export const playsInBeats = (unit: Unit): boolean => IN_BEATS.has(unit.id);
