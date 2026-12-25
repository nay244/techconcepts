// DRAFT WORDS. From the lesson-text audit: not fact-checked, and not yet approved by the owner.
// The build lays them over the site's content, on every page that lists lessons. When the content itself has the new
// words, empty both maps.

/** A lesson's plain purpose line, by its slug. */
export const PURPOSE = {
  'what-is-http': 'Requesting web pages',
  'what-is-https': 'Encrypted web pages',
  'what-is-tcp': 'Reliable, in-order delivery',
  'what-is-dns': 'Turning names into IP addresses',
  'what-is-dhcp': 'Getting an IP address automatically',
  'what-is-icmp': 'Network tests and error messages',
  'what-is-ssh': 'Encrypted remote login',
  'what-is-tls': 'Encryption and proof of identity',
  vpn: 'An encrypted tunnel to a VPN server',
  firewalls: 'Deciding which connections get in',
  proxies: 'A server that makes requests for you',
};
/** A part's name, by its id in the track file. */
export const PART = {
  'getting-there': 'Moving the data',
  'behind-the-scenes': 'Names, addresses and errors',
  'the-seal': 'Encryption',
};

/** The tracks with their parts and ready lessons, the drafts laid over: [{ id, title, parts: [{ id, title, lessons: [entry] }], lessons: [entry] }]. */
export async function draftedTracks(load) {
  const { tracks } = await load('/src/content/tracks/index.ts');
  const { getEntries } = await load('/src/content/registry.ts');
  const used = new Set();
  const say = (map, key, was) => { if (key in map) used.add(key); return map[key] ?? was; };
  const out = tracks.map((track) => {
    const entries = getEntries(track.id).filter((e) => e.available).map((e) => ({ ...e, subtitle: say(PURPOSE, e.slug, e.subtitle) }));
    const parts = track.parts.map((p) => ({ id: p.id, title: say(PART, p.id, p.title), lessons: entries.filter((e) => p.lessons.some((l) => l.slug === e.slug)) }));
    return { id: track.id, title: track.title, parts, lessons: entries };
  });
  for (const key of [...Object.keys(PURPOSE), ...Object.keys(PART)]) if (!used.has(key)) throw new Error(`drafts.mjs names "${key}", which no track lists.`);
  return out;
}
