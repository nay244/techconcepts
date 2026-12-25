import { defineLesson } from '../define';
import { eventLog, messagesFor, type MockupMessage } from '../helpers/internet-events';
import type { Backing, SceneEvent, TableDef } from '../schema';
import { cite } from '../sources';

/**
 * POP3, lesson 10 of How the Internet Works’ 14. Two messages are waiting in your mailbox at mail.example.net as
 * the part starts, so its tray is lit from the Overview on (the mockup’s hold0, as the scene’s start). Your mail app
 * connects over TLS on port 995, logs in, counts and lists the messages, downloads both and marks them for deleting.
 * At QUIT the server deletes them, the tray goes dark, and the messages exist only on the laptop.
 *
 * The words are the approved mockup's (internet-v2.html, from FIGS/protocols-apps.mjs), changed only where a source
 * does not state them. RFC 1939 defines POP3, so its citations are marked as the defining standard, as are the
 * other RFCs for what each one defines; no vendor page is. The addresses (RFC 1918 and RFC 5737), the laptop’s port,
 * the login name, the two messages and their sizes, and the clock times are example data. No other message size is
 * shown: no source states one. The lesson uses no analogy. The OSI badge rests on CISA’s and AWS’s pages.
 */

// ---------------------------------------------------------------- citations

/** A citation of one numbered section of an RFC, optionally marked as the defining standard. */
const rfc = (source: string, section: string, defining = false) => cite(source, section, defining ? { defining: true } : {});
/** RFC 1939 defines POP3, so its citations are the defining standard. */
const pop = (section: string) => rfc('rfc-1939', section, true);

const IANA_PORTS = cite('iana-ports', 'Registry', {
  url: 'https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml#table-service-names-port-numbers',
  defining: true,
});

const abstractOf = (source: string, number: string, defining = false) =>
  cite(source, 'Abstract', { url: `https://www.rfc-editor.org/rfc/rfc${number}.html#abstract`, ...(defining ? { defining: true as const } : {}) });

/** A vendor's page has no section numbers, so a section is cited by a text fragment that starts in it. */
const vendor = (source: string, base: string, section: string, text: string) => cite(source, section, { url: `${base}#:~:text=${text}` });

const MS_IMAP_POP_URL = 'https://support.microsoft.com/en-us/outlook/what-are-imap-and-pop';
const msImapPop = (section: string, text: string) => vendor('microsoft-imap-pop', MS_IMAP_POP_URL, section, text);
const MS_POP_DELETES = msImapPop('POP', 'POP%20works%20by%20contacting');
const MS_POP_DEVICE = msImapPop('POP', 'If%20you%20try%20to%20access%20your%20email%20from%20a%20different%20device');
const MS_SEVERAL = msImapPop('What are IMAP and POP?', 'IMAP%20is%20the%20recommended%20method');

const GMAIL_POP_URL = 'https://support.google.com/mail/answer/7104828';
const GMAIL_STEP_1 = 'Step 1: Make sure POP is the best way to read your emails';
const GMAIL_SINGLE = vendor('google-gmail-pop', GMAIL_POP_URL, GMAIL_STEP_1, 'POP%20can%20only%20be%20used%20for%20a%20single%20computer');
const GMAIL_MULTIPLE = vendor('google-gmail-pop', GMAIL_POP_URL, GMAIL_STEP_1, 'IMAP%20can%20be%20used%20across%20multiple%20devices');
const GMAIL_LEAVE = vendor('google-gmail-pop', GMAIL_POP_URL, 'Step 2: Change your POP settings', 'Leave%20a%20copy%20of%20messages%20on%20the%20server');

const OUTLOOK_URL = 'https://support.microsoft.com/en-us/outlook/pop-imap-and-smtp-settings-for-outlook-com';
const OUTLOOK_HEADING = 'POP, IMAP, and SMTP settings for Outlook.com';
const OUTLOOK_OAUTH = vendor('microsoft-outlook-com-settings', OUTLOOK_URL, OUTLOOK_HEADING, 'Outlook.com%20requires%20the%20use%20of%20Modern%20Auth');
const OUTLOOK_APP_PASSWORD = vendor('microsoft-outlook-com-settings', OUTLOOK_URL, OUTLOOK_HEADING, 'you%20may%20need%20an%20app%20password');

const GOOGLE_OAUTH_URL = 'https://knowledge.workspace.google.com/admin/sync/transition-from-less-secure-apps-to-oauth';
const GOOGLE_OAUTH_KEY = vendor('google-lsa-oauth', GOOGLE_OAUTH_URL, 'What you need to do', 'OAuth%20allows%20apps%20to%20access%20accounts');
const GOOGLE_OAUTH_NO_PASSWORD = vendor('google-lsa-oauth', GOOGLE_OAUTH_URL, 'Transition from less secure apps to OAuth', 'You%20will%20no%20longer%20use%20a%20password');
const GOOGLE_OAUTH_POP = vendor('google-lsa-oauth', GOOGLE_OAUTH_URL, 'Timeline for transition', 'will%20no%20longer%20work%20with%20legacy');
const GOOGLE_APP_PASSWORD = vendor(
  'google-app-passwords',
  'https://support.google.com/accounts/answer/185833',
  'Sign in with app passwords',
  'An%20app%20password%20is%20a%2016-digit',
);

// ---------------------------------------------------------------- events

const LAPTOP = '192.168.1.100:50950';
const MAIL = '203.0.113.70:995';

/** RFC 1733 has no numbered sections, so it is cited by its page: POP3’s “offline” model, and its table of what each model is good for. */
const MAIL_MODELS = cite('rfc-1733', 'Distributed Electronic Mail Models', { url: 'https://www.rfc-editor.org/rfc/rfc1733.html#page-1' });
const CISA_OSI = cite('cisa-ddos-guide', 'Attack Possibilities by OSI Layer', { url: 'https://www.cisa.gov/sites/default/files/publications/DDoS%20Quick%20Guide.pdf#page=1' });
const AWS_OSI = vendor('aws-osi-model', 'https://aws.amazon.com/what-is/osi-model/', 'What are the seven layers of the OSI model?', 'email%20clients%20can%20communicate%20using%20POP3');

const mailbox: TableDef = {
  id: 'mailbox',
  title: 'Your mailbox on the server',
  by: 'as POP3 sees it',
  columns: [
    { key: 'letter', label: 'Message' },
    { key: 'size', label: 'Size' },
    { key: 'status', label: 'Status', prose: true },
  ],
  keyColumn: 'letter',
  initialRows: [],
  empty: 'Not checked yet. The app hasn’t asked what’s waiting.',
};

const mockup = messagesFor(mailbox);

/** The mockup's messages for one step, each message and each table row it brings tracing to the same Learn parts. */
const msgOf =
  (...traces: string[]) =>
  (m: MockupMessage): SceneEvent[] => {
    const backing: Backing = { traces };
    return mockup(m).map((e) => ({ ...e, backing }));
  };

/** Every POP3 message after TLS is set up travels inside TLS on port 995, over the TCP connection. */
const INSIDE = ['fact-tls', 'fact-ports'];

// ---------------------------------------------------------------- lesson

export default defineLesson({
  slug: 'what-is-pop3',
  title: 'POP3',
  subtitle: 'Downloading email',
  level: 'beginner',
  certTags: [],
  summary:
    'POP3 downloads your email from the mail server to one device, and usually deletes it from the server afterwards. Your mail app logs in, downloads every message that’s waiting and disconnects. From then on, the messages exist only on the device that collected them.',
  figure: 'net-map',
  backing: { traces: ['term-pop3', 'lead-1', 'pattern', 'fact-device'] },
  units: [
    {
      id: 'pop3',
      name: 'POP3',
      fullName: 'Post Office Protocol, version 3',
      purpose: 'Downloading email',
      group: 'app',
      osi: { layers: [7], cite: [CISA_OSI, AWS_OSI] },
      backing: { traces: ['term-pop3', 'fact-defined'] },
      scene: {
        title: 'Your mail app downloads the mailbox to your laptop',
        views: ['network', 'sequence'],
        layers: ['pop3:mail'],
        labels: { laptop: 'Checking mail', url: 'Mail' },
        start: [{ cue: 'tray', arg: 'mail on' }],
        panel: { type: 'table', table: mailbox },
        log: eventLog(),
        parties: [
          { place: 'laptop', label: 'Laptop', addr: '192.168.1.100' },
          { place: 'mail', label: 'Your mailbox', addr: '203.0.113.70' },
        ],
        backing: { traces: ['term-pop3', 'lead-1', 'term-stat', 'fact-mailbox', 'fact-ports'] },
      },
      overview: {
        hook: 'POP3 downloads your email from the mail server to one device, and usually deletes it from the server afterwards. Your mail app logs in, downloads every message that’s waiting and disconnects. From then on, the messages exist only on the device that collected them.',
        hookBacking: { traces: ['term-pop3', 'lead-1', 'pattern', 'fact-device'] },
        description:
          'Once the messages are on your device, you can read them with no internet connection. The drawback shows when you use a second device: if your laptop has downloaded the mail and deleted it from the server, your phone finds an empty inbox. Here your mail app collects two messages from your mailbox at mail.example.net.',
        backing: { traces: ['term-pop3', 'why-2', 'fact-device', 'term-quit', 'pattern', 'why-3'] },
        facts: [
          { label: 'Used for', value: 'downloading mail from your mailbox', backing: { traces: ['term-pop3'] } },
          { label: 'Ports', value: '110, or 995 with TLS', backing: { traces: ['fact-ports'] } },
          { label: 'Commands', value: 'USER, PASS, STAT, RETR, DELE, QUIT', backing: { traces: ['fact-commands'] } },
          { label: 'Mail stays on the server?', value: 'usually not', backing: { traces: ['lead-1', 'pattern'] } },
          { label: 'This example', value: '2 messages at mail.example.net', backing: { example: true } },
        ],
      },
      steps: [
        {
          id: 'tls-connection',
          title: 'TLS Connection',
          sub: 'An encrypted connection to your mailbox',
          narrative:
            'Your mail app opens a **connection**, an agreed two-way path for data between two computers, to your mailbox at mail.example.net, where two messages are waiting. Three short messages, SYN, SYN-ACK and ACK, known as the **TCP handshake**, set it up. TLS then encrypts the connection, so your password and mail are readable only by the two ends. The app uses **port 995**, where POP3 is encrypted from the very start. A port is the number that says which program a message is for.',
          deep: [
            {
              text: 'POP3 uses port 110 in plain text, which can be upgraded with the STLS command, or port 995 with TLS from the start (implicit TLS).',
              cite: [pop('3'), rfc('rfc-2595', '4', true), rfc('rfc-8314', '3'), rfc('rfc-8314', '2', true), rfc('rfc-8314', '3.1', true)],
            },
            {
              text: 'Plain port 110 sends your password readably, so the mail standards tell providers to phase it out.',
              cite: [pop('13'), rfc('rfc-8314', '4', true), rfc('rfc-8314', '4.1', true)],
            },
          ],
          facts: [
            { label: 'To', value: 'mail.example.net, 203.0.113.70', backing: { example: true } },
            { label: 'Port', value: '995: TLS from the start', backing: { traces: ['fact-ports', 'fact-connection'] } },
            { label: 'Plain version', value: 'port 110', backing: { traces: ['fact-ports'] } },
            { label: 'Waiting', value: '2 messages', backing: { example: true } },
          ],
          events: [
            ...msgOf('fact-connection', 'fact-ports')({
              tag: 'SYN',
              from: 'laptop',
              to: 'mail',
              proto: 'TCP',
              via: 'IP',
              kind: 'request',
              fast: true,
              time: '0.000s',
              src: LAPTOP,
              dst: MAIL,
              size: '—',
              sum: 'Asks to open a connection.',
              info: 'SYN',
            }),
            ...msgOf('fact-connection', 'fact-ports')({
              tag: 'SYN-ACK',
              from: 'mail',
              to: 'laptop',
              proto: 'TCP',
              via: 'IP',
              kind: 'response',
              fast: true,
              time: '0.028s',
              src: MAIL,
              dst: LAPTOP,
              size: '—',
              sum: 'Accepts the connection.',
              info: 'SYN-ACK',
            }),
            ...msgOf('fact-connection', 'fact-ports')({
              tag: 'ACK',
              from: 'laptop',
              to: 'mail',
              proto: 'TCP',
              via: 'IP',
              kind: 'request',
              fast: true,
              time: '0.028s',
              src: LAPTOP,
              dst: MAIL,
              size: '—',
              sum: 'Confirms. The connection is open.',
              info: 'ACK',
              st: 'Connecting',
              conn: ['open', 'laptop>mail'],
            }),
            ...msgOf('fact-connection', 'fact-tls', 'fact-ports')({
              tag: 'TLS HELLO',
              from: 'laptop',
              to: 'mail',
              proto: 'TLS',
              via: 'TCP',
              kind: 'request',
              time: '0.029s',
              src: LAPTOP,
              dst: MAIL,
              size: '—',
              sum: 'Asks for an encrypted connection to mail.example.net and offers its encryption methods.',
              info: 'TLS ClientHello, SNI mail.example.net',
            }),
            ...msgOf('fact-connection', 'fact-tls', 'fact-ports')({
              tag: 'TLS HELLO',
              from: 'mail',
              to: 'laptop',
              proto: 'TLS',
              via: 'TCP',
              kind: 'response',
              time: '0.061s',
              src: MAIL,
              dst: LAPTOP,
              size: '—',
              sum: 'Picks an encryption method and sends its certificate.',
              info: 'TLS ServerHello, certificate, finished',
              st: 'Encrypted',
              known: true,
              conn: ['seal', 'laptop>mail'],
            }),
          ],
          backing: { traces: ['term-pop3', 'fact-connection', 'fact-tls', 'fact-ports'] },
        },
        {
          id: 'authentication',
          title: 'Authentication',
          sub: 'Log in with a name and password',
          narrative:
            'Before the server hands over any mail, you have to prove who you are. It greets you with a reply that starts **+OK**, which means something worked; **-ERR** means it didn’t. Your app logs in with two commands, **USER** with your name and **PASS** with your password, both encrypted inside TLS. The server answers +OK and locks the mailbox while you’re in.',
          deep: [
            {
              text: 'USER and PASS send the password as it is, so they’re only safe inside TLS.',
              cite: [pop('13'), rfc('rfc-8314', '3.1', true), rfc('rfc-8314', '1', true)],
            },
            {
              text: 'APOP and AUTH (SASL) are alternatives, and big providers often want an app password or a sign-in token (OAuth) instead.',
              cite: [
                pop('4'),
                rfc('rfc-5034', '4', true),
                OUTLOOK_OAUTH,
                OUTLOOK_APP_PASSWORD,
                GOOGLE_OAUTH_KEY,
                GOOGLE_OAUTH_NO_PASSWORD,
                GOOGLE_OAUTH_POP,
                GOOGLE_APP_PASSWORD,
              ],
            },
            {
              text: 'While you’re logged in, the server locks the mailbox so another app can’t change it at the same time.',
              cite: [pop('4')],
            },
          ],
          facts: [
            { label: 'Greeting', value: '+OK POP3 ready', backing: { traces: ['term-status', 'fact-connection'] } },
            { label: 'Log in', value: 'USER alex@example.net, PASS ••••••', backing: { traces: ['term-login'] } },
            { label: 'Replies', value: '+OK or -ERR', backing: { traces: ['term-status'] } },
            { label: 'Mailbox', value: 'locked while you’re in', backing: { traces: ['deep-states'] } },
          ],
          events: [
            ...msgOf('term-status', 'fact-connection', ...INSIDE)({
              tag: '+OK',
              from: 'mail',
              to: 'laptop',
              proto: 'POP3',
              via: 'TCP',
              kind: 'response',
              time: '0.090s',
              src: MAIL,
              dst: LAPTOP,
              size: '—',
              sum: 'Replies +OK: the POP3 server is ready.',
              info: '+OK POP3 server ready',
            }),
            ...msgOf('term-login', ...INSIDE)({
              tag: 'USER',
              from: 'laptop',
              to: 'mail',
              proto: 'POP3',
              via: 'TCP',
              kind: 'request',
              time: '0.091s',
              src: LAPTOP,
              dst: MAIL,
              size: '—',
              sum: 'Sends the user name, alex@example.net.',
              info: 'USER alex@example.net',
            }),
            ...msgOf('term-status', 'term-login', ...INSIDE)({
              tag: '+OK',
              from: 'mail',
              to: 'laptop',
              proto: 'POP3',
              via: 'TCP',
              kind: 'response',
              fast: true,
              time: '0.120s',
              src: MAIL,
              dst: LAPTOP,
              size: '—',
              sum: 'Replies +OK and asks for the password.',
              info: '+OK send PASS',
            }),
            ...msgOf('term-login', ...INSIDE)({
              tag: 'PASS',
              from: 'laptop',
              to: 'mail',
              proto: 'POP3',
              via: 'TCP',
              kind: 'request',
              time: '0.121s',
              src: LAPTOP,
              dst: MAIL,
              size: '—',
              sum: 'Sends the password, encrypted.',
              info: 'PASS (password, inside TLS)',
            }),
            ...msgOf('term-status', 'term-login', 'deep-states', ...INSIDE)({
              tag: '+OK',
              from: 'mail',
              to: 'laptop',
              proto: 'POP3',
              via: 'TCP',
              kind: 'response',
              fast: true,
              time: '0.168s',
              src: MAIL,
              dst: LAPTOP,
              size: '—',
              sum: 'Replies +OK: you’re logged in.',
              info: '+OK logged in, mailbox locked',
              st: 'Logged in',
              known: true,
            }),
          ],
          backing: { traces: ['term-status', 'term-login', 'fact-tls', 'fact-connection', 'deep-states'] },
        },
        {
          id: 'mailbox-status',
          title: 'Mailbox Status',
          sub: 'Ask how many messages are waiting',
          narrative:
            'Before downloading, your app finds out what’s in the mailbox. It sends **STAT**, and the reply “+OK 2 22528” means two messages, 22 KB in all. Then **LIST** gives each message’s number and size. POP3 numbers the messages, here 1 and 2, and has no folders.',
          deep: [
            {
              text: 'UIDL gives each message an ID that stays the same between visits, so an app that leaves mail on the server can skip messages it already has.',
              cite: [pop('7'), pop('8')],
            },
            {
              text: 'TOP fetches a message’s headers and its first few lines.',
              cite: [pop('7')],
            },
            {
              text: 'There are no folders: POP3 only sees the inbox.',
              cite: [pop('8')],
            },
          ],
          facts: [
            { label: 'STAT', value: '+OK 2 22528', backing: { traces: ['term-stat', 'term-status'] } },
            { label: 'LIST', value: '1: 4.1 KB, 2: 18 KB', backing: { traces: ['term-stat'] } },
            { label: 'Folders', value: 'none, only the inbox', backing: { traces: ['fact-mailbox'] } },
            { label: 'IDs', value: 'UIDL', backing: { traces: ['fact-mailbox'] } },
          ],
          events: [
            ...msgOf('term-stat', ...INSIDE)({
              tag: 'STAT',
              from: 'laptop',
              to: 'mail',
              proto: 'POP3',
              via: 'TCP',
              kind: 'request',
              time: '0.169s',
              src: LAPTOP,
              dst: MAIL,
              size: '—',
              sum: 'Asks how many messages are waiting, and their total size.',
              info: 'STAT',
            }),
            ...msgOf('term-stat', 'term-status', ...INSIDE)({
              tag: '+OK 2',
              from: 'mail',
              to: 'laptop',
              proto: 'POP3',
              via: 'TCP',
              kind: 'response',
              time: '0.198s',
              src: MAIL,
              dst: LAPTOP,
              size: '—',
              sum: 'Replies +OK: 2 messages, 22 KB in all.',
              info: '+OK 2 22528',
            }),
            ...msgOf('term-stat', ...INSIDE)({
              tag: 'LIST',
              from: 'laptop',
              to: 'mail',
              proto: 'POP3',
              via: 'TCP',
              kind: 'request',
              fast: true,
              time: '0.199s',
              src: LAPTOP,
              dst: MAIL,
              size: '—',
              sum: 'Asks for the size of each message.',
              info: 'LIST',
            }),
            ...msgOf('term-stat', 'term-status', 'fact-mailbox', ...INSIDE)({
              tag: '+OK',
              from: 'mail',
              to: 'laptop',
              proto: 'POP3',
              via: 'TCP',
              kind: 'response',
              fast: true,
              time: '0.227s',
              src: MAIL,
              dst: LAPTOP,
              size: '—',
              sum: 'Replies +OK: message 1 is 4.1 KB, message 2 is 18 KB.',
              info: '+OK 2 messages: 1 4203, 2 18325',
              st: '2 messages waiting',
              known: true,
              rows: [
                { key: 'm1', cells: ['1', '4.1 KB', 'On the server'] },
                { key: 'm2', cells: ['2', '18 KB', 'On the server'] },
              ],
            }),
          ],
          backing: { traces: ['term-stat', 'term-status', 'fact-mailbox', 'pattern'] },
        },
        {
          id: 'message-retrieval',
          title: 'Message Retrieval',
          sub: 'Download each message',
          narrative:
            'Your app retrieves (downloads) each message with **RETR**: RETR 1, then RETR 2. Each comes back whole, headers and text, and your app saves it on the laptop. From now on you can read them with no internet connection, because they are stored on your laptop.',
          deep: [
            {
              text: 'RETR returns the whole message, ending with a line holding a single dot, like SMTP’s DATA.',
              cite: [pop('3'), pop('5'), rfc('rfc-5321', '4.1.1.4', true)],
            },
            {
              text: 'Apps set to “leave a copy on the server” stop here and leave the messages where they are, using UIDL to remember what they already have.',
              cite: [pop('8'), pop('7'), GMAIL_LEAVE],
            },
          ],
          facts: [
            { label: 'Command', value: 'RETR 1, RETR 2', backing: { traces: ['term-retr'] } },
            { label: 'Comes back', value: 'the whole message, headers and text', backing: { traces: ['term-retr', 'fact-retr'] } },
            { label: 'Saved', value: 'on the laptop', backing: { traces: ['lead-1', 'fact-device'] } },
            { label: 'Ends with', value: 'a line with just a dot', backing: { traces: ['fact-retr'] } },
          ],
          events: [
            ...msgOf('term-retr', ...INSIDE)({
              tag: 'RETR 1',
              from: 'laptop',
              to: 'mail',
              proto: 'POP3',
              via: 'TCP',
              kind: 'request',
              time: '0.228s',
              src: LAPTOP,
              dst: MAIL,
              size: '—',
              sum: 'Asks for message 1.',
              info: 'RETR 1',
            }),
            ...msgOf('term-retr', 'fact-retr', 'term-status', ...INSIDE)({
              tag: 'MESSAGE 1',
              from: 'mail',
              to: 'laptop',
              proto: 'POP3',
              via: 'TCP',
              kind: 'response',
              time: '0.262s',
              src: MAIL,
              dst: LAPTOP,
              size: '4.1 KB',
              sum: 'Replies +OK and sends message 1, “Re: Saturday?”, from sam@example.org.',
              info: '+OK 4203 octets, then the message',
              page: 'text',
              rows: [{ key: 'm1', cells: ['1', '4.1 KB', 'Downloaded'] }],
            }),
            ...msgOf('term-retr', ...INSIDE)({
              tag: 'RETR 2',
              from: 'laptop',
              to: 'mail',
              proto: 'POP3',
              via: 'TCP',
              kind: 'request',
              fast: true,
              time: '0.263s',
              src: LAPTOP,
              dst: MAIL,
              size: '—',
              sum: 'Asks for message 2.',
              info: 'RETR 2',
            }),
            ...msgOf('term-retr', 'fact-retr', 'term-status', ...INSIDE)({
              tag: 'MESSAGE 2',
              from: 'mail',
              to: 'laptop',
              proto: 'POP3',
              via: 'TCP',
              kind: 'response',
              time: '0.305s',
              src: MAIL,
              dst: LAPTOP,
              size: '18 KB',
              sum: 'Replies +OK and sends message 2, a newsletter with a picture inside.',
              info: '+OK 18325 octets, then the message',
              st: '2 messages downloaded',
              known: true,
              page: 'full',
              rows: [{ key: 'm2', cells: ['2', '18 KB', 'Downloaded'] }],
            }),
          ],
          backing: { traces: ['term-retr', 'fact-retr', 'lead-1', 'fact-device', 'why-2'] },
        },
        {
          id: 'delete-and-quit',
          title: 'Delete and Quit',
          sub: 'Delete the messages from the server',
          narrative:
            'To clear the mailbox, your app marks both messages for deletion with **DELE** 1 and DELE 2, then ends the session with **QUIT**. The server deletes them only at QUIT, so if the connection drops before then, no mail is lost. Now the mailbox is empty and the messages exist only on this laptop, so your phone won’t find them. That’s the big difference from IMAP, the next lesson.',
          deep: [
            {
              text: 'DELE only marks a message, and RSET unmarks everything.',
              cite: [pop('5')],
            },
            {
              text: 'The deleting happens in POP3’s update state, after QUIT.',
              cite: [pop('6')],
            },
            {
              text: 'That’s why POP3 suits one device and IMAP suits several.',
              cite: [MS_SEVERAL, MS_POP_DEVICE, GMAIL_MULTIPLE, GMAIL_SINGLE],
            },
          ],
          facts: [
            { label: 'Mark', value: 'DELE 1, DELE 2', backing: { traces: ['term-dele'] } },
            { label: 'Then', value: 'QUIT: the server deletes them', backing: { traces: ['term-quit', 'deep-states'] } },
            { label: 'Server now', value: 'empty', backing: { traces: ['term-quit'] } },
            { label: 'Messages are', value: 'only on this laptop', backing: { traces: ['fact-device'] } },
          ],
          events: [
            ...msgOf('term-dele', ...INSIDE)({
              tag: 'DELE 1',
              from: 'laptop',
              to: 'mail',
              proto: 'POP3',
              via: 'TCP',
              kind: 'request',
              fast: true,
              time: '0.306s',
              src: LAPTOP,
              dst: MAIL,
              size: '—',
              sum: 'Asks to mark message 1 for deletion.',
              info: 'DELE 1',
            }),
            ...msgOf('term-dele', 'term-status', ...INSIDE)({
              tag: '+OK',
              from: 'mail',
              to: 'laptop',
              proto: 'POP3',
              via: 'TCP',
              kind: 'response',
              fast: true,
              time: '0.334s',
              src: MAIL,
              dst: LAPTOP,
              size: '—',
              sum: 'Replies +OK: message 1 is marked.',
              info: '+OK message 1 deleted',
              rows: [{ key: 'm1', cells: ['1', '4.1 KB', 'Marked for deleting'] }],
            }),
            ...msgOf('term-dele', ...INSIDE)({
              tag: 'DELE 2',
              from: 'laptop',
              to: 'mail',
              proto: 'POP3',
              via: 'TCP',
              kind: 'request',
              fast: true,
              time: '0.335s',
              src: LAPTOP,
              dst: MAIL,
              size: '—',
              sum: 'Asks to mark message 2 for deletion.',
              info: 'DELE 2',
            }),
            ...msgOf('term-dele', 'term-status', ...INSIDE)({
              tag: '+OK',
              from: 'mail',
              to: 'laptop',
              proto: 'POP3',
              via: 'TCP',
              kind: 'response',
              fast: true,
              time: '0.363s',
              src: MAIL,
              dst: LAPTOP,
              size: '—',
              sum: 'Replies +OK: message 2 is marked.',
              info: '+OK message 2 deleted',
              rows: [{ key: 'm2', cells: ['2', '18 KB', 'Marked for deleting'] }],
            }),
            ...msgOf('term-quit', ...INSIDE)({
              tag: 'QUIT',
              from: 'laptop',
              to: 'mail',
              proto: 'POP3',
              via: 'TCP',
              kind: 'request',
              time: '0.364s',
              src: LAPTOP,
              dst: MAIL,
              size: '—',
              sum: 'Asks to end the session.',
              info: 'QUIT',
            }),
            ...msgOf('term-quit', 'term-status', 'deep-states', 'fact-device', ...INSIDE)({
              tag: '+OK BYE',
              from: 'mail',
              to: 'laptop',
              proto: 'POP3',
              via: 'TCP',
              kind: 'response',
              time: '0.392s',
              src: MAIL,
              dst: LAPTOP,
              size: '—',
              sum: 'Replies +OK: the messages are deleted.',
              info: '+OK 2 messages deleted, signing off',
              st: 'Mail on this laptop only',
              done: true,
              conn: ['close', 'laptop>mail'],
              hold: { mail: false },
              rows: [
                { key: 'm1', cells: ['1', '4.1 KB', 'Deleted'] },
                { key: 'm2', cells: ['2', '18 KB', 'Deleted'] },
              ],
            }),
          ],
          backing: { traces: ['term-dele', 'term-quit', 'deep-states', 'fact-device', 'why-3'] },
        },
      ],
      learn: {
        lead: [
          {
            id: 'lead-1',
            text: 'With POP3, your mail app logs in to your mailbox, downloads every message that’s waiting from the mail server, usually deletes them there, and disconnects.',
            cite: [pop('1'), pop('3'), pop('4'), MAIL_MODELS],
          },
        ],
        terms: [
          { id: 'term-pop3', idea: 'The protocol that downloads mail from your mailbox on a mail server', name: 'POP3', cite: [pop('1')] },
          { id: 'term-status', idea: 'The two replies: success and failure', name: '+OK, -ERR', cite: [pop('3')] },
          { id: 'term-login', idea: 'The commands that log you in', name: 'USER, PASS', cite: [pop('7')] },
          { id: 'term-stat', idea: 'The commands that report how many messages there are and their sizes', name: 'STAT, LIST', cite: [pop('5')] },
          {
            id: 'term-retr',
            idea: 'The command that downloads one whole message: headers, text and any pictures inside it',
            name: 'RETR',
            cite: [pop('5'), pop('1'), rfc('rfc-5322', '2.1', true), rfc('rfc-2046', '5.1', true), rfc('rfc-2046', '4.2', true)],
          },
          { id: 'term-dele', idea: 'The command that marks a message for deletion', name: 'DELE', cite: [pop('5')] },
          { id: 'term-quit', idea: 'The command that ends the session and deletes the marked messages', name: 'QUIT', cite: [pop('6')] },
        ],
        pattern: {
          id: 'pattern',
          names: ['USER', 'PASS', 'STAT', 'RETR', 'DELE', 'QUIT'],
          note: 'A POP3 visit normally goes this way. The messages end up on one device.',
          cite: [pop('1'), pop('3'), pop('9'), MS_POP_DELETES, MS_POP_DEVICE, GMAIL_SINGLE],
        },
        why: [
          {
            id: 'why-1',
            text: 'POP3 asks little of the server: once a message is downloaded and deleted there, your device is where it’s stored.',
            cite: [pop('7'), pop('1'), MAIL_MODELS],
          },
          {
            id: 'why-2',
            text: 'It was designed for computers that can’t stay connected: connect, download the mail, then read it with no internet connection.',
            cite: [pop('1'), MAIL_MODELS],
          },
          {
            id: 'why-3',
            text: 'With a phone, a laptop and a tablet, you want the same mailbox everywhere, which is what IMAP does.',
            cite: [MS_SEVERAL, GMAIL_MULTIPLE, abstractOf('rfc-9051', '9051', true)],
          },
        ],
        deep: [
          {
            id: 'deep-states',
            text: 'A POP3 session moves through three states: authorization (you prove who you are, with USER and PASS; once you’re in, the server locks the mailbox), transaction (STAT, LIST, RETR, DELE, RSET, NOOP) and update (after QUIT, when deletions happen and the server closes the connection; if the connection drops before QUIT, nothing is deleted). Sending mail isn’t POP3’s job at all; that’s SMTP.',
            cite: [pop('3'), pop('4'), pop('6'), pop('9'), pop('2'), rfc('rfc-6409', '1', true)],
          },
        ],
        facts: [
          {
            id: 'fact-ports',
            label: 'Ports',
            value: '110, 995 with TLS; a port is the number that says which program a message is for',
            cite: [pop('3'), rfc('rfc-8314', '3.1', true), IANA_PORTS, rfc('rfc-9293', '2.2', true)],
          },
          { id: 'fact-commands', label: 'Commands', value: 'USER, PASS, STAT, LIST, RETR, DELE, QUIT', cite: [pop('9')] },
          {
            id: 'fact-device',
            label: 'Mail ends up',
            value: 'only on the device that collected it; another device won’t find it',
            cite: [pop('1'), pop('6'), MAIL_MODELS, MS_POP_DEVICE, GMAIL_SINGLE],
          },
          {
            id: 'fact-sending',
            label: 'Sending',
            value: 'not POP3: that’s SMTP',
            cite: [pop('2'), rfc('rfc-6409', '1', true)],
          },
          { id: 'fact-defined', label: 'Defined in', value: 'RFC 1939, Post Office Protocol, version 3', cite: [pop('1')] },
          {
            id: 'fact-connection',
            label: 'Connection',
            value:
              'first a TCP connection, an agreed two-way path for data between two computers, opened by three short messages, SYN, SYN-ACK and ACK, known as the TCP handshake, and carried by IP; on port 995 TLS encrypts the connection straight away, then the server greets with +OK',
            cite: [pop('3'), rfc('rfc-9293', '3.5', true), rfc('rfc-9293', '2.2', true), rfc('rfc-9293', '4', true), rfc('rfc-8314', '3.1', true)],
          },
          {
            id: 'fact-tls',
            label: 'TLS on port 995',
            value:
              'the app’s ClientHello offers the encryption methods it can use and names the server (SNI); the server picks one and answers with its ServerHello, its certificate, which proves who it is, and Finished; the app checks the certificate’s name; then every POP3 message travels inside TLS, on the TCP connection, encrypted: readable only by the two ends',
            cite: [rfc('rfc-8314', '3.1', true), rfc('rfc-9846', '1', true), rfc('rfc-9846', '2', true), rfc('rfc-6066', '3', true), rfc('rfc-7817', '3', true)],
          },
          {
            id: 'fact-mailbox',
            label: 'The mailbox',
            value: 'one inbox, a numbered list of messages with sizes: no folders; UIDL gives each message an ID that lasts between visits',
            cite: [pop('4'), pop('8'), pop('7')],
          },
          {
            id: 'fact-retr',
            label: 'Each message comes back',
            value: 'after +OK and its size in octets, whole, headers then text, ending with a line holding just a dot',
            cite: [pop('5'), pop('3'), rfc('rfc-5322', '2.1', true)],
          },
        ],
      },
      practice: [
        {
          id: 'phone-inbox',
          prompt: 'You collect mail with POP3 on your laptop, then open your phone. What’s in the phone’s inbox?',
          options: [
            {
              text: 'The same messages, marked as read.',
              feedback: 'Not quite. That’s IMAP. POP3 downloaded the messages and deleted them from the server.',
              cite: [rfc('rfc-9051', '2.3.2', true), abstractOf('rfc-9051', '9051', true), pop('1'), pop('6')],
            },
            {
              text: 'Nothing: they were downloaded and deleted from the server.',
              feedback: 'Right. They exist only on the laptop now.',
              cite: [MS_POP_DEVICE, pop('1'), pop('6')],
            },
            {
              text: 'A copy of every message you’ve ever had.',
              feedback: 'Not quite. The server deleted them at QUIT, so there’s nothing for the phone to fetch.',
              cite: [pop('6')],
            },
          ],
          answer: 1,
        },
        {
          id: 'when-deleted',
          prompt: 'When does the server actually delete a message marked with DELE?',
          options: [
            {
              text: 'When you QUIT.',
              feedback: 'Yes. If the connection drops before QUIT, nothing is deleted.',
              cite: [pop('6')],
            },
            {
              text: 'Straight away.',
              feedback: 'Not quite. DELE only marks it. The deleting happens at QUIT, so a dropped connection loses no mail.',
              cite: [pop('5'), pop('6')],
            },
            {
              text: 'After 30 days.',
              feedback: 'Not quite. POP3 deletes marked messages at QUIT, when the session ends.',
              cite: [pop('6')],
            },
          ],
          answer: 0,
        },
      ],
    },
  ],
});
