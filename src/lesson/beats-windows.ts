import type { Unit } from '../content/schema';
import type { DerivedState } from '../engine/timeline';

/**
 * What the small window beside the map shows in each lesson that plays one beat at a time (SceneBeats; prototypes/d31, d32
 * and d33): the reader's own browser, terminal, mail app or message, a packet, or what a server has learned. It has one form. Up to three rows, a name and where it has
 * got to, take the place of each other as messages are taken in; and where the lesson ends in something to look at, that
 * (a page, a terminal) takes the rows' place.
 *
 * A lesson is a list of changes, each under the message that brings it ("m2 ANSWER": its id and its tag). A message that
 * changes nothing the reader has is not in the list. The words are the lesson's own, from its rows, cues and table.
 */

/** Where a row has got to: not yet, on its way, or done. `short` is for a phone. `then` is what follows words that stay true: it
 * shows where there is room, and its going is no news. */
export interface Words {
  tone: 'not' | 'way' | 'is';
  text: string;
  short?: string;
  then?: string;
}
/** A numbered piece or message: here, or in the state its word says. */
export interface Chip {
  n: string;
  word?: 'missing' | 'held' | 'unread' | 'marked' | 'lost';
}
export interface Row {
  label: string;
  value: Words | Chip[];
}
/** A page drawn with no logo (`plain`), with its logo's place empty (`text`), or whole (`full`). */
export type Screen = { html: true } | { page: 'plain' | 'text' | 'full' } | { terminal: string } | null;

export interface Look {
  name: string;
  rows: Row[];
  screen: Screen;
  /** The laptop has it: the line to the laptop is drawn. SMTP's message leaves, and IP's packet, whose reply comes back. */
  here: boolean;
  /** The padlock by the address. */
  lock: boolean;
}

type Change = { name?: string; rows?: Record<string, Row['value'] | null>; screen?: Screen; here?: boolean; lock?: true };
interface Window {
  name: string;
  /** What the window is, said aloud, where "at" its address would be no sentence. */
  spoken?: string;
  /** What stands by the name, or alone where there is no room for both (`alone` says which of the two stays). Some have none. */
  address?: string;
  /** Not the laptop's own: no line to it is drawn. */
  here?: false;
  alone: 'name' | 'address';
  /** In a phone's width: what the widest row needs, in px, in a phone's and in the narrowest's. Without it the window is as wide as HTTP's. `from` is the band's width a phone has more than the narrowest at, where it is not 340. */
  phone?: { has: number; narrow: number; from?: number };
  rows: Record<string, Row['value']>;
  changes: Record<string, Change>;
  /** What shows as a message sets off, not as it is taken in: the mail itself, on its way; what a router writes on a packet before it sends it on. */
  off?: Record<string, Change>;
  /** What a message is asking for, or bringing: marked from its request until its reply is taken in. */
  asks?: Record<string, string>;
}

const not = (text: string, short?: string): Words => ({ tone: 'not', text, ...(short === undefined ? {} : { short }) });
const way = (text: string, short?: string): Words => ({ tone: 'way', text, ...(short === undefined ? {} : { short }) });
const is = (text: string, short?: string): Words => ({ tone: 'is', text, ...(short === undefined ? {} : { short }) });
const row = (label: string, value: Row['value'] | null, more: Record<string, Row['value'] | null> = {}): Change => ({ rows: { [label]: value, ...more } });

const PLAIN = way('open, not encrypted', 'not encrypted');
/** The side that asked has its connection open as the SYN-ACK arrives, before its own ACK leaves (RFC 9293 §3.5, figure 6): the ACK changes nothing here. */
const OPENING = { syn: row('Connection', way('asked for')), synAck: row('Connection', PLAIN), tls: way('setting up encryption', 'setting up') };
const WATCHER = 'Watcher sees';
/** FTP's two connections, by what each is for, and what someone on the way can read. */
const [COMMANDS, FILE, READS] = ['For commands', 'For the file', 'Watcher reads'];

export const WINDOWS: Record<string, Window> = {
  http: {
    name: 'Your browser',
    address: 'http://example.net',
    alone: 'address',
    rows: { 'IP address': not('not known yet'), Connection: not('not open yet') },
    changes: {
      'm2 ANSWER': row('IP address', is('203.0.113.80')),
      'm4 SYN-ACK': row('Connection', is('open')),
      'm7 200 OK': { rows: { 'IP address': null, Connection: null }, screen: { html: true } },
      'm9 200 OK': { screen: { page: 'text' } },
      'm11 200 OK': { screen: { page: 'full' } },
    },
    asks: { 'm8 GET /style.css': '/style.css', 'm9 200 OK': '/style.css', 'm10 GET /logo.png': '/logo.png', 'm11 200 OK': '/logo.png' },
  },
  tcp: {
    name: 'Your browser',
    address: 'example.net',
    alone: 'address',
    phone: { has: 177, narrow: 146 },
    rows: { Connection: not('not open yet'), Request: not('not sent yet'), Page: not('nothing yet') },
    changes: {
      'm1 SYN': OPENING.syn,
      'm2 SYN-ACK': row('Connection', is('open')),
      'm4 BYTES 1–120': row('Request', way('sent, 120 bytes')),
      'm5 ACK 121': row('Request', is('all arrived')),
      'm6 PIECE 1': row('Page', [{ n: '1' }]),
      'm8 PIECE 3': row('Page', [{ n: '1' }, { n: '2', word: 'missing' }, { n: '3', word: 'held' }]),
      'm10 PIECE 2': row('Page', [{ n: '1' }, { n: '2' }, { n: '3' }]),
      'm11 ACK 4381': row('Page', is('complete')),
      'm12 FIN': row('Connection', way('closing')),
      'm13 FIN-ACK': row('Connection', way('both closing')),
      'm14 ACK': row('Connection', is('closed')),
    },
    asks: { 'm9 ACK 1461': '2', 'm10 PIECE 2': '2' },
  },
  https: {
    name: 'Your browser',
    address: 'techconcepts.app',
    alone: 'address',
    phone: { has: 190, narrow: 154 },
    rows: { 'IP address': not('not known yet'), Connection: not('not open yet'), [WATCHER]: not('nothing yet') },
    changes: {
      'm1 LOOKUP': row(WATCHER, is('the name')),
      'm2 ANSWER': row('IP address', is('198.51.100.7'), { [WATCHER]: is('name and address', 'name, IP') }),
      'm3 SYN': row('Connection', way('asked for'), { [WATCHER]: is('both addresses', 'addresses') }),
      'm4 SYN-ACK': OPENING.synAck,
      'm6 CLIENT HELLO': row('Connection', OPENING.tls, { [WATCHER]: is('the name') }),
      'm7 SERVER HELLO': { rows: { 'IP address': null, Certificate: way('received') } },
      'm8 FINISHED': { rows: { Certificate: is('checked'), Connection: is('encrypted'), [WATCHER]: is('which site, not the page', 'which site') } },
      'm9 ENCRYPTED': { rows: { Certificate: null, Page: way('asked for') } },
      'm10 ENCRYPTED': row('Page', is('received')),
      'm12 ENCRYPTED': { rows: { Page: null, Connection: null }, screen: { page: 'plain' }, lock: true },
    },
  },
  tls: {
    name: 'Your browser',
    address: 'techconcepts.app',
    alone: 'address',
    phone: { has: 177, narrow: 164 },
    rows: { Connection: PLAIN, 'Shared keys': not('not made yet'), Server: not('not checked yet') },
    changes: {
      'm1 CLIENT HELLO': row('Connection', OPENING.tls, { 'Shared keys': way('public half sent') }),
      'm2 SERVER HELLO': row('Shared keys', is('made')),
      'm3 CERTIFICATE': row('Server', way('certificate checked', 'cert. checked')),
      'm4 CERT VERIFY': row('Server', is('checked')),
      'm6 FINISHED': row('Connection', is('encrypted')),
      'm7 ENCRYPTED': { rows: { 'Shared keys': null, Page: way('asked for') } },
      'm8 ENCRYPTED': row('Page', is('received')),
      'm9 CLOSE NOTIFY': row('Connection', way('closing')),
      'm10 CLOSE NOTIFY': row('Connection', is('closed')),
    },
  },
  ssh: {
    name: 'Your terminal',
    address: 'srv.example.net',
    alone: 'address',
    phone: { has: 177, narrow: 166 },
    rows: { Connection: not('not open yet'), Server: not('not checked yet'), Login: not('not yet') },
    changes: {
      'm1 SYN': OPENING.syn,
      'm2 SYN-ACK': OPENING.synAck,
      'm7 KEXINIT': row('Connection', way('methods agreed')),
      'm8 KEX INIT': row('Connection', way('making keys')),
      'm9 KEX REPLY': row('Server', way('host key matches', 'key matches')),
      'm10 NEWKEYS': row('Server', is('checked')),
      'm11 NEWKEYS': row('Connection', is('encrypted')),
      'm12 USERAUTH': row('Login', way('asked, as alex')),
      'm13 PK OK': row('Login', way('key allowed')),
      'm14 SIGNATURE': row('Login', way('signature sent')),
      'm15 SUCCESS': row('Login', is('alex, with a key', 'alex')),
      'm16 CHANNEL OPEN': { rows: { Server: null, Session: way('asked for') } },
      'm17 CONFIRM': row('Session', is('open')),
      'm18 SHELL': row('Session', way('shell asked for')),
      'm19 PROMPT': { rows: { Connection: null, Login: null, Session: null }, screen: { terminal: 'alex@srv:~$ ' } },
      'm21 ECHO l': { screen: { terminal: 'alex@srv:~$ l' } },
      'm23 ECHO s': { screen: { terminal: 'alex@srv:~$ ls' } },
      'm25 OUTPUT': { screen: { terminal: 'alex@srv:~$ ls\nnotes.txt   reports   site' } },
    },
  },
  smtp: {
    name: 'Your message',
    address: '“Saturday?”',
    spoken: 'Your message, “Saturday?”',
    alone: 'name',
    phone: { has: 200, narrow: 162 },
    rows: { Message: is('on your laptop'), Connection: not('not open yet'), Login: not('not yet') },
    changes: {
      'm1 SYN': OPENING.syn,
      'm2 SYN-ACK': OPENING.synAck,
      'm4 TLS HELLO': row('Connection', OPENING.tls),
      'm5 TLS HELLO': row('Connection', is('encrypted')),
      'm9 AUTH': row('Login', way('password sent')),
      'm10 235': row('Login', is('accepted')),
      'm11 MAIL FROM': { rows: { Connection: null, From: is('alex@example.net') } },
      'm13 RCPT TO': { rows: { Login: null, To: is('sam@example.org') } },
      'm18 250 QUEUED': row('Message', is('on your server')),
      'm19 MX QUERY': { rows: { From: null, 'Next stop': way('being looked up') } },
      'm20 MX ANSWER': row('Next stop', is('mx.example.org')),
      'm21 SYN': { rows: { To: null, Connection: way('asked for') } },
      'm22 SYN-ACK': OPENING.synAck,
      'm27 STARTTLS': row('Connection', way('encryption asked for', 'TLS asked for')),
      'm29 TLS HELLO': row('Connection', OPENING.tls),
      'm30 TLS HELLO': row('Connection', is('encrypted')),
      'm34 250': row('Message', is('on Sam’s server'), { 'Next stop': null }),
    },
    off: { 'm17 MESSAGE': { rows: { Message: way('on its way') }, here: false }, 'm33 MESSAGE': row('Message', way('on its way')) },
  },
  pop3: {
    name: 'Your mail app',
    address: 'mail.example.net',
    alone: 'name',
    phone: { has: 177, narrow: 158 },
    rows: { Connection: not('not open yet'), Login: not('not yet'), 'On the server': not('not checked yet', 'not checked') },
    changes: {
      'm1 SYN': OPENING.syn,
      'm2 SYN-ACK': OPENING.synAck,
      'm4 TLS HELLO': row('Connection', OPENING.tls),
      'm5 TLS HELLO': row('Connection', is('encrypted')),
      'm7 USER': row('Login', way('name sent')),
      'm9 PASS': row('Login', way('password sent')),
      'm10 +OK': row('Login', is('accepted')),
      'm12 +OK 2': row('On the server', is('2 messages')),
      'm14 +OK': { rows: { Login: null, 'On the server': [{ n: '1' }, { n: '2' }], 'On this laptop': not('none yet') } },
      'm16 MESSAGE 1': row('On this laptop', [{ n: '1' }]),
      'm18 MESSAGE 2': row('On this laptop', [{ n: '1' }, { n: '2' }]),
      'm20 +OK': row('On the server', [{ n: '1', word: 'marked' }, { n: '2' }]),
      'm22 +OK': row('On the server', [{ n: '1', word: 'marked' }, { n: '2', word: 'marked' }]),
      'm24 +OK BYE': { rows: { Connection: is('closed'), 'On the server': is('empty') } },
    },
    asks: { 'm15 RETR 1': 'On the server 1', 'm16 MESSAGE 1': 'On the server 1', 'm17 RETR 2': 'On the server 2', 'm18 MESSAGE 2': 'On the server 2' },
  },
  imap: {
    name: 'Your mail app',
    address: 'mail.example.net',
    alone: 'name',
    phone: { has: 177, narrow: 158 },
    rows: { Connection: not('not open yet'), Login: not('not yet'), 'On the server': not('not opened yet', 'not opened') },
    changes: {
      'm1 SYN': OPENING.syn,
      'm2 SYN-ACK': OPENING.synAck,
      'm4 TLS HELLO': row('Connection', OPENING.tls),
      'm5 TLS HELLO': row('Connection', is('encrypted')),
      'm7 LOGIN': row('Login', way('password sent')),
      'm8 a1 OK': row('Login', is('accepted')),
      'm10 2 EXISTS': row('On the server', is('2 messages')),
      'm12 HEADERS': { rows: { Login: null, 'On the server': [{ n: '1' }, { n: '2', word: 'unread' }], 'On screen': is('the list') } },
      'm14 MESSAGE': row('On screen', is('message 2')),
      'm16 a5 OK': row('On the server', [{ n: '1' }, { n: '2' }]),
      'm18 + IDLING': row('Connection', { ...is('encrypted'), then: ', waiting' }),
      'm19 SMTP': row('On the server', [{ n: '1' }, { n: '2' }, { n: '3', word: 'unread' }]),
      'm20 3 EXISTS': row('On screen', is('new mail')),
      'm22 a6 OK': row('Connection', is('encrypted')),
      'm24 HEADERS': row('On screen', is('the list')),
    },
    asks: { 'm13 FETCH 2': 'On the server 2', 'm14 MESSAGE': 'On the server 2', 'm23 FETCH 3': 'On the server 3', 'm24 HEADERS': 'On the server 3' },
  },
  udp: {
    name: 'Your call',
    address: 'with Sam',
    spoken: 'Your call with Sam',
    alone: 'name',
    // It is the call as the reader watches it: the laptop is not told that a packet is lost.
    here: false,
    phone: { has: 184, narrow: 170 },
    rows: { Connection: is('none'), 'Your voice': not('nothing yet'), Acknowledged: not('none') },
    changes: {
      'm1 VOICE 1': row('Your voice', [{ n: '1' }]),
      'm2 VOICE 2': row('Your voice', [{ n: '1' }, { n: '2' }]),
      'm3 VOICE 3': row('Your voice', [{ n: '1' }, { n: '2' }, { n: '3' }]),
      'm4 VOICE 4': row('Your voice', [{ n: '1' }, { n: '2' }, { n: '3' }, { n: '4' }]),
      'm5 VOICE 5': row('Your voice', [{ n: '1–4' }, { n: '5', word: 'lost' }], { Connection: null, 'Packet 5': is('lost') }),
      'm6 VOICE 6': row('Your voice', [{ n: '1–4' }, { n: '5', word: 'lost' }, { n: '6' }], { 'Packet 5': is('not sent again', 'not resent') }),
      'm7 SAM 1': { rows: { 'Packet 5': null, 'Sam’s voice': [{ n: '1' }] } },
      'm8 SAM 2': row('Sam’s voice', [{ n: '1' }, { n: '2' }]),
      'm9 SAM 3': row('Sam’s voice', [{ n: '1' }, { n: '2' }, { n: '3' }]),
      'm10 REPORT': { rows: { Acknowledged: null, Report: is('1 of 6 lost') } },
      'm11 VOICE 7': row('Your voice', [{ n: '1–4' }, { n: '5', word: 'lost' }, { n: '6' }, { n: '7' }], { Report: null, Encoding: is('adapted') }),
    },
  },
  ip: {
    name: 'Your packet',
    alone: 'name',
    phone: { has: 204, narrow: 184 },
    rows: { From: is('192.168.1.100'), To: is('203.0.113.80'), 'Next stop': not('being worked out') },
    changes: {
      'm1 WHO HAS?': row('Next stop', way('MAC address asked for', 'MAC asked for')),
      'm2 IS AT': row('Next stop', is('00:00:5E:00:53:01')),
      'm5 PACKET': row('TTL', is('60')),
      'm6 REPLY': row('TTL', is('61')),
      'm7 REPLY': { here: true },
    },
    off: {
      'm1 WHO HAS?': row('Next stop', way('your router')),
      'm3 PACKET': { rows: { 'Next stop': null, TTL: is('64') }, here: false },
      'm4 PACKET': row('From', is('198.51.100.23'), { TTL: is('63') }),
      'm6 REPLY': { name: 'The reply', rows: { From: is('203.0.113.80'), To: is('198.51.100.23'), TTL: way('starts fresh') } },
      'm7 REPLY': row('To', is('192.168.1.100'), { TTL: is('60') }),
    },
  },
  dns: {
    name: 'DNS resolver',
    address: '192.0.2.53',
    alone: 'name',
    here: false,
    phone: { has: 206, narrow: 148, from: 348 },
    rows: { '.app': not('not known yet'), 'techconcepts.app': not('not known yet'), 'Your laptop': not('hasn’t asked yet', 'not asked') },
    changes: {
      'm1 QUERY': row('Your laptop', way('waiting for the address', 'waiting')),
      'm3 REFERRAL': row('.app', way('ask 192.0.2.20')),
      'm5 REFERRAL': row('techconcepts.app', way('ask ns1, 198.51.100.40', 'ask ns1')),
      'm7 ANSWER': row('techconcepts.app', is('198.51.100.7')),
      'm8 ANSWER': row('Your laptop', is('has the address', 'has it')),
    },
  },
  dhcp: {
    name: 'Your laptop’s settings',
    alone: 'name',
    phone: { has: 177, narrow: 162 },
    rows: { Address: not('none yet'), Router: not('none yet'), DNS: not('none yet') },
    changes: {
      'm1 DISCOVER': row('Address', way('asked for')),
      'm2 OFFER': row('Address', way('192.168.1.100 offered', 'offered'), { Router: way('offered'), DNS: way('offered') }),
      'm3 REQUEST': row('Address', way('192.168.1.100 requested', 'requested')),
      'm4 ACK': row('Address', is('192.168.1.100'), { Router: is('192.168.1.1'), DNS: is('192.0.2.53') }),
      'm5 REQUEST': { rows: { DNS: null, Lease: way('asked to renew') } },
      'm6 ACK': row('Lease', is('24 hours, renewed', 'renewed')),
    },
  },
  icmp: {
    name: 'Your terminal',
    address: 'ping, traceroute',
    spoken: 'Your terminal, running ping and traceroute',
    alone: 'name',
    phone: { has: 190, narrow: 178 },
    rows: { 'Ping to': way('example.net'), Answer: not('none yet'), 'Round trip': not('not known yet') },
    changes: {
      'm1 ECHO REQUEST': row('Answer', way('waiting for it', 'waiting')),
      'm2 ECHO REPLY': row('Answer', is('a reply'), { 'Round trip': is('31 ms') }),
      'm3 TTL 1': { rows: { 'Ping to': null, Answer: null, 'Round trip': null, 'Route to': way('example.net'), 'Hops found': not('none yet'), 'Hop 1': way('probe sent') } },
      'm4 TIME EXCEEDED': row('Hops found', [{ n: '1' }], { 'Hop 1': { ...is('192.168.1.1'), then: ', 1 ms' } }),
      'm5 TTL 2': { rows: { 'Hop 1': null, 'Hop 2': way('probe sent') } },
      'm6 TIME EXCEEDED': row('Hops found', [{ n: '1' }, { n: '2' }], { 'Hop 2': { ...is('198.51.100.1'), then: ', 9 ms' } }),
      'm7 TTL 3': { rows: { 'Hop 2': null, 'Hop 3': way('probe sent') } },
      'm8 TIME EXCEEDED': row('Hops found', [{ n: '1' }, { n: '2' }, { n: '3' }], { 'Hop 3': { ...is('198.51.100.129'), then: ', 18 ms' } }),
      'm9 TTL 4': { rows: { 'Hop 3': null, 'Hop 4': way('probe sent') } },
      'm10 TIME EXCEEDED': row('Hops found', [{ n: '1' }, { n: '2' }, { n: '3' }, { n: '4' }], { 'Hop 4': { ...is('203.0.113.1'), then: ', 27 ms' } }),
      'm11 TTL 5': { rows: { 'Hop 4': null, 'Hop 5': way('probe sent') } },
      'm12 ECHO REPLY': row('Hops found', [{ n: '1' }, { n: '2' }, { n: '3' }, { n: '4' }, { n: '5' }], { 'Hop 5': { ...is('203.0.113.80'), then: ', 31 ms' }, 'Route to': is('example.net') }),
      'm13 ECHO REQUEST': { rows: { 'Route to': null, 'Hops found': null, 'Hop 5': null, 'Ping to': way('203.0.113.99'), Answer: way('waiting for it', 'waiting'), 'Answer from': not('nobody yet') } },
      'm14 UNREACHABLE': row('Answer', is('can’t be reached', 'unreachable'), { 'Answer from': is('203.0.113.1') }),
    },
  },
  ftp: {
    name: 'Your file app',
    address: 'files.example.net',
    alone: 'name',
    phone: { has: 200, narrow: 174 },
    rows: { [COMMANDS]: not('no connection yet', 'none yet'), [FILE]: not('no connection yet', 'none yet'), [READS]: not('nothing yet') },
    changes: {
      'm1 SYN': row(COMMANDS, way('asked for')),
      'm2 SYN-ACK': row(COMMANDS, is('open')),
      'm4 220': row(READS, is('the greeting')),
      'm5 USER': row(READS, is('your user name', 'user name')),
      'm7 PASS': row(READS, is('name and password', 'your password')),
      'm10 227': row(FILE, way('will use port 50000', 'port 50000')),
      'm11 SYN': row(FILE, way('asked for')),
      'm12 SYN-ACK': row(FILE, is('open')),
      'm16 FILE': row(FILE, is('report.pdf sent', 'file sent'), { [READS]: is('password and file', 'the file too') }),
      'm17 FIN': row(FILE, is('closed')),
      'm20 221': row(COMMANDS, is('closed')),
    },
    off: { 'm16 FILE': row(FILE, way('sending report.pdf', 'sending it')) },
  },
};

/**
 * What the window shows once `keys` have been taken in, in order, and `leaving` has set off. A row that comes as another goes takes
 * its place, so the rest stand still.
 */
export function lookOf(window: Window, keys: readonly string[], leaving?: string): Look {
  let rows: Row[] = Object.entries(window.rows).map(([label, value]) => ({ label, value }));
  const look: Omit<Look, 'rows'> = { name: window.name, screen: null, here: window.here ?? true, lock: false };
  const { off = {}, changes } = window;
  const own = (from: Record<string, Change>, key: string): Change[] => (Object.hasOwn(from, key) ? [from[key]!] : []);
  for (const { rows: changed = {}, ...rest } of [...keys.flatMap((key) => [...own(off, key), ...own(changes, key)]), ...(leaving === undefined ? [] : own(off, leaving))]) {
    const next: (Row | null)[] = rows.map((r) => (!Object.hasOwn(changed, r.label) ? r : changed[r.label] === null ? null : { label: r.label, value: changed[r.label]! }));
    for (const [label, value] of Object.entries(changed)) {
      if (value === null || rows.some((r) => r.label === label)) continue;
      const free = next.indexOf(null);
      next.splice(free < 0 ? next.length : free, free < 0 ? 0 : 1, { label, value });
    }
    rows = next.filter((r) => r !== null);
    Object.assign(look, rest);
  }
  return { ...look, rows };
}

/** The messages that have been taken in, as the changes name them. */
export const keysOf = (derived: DerivedState): string[] => derived.log.map((r) => `${r.eventId} ${r.tag}`);
/** A row's name on the narrowest phones, where it takes width that the line beside the window needs. */
export const SHORT_NAMES: Record<string, string> = { 'IP address': 'IP', 'techconcepts.app': 'The site' };

export const windowOf = (unit: Unit): Window => WINDOWS[unit.id]!;
