// The Glossary's words, from the site's own module: nothing is retyped here.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const AND = new Intl.ListFormat('en', { type: 'conjunction' });

export default async ({ load, root, themed }) => {
  const { siteGlossary } = await load('/src/lib/glossary-site.ts');
  const { stampLine } = await load('/src/lib/glossary.ts');
  const { letters, keys, stamp } = siteGlossary();

  const foot = (d) => `<div class="def__foot"><details class="src"><summary>${d.sources.length} ${d.sources.length === 1 ? 'source' : 'sources'}</summary><p>${d.sources.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener" title="${esc(s.places)}" aria-label="${esc(`${s.short}: ${s.places} (opens in a new tab)`)}">${esc(s.short)}</a>`).join(' ')}</p></details>${d.tracks.length ? `<p class="def__in">Described in ${esc(AND.format(d.tracks))}</p>` : ''}</div>`;

  const entry = (i) => {
    const longest = Math.max(...i.name.split(/[\s]/).map((w) => w.length));
    const names = [...i.name.split(/\s/)].length;
    return `<h3 class="w" id="${i.id}"><a href="#${i.id}">${esc(i.name)}</a></h3>
<div class="def${i.definitions.length > 1 ? ' def--two' : ''}" id="def-${i.id}" style="--len:${Math.max(longest, names > 1 ? 6 : 4)}">
<p class="def__name">${esc(i.name)}</p>${i.also.length ? `\n<p class="def__also"><span>Also called</span> ${i.also.map((a) => `<b class="name">${esc(a)}</b>`).join(', ')}</p>` : ''}
${i.definitions.map((d) => `<div class="def__one">${d.label ? `<p class="def__sense">${esc(d.label)}</p>` : ''}<p class="def__text">${esc(d.text)}</p>${foot(d)}</div>`).join('\n')}
</div>`;
  };
  const pointer = (i) => `<p class="w w--see" id="${i.id}"><a href="#${i.entryId}">${esc(i.name)}<span class="see">, see ${esc(i.entryTerm)}</span></a></p>`;

  const file = (p) => readFileSync(join(root, 'prototypes/d29', p), 'utf8');
  return {
    css: themed(file('glossary.css')), js: file('glossary.js'),
    count: letters.flatMap((l) => l.items).filter((i) => i.kind !== 'pointer').length,
    stamp: stampLine(stamp),
    letters: keys.filter((k) => k.live).map((k) => `<a href="#${k.id}">${k.letter}</a>`).join(''),
    index: letters.map((l) => `<section class="let" id="${l.id}" aria-labelledby="${l.id}-h"><h2 id="${l.id}-h">${l.letter}</h2>\n<div class="ws">\n${l.items.map((i) => (i.kind === 'pointer' ? pointer(i) : entry(i))).join('\n')}\n</div></section>`).join('\n'),
  };
};
