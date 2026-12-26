import type { Unit } from '../content/schema';
import type { DerivedState } from '../engine/timeline';

/**
 * What the small window beside the map shows in each lesson that plays one beat at a time (SceneBeats; prototypes/d31 and
 * d32): the reader's own browser, terminal, mail app or message. It has one form. Up to three rows, a name and where it has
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
  word?: 'missing' | 'held' | 'unread' | 'marked';
}
export interface Row {
  label: string;
  value: Words | Chip[];
}
/** A page drawn with no logo (`plain`), with its logo's place empty (`text`), or whole (`full`). */
export type Screen = { html: true } | { page: 'plain' | 'text' | 'full' } | { terminal: string } | null;

export interface Look {
  rows: Row[];
  screen: Screen;
  /** The laptop has it: the line to the laptop is drawn. SMTP's message leaves. */
  here: boolean;
  /** The padlock by the address. */
  lock: boolean;
}

type Change = { rows?: Record<string, Row['value'] | null>; screen?: Screen; here?: false; lock?: true };
interface Window {
  name: string;
  /** What the window is, said aloud, where "at" its address would be no sentence. */
  spoken?: string;
  /** What stands by the name, or alone where there is no room for both (`alone` says which of the two stays). */
  address: string;
  alone: 'name' | 'address';
  /** In a phone's width: what the widest row needs, in px, in a phone's and in the narrowest's. Without it the window is as wide as HTTP's. */
  phone?: { has: number; narrow: number };
  rows: Record<string, Row['value']>;
  changes: Record<string, Change>;
  /** The messages whose change shows as they set off, not as they are taken in: the mail itself, on its way. */
  leaves?: readonly string[];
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
      'm17 MESSAGE': { rows: { Message: way('on its way') }, here: false },
      'm18 250 QUEUED': row('Message', is('on your server')),
      'm19 MX QUERY': { rows: { From: null, 'Next stop': way('being looked up') } },
      'm20 MX ANSWER': row('Next stop', is('mx.example.org')),
      'm21 SYN': { rows: { To: null, Connection: way('asked for') } },
      'm22 SYN-ACK': OPENING.synAck,
      'm27 STARTTLS': row('Connection', way('encryption asked for', 'TLS asked for')),
      'm29 TLS HELLO': row('Connection', OPENING.tls),
      'm30 TLS HELLO': row('Connection', is('encrypted')),
      'm33 MESSAGE': row('Message', way('on its way')),
      'm34 250': row('Message', is('on Sam’s server'), { 'Next stop': null }),
    },
    leaves: ['m17 MESSAGE', 'm33 MESSAGE'],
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
};

/** What the window shows once `keys` have been taken in, in order. A row that comes as another goes takes its place, so the rest stand still. */
export function lookOf(window: Window, keys: readonly string[]): Look {
  let rows: Row[] = Object.entries(window.rows).map(([label, value]) => ({ label, value }));
  const look: Omit<Look, 'rows'> = { screen: null, here: true, lock: false };
  for (const key of keys) {
    const { rows: changed = {}, ...rest } = Object.hasOwn(window.changes, key) ? window.changes[key]! : {};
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
export const windowOf = (unit: Unit): Window => WINDOWS[unit.id]!;
