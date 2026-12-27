import type { SceneEvent, Unit } from '../content/schema';
import { appliedEvents, type DerivedState } from '../engine/timeline';

/**
 * What the small window beside the map shows in each lesson that plays one beat at a time (SceneBeats; prototypes/d31 to
 * d34): the reader's own browser, terminal, mail app or message, a packet, or what a server has learned. It has one form. Up to three rows, a name and where it has
 * got to, take the place of each other as messages are taken in; and where the lesson ends in something to look at, that
 * (a page, a terminal) takes the rows' place.
 *
 * A lesson is a list of changes, each under the message that brings it ("m2 ANSWER": its id and its tag), or under the note or the look
 * in a table that does ("s1-match"), which shows from its start. A message that changes nothing the reader has is not in the list. The words are the lesson's own, from its rows, cues and table.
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
  /** What a message is asking for, or bringing, or the row a device looks in: marked from its request until its reply is taken in. */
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
/** Router: what the device with the packet works out. */
const [ROUTE, HOP] = ['Route that fits', 'Next hop'];
const LOOKED_UP = { route: not('not looked up yet', 'not yet'), hop: not('not known yet') };
const DEFAULT: Words = { ...is('0.0.0.0/0'), then: ', the default' };
const [FROM, REPLY, CACHE, CUT] = ['Packet from', 'Reply to', 'ARP cache', 'Cut into'];
/** Ports: the program behind each, before and after it accepts a connection. */
const LISTENS = { web: way('web server, listening', 'web server'), ssh: way('SSH server, listening', 'SSH server') };
const ACCEPTED: Record<'web' | 'ssh', Words> = { web: { ...is('web server'), then: ', accepts' }, ssh: { ...is('SSH server'), then: ', accepts' } };
/** Proxies and VPN: who sees or reads the request. */
const [SITE, CAN, CAFE, AFTER] = ['Site sees', 'Can read it', 'Café’s Wi-Fi', 'After it'];
const ENDS = is('only the two ends', 'the two ends');
const READS_IT = is('can read it');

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
  // Networking Concepts: whoever has the packet, or the table, has the window.
  router: {
    name: 'Your laptop',
    alone: 'name',
    phone: { has: 204, narrow: 150 },
    rows: { 'Packet to': { ...is('203.0.113.80'), then: ', TTL 64' }, [ROUTE]: LOOKED_UP.route, [HOP]: LOOKED_UP.hop },
    changes: {
      's1-match': row(ROUTE, DEFAULT, { [HOP]: is('your router') }),
      's1-packet PACKET': { name: 'Your router', here: false, rows: { [ROUTE]: LOOKED_UP.route, [HOP]: LOOKED_UP.hop } },
      's2-match': row(ROUTE, DEFAULT, { [HOP]: is('the provider’s router', 'provider’s') }),
      's2-packet PACKET': { name: 'Provider’s router', rows: { [ROUTE]: LOOKED_UP.route, [HOP]: LOOKED_UP.hop } },
      's3-candidates': row(ROUTE, way('two: a /24 and a /0', 'a /24 and a /0')),
      's3-winner': row(ROUTE, { ...is('203.0.113.0/24'), then: ', the longer' }, { [HOP]: is('router b') }),
      's3-packet PACKET': { name: 'Router b', rows: { [ROUTE]: LOOKED_UP.route, [HOP]: LOOKED_UP.hop } },
      's4-to-c PACKET': { name: 'Router c', rows: { [ROUTE]: LOOKED_UP.route, [HOP]: LOOKED_UP.hop } },
      's4-match': row(ROUTE, is('203.0.113.0/24'), { [HOP]: is('the server itself', 'the server') }),
      's4-delivered PACKET': row(HOP, null, { 'The packet': is('delivered') }),
      's5-to-isp PACKET': { name: 'Provider’s router', here: false, rows: { [ROUTE]: LOOKED_UP.route, [HOP]: LOOKED_UP.hop } },
      's5-to-a PACKET': { name: 'Router a', rows: { [ROUTE]: LOOKED_UP.route, [HOP]: LOOKED_UP.hop } },
      's5-nomatch': row(ROUTE, is('none'), { [HOP]: is('none') }),
      's5-drop': row(HOP, null, { 'The packet': is('dropped') }),
      's5-icmp UNREACHABLE': { name: 'Your laptop', here: true, rows: { [ROUTE]: null, 'The packet': null, 'Sent back': is('destination unreachable', 'unreachable'), 'Sent by': is('router a') } },
    },
    off: {
      's2-packet PACKET': row('Packet to', { ...is('203.0.113.80'), then: ', TTL 63' }),
      's3-packet PACKET': row('Packet to', { ...is('203.0.113.80'), then: ', TTL 62' }),
      's4-to-c PACKET': row(ROUTE, way('found by router b'), { [HOP]: is('router c'), 'Packet to': { ...is('203.0.113.80'), then: ', TTL 61' } }),
      's4-delivered PACKET': row('Packet to', { ...is('203.0.113.80'), then: ', TTL 60' }),
      's5-to-isp PACKET': { name: 'Your laptop', here: true, rows: { 'Packet to': is('192.0.2.77'), [ROUTE]: DEFAULT, 'The packet': null, [HOP]: is('your router') } },
      's5-to-a PACKET': row(ROUTE, DEFAULT, { [HOP]: is('router a') }),
    },
  },
  nat: {
    name: 'Your router',
    address: '198.51.100.23',
    alone: 'name',
    here: false,
    phone: { has: 186, narrow: 160 },
    rows: { [FROM]: not('none yet'), 'NAT table': not('empty'), [REPLY]: not('none yet') },
    changes: {
      's1-out PACKET': row(FROM, is('192.168.1.100:50422', '192.168.1.100'), { 'NAT table': null, 'Port 61023': is('your laptop') }),
      's2-in REPLY': row(FROM, null, { 'Reply from': is('203.0.113.80:80', '203.0.113.80'), [REPLY]: is('198.51.100.23:61023', 'port 61023') }),
      's3-out PACKET': row(FROM, is('192.168.1.101:50613', '192.168.1.101'), { 'Reply from': null, [REPLY]: null, 'Port 63847': is('your phone') }),
      's4-in REPLY': row(FROM, null, { [REPLY]: is('198.51.100.23:63847', 'port 63847') }),
      's4-in2 REPLY': row(REPLY, is('198.51.100.23:61023', 'port 61023')),
      's5-stranger PACKET': row(REPLY, null, { 'Port 80': way('asked for from outside', 'asked for') }),
      's5-nomatch': row('Port 80', is('no row, no device', 'no row')),
    },
    off: {
      's1-onward PACKET': row(FROM, is('198.51.100.23:61023', '198.51.100.23')),
      's2-back REPLY': row(REPLY, is('192.168.1.100:50422', '192.168.1.100')),
      's3-onward PACKET': row(FROM, is('198.51.100.23:63847', '198.51.100.23')),
      's4-phone REPLY': row(REPLY, is('192.168.1.101:50613', '192.168.1.101')),
      's4-laptop REPLY': row(REPLY, is('192.168.1.100:50422', '192.168.1.100')),
    },
    asks: { 's2-match': 'Port 61023', 's2-back REPLY': 'Port 61023', 's4-match': 'Port 63847', 's4-phone REPLY': 'Port 63847', 's4-match2': 'Port 61023', 's4-laptop REPLY': 'Port 61023', 's5-nomatch': 'Port 80' },
  },
  arp: {
    name: 'Your laptop',
    address: '192.168.1.100',
    alone: 'name',
    phone: { has: 208, narrow: 160 },
    rows: { Packet: way('waiting'), Router: not('MAC not known yet', 'MAC not known'), [CACHE]: not('empty') },
    changes: {
      's1-miss': row(CACHE, not('no answer yet')),
      's1-ask WHO HAS?': row('Router', way('MAC asked for')),
      's2-answer IS AT': row('Router', is('00:00:5E:00:53:01'), { [CACHE]: not('not saved yet') }),
      's3-packet PACKET': row('Packet', is('sent')),
      's4-hit': row('Packet', way('another, waiting')),
      's4-packet PACKET': row('Packet', { ...is('sent'), then: ', no request needed' }),
      's5-remove': row(CACHE, not('entry removed'), { Router: not('MAC not known') }),
      's5-miss': row(CACHE, not('no answer'), { Packet: way('another, waiting') }),
      's5-ask WHO HAS?': row('Router', way('MAC asked for')),
      's5-answer IS AT': row('Router', is('00:00:5E:00:53:01'), { [CACHE]: is('has the answer') }),
    },
    off: {
      's3-packet PACKET': row('Packet', way('on its way'), { [CACHE]: is('has the answer') }),
      's4-packet PACKET': row('Packet', way('on its way')),
    },
    asks: { 's1-miss': CACHE, 's4-hit': CACHE, 's5-remove': CACHE, 's5-miss': CACHE },
  },
  ports: {
    name: 'The server',
    address: '203.0.113.80',
    alone: 'name',
    here: false,
    phone: { has: 192, narrow: 166 },
    rows: { 'Port 80': LISTENS.web, 'Port 443': LISTENS.web, 'Port 22': LISTENS.ssh },
    changes: {
      's4-syn SYN': row('Port 80', null, { 'Port 3389': way('asked for') }),
      's4-nomatch': row('Port 3389', not('nothing listening')),
    },
    off: {
      's1-synack SYN-ACK': row('Port 80', ACCEPTED.web),
      's2-synack SYN-ACK': row('Port 443', ACCEPTED.web),
      's3-synack SYN-ACK': row('Port 22', ACCEPTED.ssh),
      's4-rst RST': row('Port 3389', is('refused')),
      's5-syn SYN': row('Port 3389', way('Remote Desktop, listening', 'Remote Desktop')),
      's5-synack SYN-ACK': row('Port 3389', { ...is('Remote Desktop'), then: ', accepts' }),
    },
    asks: {
      's1-match': 'Port 80', 's1-synack SYN-ACK': 'Port 80', 's2-match': 'Port 443', 's2-synack SYN-ACK': 'Port 443', 's3-match': 'Port 22', 's3-synack SYN-ACK': 'Port 22',
      's4-nomatch': 'Port 3389', 's4-rst RST': 'Port 3389', 's5-match': 'Port 3389', 's5-synack SYN-ACK': 'Port 3389',
    },
  },
  packets: {
    name: 'Your page',
    address: 'example.net',
    alone: 'name',
    here: false,
    phone: { has: 177, narrow: 148 },
    rows: { Page: not('not asked for yet'), Arrived: not('nothing yet'), 'In order': not('not yet') },
    changes: {
      's1-req REQUEST': row('Page', way('asked for')),
      's1-cut': row('Page', null, { [CUT]: [{ n: '1' }, { n: '2' }, { n: '3' }, { n: '4' }] }),
      's2-p1 PIECE 1': row('Arrived', [{ n: '1' }]),
      's4-p3 PIECE 3': row('Arrived', [{ n: '1' }, { n: '3', word: 'held' }]),
      's4-p4 PIECE 4': row('Arrived', [{ n: '1' }, { n: '3', word: 'held' }, { n: '4', word: 'held' }]),
      's4-p2 PIECE 2': row('Arrived', [{ n: '1' }, { n: '3', word: 'held' }, { n: '4', word: 'held' }, { n: '2' }]),
      's5-order': row('In order', [{ n: '1' }, { n: '2' }, { n: '3' }, { n: '4' }], { Arrived: [{ n: '1' }, { n: '3' }, { n: '4' }, { n: '2' }] }),
      's5-done': row(CUT, null, { 'Browser has': is('the whole page', 'the page') }),
    },
    asks: { 's2-p1 PIECE 1': `${CUT} 1`, 's3-p2 PIECE 2': `${CUT} 2`, 's4-p3 PIECE 3': `${CUT} 3`, 's4-p4 PIECE 4': `${CUT} 4`, 's4-p2 PIECE 2': `${CUT} 2` },
  },
  'tcp-udp': {
    name: 'Your laptop',
    address: '192.168.1.100',
    alone: 'name',
    phone: { has: 177, narrow: 148 },
    rows: { 'Handshake': not('not yet'), 'Page, TCP': not('nothing yet'), 'Voice, UDP': not('nothing yet') },
    changes: {
      's1-syn SYN': row('Handshake', way('SYN sent')),
      's1-synack SYN-ACK': row('Handshake', way('accepted')),
      's1-ack ACK': row('Handshake', is('done')),
      's2-req REQUEST': row('Page, TCP', way('asked for')),
      's2-p1 PIECE 1': row('Page, TCP', [{ n: '1' }]),
      's2-p3 PIECE 3': row('Page, TCP', [{ n: '1' }, { n: '2', word: 'missing' }, { n: '3', word: 'held' }]),
      's3-p2 PIECE 2': row('Page, TCP', [{ n: '1' }, { n: '2' }, { n: '3' }]),
      's3-ack ACK': row('Page, TCP', is('complete')),
      's4-s1 SAM 1': row('Voice, UDP', [{ n: '1' }]),
      's5-s3 SAM 3': row('Voice, UDP', [{ n: '1' }, { n: '2', word: 'lost' }, { n: '3' }]),
    },
    off: { 's4-v1 VOICE 1': row('Handshake', is('none for UDP', 'UDP: none')) },
    asks: { 's2-ack ACK': 'Page, TCP 2', 's3-p2 PIECE 2': 'Page, TCP 2' },
  },
  proxies: {
    name: 'Your request',
    address: 'techconcepts.app',
    spoken: 'Your request to techconcepts.app',
    alone: 'name',
    here: false,
    phone: { has: 196, narrow: 160 },
    rows: { [SITE]: not('nothing yet'), Proxy: is('none'), [CAN]: not('not sent yet') },
    changes: {
      's1-get ENCRYPTED': row(SITE, { ...is('198.51.100.23'), then: ', your home' }, { [CAN]: ENDS }),
      's2-connect CONNECT': row('Proxy', way('asked to connect', 'asked')),
      's2-tcp TCP': row(SITE, { ...is('203.0.113.30'), then: ', the proxy' }),
      's2-ok 200 OK': row('Proxy', is('tunnel open')),
      's3-in ENCRYPTED': row('Proxy', is('can’t read it'), { [CAN]: ENDS }),
      's4-get ENCRYPTED': row('Reverse proxy', way('has it, encrypted', 'has it'), { [CAN]: not('not decrypted yet', 'not read yet') }),
      's4-note': row('Reverse proxy', is('decrypts it'), { [CAN]: is('the reverse proxy too', 'the proxy too') }),
      's5-get GET /': { rows: { 'Reverse proxy': null, 'Server sees': { ...is('10.0.0.2'), then: ', reverse proxy' }, 'In a header': { ...is('198.51.100.23'), then: ', you' }, [CAN]: is('proxy and server too', 'server too') } },
    },
    off: {
      's2-connect CONNECT': row(SITE, not('nothing yet'), { Proxy: not('not asked yet'), [CAN]: not('not sent yet') }),
      's4-get ENCRYPTED': { rows: { [SITE]: null, 'Server sees': not('nothing yet'), Proxy: null, 'Reverse proxy': not('nothing yet'), [CAN]: not('not sent yet') } },
    },
  },
  vpn: {
    name: 'Your request',
    address: 'example.net',
    spoken: 'Your request to example.net',
    alone: 'name',
    here: false,
    phone: { has: 184, narrow: 168 },
    rows: { [CAFE]: not('not sent yet'), 'VPN server': not('not used yet'), 'On the way': not('not sent yet') },
    changes: {
      's1-get GET /': row(CAFE, READS_IT, { 'On the way': READS_IT }),
      's2-init IKE_SA_INIT': row('VPN server', way('agreeing on keys')),
      's2-auth-back IKE_AUTH': row('VPN server', is('tunnel ready')),
      's3-esp ESP': row('VPN server', way('has it, encrypted', 'has it')),
      's4-get GET /': row(AFTER, READS_IT),
      's5-esp ESP': row('VPN server', is('can’t read it')),
      's5-https HTTPS': row(AFTER, is('can’t read it')),
    },
    off: {
      's2-init IKE_SA_INIT': row(CAFE, not('not sent yet'), { 'On the way': not('not sent yet') }),
      's3-esp ESP': row(CAFE, is('can’t read it'), { 'On the way': null, [AFTER]: not('not there yet') }),
      's4-get GET /': row('VPN server', READS_IT),
      's5-esp ESP': row('VPN server', not('not there yet'), { [AFTER]: not('not there yet') }),
    },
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

/** An event as the changes name it. */
export const keyOf = (e: SceneEvent): string => (e.type === 'message' ? `${e.id} ${e.tag}` : e.id);
/** What has happened so far in the unit, in order. */
export function keysOf(unit: Unit, derived: DerivedState): string[] {
  const { kind, step } = derived.slot;
  const before = unit.steps.slice(0, kind === 'overview' ? 0 : kind === 'step' ? step - 1 : undefined);
  return [...before.flatMap((s) => s.events), ...appliedEvents(derived)].map(keyOf);
}
/** A row's name on the narrowest phones, where it takes width that the line beside the window needs. */
export const SHORT_NAMES: Record<string, string> = { 'IP address': 'IP', 'techconcepts.app': 'The site', 'Route that fits': 'Route' };

export const windowOf = (unit: Unit): Window => WINDOWS[unit.id]!;
