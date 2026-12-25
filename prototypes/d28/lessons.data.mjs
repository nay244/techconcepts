// The Lessons page's list, figures and counts, from the tracks (with the draft words of d27/drafts.mjs laid over).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { draftedTracks } from '../d27/drafts.mjs';
import { drawFigures } from './figures.mjs';

/** Each part's light. The web's parts share theirs, in both tracks. */
const LIGHT = {
  'web-page': 'blue', 'getting-there': 'green', 'behind-the-scenes': 'violet', email: 'rose', 'files-remote': 'teal', 'the-seal': 'gold',
  'big-picture': 'teal', 'local-network': 'gold', 'between-networks': 'green', 'across-internet': 'violet', web: 'blue', 'protect-scale': 'rose',
};
/** On a phone each part has one figure: the lesson of it whose drawing reads best small, and the corner of it to show [x, y, w, h]. */
const FACE = {
  'web-page': ['what-is-http', [-84, 58, 215, 142]], 'getting-there': ['what-is-udp', [86, 80, 280, 186]], 'behind-the-scenes': ['what-is-dns', [136, -32, 210, 140]],
  email: ['what-is-imap', [338, 72, 212, 140]], 'files-remote': ['what-is-ftp', [320, 46, 232, 154]], 'the-seal': ['what-is-tls', [320, 46, 232, 154]],
  'big-picture': ['osi-model', [0, -26, 452, 288]], 'local-network': ['switch', [-8, 8, 470, 300]], 'between-networks': ['subnetting', [-2, 4, 450, 286]],
  'across-internet': ['nat', [126, -62, 424, 270]], web: ['what-is-https', [-84, 58, 215, 142]], 'protect-scale': ['firewalls', [0, -14, 450, 286]],
};
/** What the page says of a track, under its name. */
const FOR = {
  'how-the-internet-works': 'Start here if IT is new to you. It goes from opening a web page to email, remote login and encryption.',
  networking: 'Once you know the basics. How devices find each other, how packets cross networks, and what protects them.',
};
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

export default async function ({ load, root, themed }) {
  const tracks = await draftedTracks(load);
  const { getLesson } = await load('/src/content/registry.ts');
  const { plannedTracks, comingSoonTracks } = await load('/src/content/tracks/index.ts');
  const { lessonCheckCounts } = await load('/src/lib/checked.ts');
  const checks = lessonCheckCounts();
  if (checks.checked !== checks.total) throw new Error('The page says every lesson has been checked, and one has not.');
  const slugs = [...new Set(tracks.flatMap((t) => t.lessons.map((l) => l.slug)))];
  const art = await drawFigures(load, slugs);
  const by = Object.fromEntries(art.figures.map((f) => [f.slug, f]));

  const lamp = (n) => `<i class="lamp-n" aria-hidden="true"><b>${n}</b><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 12.5l4.3 4.3L18.5 8"/></svg></i>`;
  const row = (e) => `<li><a class="les" href="#" data-href="${e.url}" data-slug="${e.slug}">${lamp(e.number)}<span class="les__say">${esc(e.subtitle)}</span><span class="les__name"><span class="name">${esc(e.title)}</span><span class="les__at" hidden></span></span></a></li>`;
  const face = (id) => {
    const [slug, box] = FACE[id], f = by[slug];
    return `<svg class="${f.cls} face" viewBox="${box.join(' ')}" aria-hidden="true"><use href="#f-${slug}"/></svg>`;
  };
  const part = (p) => `<section class="part" data-light="${LIGHT[p.id]}" aria-labelledby="p-${p.id}">
  <div class="part__head"><h3 id="p-${p.id}">${esc(p.title)}</h3><div class="part__fig" aria-hidden="true"><i class="pool"></i>${face(p.id)}</div></div>
  <ol start="${p.lessons[0].number}">${p.lessons.map(row).join('\n')}</ol>
</section>`;
  const shared = tracks[1].lessons.filter((l) => tracks[0].lessons.some((x) => x.slug === l.slug)).map((l) => l.title);
  const list = (names) => `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
  const track = (t, i) => `<section class="track" id="${t.id}" aria-labelledby="t-${t.id}">
  <div class="track__head"><h2 class="t-big" id="t-${t.id}">${esc(t.title)}</h2><p>${FOR[t.id]}${i ? ` ${list(shared.map(esc))} are in both tracks. Finish one and it counts in both.` : ''}</p></div>
${t.parts.map(part).join('\n')}
</section>`;
  // The two tracks, side by side. The bar is drawn only once something is done.
  const jump = (t) => `<a class="jump" href="#${t.id}" data-track="${t.id}"><span class="jump__name">${esc(t.title)}</span><span class="jump__sum">${plural(t.lessons.length, 'lesson')}</span><i class="jump__bar" hidden aria-hidden="true"></i></a>`;
  const file = (path) => readFileSync(join(root, path), 'utf8');
  const css = ['net-map', 'dhcp', 'firewall', 'osi', 'pool', 'subnet', 'switch'].map((f) => file(`src/art/scenes/${f}.css`)).join('\n');
  const first = by[tracks[0].lessons[0].slug];
  const know = Object.fromEntries(slugs.map((slug) => {
    const u = getLesson(slug).units[0], f = by[slug], e = tracks.flatMap((t) => t.lessons).find((l) => l.slug === slug);
    return [slug, { full: u.fullName, name: e.title, steps: u.steps.length, cls: f.cls, frame: f.frame, ride: f.ride }];
  }));
  return {
    figcss: css.replace(/\/\*[^]*?\*\//g, ''), css: themed(file('prototypes/d27/lessons.css')), js: file('prototypes/d28/lessons.js'),
    total: slugs.length, count1: tracks[0].lessons.length, count2: tracks[1].lessons.length,
    jumps: tracks.map(jump).join(''), tracks: tracks.map(track).join('\n'), store: art.store,
    start: tracks[0].lessons[0].url,
    'first-fig': `<svg class="${first.cls} show" viewBox="${first.frame.join(' ')}"><use href="#f-${first.slug}"/></svg>`,
    'first-full': know[first.slug].full, 'first-name': know[first.slug].name,
    planned: esc(plannedTracks[0].title), 'planned-blurb': esc(plannedTracks[0].blurb), later: list(comingSoonTracks.map((t) => esc(t.title))),
    know: JSON.stringify({ lessons: know, packet: art.packet, tracks: tracks.map((t) => ({ id: t.id, title: t.title, lessons: t.lessons.map((l) => ({ slug: l.slug, url: l.url, say: l.subtitle })) })) }).replace(/</g, '\\u003c'),
  };
}
