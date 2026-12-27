import { expect, test } from 'vitest';
import type { Lesson, MessageEvent } from '../content/schema';
import { isBeat, playsInBeats } from '../scenes/beats';
import { keyOf, lookOf, WINDOWS, type Row } from './beats-windows';

/** D32 to D34 (prototypes/d32-beats.md, d33-beats.md, d34-beats.md): what the window beside the map shows in each lesson that plays in beats. */
const units = Object.values(import.meta.glob<Lesson>(['../content/lessons/*.ts', '!../content/lessons/*.test.ts'], { import: 'default', eager: true })).filter((l) => l.figure === 'net-map').flatMap((l) => l.units).filter(playsInBeats);
const messages = (id: string): MessageEvent[] => units.find((u) => u.id === id)!.steps.flatMap((s) => s.events.filter((e): e is MessageEvent => e.type === 'message'));
const keys = (id: string): string[] => messages(id).map((m) => `${m.id} ${m.tag}`);
/** Every event of the unit, in order: a note or a look in a table changes the window too. */
const events = (id: string) => units.find((u) => u.id === id)!.steps.flatMap((s) => s.events);
const word = ({ label, value }: Row): string => `${label}: ${Array.isArray(value) ? value.map((c) => c.n + (c.word === undefined ? '' : ` ${c.word}`)).join(', ') : value.text + (value.then ?? '')}`;
/** The rows, or what takes their place, after message `upTo`. */
const after = (id: string, upTo: number): string[] => {
  const look = lookOf(WINDOWS[id]!, keys(id).slice(0, upTo));
  return [...(look.screen === null ? [] : [JSON.stringify(look.screen)]), ...look.rows.map(word)];
};

const NETWORKING = ['router', 'nat', 'arp', 'ports', 'packets', 'tcp-udp', 'proxies', 'vpn'];

test('each lesson in beats has a window, and each change belongs to a beat of it; one that is lost changes only what its sender knows it sent', () => {
  expect(units.map((u) => u.id).sort()).toEqual(Object.keys(WINDOWS).sort());
  for (const [id, w] of Object.entries(WINDOWS)) {
    const own = new Set(events(id).filter(isBeat).map(keyOf));
    const lost = messages(id).filter((m) => m.outcome === 'dropped' && m.from !== 'laptop').map((m) => `${m.id} ${m.tag}`);
    for (const key of [...Object.keys(w.changes), ...Object.keys(w.asks ?? {}), ...Object.keys(w.off ?? {})]) expect(own.has(key), `${id}: ${key}`).toBe(true);
    for (const key of lost) expect(w.changes, `${id}: ${key}`).not.toHaveProperty([key]);
  }
});

test('the window never has more than three rows, or one under a page', () => {
  for (const id of Object.keys(WINDOWS))
    events(id).forEach((_, i, all) => {
      const { rows, screen } = lookOf(WINDOWS[id]!, all.slice(0, i + 1).map(keyOf));
      expect(rows.length, `${id} ${i + 1}`).toBeLessThanOrEqual(screen === null ? 3 : 1);
      // Where it always has three, one that goes makes room for one that comes: the window never closes up.
      if (NETWORKING.includes(id)) expect(rows, `${id} ${i + 1}`).toHaveLength(3);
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
      // FTP's two connections have rows of their own, below, and so have the servers' ports and TCP's handshake beside UDP.
      if (['ftp', 'ports', 'tcp-udp'].includes(id)) return;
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
  expect(after('udp', 0)).toEqual(['Connection: none', 'Your voice: nothing yet', 'Acknowledged: none']);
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
  expect([9, 10, 11, 12, 15, 16, 17].map((n) => file![n])).toEqual(['no connection yet', 'will use port 50000', 'asked for', 'open', 'open', 'report.pdf sent', 'closed']);
  expect([0, 4, 5, 7, 16, 20].map((n) => reads![n])).toEqual(['nothing yet', 'the greeting', 'your user name', 'name and password', 'password and file', 'password and file']);
  expect(going('ftp', 16)[1]).toBe('For the file: sending report.pdf');
});

/** D34: whose window it is and its rows, by a beat's own id: before it, as it has set off, and once it is taken in. */
const look = (id: string, beat: string, when: 'before' | 'going' | 'after' = 'after') => {
  const all = events(id).map(keyOf);
  const i = events(id).findIndex((e) => e.id === beat);
  expect(i, `${id}: ${beat}`).toBeGreaterThanOrEqual(0);
  return lookOf(WINDOWS[id]!, all.slice(0, when === 'after' ? i + 1 : i), when === 'going' ? all[i] : undefined);
};
const at = (...where: Parameters<typeof look>): string[] => look(...where).rows.map(word);

test('router: the window is the packet’s, at whoever has it, and the next hop is not known before that device has looked', () => {
  expect(['s1-packet', 's2-packet', 's3-packet', 's4-to-c', 's4-delivered', 's5-to-a', 's5-icmp'].map((e) => look('router', e).name)).toEqual(['Your router', 'Provider’s router', 'Router b', 'Router c', 'Router c', 'Router a', 'Your laptop']);
  expect(at('router', 's1-match', 'before')).toEqual(['Packet to: 203.0.113.80, TTL 64', 'Route that fits: not looked up yet', 'Next hop: not known yet']);
  expect(at('router', 's1-match')).toEqual(['Packet to: 203.0.113.80, TTL 64', 'Route that fits: 0.0.0.0/0, the default', 'Next hop: your router']);
  // Each device starts from nothing, whatever the one before it found.
  for (const beat of ['s1-packet', 's2-packet', 's3-packet', 's4-to-c', 's5-to-isp', 's5-to-a']) expect(at('router', beat).slice(1), beat).toEqual(at('router', 's1-match', 'before').slice(1));
  expect(at('router', 's3-winner').slice(1)).toEqual(['Route that fits: 203.0.113.0/24, the longer', 'Next hop: router b']);
  // A router lowers the TTL as it sends the packet on.
  expect(['s1-packet', 's2-packet', 's3-packet', 's4-to-c', 's4-delivered'].map((e) => /TTL \d+/.exec(at('router', e, 'going')[0]!)![0])).toEqual(['TTL 64', 'TTL 63', 'TTL 62', 'TTL 61', 'TTL 60']);
  expect(at('router', 's4-to-c', 'going').slice(1)).toEqual(['Route that fits: found by router b', 'Next hop: router c']);
  expect(at('router', 's4-delivered').slice(1)).toEqual(['Route that fits: 203.0.113.0/24', 'The packet: delivered']);
  expect(at('router', 's5-drop')).toEqual(['Packet to: 192.0.2.77', 'Route that fits: none', 'The packet: dropped']);
  expect(at('router', 's5-icmp').slice(1)).toEqual(['Sent back: destination unreachable', 'Sent by: router a']);
});

test('NAT: a port’s row is there from the first packet out, and the reply is the device’s own only once the row is found', () => {
  expect(at('nat', 's1-out', 'before')).toEqual(['Packet from: none yet', 'NAT table: empty', 'Reply to: none yet']);
  expect([at('nat', 's1-out')[0], at('nat', 's1-onward', 'going')[0]]).toEqual(['Packet from: 192.168.1.100:50422', 'Packet from: 198.51.100.23:61023']);
  expect(at('nat', 's1-out')[1]).toBe('Port 61023: your laptop');
  expect([at('nat', 's2-match')[2], at('nat', 's2-back', 'going')[2]]).toEqual(['Reply to: 198.51.100.23:61023', 'Reply to: 192.168.1.100:50422']);
  // The reply is the site's own: where the packet out came from is gone by then.
  expect(at('nat', 's2-in')).toEqual(['Reply from: 203.0.113.80:80', 'Port 61023: your laptop', 'Reply to: 198.51.100.23:61023']);
  expect(at('nat', 's3-out')).toEqual(['Packet from: 192.168.1.101:50613', 'Port 61023: your laptop', 'Port 63847: your phone']);
  // Two replies to one address, told apart by the port.
  expect(['s4-in', 's4-phone', 's4-in2', 's4-laptop'].map((e) => at('nat', e, e.startsWith('s4-in') ? 'after' : 'going').find((r) => r.startsWith('Reply')))).toEqual(['198.51.100.23:63847', '192.168.1.101:50613', '198.51.100.23:61023', '192.168.1.100:50422'].map((a) => `Reply to: ${a}`));
  expect(at('nat', 's5-nomatch')).toEqual(expect.arrayContaining(['Port 61023: your laptop', 'Port 63847: your phone', 'Port 80: no row, no device']));
  // The router's, not the laptop's.
  for (const e of events('nat')) expect(look('nat', e.id).here, e.id).toBe(false);
});

test('ARP: the packet waits for the MAC address, and with the answer kept the next one does not', () => {
  expect(['s1-miss', 's1-ask', 's2-answer'].map((e) => at('arp', e))).toEqual([
    ['Packet: waiting', 'Router: MAC not known yet', 'ARP cache: no answer yet'],
    ['Packet: waiting', 'Router: MAC asked for', 'ARP cache: no answer yet'],
    ['Packet: waiting', 'Router: 00:00:5E:00:53:01', 'ARP cache: not saved yet'],
  ]);
  // The reply does not fill the cache as it lands: the next step does.
  expect(at('arp', 's3-packet', 'going')).toEqual(['Packet: on its way', 'Router: 00:00:5E:00:53:01', 'ARP cache: has the answer']);
  expect(at('arp', 's4-packet')[0]).toBe('Packet: sent, no request needed');
  // Without its entry the laptop does not know the address any more, and asks again.
  expect(at('arp', 's5-remove').slice(1)).toEqual(['Router: MAC not known', 'ARP cache: entry removed']);
  expect(at('arp', 's5-answer').slice(1)).toEqual(['Router: 00:00:5E:00:53:01', 'ARP cache: has the answer']);
});

test('ports: a program accepts as its own port is asked for, and a port with none refuses', () => {
  expect(at('ports', 's1-synack', 'before').map((r) => r.replace(/:.*/, ''))).toEqual(['Port 80', 'Port 443', 'Port 22']);
  const accepts = (beat: string, when: 'before' | 'going') => at('ports', beat, when).filter((r) => r.endsWith(', accepts')).map((r) => r.replace(/:.*/, ''));
  expect([accepts('s1-synack', 'before'), accepts('s1-synack', 'going'), accepts('s2-synack', 'going'), accepts('s3-synack', 'going')]).toEqual([[], ['Port 80'], ['Port 80', 'Port 443'], ['Port 80', 'Port 443', 'Port 22']]);
  expect(['s4-syn', 's4-nomatch', 's4-rst'].map((e) => at('ports', e)[0])).toEqual(['asked for', 'nothing listening', 'refused'].map((s) => `Port 3389: ${s}`));
  expect(at('ports', 's5-synack', 'going')[0]).toBe('Port 3389: Remote Desktop, accepts');
  for (const e of events('ports')) expect(look('ports', e.id).here, e.id).toBe(false);
});

test('packets: the pieces are held as they come and put in order at the end', () => {
  expect(at('packets', 's1-cut')[0]).toBe('Cut into: 1, 2, 3, 4');
  expect(['s2-p1', 's4-p3', 's4-p4', 's4-p2'].map((e) => at('packets', e)[1])).toEqual(['1', '1, 3 held', '1, 3 held, 4 held', '1, 3 held, 4 held, 2'].map((p) => `Arrived: ${p}`));
  // Piece 2 is still on another way: it has not arrived when its step ends.
  expect(at('packets', 's3-p2')[1]).toBe('Arrived: 1');
  expect(at('packets', 's5-order')[2]).toBe('In order: 1, 2, 3, 4');
  expect(at('packets', 's5-done')[0]).toBe('Browser has: the whole page');
});

test('TCP and UDP side by side: TCP’s gap is filled, UDP’s stays', () => {
  expect(['s1-syn', 's1-synack', 's1-ack'].map((e) => at('tcp-udp', e)[0])).toEqual(['SYN sent', 'accepted', 'done'].map((s) => `Handshake: ${s}`));
  expect(at('tcp-udp', 's2-p3')[1]).toBe('Page, TCP: 1, 2 missing, 3 held');
  expect(at('tcp-udp', 's3-p2')[1]).toBe('Page, TCP: 1, 2, 3');
  expect(at('tcp-udp', 's4-v1', 'going')[0]).toBe('Handshake: none for UDP');
  // The laptop learns of the lost datagram from the one after it.
  const before = at('tcp-udp', 's5-s3', 'before');
  expect([before[2], at('tcp-udp', 's5-s3')[2]]).toEqual(['Voice, UDP: 1', 'Voice, UDP: 1, 2 lost, 3']);
});

test('proxies: the site sees the address that spoke to it, and who can read the page changes only where the encryption ends', () => {
  expect(at('proxies', 's1-get')[0]).toBe('Site sees: 198.51.100.23, your home');
  expect(at('proxies', 's2-tcp')[0]).toBe('Site sees: 203.0.113.30, the proxy');
  // No row says that a request has not been sent once it has.
  expect(at('proxies', 's2-connect', 'going')).toEqual(['Site sees: nothing yet', 'Proxy: not asked yet', 'Can read it: not sent yet']);
  expect(at('proxies', 's3-in').slice(1)).toEqual(['Proxy: can’t read it', 'Can read it: only the two ends']);
  expect(at('proxies', 's4-get', 'going')).toEqual(['Server sees: nothing yet', 'Reverse proxy: nothing yet', 'Can read it: not sent yet']);
  expect(at('proxies', 's4-get')).toEqual(['Server sees: nothing yet', 'Reverse proxy: has it, encrypted', 'Can read it: not decrypted yet']);
  // A reverse proxy has the encryption's other end: only now can a proxy read it.
  expect(events('proxies').map((e) => e.id).filter((e) => /proxy/.test(at('proxies', e)[2]!))[0]).toBe('s4-note');
  expect(at('proxies', 's5-get')).toEqual(['Server sees: 10.0.0.2, reverse proxy', 'In a header: 198.51.100.23, you', 'Can read it: proxy and server too']);
});

test('a short form says what its long one does: whose address is not known, and whose handshake there is none of', () => {
  const short = (id: string, beat: string, when: 'before' | 'going' | 'after', label: string) => {
    const { value } = look(id, beat, when).rows.find((r) => r.label === label)!;
    return Array.isArray(value) ? '' : (value.short ?? value.text);
  };
  expect([short('arp', 's1-miss', 'before', 'Router'), short('arp', 's1-ask', 'after', 'Router'), short('arp', 's5-remove', 'after', 'Router')]).toEqual(['MAC not known', 'MAC asked for', 'MAC not known']);
  expect(short('tcp-udp', 's4-v1', 'going', 'Handshake')).toBe('UDP: none');
});

test('VPN: the tunnel closes the café’s eyes, and past the VPN server only HTTPS does', () => {
  const can = (beat: string) => at('vpn', beat).filter((r) => r.endsWith(': can read it')).map((r) => r.replace(/:.*/, ''));
  expect(['s1-get', 's3-esp', 's4-get', 's5-https'].map(can)).toEqual([['Café’s Wi-Fi', 'On the way'], [], ['VPN server', 'After it'], []]);
  // While the tunnel is set up nothing has been sent through it.
  expect(at('vpn', 's2-init', 'going')).toEqual(['Café’s Wi-Fi: can read it', 'VPN server: not used yet', 'On the way: can read it']);
  expect(at('vpn', 's5-https').every((r) => r.endsWith('can’t read it'))).toBe(true);
});
