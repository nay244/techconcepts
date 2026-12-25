import { defineLesson } from '../define';
import { eventLog, messagesFor, type MockupMessage } from '../helpers/internet-events';
import type { Backing, SceneEvent, TableDef } from '../schema';
import { cite } from '../sources';

/**
 * SSH, lesson 13 of How the Internet Works’ 14. Version lines first, then each side’s lists (KEXINIT), then the key
 * exchange, where the server’s host key is checked and NEWKEYS turns encryption on. The laptop logs in with a key, opens
 * a session channel and a shell, and each keystroke crosses encrypted and comes back as its echo. The connection stays
 * open, and encrypted, to the end.
 *
 * The words are the approved mockup's (internet-v2.html, from FIGS/protocols-apps.mjs), changed only where a source
 * does not state them. RFC 4251 to 4254 define SSH, so their citations are marked as the defining standard where the
 * claim is about the thing each defines; no vendor page is. The addresses (RFC 1918 and RFC 5737), the example names,
 * the clock times, the laptop’s port, the prompt, the channel number, the file names and OpenSSH’s version are
 * example data. No message size is shown: no source states one. No standard places SSH at an OSI layer; the badge rests on Cloudflare’s and Baeldung’s
 * pages.
 */

// ---------------------------------------------------------------- citations

/** A numbered section of an RFC that defines what the claim is about, so it is cited as the defining standard. */
const d = (source: string, section: string) => cite(source, section, { defining: true });
/** A numbered section of an RFC that only mentions or explains it. */
const r = (source: string, section: string) => cite(source, section);

const IANA_PORTS_URL = 'https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml#table-service-names-port-numbers';
const IANA_PORTS = cite('iana-ports', 'Registry', { url: IANA_PORTS_URL, defining: true });

const IANA_SSH = 'https://www.iana.org/assignments/ssh-parameters';
const IANA_KEX = cite('iana-ssh-parameters', 'Key Exchange Method Names', { url: `${IANA_SSH}#ssh-parameters-16` });
const IANA_CIPHER = cite('iana-ssh-parameters', 'Encryption Algorithm Names', { url: `${IANA_SSH}#ssh-parameters-17` });
const IANA_HOSTKEY = cite('iana-ssh-parameters', 'Public Key Algorithm Names', { url: `${IANA_SSH}#ssh-parameters-19` });

const NIST_IR_URL = 'https://nvlpubs.nist.gov/nistpubs/ir/2015/NIST.IR.7966.pdf#page=9';
/** NISTIR 7966’s section 3, on PDF page 9: what SSH is, what it replaced and where it is used. */
const NIST_IR_BASICS = cite('nist-ir-7966', '3', { url: NIST_IR_URL });
/** NISTIR 7966’s section 3.2, on the same page: file transfers with scp and SFTP. */
const NIST_IR_USES = cite('nist-ir-7966', '3.2', { url: NIST_IR_URL });
const NIST_SERVER_SECURITY = cite('nist-sp800-123', '6.5', {
  url: 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-123.pdf#page=48',
});

/** A vendor’s page has no section numbers, so a section is cited by a text fragment that starts in it. None is the defining standard. */
const vendor = (source: string, page: string, section: string, text: string) =>
  cite(source, section, { url: `${page}#:~:text=${encodeURIComponent(text).replaceAll('-', '%2D')}` });

const MS = 'https://learn.microsoft.com/en-us';
const MS_OVERVIEW_URL = `${MS}/windows-server/administration/OpenSSH/openssh-overview`;
const MS_OVERVIEW = 'OpenSSH for Windows overview';
const MS_ADMINS = vendor('microsoft-openssh-overview', MS_OVERVIEW_URL, MS_OVERVIEW, 'OpenSSH is the open-source version');
const MS_SFTP = vendor('microsoft-openssh-overview', MS_OVERVIEW_URL, MS_OVERVIEW, 'sftp is the service');
const MS_SCP = vendor('microsoft-openssh-overview', MS_OVERVIEW_URL, MS_OVERVIEW, 'scp is a file copy utility');
const MS_AGENT = vendor('microsoft-openssh-overview', MS_OVERVIEW_URL, MS_OVERVIEW, 'ssh-agent stores private keys');
const MS_FIRST_URL = `${MS}/windows-server/administration/openssh/openssh_install_firstuse`;
const MS_COMMAND = vendor('microsoft-openssh-get-started', MS_FIRST_URL, 'Connect to OpenSSH Server', 'ssh domain');
const MS_FINGERPRINT = vendor('microsoft-openssh-get-started', MS_FIRST_URL, 'Connect to OpenSSH Server', 'The authenticity of host');
const MS_PUBLIC_HALF = vendor(
  'microsoft-openssh-keys',
  `${MS}/windows-server/administration/openssh/openssh_keymanagement`,
  'Key pairs',
  'The public key is what is placed',
);
const MS_SHELL = vendor(
  'microsoft-openssh-server-config',
  `${MS}/windows-server/administration/OpenSSH/openssh-server-configuration`,
  'Configuring the default shell for OpenSSH in Windows',
  'The default command shell provides',
);
const MS_AUTH_FILE = vendor(
  'microsoft-openssh-server-config',
  `${MS}/windows-server/administration/OpenSSH/openssh-server-configuration`,
  'AuthorizedKeysFile',
  'The default is .ssh/authorized_keys',
);
const MS_KNOWN = vendor('microsoft-azure-ssh-quick', `${MS}/azure/virtual-machines/linux/mac-create-ssh-keys`, 'SSH into your VM', 'The VM is added to your');
const MS_DETAILED_URL = `${MS}/azure/virtual-machines/linux/create-ssh-keys-detailed`;
const MS_PRIVATE_HOME = vendor('microsoft-azure-ssh-detailed', MS_DETAILED_URL, 'Overview of SSH and keys', 'The private key remains on your local');
const MS_BRUTE_FORCE = vendor('microsoft-azure-ssh-detailed', MS_DETAILED_URL, 'Overview of SSH and keys', 'Although SSH provides an encrypted connection');
const MS_AUTH_KEYS = vendor('microsoft-azure-ssh-detailed', MS_DETAILED_URL, 'SSH keys use and benefits', 'Azure copies the public key');
const MS_NO_PASSWORDS = vendor('microsoft-azure-ssh-detailed', MS_DETAILED_URL, 'SSH keys use and benefits', 'In an Azure Linux VM that uses SSH keys');
const MS_SOCKS = vendor(
  'microsoft-hdinsight-ssh-tunnel',
  `${MS}/azure/hdinsight/hdinsight-linux-ambari-ssh-tunnel`,
  'Create a tunnel using the SSH command',
  'ssh -C2qTnNf',
);

const CISCO_URL = 'https://www.cisco.com/c/en/us/support/docs/security-vpn/secure-shell-ssh/4145-ssh.html';
const CISCO_DEBUG = 'SSH Client Debug (Linux/macOS)';
const CISCO_INTRO = vendor('cisco-ssh-configure', CISCO_URL, 'Introduction', 'This document describes how to configure');
const CISCO_V2 = vendor('cisco-ssh-configure', CISCO_URL, 'Configure SSH Version 2', 'ensure that SSHv2 is enabled');
const CISCO_COMMAND = vendor('cisco-ssh-configure', CISCO_URL, CISCO_DEBUG, 'ssh -i ~/.ssh/cisco1024');
const CISCO_VERSION_LINE = vendor('cisco-ssh-configure', CISCO_URL, CISCO_DEBUG, 'debug1: Remote protocol version');
const CISCO_KEX_LINE = vendor('cisco-ssh-configure', CISCO_URL, CISCO_DEBUG, 'debug1: kex: server->client cipher');
const CISCO_KNOWN = vendor('cisco-ssh-configure', CISCO_URL, CISCO_DEBUG, 'debug1: Found key in');
const CISCO_SHOW_IP_SSH = vendor('cisco-ssh-configure', CISCO_URL, 'Debug and Show Commands', 'Encryption Algorithms:chacha20');
const CISCO_LOCAL_VERSION = vendor('cisco-ssh-configure', CISCO_URL, CISCO_DEBUG, 'debug1: Local version string');
const CISCO_FINGERPRINT = vendor('cisco-ssh-configure', CISCO_URL, CISCO_DEBUG, 'debug1: Server host key: ssh-rsa');

const OPENBSD = 'https://man.openbsd.org';
const OPENBSD_COMMAND = vendor('openbsd-man-ssh', `${OPENBSD}/ssh`, 'DESCRIPTION', 'ssh connects and logs into');
const OPENBSD_WARNS = vendor('openbsd-man-ssh', `${OPENBSD}/ssh`, 'AUTHENTICATION', "If a host's identification ever changes");
const OPENBSD_SOCKS = vendor('openbsd-man-ssh', `${OPENBSD}/ssh`, 'DESCRIPTION', 'Currently the SOCKS4 and SOCKS5');
const OPENBSD_AUTH_FILE = vendor('openbsd-man-sshd', `${OPENBSD}/sshd`, 'AUTHORIZED_KEYS FILE FORMAT', 'the default is ~/.ssh/authorized_keys');
const OPENBSD_AUTH_KEYS = vendor('openbsd-man-sshd-config', `${OPENBSD}/sshd_config`, 'DESCRIPTION', 'Specifies the file that contains the public keys');
const OPENBSD_SUBSYSTEM = vendor('openbsd-man-sshd-config', `${OPENBSD}/sshd_config`, 'DESCRIPTION', 'Configures an external subsystem');
const OPENBSD_PASSWORD = vendor('openbsd-man-sshd-config', `${OPENBSD}/sshd_config`, 'DESCRIPTION', 'Specifies whether password authentication is allowed');
const OPENBSD_CIPHERS = vendor('openbsd-man-ssh-config', `${OPENBSD}/ssh_config`, 'DESCRIPTION', 'The default is: chacha20-poly1305@openssh.com');
const OPENBSD_VERSION_KEYWORD = vendor('openbsd-man-ssh-config', `${OPENBSD}/ssh_config`, 'DESCRIPTION', 'The version keyword matches against');
const OPENBSD_COMPRESSION = vendor('openbsd-man-ssh-config', `${OPENBSD}/ssh_config`, 'DESCRIPTION', 'Specifies whether to use compression');
const OPENBSD_OBSCURE = vendor('openbsd-man-ssh-config', `${OPENBSD}/ssh_config`, 'DESCRIPTION', 'Specifies whether ssh(1) should try to obscure');
const OPENBSD_SFTP = vendor('openbsd-man-sftp', `${OPENBSD}/sftp`, 'DESCRIPTION', 'sftp is a file transfer program');
const OPENBSD_AGENT = vendor('openbsd-man-ssh-agent', `${OPENBSD}/ssh-agent`, 'DESCRIPTION', 'Authentication passphrases and private keys never go');

const CF_OSI = vendor(
  'cloudflare-ssh',
  'https://www.cloudflare.com/learning/access-management/what-is-ssh/',
  'How does SSH contrast with other protocols for tunneling?',
  'exact OSI layer is not strictly defined',
);
const BAELDUNG_OSI = vendor(
  'baeldung-ssh-intro',
  'https://www.baeldung.com/cs/ssh-intro',
  '2. What Is Secure Shell?',
  'It is an application layer protocol that is in the 7th layer',
);

const CLOUDFLARE_TELNET = vendor(
  'cloudflare-ssh',
  'https://www.cloudflare.com/learning/access-management/what-is-ssh/',
  'What is the Secure Shell (SSH) protocol?',
  'Older remote management protocols like Telnet',
);

// ---------------------------------------------------------------- events

const LAPTOP = '192.168.1.100:51022';
const HOST = '203.0.113.22:22';

const agreed: TableDef = {
  id: 'agreed',
  title: 'What the two sides agreed',
  by: 'for this session',
  columns: [
    { key: 'item', label: 'Item' },
    { key: 'agreed', label: 'Agreed' },
  ],
  keyColumn: 'item',
  initialRows: [],
  empty: 'Nothing yet. The two sides haven’t exchanged any messages.',
};

const mockup = messagesFor(agreed);

/** The mockup's message, each message and each table row it brings tracing to the same Learn parts. */
const msgOf =
  (...traces: string[]) =>
  (m: MockupMessage): SceneEvent[] => {
    const backing: Backing = { traces };
    return mockup(m).map((e) => ({ ...e, backing }));
  };

// ---------------------------------------------------------------- lesson

export default defineLesson({
  slug: 'what-is-ssh',
  title: 'SSH',
  subtitle: 'Encrypted remote login',
  level: 'beginner',
  certTags: [],
  summary:
    'SSH gives you a command line on another computer over an encrypted connection. It’s a standard way to log in to servers and manage them from somewhere else.',
  figure: 'net-map',
  backing: { traces: ['fact-purpose', 'lead-1', 'why-3', 'fact-newkeys'] },
  units: [
    {
      id: 'ssh',
      name: 'SSH',
      fullName: 'Secure Shell',
      purpose: 'Encrypted remote login',
      group: 'security',
      // No standard puts SSH at an OSI layer (RFC 4251 speaks of its own transport, authentication and connection
      // layers), so the badge rests on two publishers: Cloudflare’s page and Baeldung’s tutorial.
      osi: { layers: [7], cite: [CF_OSI, BAELDUNG_OSI] },
      backing: { traces: ['fact-name', 'fact-purpose'] },
      scene: {
        title: 'Running a command on another computer over SSH',
        views: ['network', 'sequence'],
        layers: ['ssh:host'],
        labels: { laptop: 'Opening a terminal', url: 'Terminal' },
        start: [],
        panel: { type: 'table', table: agreed },
        log: eventLog(),
        parties: [
          { place: 'laptop', label: 'Laptop', addr: '192.168.1.100' },
          { place: 'host', label: 'Server', addr: '203.0.113.22' },
        ],
        backing: { traces: ['lead-1', 'fact-purpose', 'term-shell', 'fact-session', 'fact-port'] },
      },
      overview: {
        hook: 'SSH gives you a command line on another computer over an encrypted connection. It’s a standard way to log in to servers and manage them from somewhere else.',
        hookBacking: { traces: ['fact-purpose', 'lead-1', 'why-3', 'fact-newkeys'] },
        description:
          'What you type goes to the server and its output comes back, and nobody in between can read it or change it unnoticed. Before SSH, people used Telnet, which sent everything as plain text. SSH also checks that the server is the one you meant, and warns you if its key has changed. You can log in with a key instead of a password. Here you log in to srv.example.net and run a command.',
        backing: { traces: ['fact-typing', 'fact-session', 'fact-purpose', 'why-1', 'why-2', 'fact-hostkey', 'fact-logins', 'fact-command'] },
        facts: [
          { label: 'Used for', value: 'running servers, and copying files (SFTP, scp)', backing: { traces: ['fact-also', 'deep-2', 'why-3'] } },
          { label: 'Port', value: 'TCP 22', backing: { traces: ['fact-port', 'fact-rides'] } },
          { label: 'Checks the server by', value: 'its host key', backing: { traces: ['term-hostkey', 'fact-hostkey'] } },
          { label: 'Logs you in with', value: 'a key, or a password', backing: { traces: ['fact-logins'] } },
          { label: 'This example', value: 'alex at srv.example.net', backing: { example: true } },
        ],
      },
      steps: [
        {
          id: 'version-exchange',
          title: 'Version Exchange',
          sub: 'Each side names its version and software',
          narrative:
            'You type ssh alex@srv.example.net. Your laptop first opens a connection, an agreed two-way path for data between two computers, to **port 22**. That takes three short messages, SYN, SYN-ACK and ACK, known as the TCP handshake. Each side then sends one line of text: “SSH-2.0”, the protocol version, then the software’s name and version. This **version exchange** tells each side what the other is running. Nothing is encrypted yet; the next two steps set that up.',
          deep: [
            {
              text: 'The line is SSH-protoversion-softwareversion, here SSH-2.0-OpenSSH_9.9 on both sides.',
              cite: [d('rfc-4253', '4.2'), CISCO_VERSION_LINE],
            },
            {
              text: 'SSH-1, the older version, was never a written standard and is much weaker.',
              cite: [d('rfc-4253', '5'), CISCO_V2, cite('nist-ir-7966', '3.1', { url: NIST_IR_URL })],
            },
            {
              text: 'The line is sent before anything is encrypted, so anyone watching can read which software a server runs.',
              cite: [d('rfc-4253', '4.2'), d('rfc-4253', '6.3'), CISCO_VERSION_LINE],
            },
          ],
          facts: [
            { label: 'To', value: 'srv.example.net, 203.0.113.22', backing: { example: true } },
            { label: 'Port', value: '22', backing: { traces: ['fact-port'] } },
            { label: 'Both send', value: 'SSH-2.0-OpenSSH_9.9', backing: { traces: ['term-version', 'fact-version'] } },
            { label: 'Encrypted?', value: 'not yet', backing: { traces: ['fact-newkeys'] } },
          ],
          events: [
            ...msgOf(
              'fact-tcp',
              'fact-rides',
              'fact-port',
            )({
              tag: 'SYN',
              from: 'laptop',
              to: 'host',
              proto: 'TCP',
              via: 'IP',
              kind: 'request',
              fast: true,
              time: '0.000s',
              src: LAPTOP,
              dst: HOST,
              size: '—',
              sum: 'Asks to open a connection.',
              info: 'SYN',
            }),
            ...msgOf(
              'fact-tcp',
              'fact-rides',
              'fact-port',
            )({
              tag: 'SYN-ACK',
              from: 'host',
              to: 'laptop',
              proto: 'TCP',
              via: 'IP',
              kind: 'response',
              fast: true,
              time: '0.024s',
              src: HOST,
              dst: LAPTOP,
              size: '—',
              sum: 'Accepts the connection.',
              info: 'SYN-ACK',
            }),
            ...msgOf(
              'fact-tcp',
              'fact-rides',
              'fact-port',
            )({
              tag: 'ACK',
              from: 'laptop',
              to: 'host',
              proto: 'TCP',
              via: 'IP',
              kind: 'request',
              fast: true,
              time: '0.024s',
              src: LAPTOP,
              dst: HOST,
              size: '—',
              sum: 'Confirms. The connection is open.',
              info: 'ACK',
              st: 'Connecting',
              conn: ['open', 'laptop>host'],
            }),
            ...msgOf(
              'term-version',
              'fact-version',
              'fact-rides',
              'fact-port',
            )({
              tag: 'SSH-2.0',
              from: 'laptop',
              to: 'host',
              proto: 'SSH',
              via: 'TCP',
              kind: 'request',
              time: '0.025s',
              src: LAPTOP,
              dst: HOST,
              size: '—',
              sum: 'Gives its SSH version and software: 2.0, OpenSSH.',
              info: 'SSH-2.0-OpenSSH_9.9',
            }),
            ...msgOf(
              'term-version',
              'fact-version',
              'fact-newkeys',
              'fact-rides',
              'fact-port',
            )({
              tag: 'SSH-2.0',
              from: 'host',
              to: 'laptop',
              proto: 'SSH',
              via: 'TCP',
              kind: 'response',
              time: '0.049s',
              src: HOST,
              dst: LAPTOP,
              size: '—',
              sum: 'Gives the same version and software.',
              info: 'SSH-2.0-OpenSSH_9.9',
              st: 'Connected, not encrypted',
              known: true,
              rows: [{ key: 'ver', cells: ['Version', 'SSH 2.0'] }],
            }),
          ],
          backing: { traces: ['fact-command', 'fact-tcp', 'fact-rides', 'fact-port', 'term-version', 'fact-version', 'fact-newkeys'] },
        },
        {
          id: 'algorithm-negotiation',
          title: 'Algorithm Negotiation',
          sub: 'Both sides choose the same methods',
          narrative:
            'Before the two sides can make keys, they have to agree on how. Each sends a list of the methods it can use: ways to make keys, ciphers (encryption methods) and types of host key. This message is **KEXINIT**. Each list is in order of preference, and both sides pick the first item on the client’s list that the server also has. Both sides work it out the same way.',
          deep: [
            {
              text: 'The main kinds chosen are key exchange (here sntrup761x25519-sha512, which mixes X25519 with a post-quantum method; a newer choice, mlkem768x25519-sha256, pairs X25519 with ML-KEM), host key type (ssh-ed25519), cipher (chacha20-poly1305@openssh.com or aes256-gcm) and MAC, which AES-GCM builds in. Compression is usually none.',
              cite: [
                d('rfc-4253', '7.1'),
                d('rfc-9941', '1'),
                d('rfc-10042', '2.3.3'),
                d('rfc-8709', '1'),
                IANA_CIPHER,
                CISCO_SHOW_IP_SSH,
                d('rfc-5647', '6.2'),
                OPENBSD_CIPHERS,
                d('rfc-5647', '5.1'),
                CISCO_KEX_LINE,
                d('rfc-4253', '6.2'),
                OPENBSD_COMPRESSION,
              ],
            },
          ],
          facts: [
            { label: 'Sent by', value: 'both sides', backing: { traces: ['fact-choice', 'term-kexinit'] } },
            { label: 'Key exchange', value: 'sntrup761x25519-sha512', backing: { traces: ['fact-algorithms'] } },
            { label: 'Host key', value: 'ssh-ed25519', backing: { traces: ['fact-algorithms'] } },
            { label: 'Cipher', value: 'chacha20-poly1305', backing: { traces: ['fact-algorithms'] } },
          ],
          events: [
            ...msgOf(
              'term-kexinit',
              'fact-messages',
              'fact-choice',
              'fact-rides',
              'fact-port',
            )({
              tag: 'KEXINIT',
              from: 'laptop',
              to: 'host',
              proto: 'SSH',
              via: 'TCP',
              kind: 'request',
              time: '0.050s',
              src: LAPTOP,
              dst: HOST,
              size: '—',
              sum: 'Lists the methods it can use, best first.',
              info: 'SSH_MSG_KEXINIT (client lists)',
            }),
            ...msgOf(
              'term-kexinit',
              'fact-messages',
              'fact-choice',
              'fact-algorithms',
              'fact-rides',
              'fact-port',
            )({
              tag: 'KEXINIT',
              from: 'host',
              to: 'laptop',
              proto: 'SSH',
              via: 'TCP',
              kind: 'response',
              time: '0.074s',
              src: HOST,
              dst: LAPTOP,
              size: '—',
              sum: 'Sends its own list of methods.',
              info: 'SSH_MSG_KEXINIT (server lists)',
              st: 'Methods agreed',
              known: true,
              rows: [
                { key: 'kex', cells: ['Key exchange', 'sntrup761x25519-sha512'] },
                { key: 'cipher', cells: ['Cipher', 'chacha20-poly1305'] },
              ],
            }),
          ],
          backing: { traces: ['term-kexinit', 'fact-choice', 'fact-algorithms'] },
        },
        {
          id: 'key-exchange-and-host-key-check',
          title: 'Key Exchange and Host Key Check',
          sub: 'Make shared keys and check the server',
          narrative:
            'The two sides now need keys that only they have, and your laptop needs to know it has reached the right server. In the **key exchange**, each side sends the public half of a new key and keeps the other half. Both work out the same **shared secret**, which never crosses the network. The server also signs the exchange with its **host key**, the key a server proves its identity with. Your laptop looks for that key in **known_hosts**, its list of servers it knows. The first time, it asks you to check the key’s fingerprint. If the key later changes, ssh warns you. Then each side sends **NEWKEYS**, and from then on everything is encrypted.',
          deep: [
            {
              text: 'The exchange works like Diffie-Hellman (here X25519 combined with a post-quantum method).',
              cite: [d('rfc-9941', '3'), d('rfc-9941', '1'), d('rfc-4253', '8')],
            },
            {
              text: 'If a server’s host key ever changes, ssh warns you, because that’s exactly what an attacker in the middle would look like.',
              cite: [d('rfc-4251', '9.3.4'), OPENBSD_WARNS],
            },
            {
              text: 'Fingerprints look like SHA256: followed by a long string of characters.',
              cite: [MS_FINGERPRINT, CISCO_FINGERPRINT],
            },
            {
              text: 'The session ID from this exchange is signed again in the login step.',
              cite: [d('rfc-4253', '7.2')],
            },
          ],
          facts: [
            { label: 'Shared secret', value: 'made on both sides, never sent', backing: { traces: ['term-kex', 'fact-secret'] } },
            { label: 'Host key', value: 'ssh-ed25519, signs the exchange', backing: { traces: ['term-hostkey', 'fact-hostkey', 'fact-algorithms'] } },
            { label: 'Checked against', value: '~/.ssh/known_hosts', backing: { traces: ['term-knownhosts', 'fact-hostkey'] } },
            { label: 'Then', value: 'NEWKEYS: encrypted', backing: { traces: ['fact-newkeys'] } },
          ],
          events: [
            ...msgOf(
              'term-kex',
              'fact-secret',
              'fact-messages',
              'fact-rides',
              'fact-port',
            )({
              tag: 'KEX INIT',
              from: 'laptop',
              to: 'host',
              proto: 'SSH',
              via: 'TCP',
              kind: 'request',
              time: '0.075s',
              src: LAPTOP,
              dst: HOST,
              size: '—',
              sum: 'Sends the public half of a new key.',
              info: 'SSH_MSG_KEX_ECDH_INIT',
            }),
            ...msgOf(
              'term-kex',
              'fact-secret',
              'term-hostkey',
              'term-knownhosts',
              'fact-hostkey',
              'fact-algorithms',
              'fact-messages',
              'fact-rides',
              'fact-port',
            )({
              tag: 'KEX REPLY',
              from: 'host',
              to: 'laptop',
              proto: 'SSH',
              via: 'TCP',
              kind: 'response',
              time: '0.101s',
              src: HOST,
              dst: LAPTOP,
              size: '—',
              sum: 'Sends its public half, its host key and a signature over the exchange.',
              info: 'SSH_MSG_KEX_ECDH_REPLY, host key ssh-ed25519',
              rows: [{ key: 'host', cells: ['Host key', 'ssh-ed25519, matches known_hosts'] }],
            }),
            ...msgOf(
              'fact-newkeys',
              'fact-hostkey',
              'fact-messages',
              'fact-rides',
              'fact-port',
            )({
              tag: 'NEWKEYS',
              from: 'laptop',
              to: 'host',
              proto: 'SSH',
              via: 'TCP',
              kind: 'request',
              fast: true,
              time: '0.102s',
              src: LAPTOP,
              dst: HOST,
              size: '—',
              sum: 'Accepts the host key and switches to the new keys.',
              info: 'SSH_MSG_NEWKEYS',
            }),
            ...msgOf(
              'fact-newkeys',
              'term-hostkey',
              'fact-hostkey',
              'fact-messages',
              'fact-rides',
              'fact-port',
            )({
              tag: 'NEWKEYS',
              from: 'host',
              to: 'laptop',
              proto: 'SSH',
              via: 'TCP',
              kind: 'response',
              fast: true,
              time: '0.102s',
              src: HOST,
              dst: LAPTOP,
              size: '—',
              sum: 'Switches to the new keys too.',
              info: 'SSH_MSG_NEWKEYS',
              st: 'Encrypted, server checked',
              known: true,
              conn: ['seal', 'laptop>host'],
            }),
          ],
          backing: { traces: ['term-kex', 'fact-secret', 'term-hostkey', 'term-knownhosts', 'fact-hostkey', 'fact-newkeys', 'fact-messages'] },
        },
        {
          id: 'public-key-authentication',
          title: 'Public-Key Authentication',
          sub: 'Log in with a key',
          narrative:
            'Your laptop has checked the server; now the server has to check you. Instead of a password you use a **key pair**: a private key that never leaves your laptop, and its public half, which you put on the server earlier. Your laptop sends the public key and asks whether it’s allowed for alex. When the server says it is, your laptop signs the session with the private key, and the server checks the signature and reports success. This is **public-key authentication**, and no secret ever crosses the network.',
          deep: [
            {
              text: 'First the laptop asks for the login service, and the server accepts.',
              cite: [d('rfc-4253', '10')],
            },
            {
              text: 'The server looks the public key up in alex’s ~/.ssh/authorized_keys.',
              cite: [MS_AUTH_KEYS, MS_AUTH_FILE, OPENBSD_AUTH_KEYS, OPENBSD_AUTH_FILE, d('rfc-4252', '7')],
            },
            {
              text: 'The signature covers this session’s ID, so it can’t be reused in another session.',
              cite: [d('rfc-4253', '7.2'), d('rfc-4252', '7'), d('rfc-4252', '1')],
            },
            {
              text: 'Passwords also work, over the encrypted connection, but keys are safer, and a passphrase can protect the private key.',
              cite: [d('rfc-4252', '8'), MS_BRUTE_FORCE, r('rfc-4251', '9.4.5'), d('rfc-4252', '7'), r('rfc-4251', '9.4.4')],
            },
            {
              text: 'ssh-agent holds unlocked keys so you don’t retype the passphrase.',
              cite: [d('rfc-9987', '1'), MS_AGENT],
            },
          ],
          facts: [
            { label: 'User', value: 'alex', backing: { example: true } },
            { label: 'Key', value: 'ssh-ed25519, public half on the server', backing: { traces: ['fact-algorithms', 'term-keypair'] } },
            { label: 'Server checks', value: '~/.ssh/authorized_keys', backing: { traces: ['fact-keylogin'] } },
            { label: 'Secret sent', value: 'none: only a signature', backing: { traces: ['fact-keylogin'] } },
          ],
          events: [
            ...msgOf(
              'fact-keylogin',
              'fact-messages',
              'fact-algorithms',
              'fact-rides',
              'fact-port',
            )({
              tag: 'USERAUTH',
              from: 'laptop',
              to: 'host',
              proto: 'SSH',
              via: 'TCP',
              kind: 'request',
              time: '0.103s',
              src: LAPTOP,
              dst: HOST,
              size: '—',
              sum: 'Asks to log in as alex with this public key.',
              info: 'SSH_MSG_USERAUTH_REQUEST, publickey, ssh-ed25519',
            }),
            ...msgOf(
              'fact-keylogin',
              'fact-messages',
              'fact-rides',
              'fact-port',
            )({
              tag: 'PK OK',
              from: 'host',
              to: 'laptop',
              proto: 'SSH',
              via: 'TCP',
              kind: 'response',
              fast: true,
              time: '0.129s',
              src: HOST,
              dst: LAPTOP,
              size: '—',
              sum: 'Says this public key is allowed.',
              info: 'SSH_MSG_USERAUTH_PK_OK',
            }),
            ...msgOf(
              'fact-keylogin',
              'term-keypair',
              'fact-messages',
              'fact-rides',
              'fact-port',
            )({
              tag: 'SIGNATURE',
              from: 'laptop',
              to: 'host',
              proto: 'SSH',
              via: 'TCP',
              kind: 'request',
              time: '0.130s',
              src: LAPTOP,
              dst: HOST,
              size: '—',
              sum: 'Sends a signature made with the private key.',
              info: 'SSH_MSG_USERAUTH_REQUEST, with signature',
            }),
            ...msgOf(
              'fact-keylogin',
              'fact-logins',
              'fact-messages',
              'fact-rides',
              'fact-port',
            )({
              tag: 'SUCCESS',
              from: 'host',
              to: 'laptop',
              proto: 'SSH',
              via: 'TCP',
              kind: 'response',
              time: '0.158s',
              src: HOST,
              dst: LAPTOP,
              size: '—',
              sum: 'Checks the signature and logs alex in.',
              info: 'SSH_MSG_USERAUTH_SUCCESS',
              st: 'Logged in as alex',
              known: true,
              rows: [{ key: 'login', cells: ['Login', 'alex, with a key'] }],
            }),
          ],
          backing: { traces: ['lead-1', 'term-hostkey', 'term-keypair', 'fact-keylogin', 'fact-logins', 'fact-messages'] },
        },
        {
          id: 'channel-open',
          title: 'Channel Open',
          sub: 'Open a session',
          narrative:
            'One SSH connection can carry many separate conversations at once, each in its own **channel**. Your laptop opens a channel for a **session**, asks for a terminal of a given size, and asks the server to start a **shell**, the program that reads your commands. The server confirms, and a prompt appears: alex@srv:~$.',
          deep: [
            {
              text: 'Channel types include session (a shell or one command), direct-tcpip (forwarding a port from your side) and forwarded-tcpip (forwarding a port from the server’s side).',
              cite: [d('rfc-4254', '6'), d('rfc-4254', '6.1'), d('rfc-4254', '7.2')],
            },
            {
              text: 'Requests on a session include pty-req (a terminal), env, shell, exec (one command) and subsystem (such as sftp).',
              cite: [d('rfc-4254', '6.2'), d('rfc-4254', '6.4'), d('rfc-4254', '6.5'), OPENBSD_SUBSYSTEM, MS_SFTP],
            },
            {
              text: 'Each channel has its own flow-control window.',
              cite: [d('rfc-4254', '5')],
            },
          ],
          facts: [
            { label: 'Channel', value: 'session 0', backing: { traces: ['fact-session'] } },
            { label: 'Requests', value: 'pty-req (a terminal), then shell', backing: { traces: ['fact-session'] } },
            { label: 'One connection', value: 'many channels: shells, forwards, SFTP', backing: { traces: ['fact-session', 'fact-also', 'deep-2'] } },
            { label: 'Prompt', value: 'alex@srv:~$', backing: { example: true } },
          ],
          events: [
            ...msgOf(
              'term-channel',
              'fact-session',
              'fact-messages',
              'fact-rides',
              'fact-port',
            )({
              tag: 'CHANNEL OPEN',
              from: 'laptop',
              to: 'host',
              proto: 'SSH',
              via: 'TCP',
              kind: 'request',
              time: '0.159s',
              src: LAPTOP,
              dst: HOST,
              size: '—',
              sum: 'Asks to open a channel for a session.',
              info: 'SSH_MSG_CHANNEL_OPEN session',
            }),
            ...msgOf(
              'term-channel',
              'fact-session',
              'fact-messages',
              'fact-rides',
              'fact-port',
            )({
              tag: 'CONFIRM',
              from: 'host',
              to: 'laptop',
              proto: 'SSH',
              via: 'TCP',
              kind: 'response',
              fast: true,
              time: '0.185s',
              src: HOST,
              dst: LAPTOP,
              size: '—',
              sum: 'Confirms that channel 0 is open.',
              info: 'SSH_MSG_CHANNEL_OPEN_CONFIRMATION, channel 0',
            }),
            ...msgOf(
              'term-shell',
              'fact-session',
              'fact-messages',
              'fact-rides',
              'fact-port',
            )({
              tag: 'SHELL',
              from: 'laptop',
              to: 'host',
              proto: 'SSH',
              via: 'TCP',
              kind: 'request',
              time: '0.186s',
              src: LAPTOP,
              dst: HOST,
              size: '—',
              sum: 'Asks for an 80 by 24 terminal, then a shell.',
              info: 'CHANNEL_REQUEST pty-req, then shell',
            }),
            ...msgOf(
              'term-channel',
              'term-shell',
              'fact-session',
              'fact-messages',
              'fact-rides',
              'fact-port',
            )({
              tag: 'PROMPT',
              from: 'host',
              to: 'laptop',
              proto: 'SSH',
              via: 'TCP',
              kind: 'response',
              time: '0.240s',
              src: HOST,
              dst: LAPTOP,
              size: '—',
              sum: 'alex@srv:~$',
              info: 'CHANNEL_DATA: the prompt',
              st: 'At the prompt',
              known: true,
              page: 'text',
              rows: [{ key: 'chan', cells: ['Channel', 'session 0, a shell'] }],
            }),
          ],
          backing: { traces: ['term-channel', 'term-shell', 'fact-session', 'fact-also'] },
        },
        {
          id: 'interactive-session',
          title: 'Interactive Session',
          sub: 'Each keystroke is sent encrypted',
          narrative:
            'You type ls and press Enter. Each key goes to the server as you type it, in its own small encrypted packet, and the server sends the letter back so it appears on your screen. That’s the **echo**. When you press Enter, the server runs the command and sends back what it printed. All of these packets are encrypted. A watcher can’t read what’s in them, but can still see their size and timing.',
          deep: [
            {
              text: 'Most of a keystroke packet isn’t the keystroke: the smallest SSH packet is about 28 bytes.',
              cite: [d('rfc-4253', '5.3')],
            },
            {
              text: 'Because the size and timing of packets can leak a little information, SSH software can send dummy packets to hide it.',
              cite: [r('rfc-4251', '9.3.9'), OPENBSD_OBSCURE],
            },
            {
              text: 'When the shell ends, the server reports how it ended and closes the channel.',
              cite: [d('rfc-4254', '6.10')],
            },
          ],
          facts: [
            { label: 'You type', value: 'l, s, Enter', backing: { example: true } },
            { label: 'Each key', value: 'one encrypted packet, echoed back', backing: { traces: ['fact-typing'] } },
            { label: 'Output', value: 'the list of files', backing: { example: true } },
            { label: 'A watcher sees', value: 'packet sizes and timing, not what you type', backing: { traces: ['fact-typing', 'fact-newkeys'] } },
          ],
          events: [
            ...msgOf(
              'fact-typing',
              'fact-session',
              'fact-newkeys',
              'fact-messages',
              'fact-rides',
              'fact-port',
            )({
              tag: 'KEY l',
              from: 'laptop',
              to: 'host',
              proto: 'SSH',
              via: 'TCP',
              kind: 'request',
              fast: true,
              time: '3.020s',
              src: LAPTOP,
              dst: HOST,
              size: '—',
              sum: 'Sends the letter l.',
              info: 'CHANNEL_DATA: 1 byte (encrypted)',
            }),
            ...msgOf(
              'fact-typing',
              'fact-session',
              'fact-newkeys',
              'fact-messages',
              'fact-rides',
              'fact-port',
            )({
              tag: 'ECHO l',
              from: 'host',
              to: 'laptop',
              proto: 'SSH',
              via: 'TCP',
              kind: 'response',
              fast: true,
              time: '3.045s',
              src: HOST,
              dst: LAPTOP,
              size: '—',
              sum: 'Echoes l back to your screen.',
              info: 'CHANNEL_DATA: echo',
            }),
            ...msgOf(
              'fact-typing',
              'fact-session',
              'fact-newkeys',
              'fact-messages',
              'fact-rides',
              'fact-port',
            )({
              tag: 'KEY s',
              from: 'laptop',
              to: 'host',
              proto: 'SSH',
              via: 'TCP',
              kind: 'request',
              fast: true,
              time: '3.180s',
              src: LAPTOP,
              dst: HOST,
              size: '—',
              sum: 'Sends the letter s.',
              info: 'CHANNEL_DATA: 1 byte (encrypted)',
            }),
            ...msgOf(
              'fact-typing',
              'fact-session',
              'fact-newkeys',
              'fact-messages',
              'fact-rides',
              'fact-port',
            )({
              tag: 'ECHO s',
              from: 'host',
              to: 'laptop',
              proto: 'SSH',
              via: 'TCP',
              kind: 'response',
              fast: true,
              time: '3.205s',
              src: HOST,
              dst: LAPTOP,
              size: '—',
              sum: 'Echoes s back to your screen.',
              info: 'CHANNEL_DATA: echo',
            }),
            ...msgOf(
              'fact-typing',
              'term-shell',
              'fact-session',
              'fact-newkeys',
              'fact-messages',
              'fact-rides',
              'fact-port',
            )({
              tag: 'KEY ENTER',
              from: 'laptop',
              to: 'host',
              proto: 'SSH',
              via: 'TCP',
              kind: 'request',
              fast: true,
              time: '3.400s',
              src: LAPTOP,
              dst: HOST,
              size: '—',
              sum: 'Sends Enter, so the command runs.',
              info: 'CHANNEL_DATA: 1 byte (encrypted)',
            }),
            ...msgOf(
              'fact-typing',
              'fact-session',
              'fact-newkeys',
              'fact-messages',
              'fact-rides',
              'fact-port',
            )({
              tag: 'OUTPUT',
              from: 'host',
              to: 'laptop',
              proto: 'SSH',
              via: 'TCP',
              kind: 'response',
              time: '3.428s',
              src: HOST,
              dst: LAPTOP,
              size: '—',
              sum: 'Sends the output: notes.txt   reports   site',
              info: 'CHANNEL_DATA: the command’s output',
              st: 'Ran ls',
              done: true,
            }),
          ],
          backing: { traces: ['fact-typing', 'fact-session', 'fact-newkeys', 'term-shell'] },
        },
      ],
      learn: {
        lead: [
          {
            id: 'lead-1',
            text: 'SSH set up an encrypted connection, checked that the server was the one you meant, logged you in with a key, then carried every keystroke to the server.',
            cite: [d('rfc-4251', '1'), d('rfc-4251', '4.1'), d('rfc-4252', '7'), d('rfc-4254', '6.6')],
          },
        ],
        terms: [
          {
            id: 'term-version',
            idea: 'Each side says which SSH version and which software it runs',
            name: 'Version exchange',
            cite: [d('rfc-4253', '4.2')],
          },
          {
            id: 'term-kexinit',
            idea: 'The message where each side lists the methods it can use',
            name: 'Algorithm negotiation (KEXINIT)',
            cite: [d('rfc-4253', '7.1')],
          },
          {
            id: 'term-kex',
            idea: 'How both sides work out the same secret without sending it',
            name: 'Key exchange',
            cite: [d('rfc-4253', '8'), d('rfc-9941', '3'), r('rfc-7748', '6.1')],
          },
          {
            id: 'term-hostkey',
            idea: 'The key a server proves its identity with',
            name: 'Host key',
            cite: [d('rfc-4251', '4.1'), d('rfc-4253', '8')],
          },
          {
            id: 'term-knownhosts',
            idea: 'Your list of servers and their saved host keys',
            name: 'known_hosts',
            cite: [d('rfc-4251', '4.1'), MS_KNOWN, CISCO_KNOWN],
          },
          {
            id: 'term-keypair',
            idea: 'A private key that stays on your computer, and a public half that goes on the server',
            name: 'Key pair',
            cite: [d('rfc-4252', '7'), MS_PRIVATE_HOME, MS_PUBLIC_HALF],
          },
          {
            id: 'term-channel',
            idea: 'One separate conversation inside the connection',
            name: 'Channel',
            cite: [d('rfc-4254', '5')],
          },
          {
            id: 'term-shell',
            idea: 'The program that reads your commands',
            name: 'Shell',
            cite: [d('rfc-4254', '6.5'), MS_SHELL],
          },
        ],
        pattern: {
          id: 'pattern',
          names: ['Version Exchange', 'Negotiation', 'Key Exchange', 'Authentication', 'Channel'],
          note: 'Every SSH login goes this way. Everything after the key exchange is encrypted.',
          cite: [d('rfc-4253', '4.2'), d('rfc-4253', '7.1'), d('rfc-4253', '8'), d('rfc-4252', '1'), d('rfc-4254', '5'), d('rfc-4251', '1'), d('rfc-4253', '7.3')],
        },
        why: [
          {
            id: 'why-1',
            text: 'Before SSH, people used Telnet and rlogin, which were far less safe: Telnet sent everything as plain text.',
            cite: [r('rfc-4251', '4.1'), NIST_IR_BASICS, NIST_SERVER_SECURITY, CLOUDFLARE_TELNET],
          },
          {
            id: 'why-2',
            text: 'SSH does the same job over an encrypted connection, checks that you’ve reached the right server, and lets you log in with a key instead of a password.',
            cite: [d('rfc-4251', '1'), d('rfc-4251', '4.1'), d('rfc-4252', '7')],
          },
          {
            id: 'why-3',
            text: 'Administrators use it as a standard way to log in to and manage remote machines, from servers to routers.',
            cite: [MS_ADMINS, NIST_IR_BASICS, CISCO_INTRO],
          },
        ],
        deep: [
          {
            id: 'deep-1',
            text: 'SSH has three layers: transport (version, key exchange, encryption), user authentication (publickey, password, keyboard-interactive) and connection (channels).',
            cite: [d('rfc-4251', '1'), d('rfc-4253', '4.2'), d('rfc-4252', '7'), d('rfc-4252', '8'), d('rfc-4256', '1'), d('rfc-4254', '5')],
          },
          {
            id: 'deep-2',
            text: 'One connection can also forward ports, either way or as a SOCKS proxy (ssh -D), and copy files (scp, sftp).',
            cite: [d('rfc-4254', '7.2'), MS_SOCKS, OPENBSD_SOCKS, MS_SCP, MS_SFTP, OPENBSD_SFTP, NIST_IR_USES],
          },
          {
            id: 'deep-3',
            text: 'On servers you run, use keys and turn off password logins.',
            cite: [MS_BRUTE_FORCE, MS_NO_PASSWORDS, OPENBSD_PASSWORD, r('rfc-4251', '9.4.5')],
          },
        ],
        facts: [
          { id: 'fact-port', label: 'Port', value: '22', cite: [d('rfc-4253', '4.1'), IANA_PORTS] },
          { id: 'fact-replaced', label: 'Replaced', value: 'Telnet (23), rlogin', cite: [r('rfc-4251', '4.1'), NIST_IR_BASICS, IANA_PORTS] },
          { id: 'fact-logins', label: 'Logins', value: 'public key, password', cite: [d('rfc-4252', '7'), d('rfc-4252', '8')] },
          {
            id: 'fact-also',
            label: 'Also does',
            value: 'SFTP, scp, port forwarding',
            cite: [MS_SFTP, MS_SCP, OPENBSD_SFTP, NIST_IR_USES, d('rfc-4254', '7.2')],
          },
          {
            id: 'fact-defined',
            label: 'Defined in',
            value: 'RFC 4251 to 4254',
            cite: [d('rfc-4251', '1'), d('rfc-4252', '1'), d('rfc-4253', '1'), d('rfc-4254', '1')],
          },
          {
            id: 'fact-tcp',
            label: 'TCP connection',
            value: 'an agreed two-way path for data between two computers, opened by the TCP handshake of three short messages (SYN, SYN-ACK, ACK)',
            cite: [d('rfc-9293', '3.5'), d('rfc-9293', '2.2'), d('rfc-9293', '4')],
          },
          {
            id: 'fact-rides',
            label: 'SSH rides on',
            value: 'TCP; the server listens on port 22',
            cite: [d('rfc-4253', '4.1'), d('rfc-4251', '1')],
          },
          {
            id: 'fact-choice',
            label: 'Choosing methods',
            value: 'each side sends its list of what it can use, best first, as key exchange begins; both then take the first item on the client’s list that the server also has',
            cite: [d('rfc-4253', '7.1'), d('rfc-4253', '4.2')],
          },
          {
            id: 'fact-algorithms',
            label: 'In this example',
            value: 'key exchange sntrup761x25519-sha512 (X25519 with a post-quantum method), host key and login key ssh-ed25519, cipher chacha20-poly1305',
            cite: [d('rfc-9941', '1'), IANA_KEX, d('rfc-8709', '1'), d('rfc-4252', '7'), IANA_HOSTKEY, IANA_CIPHER, CISCO_SHOW_IP_SSH],
          },
          {
            id: 'fact-hostkey',
            label: 'Host key',
            value:
              'the server sends it in its key exchange reply and signs the exchange with it; your laptop checks it against its list of known servers (~/.ssh/known_hosts), and the first time asks you to check the key’s fingerprint; if the key later differs from the saved one, ssh warns you',
            cite: [d('rfc-4253', '8'), d('rfc-4251', '4.1'), d('rfc-4251', '9.3.4'), OPENBSD_WARNS, MS_FINGERPRINT, MS_KNOWN, CISCO_KNOWN],
          },
          {
            id: 'fact-newkeys',
            label: 'Encryption starts',
            value: 'when both sides have sent NEWKEYS, at the end of the key exchange; from then on every message is encrypted and checked with the new keys',
            cite: [d('rfc-4253', '7.3'), d('rfc-4253', '6.3'), d('rfc-4253', '6.4'), d('rfc-4253', '4.2')],
          },
          {
            id: 'fact-keylogin',
            label: 'Key login',
            value:
              'the laptop asks whether its public key is allowed, then sends a signature made with its private key over the session ID, and the server checks it; the server finds the allowed keys in ~/.ssh/authorized_keys, and the private key itself never crosses',
            cite: [d('rfc-4252', '7'), d('rfc-4253', '7.2'), MS_AUTH_KEYS, OPENBSD_AUTH_FILE, MS_PRIVATE_HOME, OPENBSD_AGENT],
          },
          {
            id: 'fact-session',
            label: 'Session',
            value:
              'opened as a channel, which each side knows by a number, here 0 (one connection carries many channels at once); pty-req asks for a terminal (such as 80 by 24), then the shell request starts the shell; output comes back as CHANNEL_DATA',
            cite: [d('rfc-4254', '5'), d('rfc-4254', '6.1'), d('rfc-4254', '6.2'), d('rfc-4254', '6.5'), d('rfc-4254', '6.6')],
          },
          {
            id: 'fact-typing',
            label: 'Typing',
            value:
              'each key goes as you type, as one byte in its own small encrypted packet, and the server’s terminal echoes it back; a watcher can’t read what is typed, but can still see the size and timing of the packets',
            cite: [d('rfc-4253', '5.3'), d('rfc-4254', '8'), d('rfc-4254', '6.2'), r('rfc-4251', '9.3.9'), OPENBSD_OBSCURE, d('rfc-4253', '6.3')],
          },
          {
            id: 'fact-messages',
            label: 'Messages',
            value:
              'KEXINIT; KEX_ECDH_INIT and KEX_ECDH_REPLY, which carry each side’s temporary public key; NEWKEYS; USERAUTH_REQUEST, USERAUTH_PK_OK and USERAUTH_SUCCESS; CHANNEL_OPEN, CHANNEL_OPEN_CONFIRMATION, CHANNEL_REQUEST and CHANNEL_DATA',
            cite: [
              d('rfc-4253', '7.1'),
              d('rfc-4253', '7.3'),
              d('rfc-9941', '3'),
              d('rfc-4252', '7'),
              d('rfc-4252', '5.3'),
              d('rfc-4254', '5.1'),
              d('rfc-4254', '6.2'),
              d('rfc-4254', '6.6'),
            ],
          },
          { id: 'fact-name', label: 'Stands for', value: 'Secure Shell', cite: [d('rfc-4251', '1')] },
          {
            id: 'fact-purpose',
            label: 'Purpose',
            value: 'secure remote login: a command line on another computer, over an encrypted connection that others on the way can’t read or change unnoticed',
            cite: [d('rfc-4251', '1'), d('rfc-4254', '1'), NIST_IR_BASICS],
          },
          {
            id: 'fact-secret',
            label: 'Shared secret',
            value: 'each side combines the other’s public key with its own private one and gets the same secret, which never crosses the network; the keys that encrypt the connection are made from it',
            cite: [d('rfc-4253', '8'), d('rfc-4253', '7.2'), d('rfc-9941', '3'), r('rfc-7748', '6.1')],
          },
          {
            id: 'fact-command',
            label: 'The ssh command',
            value: 'ssh user@host connects and logs you in on the named computer',
            cite: [MS_COMMAND, CISCO_COMMAND, OPENBSD_COMMAND],
          },
          {
            id: 'fact-version',
            label: 'Version line',
            value: 'one line of text that each side sends once the TCP connection is open: SSH-2.0, then the name and version of its software (here OpenSSH_9.9)',
            cite: [d('rfc-4253', '4.2'), CISCO_LOCAL_VERSION, OPENBSD_VERSION_KEYWORD],
          },
        ],
      },
      practice: [
        {
          id: 'host-key-changed',
          prompt: 'You connect to a server you’ve used before, and ssh warns that its host key has changed. What might it mean?',
          options: [
            {
              text: 'Someone could be pretending to be the server, so stop and check.',
              feedback:
                'Right. A changed host key is exactly what an attacker in the middle would look like. Check with whoever runs the server.',
              cite: [r('rfc-4251', '9.3.4'), OPENBSD_WARNS],
            },
            {
              text: 'Your password has expired.',
              feedback: 'Not quite. The host key identifies the server; it has nothing to do with your password.',
              cite: [d('rfc-4251', '4.1'), d('rfc-4252', '8')],
            },
            {
              text: 'Nothing: it changes every time.',
              feedback: 'Not quite. A host key stays the same from one visit to the next, and your laptop compares it each time. A change is worth a warning.',
              cite: [d('rfc-4251', '4.1'), MS_KNOWN],
            },
          ],
          answer: 0,
        },
        {
          id: 'what-crosses',
          prompt: 'With public-key login, what crosses the network?',
          options: [
            {
              text: 'Your private key.',
              feedback: 'Not quite. The private key never leaves your laptop.',
              cite: [d('rfc-4252', '7'), MS_PRIVATE_HOME],
            },
            {
              text: 'A signature made with your private key.',
              feedback: 'Yes. The server checks it with your public key. No secret is sent.',
              cite: [d('rfc-4252', '7'), OPENBSD_AGENT],
            },
            {
              text: 'Your password, encrypted.',
              feedback: 'Not quite. With a key, no password is sent at all.',
              cite: [d('rfc-4252', '7'), d('rfc-4252', '8')],
            },
          ],
          answer: 1,
        },
      ],
    },
  ],
});
