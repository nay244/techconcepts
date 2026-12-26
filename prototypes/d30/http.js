(() => {
'use strict';
const q = new URLSearchParams(location.search), root = document.documentElement;
const $ = (id) => document.getElementById(id);
const bare = 'bare' in root.dataset, onlyStill = 'still' in root.dataset;
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// ---------------------------------------------------------------- words (src/content/lessons/what-is-http.ts)
const STEPS = [
  { title: 'Client Request', sub: 'You type http://example.net and press Enter',
    line: 'Nothing on the network yet. The browser is still getting ready.',
    said: ['The browser reads http://example.net to find three things.', 'Which protocol to use: http.', 'Which site: example.net.', 'Which page: /, sent when the URL has no path.'] },
  { title: 'DNS Resolution', sub: 'Find the IP address of example.net',
    line: 'The laptop asks its DNS resolver, which turns names into IP addresses, for the address of example.net.',
    said: ['Laptop to DNS resolver, 192.0.2.53: Asks for the IP address of example.net.', 'DNS resolver to laptop: Answers that example.net is at 203.0.113.80.'] },
  { title: 'TCP Connection', sub: 'Open a connection to the server',
    line: 'Once the connection is open, the browser can send its request, and later requests can use the same connection.',
    said: ['The laptop connects to port 80, the standard port for plain HTTP, at 203.0.113.80.', 'SYN, laptop to web server: Asks to open a connection.', 'SYN-ACK, web server to laptop: Accepts the connection.', 'ACK, laptop to web server: Confirms. The connection is open.'] },
  { title: 'HTTP Exchange', sub: 'Request the page and receive it',
    line: 'The page itself follows, written in HTML, the text that describes the page.',
    said: ['Browser to web server: GET / HTTP/1.1, Host: example.net. Requests the page at /.', 'Web server to browser: 200 OK, Content-Type: text/html. Answers 200 OK and sends the page as HTML.', 'The browser has this text: <link rel="stylesheet" href="/style.css"> <img src="/logo.png"> <h1>example.net</h1> <p>HTML is the text that describes the page.</p>'] },
  { title: 'Render Page', sub: 'Get the other files and draw the page',
    line: 'It fetches each with its own GET, here over the same connection. The page is drawn once the stylesheet arrives.',
    said: ['GET /style.css, browser to web server: Requests the stylesheet, /style.css.', '200 OK, web server to browser: Answers 200 OK and sends the stylesheet. The page is drawn.', 'GET /logo.png, browser to web server: Requests the logo, /logo.png.', '200 OK, web server to browser: Answers 200 OK and sends the logo.', 'The page is drawn with its logo, the heading example.net and the words “HTML is the text that describes the page.”'] },
];
const HTML = ['<link rel="stylesheet"', '  href="/style.css">', '<img src="/logo.png">', '<h1>example.net</h1>', '<p>HTML is the text that', 'describes the page.</p>'];
// The logo of the example site: two leaning bars, its own shape and colour.
const LOGO = '<svg viewBox="0 0 132 104" aria-hidden="true"><path fill="var(--page-deep)" d="M0 0h132v104H0z"/><path fill="var(--page)" d="M44 20h22L48 84H26zM84 20h22L88 84H66z"/></svg>';

// ---------------------------------------------------------------- geometry
const A = 0.632;           // one Mono character, in ems
const K = 0.12;            // how far everything leans
const LEAN = -Math.atan(K) * 180 / Math.PI;
const n = (c) => c * A * 100;                                  // c characters, in a slab's own units (its type is 100 high)
const slab = (from, to, y = -22, h = 144) => ({ x: from + K * h / 2, y, w: to - from, h });

// ---------------------------------------------------------------- parts: [id, kind, class, content, size, parent]
// Order is depth. b: a flat shape. t: words. g: a slab and all that lies on it.
const PARTS = [
  ['maybe', 'b', 'line'], ['s1', 'b', 'line'], ['s2', 'b', 'line'], ['s3', 'b', 'line'], ['full', 'b', 'line'],
  ['l1', 't', 'n on-line', 'the page', 21], ['l2', 't', 'n on-line', 'the stylesheet', 21], ['l3', 't', 'n on-line', 'the logo', 21],
  ['here', 'b', 'here'],
  ['pay', 'b', 'drawn'], ['pay.t', 't', 'n on-page', 'the stylesheet', 21],
  ['c1', 't', 'n', '', 24], ['c2', 't', 'n', '', 24], ['c3', 't', 'n', '', 24], ['c4', 't', 'n', 'Requests the page at /.', 24],
  ['sheet', 'g', ''], ['sheet.b', 'b', 'paper', '', 0, 'sheet'], ...HTML.map((h, i) => [`h${i}`, 't', 'r on-paper', h, 22, 'sheet']),
  ['flood', 'b', 'drawn'], ['place', 'd', 'place'],
  ['ph', 't', 'h on-page', 'example.net', 62], ['pp', 't', 'n on-page', '', 30],
  ['ghost', 'g', ''], ['ghost.b', 'b', 'ghost', '', 0, 'ghost'], ['ghost.t', 't', 'm', 'example.net', 100, 'ghost'], ['ghost.a', 'd', 'arr ink', '', 0, 'ghost'],
  ...[['syn', 'SYN', 0], ['sa', 'SYN-ACK', 1], ['ack', 'ACK', 0]].flatMap(([id, t, back]) => [[id, 'g', ''], [`${id}.b`, 'b', 'msg', '', 0, id], [`${id}.t`, 't', 'm on-msg', t, 100, id], [`${id}.a`, 'd', back ? 'arr back' : 'arr', '', 0, id]]),
  ...['r1', 'r2', 'r3'].flatMap((id) => [[id, 'g', ''], ...(id === 'r1' ? [['r1.p', 'b', 'paper', '', 0, id], ['r1.c', 't', 'r on-paper', 'Content-Type: text/html', 33, id]] : []), [`${id}.b`, 'b', 'msg', '', 0, id], [`${id}.t`, 't', 'm on-msg', '200 OK', 100, id], [`${id}.a`, 'd', 'arr back', '', 0, id]]),
  ['logo', 'd', 'logo', LOGO],
  ['res', 'b', 'other'], ['res.n', 't', 'n on-other', 'DNS resolver', 26], ['res.i', 't', 'm on-other', '192.0.2.53', 22], ['c5', 't', 'n on-other', '', 22],
  ['srv', 'b', 'there'], ['srv.n', 't', 'n on-there', 'Web server', 24], ['c6', 't', 'n on-there', '', 22], ['c7', 't', 'n on-there', 'Answers 200 OK\nand sends the\npage as HTML.', 22],
  ['name', 't', 'n quiet', 'Your browser', 19], ['bar', 'd', 'bar small'], ['big', 'd', 'bar large'],
  ['typed', 'g', ''], ...[...'http://example.net'].map((c, i) => [`k${i}`, 't', 'm', c, 100, 'typed']), ['caret', 'b', 'caret', '', 0, 'typed'],
  ['sep', 't', 'm quiet', '://', 100],
  ...[['ch', 'http', 'line', 'on-line'], ['cs', 'example.net', 'there', 'on-there'], ['cp', '/', 'msg', 'on-msg']].flatMap(([id, t, b, c]) => [[id, 'g', ''], [`${id}.b`, 'b', b, '', 0, id], [`${id}.t`, 't', `m ${c}`, t, 100, id]]),
  ['port', 'g', ''], ['port.b', 'b', 'line', '', 0, 'port'], ['port.t', 'roll', 'm on-line', ['http   ', 'port 80'], 100, 'port'],
  ['q1', 't', 'n', '', 40], ['q2', 't', 'n', '', 40], ['q3', 't', 'n', 'which page', 40], ['q4', 't', 'n', '', 26],
  ['req', 'g', ''], ['req.p', 'b', 'paper', '', 0, 'req'], ['req.h', 't', 'r on-paper', 'Host: example.net', 48, 'req'], ['req.b', 'b', 'msg', '', 0, 'req'], ['req.g', 't', 'm on-msg', 'GET', 100, 'req'], ['req.t', 't', 'm on-msg', '/', 100, 'req'], ['req.v', 't', 'r on-msg', 'HTTP/1.1', 40, 'req'], ['req.a', 'd', 'arr', '', 0, 'req'],
  ...[['css', '/style.css'], ['png', '/logo.png']].flatMap(([id, t]) => [[id, 'g', ''], [`${id}.b`, 'b', 'msg', '', 0, id], [`${id}.g`, 't', 'm on-msg', 'GET', 100, id], [`${id}.t`, 't', 'm on-msg', t, 100, id], [`${id}.a`, 'd', 'arr', '', 0, id]]),
  ['site', 'g', ''], ['site.b', 'b', 'there', '', 0, 'site'], ['site.t', 'roll', 'm on-there', ['example.net ', '203.0.113.80'], 100, 'site'], ['site.a', 'd', 'arr back there-arr', '', 0, 'site'],
];

// ---------------------------------------------------------------- where everything stands
// poses[part][name]. Numbers are 900ths (phone: 360ths) of the picture's width; inside a slab, 100ths of its type size.
function layout(tall) {
  const P = {}, W = {};     // poses, words that break differently
  const put = (id, name, pose) => { (P[id] ??= {})[name] = pose; };
  const E = (y) => 436 - K * y, V = (y) => 736 - K * y, R = (y) => 716 - K * y;   // edges: browser, server, resolver
  const T = (wide, phone) => (tall ? phone : wide);
  const pad = 22, aw = T(44, 62), ah = T(62, 44);

  // a slab with c characters and an arrow after it (requests) or before it (replies)
  const go = (c) => ({ b: slab(-pad, n(c) + pad + aw + pad), a: { x: n(c) + pad, y: (100 - ah) / 2 }, l: -pad, r: n(c) + 2 * pad + aw });
  const come = (c) => ({ b: slab(-2 * pad - aw, n(c) + pad), a: { x: -pad - aw, y: (100 - ah) / 2 }, l: -2 * pad - aw, r: n(c) + pad });
  const at = (f, x, mid) => ({ x, y: mid - f / 2, s: f / 100 });                 // type f high, its middle on mid
  const left = (m, f, edge, mid) => at(f, edge - m.l * f / 100, mid);
  const right = (m, f, edge, mid) => at(f, edge - m.r * f / 100, mid);

  // the address, small, in the browser's bar
  const f0 = T(29, 24.5), x0 = T(36, 17), mid0 = T(68, 54);
  const em = { http: 0, sep: 4 * A + .26, site: 7 * A + .52, path: 18 * A + .98 };
  const chip = (k) => at(f0, x0 + em[k] * f0, mid0);
  put('ch', 'in', chip('http')); put('sep', 'in', chip('sep')); put('cs', 'in', chip('site')); put('cp', 'in', chip('path'));
  put('ch.b', 'in', slab(-14, n(4) + 14, -16, 132)); put('cs.b', 'in', slab(-14, n(11) + 14, -16, 132)); put('cp.b', 'in', slab(-14, n(1) + 14, -16, 132));
  put('bar', 'in', { x: T(20, 6), y: mid0 - T(27, 23) }); put('name', 'in', { x: x0, y: T(11, 9) });
  W.bar = [T(400, 348), T(54, 46)]; W.name = T(19, 15);

  // the address as typed, large
  const f1 = T(65, 27), x1 = (T(900, 360) - (19 * A + .3) * f1) / 2, mid1 = T(306, 240);
  put('typed', 'in', at(f1, x1, mid1));
  for (let i = 0; i < 18; i++) put(`k${i}`, 'in', { x: n(i), y: 0 });
  put('caret', 'in', { x: n(18) + 6, y: 4, w: 7, h: 92 }); put('caret', 'start', { x: 6, y: 4, w: 7, h: 92 });
  put('big', 'in', { x: T(24, 5), y: mid1 - T(66, 30) }); W.big = [T(852, 350), T(132, 60)];
  put('port', 'typed', at(f1, x1, mid1)); put('site', 'typed', at(f1, x1 + 7 * A * f1, mid1)); put('req', 'typed', at(f1, x1 + (14 * A + .3) * f1, mid1));

  // the address come apart: three slabs
  const f2 = T(95, 47), x2 = T(56, 17), rows = T([150, 312, 474], [116, 248, 418]);
  put('port', 'apart', at(f2, x2, rows[0])); put('site', 'apart', at(f2, x2, rows[1])); put('req', 'apart', at(f2, x2 - 4 * A * f2, rows[2]));
  const cap = (c) => x2 + c * A * f2 + pad * f2 / 100 + T(30, 14);
  W.q1 = ['which protocol\nto use', T(40, 25)]; W.q2 = [T('which\nsite', 'which site'), T(40, 25)]; W.q3 = ['which page', T(40, 25)]; W.q4 = [T('sent when the URL has no path', 'sent when the URL\nhas no path'), T(27, 19)];
  put('q1', 'in', { x: cap(4), y: rows[0] - T(47, 29) }); put('q2', 'in', T({ x: cap(11), y: rows[1] - 47 }, { x: 17, y: rows[1] + 42 }));
  put('q3', 'in', { x: cap(1), y: rows[2] - T(46, 34) }); put('q4', 'in', { x: cap(1), y: rows[2] + T(8, -1) });

  put('port.b', 'http', slab(-pad, n(4) + pad)); put('port.b', 'port', slab(-pad, n(7) + pad));
  put('site.b', 'name', slab(-pad, n(11) + pad)); put('site.b', 'ip', slab(-pad, n(12) + pad)); put('site.b', 'answer', come(12).b);
  put('site.a', 'in', come(12).a);
  put('req.b', 'path', slab(n(4) - pad, n(5) + pad)); put('req.t', 'in', { x: n(4), y: 0 }); put('req.g', 'in', { x: 0, y: 0 }); put('req.g', 'from', { x: 90, y: 0 });

  // back into the bar
  put('port', 'bar', chip('http')); put('site', 'bar', chip('site')); put('req', 'bar', { ...chip('path'), x: chip('path').x - 4 * A * f0 });

  // the browser and what is beyond it
  put('here', 'all', T({ x: -300, y: 0, w: 1300, h: 600 }, { x: -100, y: 0, w: 560, h: 600 }));
  put('here', 'side', T({ x: 436 - 1300 }, { y: 94 - 600 })); put('here', 'page', T({ x: 436 - 1300 }, { y: 250 - 600 }));

  // DNS
  put('res', 'off', T({ x: 990, y: 0, w: 300, h: 600 }, { x: -100, y: 610, w: 560, h: 200 })); put('res', 'in', T({ x: 716 }, { y: 436 }));
  put('res.n', 'in', T({ x: 738, y: 30 }, { x: 17, y: 453 })); put('res.i', 'in', T({ x: 738, y: 66 }, { x: 17, y: 485 })); W['res.n'] = [null, T(26, 24)]; W['res.i'] = [null, T(22, 21)];
  const ask = go(11), f3 = T(56, 40);
  put('ghost.b', 'in', { ...ask.b, o: .16 }); put('ghost.a', 'in', ask.a);
  const asked = tall ? at(f3, 22, 136) : right(ask, f3, R(210) + 4, 210);
  put('ghost', 'in', asked); put('site', 'ask', asked); put('site', 'dock', tall ? at(f3, 22, 408) : asked);
  put('site', 'answer', tall ? right(come(12), 38, 350, 292) : at(70, 92, 420));
  W.c1 = [T('Asks for the IP\naddress of\nexample.net.', 'Asks for the IP address of example.net.'), T(24, 18)]; put('c1', 'in', T({ x: 36, y: 167 }, { x: 17, y: 174 }));
  W.c5 = [T('Answers that\nexample.net is at\n203.0.113.80.', 'Answers that example.net is at\n203.0.113.80.'), T(22, 18)]; put('c5', 'in', T({ x: 690, y: 381 }, { x: 17, y: 328 }));

  // the server: the slab with its number, and the ground that opens under it
  put('site', 'server', T(at(46, 542, 50), at(40, 17, 501))); put('site.b', 'server', T(slab(-30, 830, -110, 224), slab(-60, 900, 12, 118)));
  put('srv', 'off', T({ x: 736, y: 0, w: 300, h: 40 }, { x: -100, y: 540, w: 560, h: 200 })); put('srv', 'in', T({ h: 600 }, { y: 440 }));
  put('srv.n', 'in', T({ x: 744, y: 108 }, { x: 17, y: 449 })); W['srv.n'] = [null, T(24, 21)];

  // the connection
  const top = 156, band = 128, c = [0, 1, 2].map((i) => top + band * (i + .5));
  put('port', 'mid', T(at(84, 262, 330), at(56, 58, 250))); put('port', 'mouth', T(at(30, 742, c[0]), at(23, 238, 465)));
  put('port.b', 'mouth', T(slab(-170, n(7) + 30, -80, 260), slab(-34, n(7) + 40, -58, 188)));
  put('maybe', 'in', T({ x: E(top) - 20, y: top, w: 340, h: band * 3 }, { x: 12, y: 88, w: 336, h: 360 })); put('full', 'in', P.maybe.in);
  for (let i = 0; i < 3; i++) {
    const y = top + band * i, fwd = i !== 1;
    const on = T({ x: E(y) - 20, y: y + (i ? 3 : 0), w: 340, h: band - (i ? 3 : 0) }, { x: 12 + 112 * i + (i ? 1.5 : 0), y: 88, w: 112 - (i ? 1.5 : 0), h: 360 });
    put(`s${i + 1}`, 'on', on); put(`s${i + 1}`, 'off', T(fwd ? { ...on, w: 0.01 } : { ...on, x: on.x + 340, w: 0.01 }, fwd ? { ...on, h: 0.01 } : { ...on, y: 448, h: 0.01 }));
  }
  for (const [id, len, i] of [['syn', 3, 0], ['sa', 7, 1], ['ack', 3, 2]]) {
    const back = i === 1;
    if (!tall) {
      const m = back ? come(len) : go(len), f = 46;
      put(`${id}.b`, 'in', m.b); put(`${id}.a`, 'in', m.a);
      put(id, 'to', back ? left(m, f, E(c[i]) + 8, c[i]) : right(m, f, V(c[i]) - 8, c[i]));
      put(id, 'from', back ? left(m, f, V(c[i]) + 10, c[i]) : left(m, f, E(c[i]) - 40, c[i]));
    } else {
      const f = 21, x = 12 + 112 * i + 56 - n(len) * f / 200;
      put(`${id}.b`, 'in', slab(-pad, n(len) + pad, back ? -76 : -22, 198)); put(`${id}.a`, 'in', { x: n(len) / 2 - 31, y: back ? -54 : 110 });
      const lo = { x, y: 393, s: f / 100 }, hi = { x, y: 119, s: f / 100 };
      put(id, 'to', back ? hi : lo); put(id, 'from', back ? { ...lo, y: 452 } : { ...hi, y: 66 });
    }
  }
  W.c2 = [T('Asks to open a connection.', 'Asks to\nopen a\nconnection.'), T(24, 18)]; put('c2', 'in', T({ x: 36, y: c[0] - 14 }, { x: 20, y: 104 }));
  W.c6 = [T('Accepts the\nconnection.', 'Accepts\nthe\nconnection.'), T(24, 18)]; put('c6', 'in', T({ x: V(c[1]) + 22, y: c[1] - 28 }, { x: 132, y: 366 }));
  W.c3 = [T('Confirms.\nThe connection is open.', 'Confirms.\nThe\nconnection\nis open.'), T(24, 18)]; put('c3', 'in', T({ x: 36, y: c[2] - 28 }, { x: 244, y: 104 }));

  // GET / and its answer
  const v = n(5) + 26, req = { a: v + 8 * A * 40 + pad }; req.r = req.a + aw + pad;
  put('req.b', 'get', slab(-pad, n(5) + pad)); put('req.b', 'full', slab(-pad, req.r)); put('req.v', 'in', { x: v, y: 49 }); put('req.a', 'in', { x: req.a, y: (100 - ah) / 2 });
  put('req.p', 'in', slab(-pad - 17, req.r - 17, 121, 92)); put('req.h', 'in', { x: 4, y: 142 }); put('req.p', 'up', { ...P['req.p'].in, h: 1 });
  put('req', 'form', T(at(60, 46, 250), at(44, 24, 160)));
  const small = go(5), fr = T(43.5, 35.5);
  put('req', 'sent', right({ r: req.r }, fr, T(V(208) - 6, 344), T(208, 282)));
  put('req.b', 'small', small.b); put('req.a', 'small', small.a);
  const ok = come(6), fa = T(55, 37);
  for (const id of ['r1', 'r2', 'r3']) { put(`${id}.b`, 'in', ok.b); put(`${id}.a`, 'in', ok.a); }
  W['r1.c'] = [null, T(31.5, 38)];
  put('r1.p', 'in', slab(ok.l - 15, T(ok.r - 15, 23 * A * 38 - 72), 121, T(76, 76))); put('r1.c', 'in', { x: T(-90, -112), y: 141 });
  const answered = left(ok, fa, T(E(368) + 8, 16), T(368, 377));
  put('r1', 'sent', answered); put('r1', 'from', T({ ...answered, x: 860 }, { ...answered, y: 452 }));
  W.c4 = [null, T(24, 18)]; put('c4', 'in', T({ x: 36, y: 160 }, { x: 17, y: 222 }));
  put('c7', 'in', { x: V(368) + 22, y: 329 });

  // the page as text
  const fh = T(22, 19.5), lh = T(40, 24.5), sx = T(36, 17), sy = T(150, 80);
  put('sheet.b', 'in', slab(-20, T(352, 340), 0, T(262, 162)));
  HTML.forEach((_, i) => { put(`h${i}`, 'in', { x: 0, y: 14 + i * lh }); W[`h${i}`] = [null, fh]; });
  put('sheet', 'from', T({ x: 800, y: 436 }, { x: sx, y: 460 })); put('sheet', 'half', T({ x: E(480) + 22, y: 436 }, { x: sx, y: 418 })); put('sheet', 'in', { x: sx, y: sy });

  // the other two files
  const rowsY = T([[186, 246], [314, 374], [442, 502]], [[280, 280], [344, 344], [408, 408]]);
  const fs = T(26, 20.6), edge = (y) => T(V(y) - 8, 0), start = (y) => T(E(y) + 8, 0);
  const file = { css: [10, 1, 8], png: [9, 2, 10] };
  put('req', 'row', tall ? left(small, fs, 16, rowsY[0][0]) : right(small, fs, edge(rowsY[0][0]), rowsY[0][0]));
  ['r1', 'r2', 'r3'].forEach((id, i) => { const y = rowsY[i][1]; const p = tall ? right(ok, fs, 346, y) : left(ok, fs, start(y), y); put(id, 'row', p); put(id, 'rowfrom', T({ ...p, x: 800 }, { ...p, y: 452 })); put(`l${i + 1}`, 'in', { x: start(y) + (ok.r - ok.l) * .26 + 14, y: y - 13 }); });
  for (const [id, i] of [['css', 1], ['png', 2]]) {
    const [len, line, col] = file[id], m = go(4 + len), y = rowsY[i][0];
    put(`${id}.t`, 'in', { x: n(4), y: 0 }); put(`${id}.g`, 'in', { x: 0, y: 0 }); put(`${id}.g`, 'from', { x: 90, y: 0 });
    put(`${id}.b`, 'path', slab(n(4) - 8, n(4 + len) + 8, -16, 132)); put(`${id}.b`, 'get', slab(-pad, n(4 + len) + pad)); put(`${id}.b`, 'full', m.b); put(`${id}.a`, 'in', m.a);
    put(id, 'text', { x: sx + (col - 4) * A * fh, y: sy + 14 + line * lh, s: fh / 100 });
    put(id, 'sent', tall ? left(m, fs, 14, y) : right(m, fs, edge(y), y));
  }
  // the page, drawn
  const px = T(36, 17), py = T(142, 96), box = T([132, 104], [88, 70]);
  put('place', 'in', { x: px, y: py }); put('logo', 'in', { x: px, y: py, s: 1 });
  const fp = T(19, 14.5);
  put('png', 'place', { x: px + box[0] / 2 - (4 + 4.5) * A * fp, y: py + box[1] / 2 - fp / 2, s: fp / 100 });
  W.ph = [null, T(62, 40)]; W.pp = [T('HTML is the text\nthat describes\nthe page.', 'HTML is the text that describes\nthe page.'), T(31, 20)];
  put('ph', 'in', { ...T({ x: 33, y: 280 }, { x: 119, y: 110 }), s: 1 }); put('pp', 'in', { ...T({ x: 36, y: 366 }, { x: 17, y: 180 }), s: 1 });
  put('ph', 'text', { x: sx + 4 * A * fh, y: sy + 14 + 3 * lh, s: fh / T(62, 40) }); put('pp', 'text', { x: sx, y: sy + 10 + 4 * lh, s: .7 });
  const ry = rowsY[1][1], tagEnd = start(ry) + (ok.r - ok.l) * .26;
  put('pay', 'from', T({ x: 800 + 120, y: ry - 19, w: 146, h: 38 }, { x: 234, y: 452, w: 110, h: 28 }));
  put('pay', 'half', T({ x: tagEnd + 8, y: ry - 19 }, { y: ry + 16 }));
  W['pay.t'] = [null, T(21, 15.5)]; const tag = (p, dx, dy) => ({ x: p.x + dx, y: p.y + dy }), pf = P.pay.from, ph = { ...pf, ...P.pay.half };
  put('pay.t', 'from', tag(pf, T(7, 6), T(7, 5))); put('pay.t', 'half', tag(ph, T(7, 6), T(7, 5)));
  put('flood', 'from', T({ x: tagEnd + 8, y: ry - 19, w: 146, h: 38 }, { x: 234, y: ry + 16, w: 110, h: 28 }));
  put('flood', 'near', T({ x: E(ry) - 156, y: ry - 19, w: 146, h: 38 }, { x: 234, y: 210, w: 110, h: 28 }));
  put('flood', 'in', T({ x: -160, y: 106, w: E(106) + 160, h: 500 }, { x: -40, y: 82, w: 440, h: 168 }));
  put('logo', 'from', T({ x: 930, y: rowsY[2][1] - 26, s: .5 }, { x: 285, y: 452, s: .6 })); put('logo', 'half', T({ x: E(rowsY[2][1]) + 8 + 125 + 14, y: rowsY[2][1] - 26, s: .5 }, { x: 285, y: 352, s: .6 }));
  return { P, W, tall };
}

// ---------------------------------------------------------------- what happens: [part, pose name, start, length, change, ease]
const MOVE = 'cubic-bezier(.6,0,.2,1)', SETTLE = 'cubic-bezier(.22,1,.3,1)', EVEN = 'cubic-bezier(.35,.1,.35,1)';
const show = (id, t, d = 280) => [id, null, t, d, { o: 1 }, 'ease-out'];
const hide = (id, t, d = 220) => [id, null, t, d, { o: 0 }, 'ease-in'];
const move = (id, pose, t, d, ease = MOVE) => [id, pose, t, d, {}, ease];
const roll = (id, from, len, t, gap = 65) => Array.from({ length: len }, (_, i) => [[`${id}.o${i}`, null, t + i * gap, 240, { o: 0, y: -46 }, 'ease-in'], [`${id}.n${i}`, null, t + i * gap + 90, 300, { o: 1, y: 0 }, SETTLE]]).flat();

const START = [
  ['here', 'all', { o: 1 }], ['name', 'in', { o: 1 }], ['big', 'in', { o: 1 }], ['typed', 'in', { o: 1 }], ['caret', 'start', { o: 1 }],
  ...Array.from({ length: 18 }, (_, i) => [`k${i}`, 'in', { o: 0 }]),
  ['port', 'typed', { o: 0 }], ['site', 'typed', { o: 0 }], ['req', 'typed', { o: 0 }],
  ...['port.b http', 'site.b name', 'req.b path', 'req.t in', 'ch in', 'ch.b in', 'cs in', 'cs.b in', 'cp in', 'cp.b in', 'sep in', 'bar in', 'q1 in', 'q2 in', 'q3 in', 'q4 in', 'req.g from', 'req.v in', 'req.a in', 'req.p up', 'req.h in',
    'ghost in', 'ghost.b in', 'ghost.a in', 'res off', 'res.n in', 'res.i in', 'c1 in', 'c2 in', 'c3 in', 'c4 in', 'c5 in', 'c6 in', 'c7 in', 'site.a in', 'srv off', 'srv.n in', 'maybe in', 'full in', 's1 off', 's2 off', 's3 off',
    'syn from', 'syn.b in', 'syn.a in', 'sa from', 'sa.b in', 'sa.a in', 'ack from', 'ack.b in', 'ack.a in', 'r1 from', 'r1.b in', 'r1.a in', 'r1.p in', 'r1.c in', 'r2 rowfrom', 'r2.b in', 'r2.a in', 'r3 rowfrom', 'r3.b in', 'r3.a in',
    'sheet from', 'sheet.b in', ...HTML.map((_, i) => `h${i} in`), 'css text', 'css.b path', 'css.t in', 'css.g from', 'css.a in', 'png text', 'png.b path', 'png.t in', 'png.g from', 'png.a in',
    'place in', 'logo from', 'ph text', 'pp text', 'pay from', 'pay.t from', 'flood from', 'l1 in', 'l2 in', 'l3 in'].map((s) => { const [id, pose] = s.split(' '); return [id, pose, {}]; }),
];
// parts that begin unseen (everything else inside a slab is seen when its slab is)
const UNSEEN = 'port site req ch cs cp sep bar q1 q2 q3 q4 req.g req.v req.a req.p req.h ghost res.n res.i c1 c2 c3 c4 c5 c6 c7 site.a srv srv.n maybe full s1 s2 s3 syn sa ack r1 r2 r3 sheet css png css.g css.a png.g png.a place logo ph pp pay pay.t flood l1 l2 l3'.split(' ');

const PLAY = [
  // 1. The address is typed, gets its /, and comes apart.
  () => [
    ...Array.from({ length: 18 }, (_, i) => [`k${i}`, null, 250 + i * 48, 1, { o: 1 }, 'linear']),
    ['caret', 'in', 250, 18 * 48, {}, 'steps(18, start)'], hide('caret', 1500, 120),
    show('req', 1650, 260),
    ...Array.from({ length: 4 }, (_, i) => hide(`k${i}`, 2350, 240)), show('port', 2300, 200), move('port', 'apart', 2600, 760), show('q1', 3200),
    ...Array.from({ length: 11 }, (_, i) => hide(`k${i + 7}`, 3650, 240)), show('site', 3600, 200), move('site', 'apart', 3900, 760), show('q2', 4500),
    ...[4, 5, 6].map((i) => hide(`k${i}`, 4900, 240)), hide('big', 4900, 300),
    move('req', 'apart', 4950, 760), show('q3', 5550), show('q4', 5750),
  ],
  // 2. The address goes back into the bar. The site goes out as a name and comes back as an address.
  () => [
    ...['q1', 'q2', 'q3', 'q4'].map((id) => hide(id, 0)), show('bar', 500, 300), show('sep', 760, 200),
    ...[['port', 'ch'], ['site', 'cs'], ['req', 'cp']].flatMap(([id, chip]) => [move(id, 'bar', 150, 760), show(chip, 880, 30), hide(id, 930, 30)]),
    move('here', 'side', 1000, 800), move('res', 'in', 1500, 700, SETTLE), show('res.n', 1950), show('res.i', 1950),
    show('site', 2400, 20), move('site', 'ask', 2400, 800), show('c1', 2700), show('ghost', 3180, 20),
    move('site', 'dock', 3350, 650), ...roll('site.t', 0, 12, 4050), move('site.b', 'ip', 4500, 420),
    move('site', 'answer', 5250, 800), move('site.b', 'answer', 5250, 500), show('site.a', 5500), show('c5', 5700),
  ],
  // 3. The address becomes the server. The protocol becomes port 80, and three messages open the way to it.
  (tall) => [
    ...['c1', 'c5', 'ghost', 'site.a', 'res.n', 'res.i'].map((id) => hide(id, 0)), move('res', 'off', 150, 600),
    move('site', 'server', 250, 800), move('site.b', 'server', 500, 600), show('srv', 900, 60), move('srv', 'in', 940, 600), show('srv.n', 1450),
    show('port', 1900, 20), move('port', 'mid', 1900, 760), ...roll('port.t', 0, 7, 2700), move('port.b', 'port', 2700, 480), move('port', 'mouth', 3600, 760), move('port.b', 'mouth', 3900, 460),
    ['maybe', null, 4300, 350, { o: .2 }, 'ease-out'],
    show('c2', 4600), show('syn', 4750, 120), move('syn', 'to', 4750, 760, EVEN), show('s1', 4750, 10), move('s1', 'on', 4750, 760, EVEN),
    show('c6', tall ? 6200 : 5650), show('sa', 5800, 60), move('sa', 'to', 5800, 760, EVEN), show('s2', 5800, 10), move('s2', 'on', 5800, 760, EVEN),
    show('c3', 6700), show('ack', 6850, 120), move('ack', 'to', 6850, 760, EVEN), show('s3', 6850, 10), move('s3', 'on', 6850, 760, EVEN), show('full', 7600, 320),
  ],
  // 4. The page's piece becomes GET /. The answer is text.
  (tall) => [
    ...['c2', 'c3', 'c6', 'syn', 'sa', 'ack'].map((id) => hide(id, 0)), move('here', 'page', 100, 500),
    show('req', 550, 20), move('req', 'form', 550, 760), show('req.g', 1350), move('req.g', 'in', 1300, 380, SETTLE), move('req.b', 'get', 1300, 380, SETTLE),
    move('req.b', 'full', 1850, 380, SETTLE), show('req.v', 1950), show('req.a', 2000), show('req.p', 2150, 20), move('req.p', 'in', 2150, 300, SETTLE), show('req.h', 2250), show('c4', 2350),
    move('req', 'sent', 2900, 900), hide('c4', 3400),
    show('r1', 4200, 20), move('r1', 'sent', 4200, 850), show('sheet', 4200, 20), move('sheet', 'half', 4200, 850), ...(tall ? [] : [show('c7', 4500)]),
    move('sheet', 'in', 5450, 950),
  ],
  // 5. Two names in the text go out as requests of their own. The page is drawn, then the logo fills its place.
  (tall) => [
    ...(tall ? [] : [hide('c7', 0)]), ...['req.v', 'req.p', 'req.h', 'r1.p', 'r1.c'].map((id) => hide(id, 0)), move('req.b', 'small', 150, 500), move('req.a', 'small', 150, 500), move('req', 'row', 150, 760), move('r1', 'row', 250, 760), ...(tall ? [] : [show('l1', 950)]),
    show('css', 1350, 260), show('png', 1700, 260),
    show('css.g', 2400), move('css.g', 'in', 2350, 380, SETTLE), move('css.b', 'full', 2350, 380, SETTLE), show('css.a', 2550), move('css', 'sent', 2850, 850),
    show('r2', 4000, 20), move('r2', 'row', 4000, 750), show('pay', 4000, 20), move('pay', 'half', 4000, 750), show('pay.t', 4000, 20), move('pay.t', 'half', 4000, 750), hide('pay.t', 4760, 160),
    show('flood', 4760, 10), hide('pay', 4780, 10), move('flood', 'near', 4850, 420), move('flood', 'in', 5250, 620, SETTLE), ...(tall ? [] : [show('l2', 4950)]),
    move('png', 'place', 5250, 620, SETTLE), show('place', 5500), show('ph', 5350, 260), move('ph', 'in', 5250, 620, SETTLE), show('pp', 5450, 260), move('pp', 'in', 5250, 620, SETTLE),
    move('png', 'sent', 6450, 950), move('png.b', 'full', 6450, 500), show('png.g', 6650), move('png.g', 'in', 6600, 400, SETTLE), show('png.a', 6800),
    show('r3', 7700, 20), move('r3', 'row', 7700, 750), show('logo', 7700, 20), move('logo', 'half', 7700, 750), move('logo', 'in', 8600, 850), ...(tall ? [] : [show('l3', 9000)]), hide('place', 9400, 60),
  ],
];

// ---------------------------------------------------------------- the stage
const U = (v) => `calc(var(--u) * ${+v.toFixed(3)})`;
class Stage {
  constructor(el) {
    this.el = el; this.cv = document.createElement('div'); this.cv.className = 'cv'; el.replaceChildren(this.cv);
    this.nodes = {}; this.kind = {}; this.anims = []; this.shown = 0;
    for (const [id, kind, cls, text, size, parent] of PARTS) {
      const d = document.createElement('div'); d.className = `${kind === 'd' ? 'b' : kind === 'roll' ? 't' : kind} ${cls}`;
      d.dataset.p = id; this.nodes[id] = d; this.kind[id] = kind; if (size) d.style.fontSize = U(size);
      if (kind === 't') d.textContent = text; else if (kind === 'd' && text) d.innerHTML = text;
      if (kind === 'roll') [...text[0]].forEach((_, i) => ['o', 'n'].forEach((k, j) => {
        const s = document.createElement('div'); s.className = 't'; s.style.color = 'inherit'; s.style.font = 'inherit'; s.style.lineHeight = 1; s.textContent = text[j][i]; d.append(s); this.nodes[`${id}.${k}${i}`] = s; this.kind[`${id}.${k}${i}`] = 't';
      }));
      (parent ? this.nodes[parent] : this.cv).append(d);
    }
    this.fit();
    this.settle(0);   // something stands from the first paint, before the fonts are ready
    // the parent is watched, not the picture: a phone picture has a greatest width, so it would not feel the page grow
    new ResizeObserver(() => { if (this.fit()) this.refit(); }).observe(el.parentElement);
  }
  fit() {
    const tall = this.el.parentElement.clientWidth <= 640; if (this.lay && this.lay.tall === tall) return false;
    this.lay = layout(tall); this.el.classList.toggle('tall', tall);
    const { W } = this.lay;
    for (const id of ['bar', 'big']) Object.assign(this.nodes[id].style, { width: U(W[id][0]), height: U(W[id][1]), borderRadius: U(W[id][1] / 2) });
    this.nodes.name.style.fontSize = U(W.name);
    for (const [id, w] of Object.entries(W)) if (!['bar', 'big', 'name'].includes(id)) { if (w[0]) this.nodes[id].textContent = w[0]; if (w[1]) this.nodes[id].style.fontSize = U(w[1]); }
    // every settled picture is the steps before it, added up, so going back is exact
    const s = {}; for (const id in this.nodes) s[id] = { x: 0, y: 0, s: 1, w: 1, h: 1, o: 1 };
    for (const [id, pose, more] of START) Object.assign(s[id], this.pose(id, pose), more);
    for (const id of UNSEEN) s[id].o = 0;
    for (const id in this.nodes) { const m = /^(port|site)\.t\.([on])(\d+)$/.exec(id); if (m) Object.assign(s[id], { x: m[3] * A * 100, o: m[2] === 'o' ? 1 : 0, y: m[2] === 'o' ? 0 : 46 }); }
    this.states = [s];
    this.script = PLAY.map((f) => f(tall).sort((a, b) => a[2] - b[2]));
    for (const ops of this.script) { const next = structuredClone(this.states.at(-1)); for (const [id, pose, , , more] of ops) Object.assign(next[id], pose ? this.pose(id, pose) : {}, more); this.states.push(next); }
    return true;
  }
  pose(id, name) { const p = this.lay.P[id]?.[name]; if (!p) throw new Error(`no pose ${id} ${name}`); return p; }
  css(id, p) {
    if (this.kind[id] === 'b') return `translate(${U(p.x)}, ${U(p.y)}) skewX(${this.flat(id) ? 0 : LEAN.toFixed(3)}deg) scale(${(p.w / 100).toFixed(5)}, ${(p.h / 100).toFixed(5)})`;
    return `translate(${U(p.x)}, ${U(p.y)}) scale(${p.s.toFixed(4)})`;
  }
  flat(id) { return id === 'caret' || (this.lay.tall && /^(s[123]|full|maybe|flood|pay)$/.test(id)); }
  stop() { for (const a of this.anims) a.cancel(); this.anims = []; }
  settle(k) {
    this.stop(); this.shown = k; const s = this.states[k];
    for (const id in this.nodes) { const st = this.nodes[id].style; st.transform = this.css(id, s[id]); st.opacity = s[id].o; st.visibility = s[id].o ? '' : 'hidden'; }
  }
  // play step k (1 to 5) from the picture before it
  play(k) {
    this.settle(k - 1); const ops = this.script[k - 1]; const total = Math.max(...ops.map((o) => o[2] + o[3])); const by = {};
    for (const op of ops) (by[op[0]] ??= []).push(op);
    for (const [id, list] of Object.entries(by)) {
      const cur = { ...this.states[k - 1][id] }, tf = [[0, this.css(id, cur), 'linear']], op = [[0, cur.o, 'linear']];
      for (const [, pose, t, d, more, ease] of list) {
        const next = { ...cur, ...(pose ? this.pose(id, pose) : {}), ...more }, a = this.css(id, cur), b = this.css(id, next);
        if (a !== b) { const last = tf.at(-1); tf.push([Math.max(t, last[0]), last[1], ease], [t + d, b, 'linear']); }
        if (cur.o !== next.o) { const last = op.at(-1); op.push([Math.max(t, last[0]), last[1], ease], [t + d, next.o, 'linear']); }
        Object.assign(cur, next);
      }
      const node = this.nodes[id]; node.style.visibility = '';
      const run = (frames, key) => { if (frames.length > 1) this.anims.push(node.animate([...frames, [total, frames.at(-1)[1], 'linear']].map(([t, v, e]) => ({ offset: Math.min(1, t / total), [key]: v, easing: e })), { duration: total, fill: 'both' })); };
      run(tf, 'transform'); run(op, 'opacity');
    }
    this.total = total; const mine = this.anims;
    return Promise.all(mine.map((a) => a.finished)).then(() => { if (this.anims === mine) this.settle(k); return true; }, () => false);
  }
}

// ---------------------------------------------------------------- the still
function still(host) {
  host.innerHTML = '<div class="stage" aria-hidden="true"><div class="cv"></div></div>';
  const cv = host.querySelector('.cv'), f = 27.6;
  for (const [t, b, c, y] of [['http', 'line', 'on-line', 28], ['example.net', 'there', 'on-there', 73], ['/', 'msg', 'on-msg', 118]]) {
    const w = t.length * A * f, box = document.createElement('div'), s = document.createElement('div');
    box.className = `b ${b}`; box.style.transform = `translate(${U(6.5 + K * 20)}, ${U(y - 20)}) skewX(${LEAN}deg) scale(${(w + 11) / 100}, .4)`;
    s.className = `t m ${c}`; s.style.fontSize = U(f); s.style.transform = `translate(${U(12)}, ${U(y - f / 2)})`; s.textContent = t; cv.append(box, s);
  }
  host.querySelector('.stage').style.background = 'var(--space)';
}

// ---------------------------------------------------------------- the page
if (onlyStill) { still($('still')); return; }
let step = 1, all = false, paused = false, wait = 0;
const stage = new Stage($('stage')); stage.refit = () => { paused = false; if (all) $('play').textContent = 'Pause'; reach(step, true); };
const steps = $('steps');
STEPS.forEach((s, i) => { const b = document.createElement('button'); b.type = 'button'; b.title = s.title; b.setAttribute('aria-label', `Step ${i + 1}: ${s.title}`); b.onclick = () => { halt(); reach(i + 1); }; steps.append(b); });
function words(k) {
  const s = STEPS[k - 1]; $('title').textContent = s.title; $('sub').textContent = s.sub; $('line').textContent = s.line;
  $('transcript').replaceChildren(...s.said.map((t) => { const li = document.createElement('li'); li.textContent = t; return li; }));
  [...steps.children].forEach((b, i) => { b.classList.toggle('done', i < k - 1); i === k - 1 ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
  $('back').disabled = k === 1; $('next').disabled = k === STEPS.length;
}
async function reach(k, settled = calm.matches) {
  step = k; words(k); clearTimeout(wait);
  const done = settled ? (stage.settle(k), true) : await stage.play(k);
  if (done && all && step === k) wait = setTimeout(() => (k < STEPS.length ? reach(k + 1) : halt()), settled ? 4500 : 1700);
}
function halt() { all = false; paused = false; clearTimeout(wait); $('play').textContent = 'Play all'; }
$('next').onclick = () => { halt(); if (step < 5) reach(step + 1); };
$('back').onclick = () => { halt(); if (step > 1) reach(step - 1, true); };
$('replay').onclick = () => { halt(); reach(step); };
$('play').onclick = () => {
  if (!all) { all = true; $('play').textContent = 'Pause'; reach(step === 5 ? 1 : step); return; }
  paused = !paused; $('play').textContent = paused ? 'Resume' : 'Pause';
  for (const a of stage.anims) paused ? a.pause() : a.play();
  if (!stage.anims.length) { clearTimeout(wait); if (!paused) reach(step < 5 ? step + 1 : 1); }
};
document.querySelector('.lamp').onclick = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; };
const asked = +q.get('step');
window.d30 = { stage, seek: (k, t) => { stage.play(k); step = k; words(k); for (const a of stage.anims) { a.pause(); a.currentTime = Math.min(t, stage.total - 1); } return stage.total; } };
words(1);
document.fonts.ready.then(() => {
  if (asked >= 1 && asked <= 5) q.has('t') ? d30.seek(asked, +q.get('t')) : reach(asked, true);   // &t=1200 stops step n at 1.2 s, for looking
  else { all = bare; reach(1); }
});
})();
