// About's counts, names and figures, from the site's own modules.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { JSDOM } from 'jsdom';

export default async ({ load, scopeIds, root, themed }) => {
  const { tracks, plannedTracks, comingSoonTracks } = await load('/src/content/tracks/index.ts');
  const { comingTracksSentence } = await load('/src/lib/about.ts');
  const { lessonCheckCounts } = await load('/src/lib/checked.ts');
  const { total, checked } = lessonCheckCounts();
  if (total !== checked) throw new Error('About says every lesson has been checked, and one has not.');
  const file = (p) => readFileSync(join(root, 'prototypes/d29', p), 'utf8');
  return { netcss: readFileSync(join(root, 'src/art/scenes/net-map.css'), 'utf8'), css: themed(file('about.css')), js: file('about.js'), lessons: total, track: tracks[0].title, coming: comingTracksSentence([...plannedTracks, ...comingSoonTracks].map((t) => t.title)).replace(/&/g, '&amp;'), laptop: await laptop({ load, scopeIds }) };
};

// The laptop alone, its page drawn: the figure Home ends on (prototypes/d27/home.data.mjs).
async function laptop({ load, scopeIds }) {
  const { drawNetMap } = await load('/src/art/scenes/net-map.ts');
  const map = drawNetMap(['http:web']);
  const svg = new JSDOM(typeof map === 'string' ? map : map.svg).window.document.querySelector('svg');
  svg.querySelector('#nm-url').textContent = 'example.net';
  let part = svg.querySelector('#nm-url');
  while (!part.parentElement.classList.contains('lm-body')) part = part.parentElement;
  const parts = [part];
  while (parts.length < 5) parts.unshift(parts[0].previousElementSibling);
  return `<svg class="lm-svg nm" viewBox="-62 70 90 96" aria-hidden="true">${scopeIds(parts.map((p) => p.outerHTML).join(''), 'mine').replace('>example.net<', '>techconcepts.app<').replace('class="nm-glow"', 'class="nm-glow on"')}</svg>`;
}
