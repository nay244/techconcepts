// Home's words, counts and scene, taken from the lesson and the tracks. Nothing here is written by hand but which
// sentences of a step's narrative the scene shows (SHOWN), and which of the lesson's lines heads step 4.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { JSDOM } from 'jsdom';
import { PURPOSE, draftedTracks } from './drafts.mjs';

/**
 * By step, where its caption comes from: the narrative or Go deeper, and which sentences (0 is the first). The choice is
 * the direct ones: no analogy (step 3's narrative opens on one, so its caption is Go deeper's plain account).
 */
const SHOWN = [['narrative', 1, 3], ['narrative', 0, 1, 2], ['deep', 0, 1, 2], ['narrative', 0, 2, 4], ['narrative', 0, 2, 4]];
const rich = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\b[A-Z]+-[A-Z]+\b/g, '<span class="whole">$&</span>');
/** Split after . or ? (and a closing quote), before a capital. */
const split = (text) => text.split(/(?<=[.?]”?) (?=[A-Z])/);

export default async function ({ load, scopeIds, root, themed }) {
  const { getLesson } = await load('/src/content/registry.ts');
  const { drawNetMap } = await load('/src/art/scenes/net-map.ts');
  const { SOURCES } = await load('/src/content/sources.ts');
  const { lessonCheckCounts } = await load('/src/lib/checked.ts');
  const unit = getLesson('what-is-http').units[0];

  // ---- the steps, in the lesson's words
  const sent = unit.steps.map((s) => s.events.filter((e) => e.type === 'message'));
  const factOf = (step, label) => unit.steps[step].facts.find((f) => f.label === label).value;
  // What a message says on the map. A lookup asks and answers in words; a handshake message says what it does ("SYN: open a
  // connection"); a web request and its reply are plain text, so they are shown as they are.
  const cap = (t) => t[0].toUpperCase() + t.slice(1);
  const speech = [
    null,
    (e) => ({ words: e.plain, lines: [e.tag] }),
    (e) => ({ words: cap(e.log.info.slice(e.log.info.indexOf(': ') + 2)), lines: [e.tag] }),
    (e) => ({ lines: e.kind === 'request' ? [factOf(3, 'Request line'), `Host: ${factOf(3, 'Host')}`] : [`HTTP/1.1 ${factOf(3, 'Status')}`, `Content-Type: ${factOf(3, 'Content-Type')}`] }),
    (e) => ({ lines: [e.log.info] }),
  ];
  const messages = sent.map((list, i) => list.map((e) => ({ from: e.from, to: e.to, kind: e.kind === 'request' ? 'request' : 'reply', ...speech[i](e) })));
  const sign = '<i class="sign" aria-hidden="true"></i>';
  const who = { laptop: 'Your laptop', resolver: 'The DNS resolver', web: 'The web server' };
  const steps = unit.steps.map((s, i) => {
    const [from, ...which] = SHOWN[i];
    const all = split(from === 'deep' ? s.deep.map((d) => d.text).join(' ') : s.narrative);
    const words = which.map((n) => rich(all[n])).join(' ');
    // The heading is the step's own line; step 4's is only code ("GET /, then 200 OK"), so it takes the lesson's.
    const plain = i === 3 ? (PURPOSE['what-is-http'] ?? unit.purpose) : s.sub;
    const said = messages[i].map((m) => `<li class="is-${m.kind}">${sign}<span><span class="sr">${m.kind === 'request' ? 'Request' : 'Reply'} from ${who[m.from]}: </span>${m.words ? `${rich(m.words)} ` : ''}<span class="name">${m.lines.join('<br>')}</span></span></li>`).join('');
    return `<li class="step" data-step="${i + 1}"><h2 class="t-big">${rich(plain)}</h2><p class="name step__name">${s.title}</p><p class="step__words">${words}</p>${said ? `<ul class="said">${said}</ul>` : ''}</li>`;
  }).join('\n');
  const picks = unit.steps.map((s, i) => `<li><button type="button" class="pick" data-go="${i + 1}" aria-label="Step ${i + 1}: ${s.title}"><i aria-hidden="true">${i + 1}</i><span>${s.title}</span></button></li>`).join('');

  // ---- the map: lesson 1's layer, without the parts this page never shows and without its small printed callouts
  const map = drawNetMap(['http:web']);
  const { document } = new JSDOM(map.svg).window;
  const svg = document.querySelector('svg');
  for (const el of svg.querySelectorAll('[data-hidden],#nm-l-calls,#nm-drop,#nm-discard,#nm-ring,#nm-over,.nm-trail-edge,.lm-pool,[id$="-hold-lock"]')) el.remove();
  for (const el of svg.querySelectorAll('.nm-tag')) if (el.id !== 'nm-tag-1') el.remove();
  svg.querySelector('#nm-url').textContent = 'example.net';
  svg.querySelector('#nm-tag-1').setAttribute('class', 'pkt');
  svg.querySelector('#nm-tag-1 [data-lit]').removeAttribute('data-lit'); // a message takes its own colour, not the lit orange
  // A light under each plate, which comes on when the message gets there.
  const POOLS = { home: [9, 168], internet: [223, 172], resolver: [231, 78], web: [447, 172] };
  const pools = `<defs><radialGradient id="st-pool"><stop offset="0" class="sp" stop-opacity="1"/><stop offset=".5" class="sp" stop-opacity=".5"/><stop offset="1" class="sp" stop-opacity="0"/></radialGradient></defs>${Object.entries(POOLS).map(([id, [x, y]]) => `<ellipse class="st-pool" data-pool="${id}" cx="${x}" cy="${y}" rx="${id === 'resolver' ? 150 : 215}" ry="${id === 'resolver' ? 84 : 118}" fill="url(#st-pool)"/>`).join('')}`;
  svg.insertAdjacentHTML('afterbegin', pools);
  const inner = svg.innerHTML;
  const scene = `<svg class="lm-svg nm" viewBox="-98 -40 640 290" role="img" aria-label="${svg.getAttribute('aria-label')}">${inner}</svg>`;

  // ---- the laptop alone, its page drawn, for the ending: the five parts the figure draws it with
  let part = svg.querySelector('#nm-url');
  while (!part.parentElement.classList.contains('lm-body')) part = part.parentElement;
  const parts = [part];
  while (parts.length < 5) parts.unshift(parts[0].previousElementSibling);
  const laptop = `<svg class="lm-svg nm" viewBox="-62 70 90 96" aria-hidden="true">${scopeIds(parts.map((p) => p.outerHTML).join(''), 'end').replace('>example.net<', '>techconcepts.app<').replace('class="nm-glow"', 'class="nm-glow on"')}</svg>`;

  // ---- the tracks: plain words, then the name
  const [net, deep] = (await draftedTracks(load)).map((t) => t.lessons);
  const row = (e) => `<li><a class="row" href="#" data-href="${e.url}">${e.subtitle}<span class="name">${e.title}</span></a></li>`;
  const FLOW = ['packets', 'mac-address', 'switch', 'router', 'ports', 'firewalls', 'vpn'];
  const flow = FLOW.map((slug) => deep.find((e) => e.slug === slug)).map((e) => `<li><a href="#" data-href="${e.url}"><span>${e.subtitle}</span> <span class="name">${e.title}</span></a></li>`).join('\n');

  // ---- one sentence and where it comes from
  const fact = unit.learn.lead.find((l) => l.id === 'lead-2');
  const source = SOURCES[fact.cite[0].source];
  if (fact.cite.some((c) => c.source !== fact.cite[0].source)) throw new Error('The sentence rests on more than one document; the page draws one.');
  const factLinks = fact.cite.map((c, n) => `<a class="link link--tap" href="${source.anchor.replace('{n}', c.section)}">${n ? 'section' : 'Read section'} ${c.section}</a>`).join(' and ');
  const checks = lessonCheckCounts();
  if (checks.checked !== checks.total) throw new Error('The page says every lesson has been checked, and one has not.');

  const { M, O, TZ, routes } = map.data;
  const pick = (k) => routes[k];
  const engine = { M, O, TZ, routes: Object.fromEntries(['laptop>resolver', 'resolver>laptop', 'laptop>web', 'web>laptop'].map((k) => [k, pick(k)])), messages };
  const file = (path) => readFileSync(join(root, path), 'utf8');
  return {
    netcss: file('src/art/scenes/net-map.css'), css: themed(file('prototypes/d27/home.css')), js: file('prototypes/d27/home.js'),
    steps, picks, scene, laptop,
    questions: ['no', 'one question', 'two questions', 'three questions'][unit.practice.length],
    rows: net.slice(0, 6).map(row).join('\n'), flow, count1: net.length, count2: deep.length,
    fact: fact.text, 'fact-doc': source.short, 'fact-title': source.title, 'fact-links': factLinks,
    engine: JSON.stringify(engine).replace(/</g, '\\u003c'),
  };
}
