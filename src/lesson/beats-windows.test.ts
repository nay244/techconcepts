import { expect, test } from 'vitest';
import type { Lesson, MessageEvent } from '../content/schema';
import { playsInBeats } from '../scenes/beats';
import { lookOf, WINDOWS, type Row } from './beats-windows';

/** D32 (prototypes/d32-beats.md): what the window beside the map shows in each lesson that plays in beats. */
const units = Object.values(import.meta.glob<Lesson>(['../content/lessons/*.ts', '!../content/lessons/*.test.ts'], { import: 'default', eager: true })).flatMap((l) => l.units).filter(playsInBeats);
const messages = (id: string): MessageEvent[] => units.find((u) => u.id === id)!.steps.flatMap((s) => s.events.filter((e): e is MessageEvent => e.type === 'message'));
const keys = (id: string): string[] => messages(id).map((m) => `${m.id} ${m.tag}`);
const word = ({ label, value }: Row): string => `${label}: ${Array.isArray(value) ? value.map((c) => c.n + (c.word === undefined ? '' : ` ${c.word}`)).join(', ') : value.text + (value.then ?? '')}`;
/** The rows, or what takes their place, after message `upTo`. */
const after = (id: string, upTo: number): string[] => {
  const look = lookOf(WINDOWS[id]!, keys(id).slice(0, upTo));
  return [...(look.screen === null ? [] : [JSON.stringify(look.screen)]), ...look.rows.map(word)];
};

test('each lesson in beats has a window, and each change belongs to a message of it that arrives', () => {
  expect(units.map((u) => u.id).sort()).toEqual(Object.keys(WINDOWS).sort());
  for (const [id, w] of Object.entries(WINDOWS)) {
    const own = new Set(keys(id));
    const lost = messages(id).filter((m) => m.outcome === 'dropped').map((m) => `${m.id} ${m.tag}`);
    for (const key of [...Object.keys(w.changes), ...Object.keys(w.asks ?? {}), ...(w.leaves ?? [])]) expect(own.has(key), `${id}: ${key}`).toBe(true);
    for (const key of lost) expect(w.changes, `${id}: ${key}`).not.toHaveProperty([key]);
  }
});

test('the window never has more than three rows, or one under a page', () => {
  for (const id of Object.keys(WINDOWS))
    keys(id).forEach((_, i) => {
      const { rows, screen } = lookOf(WINDOWS[id]!, keys(id).slice(0, i + 1));
      expect(rows.length, `${id} ${i + 1}`).toBeLessThanOrEqual(screen === null ? 3 : 1);
    });
});

test('an address, a name or a command in the window is one the lesson has', () => {
  for (const u of units) {
    const said = JSON.stringify(u);
    const all = JSON.stringify(WINDOWS[u.id]).replaceAll('\\n', ' ').match(/[a-z0-9@-]+(?:\.[a-z0-9-]+)+/g) ?? [];
    for (const name of all) expect(said.includes(name), `${u.id}: ${name}`).toBe(true);
  }
});

test('TCP: the connection opens, the pieces arrive with a gap, the gap is filled, and it closes', () => {
  expect(after('tcp', 0)).toEqual(['Connection: not open yet', 'Request: not sent yet', 'Page: nothing yet']);
  expect(after('tcp', 3)[0]).toBe('Connection: open');
  // The lost piece changes nothing: the laptop learns of the gap from piece 3.
  expect(after('tcp', 7)).toEqual(after('tcp', 6));
  expect(after('tcp', 8)[2]).toBe('Page: 1, 2 missing, 3 held');
  expect(after('tcp', 10)[2]).toBe('Page: 1, 2, 3');
  expect(after('tcp', 14)).toEqual(['Connection: closed', 'Request: all arrived', 'Page: complete']);
});

test('HTTPS: once it is encrypted, someone watching sees which site and not the page', () => {
  const sees = (n: number) => after('https', n).at(-1);
  expect([0, 1, 3, 6, 8, 13].map(sees)).toEqual(['nothing yet', 'the name', 'both addresses', 'the name', 'which site, not the page', 'which site, not the page'].map((s) => `Watcher sees: ${s}`));
  expect(after('https', 13)[0]).toBe('{"page":"plain"}');
});

test('TLS: keys, then the server, then the connection', () => {
  expect(after('tls', 6)).toEqual(['Connection: encrypted', 'Shared keys: made', 'Server: checked']);
});

test('SSH: a letter shows when the server sends it back, not when it is typed', () => {
  expect(after('ssh', 20)).toEqual(after('ssh', 19));
  expect(after('ssh', 21)).toEqual([JSON.stringify({ terminal: 'alex@srv:~$ l' })]);
});

test('mail: SMTP moves the message, POP3 empties the server, IMAP leaves it there', () => {
  expect([0, 18, 34].map((n) => after('smtp', n)[0])).toEqual(['on your laptop', 'on your server', 'on Sam’s server'].map((s) => `Message: ${s}`));
  expect(after('pop3', 24)).toEqual(['Connection: closed', 'On this laptop: 1, 2', 'On the server: empty']);
  expect(after('imap', 24)).toEqual(['Connection: encrypted', 'On screen: the list', 'On the server: 1, 2, 3 unread']);
});

test('the window says "encrypted" as the lesson’s own connection is sealed, never before', () => {
  for (const [id, w] of Object.entries(WINDOWS)) {
    const now = keys(id).map((_, i) => lookOf(w, keys(id).slice(0, i + 1)).rows.some((r) => r.label === 'Connection' && !Array.isArray(r.value) && r.value.text === 'encrypted'));
    messages(id).forEach((m, i) => {
      if (!now[i] || (i > 0 && now[i - 1])) return;
      const sealed = messages(id).slice(0, i + 1).filter((e) => JSON.stringify(e).includes('"seal'));
      expect(sealed.length, `${id} ${m.id}`).toBeGreaterThan(0);
      if (sealed.length === 1) expect(sealed[0]!.id, `${id} ${m.id}`).toBe(m.id);
    });
  }
});

test('SMTP: where the message is, in one form every time', () => {
  const where = [0, 16, 17, 18, 32, 33, 34].map((n) => after('smtp', n)[0]);
  expect(where).toEqual(['on your laptop', 'on your laptop', 'on its way', 'on your server', 'on your server', 'on its way', 'on Sam’s server'].map((s) => `Message: ${s}`));
  expect(after('smtp', 19)[1]).toBe('Next stop: being looked up');
  // On Sam's server there is no next stop.
  expect([33, 34].map((n) => after('smtp', n).some((r) => r.startsWith('Next stop')))).toEqual([true, false]);
});

test('a connection is open for the side that asked as the SYN-ACK arrives, not before and not only at its own ACK', () => {
  for (const [id, w] of Object.entries(WINDOWS)) {
    const now = [undefined, ...keys(id).map((_, i) => lookOf(w, keys(id).slice(0, i + 1)).rows.find((r) => r.label === 'Connection')?.value)];
    messages(id).forEach((m, i) => {
      if (m.tag !== 'SYN-ACK') return;
      expect(now[i], `${id} ${m.id}`).toMatchObject({ text: expect.stringMatching(/^(not open yet|asked for)$/) });
      expect(now[i + 1], `${id} ${m.id}`).toMatchObject({ text: expect.stringMatching(/^open/) });
      expect(now[i + 2], `${id} ${m.id}`).toEqual(now[i + 1]);
    });
  }
});

test('IMAP: the connection stays encrypted from the moment it is, and says so while it waits for new mail', () => {
  const connection = Array.from({ length: 25 }, (_, n) => after('imap', n)[0]!);
  expect(connection.slice(5).every((c) => c.startsWith('Connection: encrypted'))).toBe(true);
  expect([17, 18, 21, 22].map((n) => connection[n])).toEqual(['encrypted', 'encrypted, waiting', 'encrypted, waiting', 'encrypted'].map((s) => `Connection: ${s}`));
});
