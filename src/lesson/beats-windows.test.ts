import { expect, test } from 'vitest';
import type { Lesson, MessageEvent } from '../content/schema';
import { playsInBeats } from '../scenes/beats';
import { lookOf, WINDOWS, type Row } from './beats-windows';

/** D32 and D33 (prototypes/d32-beats.md, d33-beats.md): what the window beside the map shows in each lesson that plays in beats. */
const units = Object.values(import.meta.glob<Lesson>(['../content/lessons/*.ts', '!../content/lessons/*.test.ts'], { import: 'default', eager: true })).flatMap((l) => l.units).filter(playsInBeats);
const messages = (id: string): MessageEvent[] => units.find((u) => u.id === id)!.steps.flatMap((s) => s.events.filter((e): e is MessageEvent => e.type === 'message'));
const keys = (id: string): string[] => messages(id).map((m) => `${m.id} ${m.tag}`);
const word = ({ label, value }: Row): string => `${label}: ${Array.isArray(value) ? value.map((c) => c.n + (c.word === undefined ? '' : ` ${c.word}`)).join(', ') : value.text + (value.then ?? '')}`;
/** The rows, or what takes their place, after message `upTo`. */
const after = (id: string, upTo: number): string[] => {
  const look = lookOf(WINDOWS[id]!, keys(id).slice(0, upTo));
  return [...(look.screen === null ? [] : [JSON.stringify(look.screen)]), ...look.rows.map(word)];
};

test('each lesson in beats has a window, and each change belongs to a message of it; one that is lost changes only what its sender knows it sent', () => {
  expect(units.map((u) => u.id).sort()).toEqual(Object.keys(WINDOWS).sort());
  for (const [id, w] of Object.entries(WINDOWS)) {
    const own = new Set(keys(id));
    const lost = messages(id).filter((m) => m.outcome === 'dropped' && m.from !== 'laptop').map((m) => `${m.id} ${m.tag}`);
    for (const key of [...Object.keys(w.changes), ...Object.keys(w.asks ?? {}), ...Object.keys(w.off ?? {})]) expect(own.has(key), `${id}: ${key}`).toBe(true);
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
      // FTP's two connections have rows of their own, below.
      if (id === 'ftp') return;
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

/** The same, once message `n` has set off and before it is taken in. */
const going = (id: string, n: number): string[] => lookOf(WINDOWS[id]!, keys(id).slice(0, n - 1), keys(id)[n - 1]).rows.map(word);

test('UDP: nothing is set up, one packet is lost, and it is not sent again', () => {
  expect(after('udp', 0)).toEqual(['Connection: none', 'Your voice: nothing sent yet', 'Acknowledged: none']);
  expect(after('udp', 4)).toEqual(['Connection: none', 'Your voice: 1, 2, 3, 4', 'Acknowledged: none']);
  expect(after('udp', 5)).toEqual(['Packet 5: lost', 'Your voice: 1–4, 5 lost', 'Acknowledged: none']);
  expect(after('udp', 6)[0]).toBe('Packet 5: not sent again');
  // Nothing fills the gap: 5 stays lost to the end, and no acknowledgement ever comes.
  for (let n = 5; n <= 11; n += 1) expect(after('udp', n)[1], String(n)).toContain('5 lost');
  for (let n = 0; n <= 9; n += 1) expect(after('udp', n)[2], String(n)).toBe('Acknowledged: none');
  expect(after('udp', 11)).toEqual(['Sam’s voice: 1, 2, 3', 'Your voice: 1–4, 5 lost, 6, 7', 'Encoding: adapted']);
});

test('IP: each router writes on the packet before it sends it on, and the destination stays', () => {
  expect([going('ip', 3), going('ip', 4), after('ip', 5)]).toEqual([
    ['From: 192.168.1.100', 'To: 203.0.113.80', 'TTL: 64'],
    ['From: 198.51.100.23', 'To: 203.0.113.80', 'TTL: 63'],
    ['From: 198.51.100.23', 'To: 203.0.113.80', 'TTL: 60'],
  ]);
  for (let n = 0; n <= 5; n += 1) expect(after('ip', n)[1], String(n)).toBe('To: 203.0.113.80');
  expect([going('ip', 6), after('ip', 6), going('ip', 7)]).toEqual([
    ['From: 203.0.113.80', 'To: 198.51.100.23', 'TTL: starts fresh'],
    ['From: 203.0.113.80', 'To: 198.51.100.23', 'TTL: 61'],
    ['From: 203.0.113.80', 'To: 192.168.1.100', 'TTL: 60'],
  ]);
  const look = (n: number, leaving?: string) => lookOf(WINDOWS.ip!, keys('ip').slice(0, n), leaving);
  expect([look(5).name, look(5, keys('ip')[5]).name, look(7).name]).toEqual(['Your packet', 'The reply', 'The reply']);
  // The laptop has it until it sets off, and has the reply once that arrives.
  expect([look(2).here, look(2, keys('ip')[2]).here, look(6).here, look(7).here]).toEqual([true, false, false, true]);
});

test('DNS: the resolver learns one referral at a time, and the laptop waits on its one question', () => {
  expect([0, 1, 3, 5, 7, 8].map((n) => after('dns', n))).toEqual([
    ['.app: not known yet', 'techconcepts.app: not known yet', 'Your laptop: hasn’t asked yet'],
    ['.app: not known yet', 'techconcepts.app: not known yet', 'Your laptop: waiting for the address'],
    ['.app: ask 192.0.2.20', 'techconcepts.app: not known yet', 'Your laptop: waiting for the address'],
    ['.app: ask 192.0.2.20', 'techconcepts.app: ask ns1, 198.51.100.40', 'Your laptop: waiting for the address'],
    ['.app: ask 192.0.2.20', 'techconcepts.app: 198.51.100.7', 'Your laptop: waiting for the address'],
    ['.app: ask 192.0.2.20', 'techconcepts.app: 198.51.100.7', 'Your laptop: has the address'],
  ]);
  // It is the resolver's: no line goes from it to the laptop.
  for (let n = 0; n <= 8; n += 1) expect(lookOf(WINDOWS.dns!, keys('dns').slice(0, n)).here).toBe(false);
});

test('DHCP: no setting is the laptop’s own until the router confirms it', () => {
  expect(after('dhcp', 0)).toEqual(['Address: none yet', 'Router: none yet', 'DNS: none yet']);
  for (let n = 0; n <= 3; n += 1)
    for (const { label, value } of lookOf(WINDOWS.dhcp!, keys('dhcp').slice(0, n)).rows) expect(!Array.isArray(value) && value.tone, `${n} ${label}`).not.toBe('is');
  expect(after('dhcp', 4)).toEqual(['Address: 192.168.1.100', 'Router: 192.168.1.1', 'DNS: 192.0.2.53']);
  expect(after('dhcp', 6)[2]).toBe('Lease: 24 hours, renewed');
});

test('ICMP: traceroute’s list grows by one hop as each answer arrives, and only then', () => {
  const hops = Array.from({ length: 13 }, (_, n) => after('icmp', n).find((r) => r.startsWith('Hops found')));
  expect(hops.slice(3)).toEqual(['none yet', '1', '1', '1, 2', '1, 2', '1, 2, 3', '1, 2, 3', '1, 2, 3, 4', '1, 2, 3, 4', '1, 2, 3, 4, 5'].map((h) => `Hops found: ${h}`));
  expect([4, 6, 8, 10, 12].map((n) => after('icmp', n)[2])).toEqual(['Hop 1: 192.168.1.1, 1 ms', 'Hop 2: 198.51.100.1, 9 ms', 'Hop 3: 198.51.100.129, 18 ms', 'Hop 4: 203.0.113.1, 27 ms', 'Hop 5: 203.0.113.80, 31 ms']);
  expect(after('icmp', 14)).toEqual(['Ping to: 203.0.113.99', 'Answer: can’t be reached', 'Answer from: 203.0.113.1']);
});

test('FTP: each connection opens at its own SYN-ACK and closes by itself, and a watcher reads the password and the file', () => {
  const [commands, file, reads] = [0, 1, 2].map((r) => Array.from({ length: 21 }, (_, n) => after('ftp', n)[r]!.replace(/^[^:]*: /, '')));
  expect([0, 1, 2, 19, 20].map((n) => commands![n])).toEqual(['no connection yet', 'asked for', 'open', 'open', 'closed']);
  expect([9, 10, 11, 12, 15, 16, 17].map((n) => file![n])).toEqual(['no connection yet', 'port 50000, not open', 'asked for', 'open', 'open', 'report.pdf sent', 'closed']);
  expect([0, 4, 5, 7, 16, 20].map((n) => reads![n])).toEqual(['nothing yet', 'the greeting', 'your user name', 'name and password', 'password and file', 'password and file']);
  expect(going('ftp', 16)[1]).toBe('For the file: sending report.pdf');
});
