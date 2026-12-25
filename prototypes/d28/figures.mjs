// Every lesson's own drawing, stopped at one telling moment of its Watch: the site's figure, moved there by the site's
// driver, with what it does not show taken out and what the lessons have in common written once.
import { JSDOM } from 'jsdom';

/**
 * By lesson: the Watch step whose end the picture shows, and on the network map one of that step's own messages, which
 * crosses when the lesson comes into view (from > to, > again for a place on the way; a request or a reply).
 */
const SHOT = {
  'what-is-http': [4, 'web>laptop', 'reply'],
  'what-is-https': [6, 'laptop>web', 'request'],
  'what-is-tcp': [5, 'web>laptop', 'reply'],
  'what-is-udp': [2, 'laptop>call', 'request'],
  'what-is-ip': [4, 'router>web', 'request'],
  'what-is-dns': [2, 'resolver>root', 'request'],
  'what-is-dhcp': [5, 'router>laptop', 'reply'],
  'what-is-icmp': [2, 'web>laptop', 'reply'],
  'what-is-smtp': [6, 'out>in', 'request'],
  'what-is-pop3': [4, 'mail>laptop', 'reply'],
  'what-is-imap': [5, 'mail>laptop', 'reply'],
  'what-is-ftp': [4, 'laptop>files', 'request'],
  'what-is-ssh': [6, 'laptop>host', 'request'],
  'what-is-tls': [5, 'web>laptop', 'reply'],
  'osi-model': [10],
  packets: [4, 'web>d>laptop', 'reply'],
  'ip-address': [2],
  'mac-address': [4],
  switch: [3],
  arp: [1, 'laptop>router', 'request'],
  subnetting: [4],
  router: [4, 'isp>web', 'request'],
  dhcp: [4],
  ports: [1, 'laptop>server', 'request'],
  'tcp-udp': [4, 'laptop>voice', 'request'],
  nat: [4, 'web>router', 'reply'],
  firewalls: [2],
  proxies: [3, 'laptop>proxy', 'request'],
  'load-balancers': [2],
  vpn: [3, 'laptop>vpn', 'request'],
};

/** The part of each drawing the page shows, close to its plates: [x, y, w, h]. */
const FRAME = {
  'net-map': [-96, -58, 660, 366], dhcp: [-76, -34, 674, 318], subnet: [-50, -44, 674, 366], firewall: [-103, -36, 658, 322],
  osi: [-14, -44, 507, 352], pool: [-34, -52, 592, 338], switch: [-88, 0, 708, 320],
};

export async function drawFigures(load, slugs) {
  const { window } = new JSDOM('<!doctype html><body></body>', { pretendToBeVisual: true });
  for (const k of ['window', 'document', 'SVGElement', 'SVGSVGElement', 'Element', 'HTMLElement', 'Node', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame']) {
    Object.defineProperty(globalThis, k, { configurable: true, writable: true, value: k === 'window' ? window : window[k] });
  }
  window.matchMedia ??= () => ({ matches: true, addEventListener() {}, removeEventListener() {} });
  const { getLesson } = await load('/src/content/registry.ts');
  const { drawFigure } = await load('/src/art/scenes/index.ts');
  const { drawNetMap } = await load('/src/art/scenes/net-map.ts');
  const { DRIVERS } = await load('/src/scenes/drivers/index.ts');
  const { sceneViewOf } = await load('/src/scenes/driver.ts');
  const { deriveState, positionOf, stepEvents } = await load('/src/engine/timeline.ts');
  const box = window.document.createElement('div');
  window.document.body.append(box);

  let packet = '';
  const out = slugs.map((slug) => {
    const lesson = getLesson(slug), unit = lesson.units[0], id = lesson.figure, [step, way, kind] = SHOT[slug];
    const { svg, data } = id === 'net-map' ? drawNetMap(unit.scene.layers) : drawFigure(id);
    box.innerHTML = svg;
    const root = box.querySelector(`svg[data-figure="${id}"]`);
    const p = positionOf(lesson, 0, 'step', step);
    DRIVERS[id].create(root, JSON.parse(JSON.stringify(data))).show(sceneViewOf(unit, deriveState(lesson, p, stepEvents(lesson, p).length)));
    if (!packet && id === 'net-map') {
      const tag = root.querySelector('#nm-tag-1').cloneNode(true);
      tag.querySelector('[data-lit]').removeAttribute('data-lit');
      tag.querySelectorAll('text,[id]').forEach((el) => (el.tagName === 'text' ? el.remove() : el.removeAttribute('id')));
      packet = tag.innerHTML;
    }
    // Out: what is hidden, the moving tags, the small print of the callouts (addresses, states), and the figure's own pool.
    const GONE = '[data-hidden],[display="none"],[style*="display: none"],[style*="opacity: 0"],[style*="opacity:0"],[opacity="0"],.lm-pool,.lm-orbit,title,desc,.nm-lead,.nm-lead-dot,.osi-lead,.osi-lead-dot,#nm-over,#nm-ring,#nm-trail,.nm-trail-edge,#nm-drop,.nm-tag:not(.nm-park *),[class*="-sub"],[class*="-addr"],[class*="-state"],[class*="-v-"],[class*="-health"],[class*="-net"],[class*="-ignore"],[class*="-half"]';
    for (const el of [...root.querySelectorAll(GONE)]) if (!el.matches('.nm-lead,.nm-lead-dot') || !/Your router/.test(el.parentNode.textContent)) if (id === 'net-map' || !el.closest('[class*="-board"]')) el.remove();
    let ride = null;
    if (way) {
      const { M, O, TZ, routes } = data, stops = way.split('>');
      const pts = stops.slice(1).flatMap((to, i) => routes[`${stops[i]}>${to}`].slice(i ? 1 : 0));
      const at = ([x, y, z]) => [O[0] + M[0] * x + M[1] * y + M[2] * z, O[1] + M[3] * x + M[4] * y + M[5] * z].map((v) => +v.toFixed(1));
      ride = { kind, on: pts.map(at), under: pts.map(([x, y]) => at([x, y, TZ])), o: O };
    }
    return { slug, figure: id, cls: root.getAttribute('class'), frame: FRAME[id], ride, label: root.getAttribute('aria-label'), body: root };
  }).map((f) => { const tree = window.document.importNode(f.body, true); return { ...f, body: tree }; });

  // ---- ids: kept only where something points at them
  for (const f of out) {
    const html = f.body.innerHTML, used = new Set([...html.matchAll(/url\(#([^)"]+)\)|href="#([^"]+)"/g)].map((m) => m[1] ?? m[2]));
    for (const el of f.body.querySelectorAll('[id]')) if (!used.has(el.id)) el.removeAttribute('id');
    for (const el of f.body.querySelectorAll('*')) for (const a of [...el.attributes]) if (['data-part', 'data-base', 'data-layer', 'data-settling', 'data-figure', 'data-seamless'].includes(a.name)) el.removeAttribute(a.name);
  }
  // ---- paths in relative steps: the same shape in two places is then the same text, which packs far smaller
  const near = (n) => { const t = String(n / 10); return t.replace(/^(-?)0\./, '$1.'); };
  const pair = (x, y) => { const b = near(y); return near(x) + (b[0] === '-' ? '' : ' ') + b; };
  const relative = (d) => {
    if (/[^MLZ\d\s.,-]/.test(d)) return d;
    let x = 0, y = 0, sx = 0, sy = 0;
    return d.replace(/([MLZ])([^MLZ]*)/g, (_, c, rest) => {
      if (c === 'Z') { [x, y] = [sx, sy]; return 'z'; }
      const v = (rest.match(/-?\d*\.?\d+/g) ?? []).map((n) => Math.round(n * 10));
      let o = '';
      for (let i = 0; i < v.length; i += 2) {
        const step = pair(v[i] - x, v[i + 1] - y);
        o += (i ? (step[0] === '-' ? '' : ' ') : c === 'M' ? 'm' : 'l') + step;
        [x, y] = [v[i], v[i + 1]];
        if (c === 'M' && !i) [sx, sy] = [x, y];
      }
      return o;
    });
  };
  for (const f of out) for (const el of f.body.querySelectorAll('path')) el.setAttribute('d', relative(el.getAttribute('d')));

  // ---- what two drawings have in common is written once, as a shared part, and used by each
  const LEAST = 200, seen = new Map();
  const count = (el, cls) => { const key = cls + el.outerHTML; if (key.length > LEAST) { seen.set(key, (seen.get(key) ?? 0) + 1); for (const c of el.children) count(c, cls); } };
  for (const f of out) for (const c of f.body.children) count(c, f.cls);
  const parts = new Map(), shared = new Map();
  const share = (el, cls) => {
    const key = cls + el.outerHTML;
    if (key.length <= LEAST || el.tagName === 'defs') return;
    if (seen.get(key) > 1) {
      if (!parts.has(key)) {
        const id = `s${parts.size}`, own = el.cloneNode(true);
        parts.set(key, id);
        for (const c of [...own.children]) share(c, cls);
        shared.set(cls, [...(shared.get(cls) ?? []), [id, own.outerHTML]]);
      }
      const use = window.document.createElementNS('http://www.w3.org/2000/svg', 'use');
      use.setAttribute('href', `#${parts.get(key)}`);
      el.replaceWith(use);
    } else for (const c of [...el.children]) share(c, cls);
  };
  for (const f of out) for (const c of [...f.body.children]) share(c, f.cls);
  // A used part matches CSS on its own, away from its ancestors, so each carries its figure's class.
  const store = [...shared].map(([cls, list]) => `<svg class="${cls} store" width="0" height="0" aria-hidden="true"><defs>${list.map(([id, html]) => `<g id="${id}" class="${cls}">${html}</g>`).join('')}</defs></svg>`).join('\n')
    + out.map((f) => `<svg class="${f.cls} store" width="0" height="0" aria-hidden="true"><defs><g id="f-${f.slug}" class="${f.cls}">${f.body.innerHTML}</g></defs></svg>`).join('\n');
  return { figures: out.map(({ body, ...f }) => f), store, packet };
}
