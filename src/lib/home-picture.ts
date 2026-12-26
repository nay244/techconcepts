// What Home's scene and pictures are drawn from, worked out when the page is built: lesson 1's network map cut to what the
// scene shows, the names over it, the last laptop and the two track covers. Nothing here runs in the browser. The motion is
// src/scripts/home-picture.ts and the markup and styles are src/components/HomePicture.astro, so a new picture replaces
// these three and leaves the page's words and controls alone.
import { cropViewBox } from '../art/ids';
import { coverStill } from '../art/figures/covers';
import { drawNetMap, laptopWithPage, type NetMapData } from '../art/scenes/net-map';
import type { getLesson } from '../content/registry';
import { TRACK_COVERS } from './tracks-page';

type Unit = NonNullable<ReturnType<typeof getLesson>>['units'][number];

const escape = (text: string): string => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Removes each element (with everything inside it) whose start tag `gone` picks. */
export function removeElements(svg: string, gone: (attrs: string) => boolean): string {
  const tag = /<(\/?)[a-zA-Z][\w:-]*((?:[^<>"]|"[^"]*")*?)(\/?)>/g;
  let out = '';
  let kept = 0;
  let depth = 0; // how deep inside a removed element
  let m: RegExpExecArray | null;
  while ((m = tag.exec(svg)) !== null) {
    const [whole, closing, attrs, selfClosing] = m as unknown as [string, string, string, string];
    if (depth === 0) {
      if (closing || !gone(attrs)) continue;
      out += svg.slice(kept, m.index);
      if (selfClosing) kept = m.index + whole.length;
      else depth = 1;
    } else if (closing) {
      if (--depth === 0) kept = m.index + whole.length;
    } else if (!selfClosing) depth++;
  }
  return out + svg.slice(kept);
}

const attr = (attrs: string, name: string): string => new RegExp(`(?:^|\\s)${name}="([^"]*)"`).exec(attrs)?.[1] ?? '';

/** The parts of the map this page never shows, and its small printed callouts, whose words stand over the map instead. */
const GONE_IDS = new Set(['nm-l-calls', 'nm-drop', 'nm-discard', 'nm-ring', 'nm-over']);
const hiddenOnHome = (attrs: string): boolean => {
  const classes = attr(attrs, 'class').split(' ');
  const id = attr(attrs, 'id');
  return (
    /(?:^|\s)data-hidden(?:=|\s|$)/.test(attrs) ||
    GONE_IDS.has(id) ||
    id.endsWith('-hold-lock') ||
    classes.includes('nm-trail-edge') ||
    classes.includes('lm-pool') ||
    (classes.includes('nm-tag') && id !== 'nm-tag-1')
  );
};

/** A callout's words, by the name it is drawn with: the name, and its second line. */
function callout(svg: string, name: string): { name: string; sub: string } {
  const found = [...svg.matchAll(/<g class="nm-call">([\s\S]*?)<\/g>/g)]
    .map((g) => [...g[1]!.matchAll(/<text class="(nm-[a-z]+)"[^>]*>([^<]*)<\/text>/g)].map((t) => ({ cls: t[1]!, text: t[2]! })))
    .find((texts) => texts[0]?.text === name);
  if (found === undefined) throw new Error(`The network map has no "${name}" callout for Home's scene.`);
  return { name, sub: found.find((t) => t.cls === 'nm-sub')?.text ?? '' };
}

/** A light under each plate, which comes on when the message gets there. */
const POOLS: Record<string, [number, number]> = { home: [9, 168], internet: [223, 172], resolver: [231, 78], web: [447, 172] };
const pools = (): string =>
  '<defs><radialGradient id="st-pool"><stop offset="0" class="sp" stop-opacity="1"/><stop offset=".5" class="sp" stop-opacity=".5"/><stop offset="1" class="sp" stop-opacity="0"/></radialGradient></defs>' +
  Object.entries(POOLS)
    .map(([id, [x, y]]) => `<ellipse class="st-pool" data-pool="${id}" cx="${x}" cy="${y}" rx="${id === 'resolver' ? 150 : 215}" ry="${id === 'resolver' ? 84 : 118}" fill="url(#st-pool)"/>`)
    .join('');

/** Lesson 1's map as the scene draws it: the web server's layer alone, the message's tag in the message's own colour. */
export function sceneSvg(drawn: string, url: string): string {
  const label = /aria-label="([^"]*)"/.exec(drawn)?.[1];
  const slot = /(<text\b[^>]*\sid="nm-url"[^>]*>)(<\/text>)/;
  if (label === undefined || !slot.test(drawn)) throw new Error("The network map is not drawn as Home's scene reads it.");
  const inner = removeElements(drawn, hiddenOnHome)
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '')
    .replace(slot, (_all, open: string, close: string) => `${open}${escape(url)}${close}`)
    // The tag takes the message's colour, not the lit orange.
    .replace(/<g class="nm-tag" id="nm-tag-1"([^>]*)>\s*<g class="iso-solid" data-lit="">/, '<g class="pkt" id="nm-tag-1"$1><g class="iso-solid">');
  return `<svg class="lm-svg nm" viewBox="-98 -40 640 290" role="img" aria-label="${label}">${pools()}${inner}</svg>`;
}


/** The routes the scene's messages ride. */
const ROUTES = ['laptop>resolver', 'resolver>laptop', 'laptop>web', 'web>laptop'];

export function homePicture(unit: Unit, lesson: string) {
  const figure = drawNetMap(unit.scene.layers);
  const { M, O, TZ, routes } = figure.data as NetMapData;
  const web = unit.scene.parties.find((p) => p.place === 'web');
  if (web?.addr === undefined) throw new Error(`Home's scene labels the web server with its address, and ${lesson} gives none.`);
  return {
    scene: sceneSvg(figure.svg, unit.scene.labels.url ?? ''),
    places: [
      { at: 'laptop', ...callout(figure.svg, 'Your laptop') },
      { at: 'resolver', ...callout(figure.svg, 'DNS resolver') },
      { at: 'internet', ...callout(figure.svg, 'The internet') },
      { at: 'web', ...callout(figure.svg, 'Web server'), addr: web.addr },
    ],
    laptop: laptopWithPage('end'),
    geometry: { M, O, TZ, routes: Object.fromEntries(ROUTES.map((k) => [k, routes[k]!])) },
  };
}

/** A track's cover, cropped close to its plate. */
export function cover(trackId: string, tag: string): string {
  const id = TRACK_COVERS[trackId];
  if (id === undefined) throw new Error(`The ${trackId} track has no cover for Home.`);
  return cropViewBox(coverStill(id, tag), '96 62 410 290');
}

