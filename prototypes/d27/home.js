// The scene. Everything on screen is worked out from two numbers, the step and the time into it, so pause, back, next,
// a step pick, a replay and reduced motion are all the same function. Only the camera remembers where it was.
(() => {
  const { M, O, TZ, routes, messages } = JSON.parse(document.getElementById('engine').textContent);
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const stage = $('#stage'), svg = $('#map svg'), over = $('#over'), wires = $('svg', over), talk = $('.talk', over), enter = $('#enter'), live = $('#live');
  const pkt = $('#nm-tag-1'), trail = $('#nm-trail'), conns = $('#nm-conns');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const LAST = messages.length, END = LAST + 1;

  // ---- rides along the cables, as the lesson's own driver measures them
  const screen = ([x, y, z]) => [M[0] * x + M[1] * y + M[2] * z, M[3] * x + M[4] * y + M[5] * z];
  const flat = ([x, y]) => { const [a, b] = screen([x, y, TZ]); return [O[0] + a, O[1] + b]; };
  const rides = Object.fromEntries(Object.entries(routes).map(([key, pts]) => {
    const cum = [0];
    pts.slice(1).forEach((p, i) => cum.push(cum[i] + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])));
    return [key, { pts, cum, total: cum.at(-1), flat: pts.map(flat) }];
  }));
  const seat = (r, k) => { const d = k * r.total; let i = 1; while (i < r.cum.length - 1 && r.cum[i] < d) i++; return [i, (d - r.cum[i - 1]) / (r.cum[i] - r.cum[i - 1] || 1)]; };
  const mix = (a, b, f) => a.map((v, i) => v + (b[i] - v) * f);
  const at = (r, k, list) => { const [i, f] = seat(r, k); return mix(list[i - 1], list[i], f); };
  const ease = (x) => { x = Math.min(Math.max(x, 0), 1); return x < .5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2; };

  // ---- the timetable: a message is said, rides, and rests; a step also lasts long enough to read
  const PACE = [null, { say: 1000, ride: 2300, rest: 1100 }, { say: 800, ride: 1900, rest: 700 }, { say: 2300, ride: 2300, rest: 2300 }, { say: 700, ride: 1500, rest: 500 }];
  const words = $$('.step').map((el) => [...el.querySelectorAll('h2,.step__words')].map((x) => x.textContent).join(' ').split(/\s+/).length);
  const plan = messages.map((list, i) => {
    let t = i ? 900 : 0;
    const rows = list.map((m) => { const p = PACE[i], r = { ...m, t0: t, go: t + p.say, land: t + p.say + p.ride, off: t + p.say + p.ride + p.rest }; t = r.off; return r; });
    return { rows, ms: Math.max(t + 900, 2600 + words[i] * 200) };
  });

  // ---- the camera: a point of the map, how many pixels a unit takes, and where on the page that point sits
  const LAPTOP = [2, 112], HOME = [16, 138], RESOLVER = [231, 40], WEB = [447, 118], ALL = [223, 112];
  let W = 0, H = 0, wide = true, small = false, barFoot = 0, sheet = 0, roof = 0, capRight = 0; // roof: the foot of the small address bar; capRight: where the caption ends
  const cam = { x: 0, y: 0, s: 1, px: 0, py: 0 }, vel = { x: 0, y: 0, s: 0, px: 0, py: 0 };
  const BELOW = 150; // the map runs this far past the stage
  let still = true;
  function shot(step, t) {
    const fill = Math.min(W / 606, (H - barFoot + 60) / 190); // waiting: edge to edge, or smaller where the screen is short, so the laptop shows
    if (step === 0) return wide ? { x: 223, y: 118, s: fill, px: W * .5, py: barFoot + 22 + 146 * fill } : { x: 14, y: 128, s: W / 172, px: W * .5, py: barFoot + (H - barFoot) * .5 };
    const px = wide ? W * .665 : W * .5;
    const top = roof, foot = wide ? H - 110 : H - sheet, py = top + (foot - top) * (wide ? .55 : .64), room = wide ? W * .62 : W;
    const near = (p, units) => ({ x: p[0], y: p[1], s: Math.min(room / units, wide ? (foot - top) / (units * .68) : 2.9), px, py });
    if (step === 1) return near(LAPTOP, wide ? 225 : 150);
    if (step === END) return near([4, 116], wide ? 170 : 128);
    const { rows } = plan[step - 1], row = rows.findLast((r) => t >= r.t0) ?? rows[0];
    const p = at(rides[`${row.from}>${row.to}`], ease((t - row.go) / (row.land - row.go)), rides[`${row.from}>${row.to}`].flat);
    if (step === LAST && t > rows.at(-1).land + 200) return near(LAPTOP, wide ? 230 : 150);
    // On a wide page both ends stay in view; on a phone the camera rides with the message.
    if (!wide) return near([p[0], p[1] - 14], 190);
    return step === 2 ? near(mix(mix(HOME, RESOLVER, .5), p, .16), 405) : near(mix(ALL, p, .62), 420);
  }
  function move(to, dt) {
    for (const k in cam) {
      if (still) { cam[k] = to[k]; vel[k] = 0; continue; }
      const w = 2 / .62, x = w * dt, e = 1 / (1 + x + .48 * x * x + .235 * x * x * x), d = cam[k] - to[k], v = (vel[k] + w * d) * dt; // a damped spring
      vel[k] = (vel[k] - w * v) * e; cam[k] = to[k] + (d + v) * e;
    }
    still = false;
    svg.setAttribute('viewBox', `${(cam.x - cam.px / cam.s).toFixed(2)} ${(cam.y - cam.py / cam.s).toFixed(2)} ${(W / cam.s).toFixed(2)} ${((H + BELOW) / cam.s).toFixed(2)}`);
  }
  const onPage = ([x, y]) => [cam.px + (x - cam.x) * cam.s, cam.py + (y - cam.y) * cam.s];

  /** How far above the message its words must stand to clear what is under them, in map units: the laptop's lid, the cabinet, the racks. */
  const ramp = (v, a, b) => { v = Math.min(Math.max((v - a) / (b - a), 0), 1); return v * v * (3 - 2 * v); };
  const clear = ([x, y]) => 30 + 62 * (1 - ramp(x, 20, 95)) + 78 * ramp(x, 350, 425) + 34 * (1 - ramp(y, 62, 110));

  // ---- the state of the map at one moment
  const PLACES = { laptop: { at: [-28, 172], by: [-26, 44], end: true }, resolver: { at: [262, 2], by: [44, -16], over: 24, low: [250, 92] }, internet: { at: [232, 205], by: [30, 34] }, web: { at: [470, 184], by: [22, 40] } };
  const set = (el, k, v) => { if (el['_' + k] !== v) { el['_' + k] = v; k === 'class' ? el.setAttribute('class', v) : k === 'html' ? (el.innerHTML = v) : el.setAttribute(k, v); } };
  const on = (sel, yes) => $$(sel, svg).forEach((el) => el.classList.toggle('on', yes));
  let last = '';
  function paint(step, t) {
    const rows = step >= 1 && step <= LAST ? plan[step - 1].rows : [];
    const i = rows.findLastIndex((r) => t >= r.t0), row = rows[i];
    const k = row ? ease((t - row.go) / (row.land - row.go)) : 0, sent = row && t >= row.go, landed = row && t >= row.land;
    const showing = row && (t < row.off || i === rows.length - 1);
    // lights: changed only when they change
    const reached = new Set(['home']);
    if (step >= 3) for (const p of ['internet', 'resolver', 'web']) reached.add(p);
    if (step === 2) { if (i > 0 || k > .3) reached.add('internet'); if (i > 0 || k > .72) reached.add('resolver'); }
    if (step === 3 && i === 0 && k < .85) reached.delete('web');
    if (step === 0) reached.delete('internet');
    const busy = new Set(['laptop']);
    if (row) { if (sent && k < .5) busy.add(row.from); if (landed) busy.add(row.to); }
    const open = step > 3 || (step === 3 && i === 2 && landed), page = step === END || (step === LAST && (i > 1 || (i === 1 && landed))), pics = step === END || (step === LAST && i === 3 && landed);
    const there = step === 2 && ((i === 0 && landed) || (i === 1 && k < .12)); // on a phone the cabinet is named only while the message is at it
    const key = [step, there, ...reached, '|', ...busy, open, page, pics].join();
    if (key !== last) {
      last = key;
      $$('.st-pool', svg).forEach((el) => el.classList.toggle('on', reached.has(el.dataset.pool)));
      on('#nm-busy-laptop', true); on('#nm-busy-resolver', busy.has('resolver')); on('#nm-http-busy-web', busy.has('web'));
      $$('#nm-page [data-part]', svg).forEach((el) => { el.style.opacity = (el.dataset.part === 'text' ? page : pics) ? 1 : 0; });
      conns.innerHTML = open ? `<polyline class="nm-conn" points="${rides['laptop>web'].flat.map((p) => p.join()).join(' ')}"/>` : '';
      const show = { 0: [], 1: ['laptop'], 2: wide ? ['laptop', 'resolver', 'internet'] : ['laptop', there && 'resolver'], 3: ['laptop', 'internet', 'web'], 4: ['laptop', 'internet', 'web'], 5: ['laptop', 'web'], 6: [] }[step];
      $$('.place', over).forEach((el) => el.classList.toggle('on', show.includes(el.dataset.at)));
    }
    // the message, its trail, and what it says
    let lines = '', slip = null;
    if (showing) {
      const r = rides[`${row.from}>${row.to}`], p = at(r, k, r.pts), f = at(r, k, r.flat), [n] = seat(r, k), [x, y] = screen(p);
      pkt.setAttribute('transform', `translate(${(x + O[0]).toFixed(2)} ${(y + O[1]).toFixed(2)}) scale(1.45) translate(${-O[0]} ${-O[1]})`);
      pkt.style.opacity = 1;
      set(pkt, 'class', `pkt is-${row.kind}`); set(trail, 'class', `nm-trail is-${row.kind}`);
      trail.setAttribute('points', [...r.flat.slice(0, n), f].map((q) => q.map((v) => v.toFixed(1)).join()).join(' '));
      trail.style.opacity = sent ? .95 : 0;
      set(talk, 'html', `<i class="sign"></i> ${row.words ?? ''}<span class="name">${row.lines.join('<br>')}</span>`);
      set(talk, 'class', `talk on is-${row.kind}${row.words ? '' : ' is-open'}`);
      const w = talk.offsetWidth, h = talk.offsetHeight, [cx, cy] = onPage([O[0] + x, O[1] + y - 6]), rise = clear(f) * cam.s;
      const lx = Math.min(Math.max(cx - w / 2, capRight), W - w - 12), ly = Math.max(cy - rise - h, roof);
      talk.style.transform = `translate(${lx.toFixed(1)}px,${ly.toFixed(1)}px)`;
      slip = [lx, ly, lx + w, ly + h];
      const fx = Math.min(Math.max(cx, lx + 24), lx + w - 24);
      if (cy > ly + h) lines += `<line class="m is-${row.kind}" x1="${fx}" y1="${ly + h - 1}" x2="${cx}" y2="${cy}"/>`;
    } else { pkt.style.opacity = 0; trail.style.opacity = 0; talk.classList.remove('on'); talk._class = ''; }
    for (const el of $$('.place', over)) {
      const s = PLACES[el.dataset.at], a = onPage(wide ? s.at : s.low ?? s.at), end = s.end && wide;
      const dx = wide ? s.by[0] : s.by[0] * .5, w = el.offsetWidth, x = a[0] + dx;
      // no room beside the figure: the label goes above it
      const above = wide && s.over && x + 8 + w > W - 12, y = a[1] + (above ? -40 - s.over * cam.s : wide ? s.by[1] : s.by[1] * .6);
      const inside = y > 140 && a[0] > (wide && step ? capRight - 20 : 0) && a[0] < W - 40 && (step === 0 || y < (wide ? H - 150 : H - sheet - 30));
      const left = Math.min(Math.max(end ? x - w - 8 : x + 8, 14), W - w - 12);
      const covered = slip && left < slip[2] + 8 && left + w > slip[0] - 8 && y - 12 < slip[3] + 6 && y + 32 > slip[1] - 6;
      el.style.visibility = inside && !covered ? 'visible' : 'hidden';
      el.style.transform = `translate(${left.toFixed(1)}px,${(y - 12).toFixed(1)}px)`;
      if (inside && !covered && el.classList.contains('on')) lines += `<line x1="${a[0]}" y1="${a[1]}" x2="${above ? Math.max(x, left + 14) : x}" y2="${above ? y + 30 : y}"/><circle cx="${a[0]}" cy="${a[1]}" r="3"/>`;
    }
    set(wires, 'html', lines);
    enter.style.setProperty('--done', step === END ? 1 : step ? ((step - 1 + Math.min(t / plan[step - 1].ms, 1)) / LAST).toFixed(4) : 0);
  }

  // ---- running it
  let step = 0, t = 0, playing = false, seen = true, then = 0, frame = 0;
  const steps = $$('.step', stage), picks = $$('.pick', stage), play = $('#play');
  const wait = () => { if (!frame) { then = performance.now(); frame = requestAnimationFrame(tick); } };
  function tick(now) {
    frame = 0;
    const dt = Math.min((now - then) / 1000, .05); then = now;
    if (playing && seen) { t += dt * 1000; if (step <= LAST && t >= plan[step - 1].ms) return go(step + 1, true); }
    const to = shot(step, t); move(to, dt); paint(step, t);
    const settled = Object.keys(cam).every((k) => Math.abs(cam[k] - to[k]) < .004 * (k === 's' ? 1 : 40));
    if ((playing && seen) || !settled) frame = requestAnimationFrame(tick);
  }
  function go(n, run) {
    step = Math.min(Math.max(n, 1), END); t = calm.matches && step <= LAST ? plan[step - 1].ms : 0;
    playing = run && !calm.matches && step <= LAST;
    if (calm.matches) still = true;
    stage.classList.add('is-playing'); stage.classList.toggle('is-end', step === END);
    steps.forEach((el) => el.classList.toggle('is-on', +el.dataset.step === step));
    picks.forEach((el) => { const n = +el.dataset.go; el.classList.toggle('was', n < step); n === step ? el.setAttribute('aria-current', 'step') : el.removeAttribute('aria-current'); });
    $('#back').disabled = step === 1; $('#next').disabled = step === END;
    if (step === END && $('.ctl').contains(document.activeElement)) $('.end .key').focus({ preventScroll: true }); // the controls go at the end
    fit(); say(); live.textContent = `${step <= LAST ? `Step ${step} of ${LAST}. ` : ''}${steps[step - 1].querySelector('h2').textContent} ${step <= LAST ? steps[step - 1].querySelector('.step__name').textContent : ''}`;
    wait();
  }
  function say() { play.firstChild.textContent = step === END ? 'Replay' : playing ? 'Pause' : 'Play'; play.hidden = calm.matches; }
  function start() {
    stage.classList.add('is-starting'); setTimeout(() => stage.classList.remove('is-starting'), 1100);
    enter.classList.add('is-down'); setTimeout(() => enter.classList.remove('is-down'), 190);
    const y = stage.getBoundingClientRect().top; if (Math.abs(y) > 80) scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' });
    setTimeout(() => { measure(); go(1, true); }, calm.matches ? 0 : 150);
  }
  /** On a phone the words take the room they need, and the map the rest: the caption, then the controls. */
  function fit() {
    if (wide || !step) return;
    const words = steps[step - 1], foot = step === END ? 28 : 140;
    sheet = Math.min(Math.max(words.scrollHeight + foot, 300), H * .66);
    stage.style.setProperty('--sheet', `${Math.round(sheet)}px`);
  }
  function measure() {
    W = stage.clientWidth; H = stage.clientHeight; wide = W >= 1000;
    const head = $('.head').offsetHeight, open = $('.open').offsetHeight, cap = $('#steps');
    roof = head + 6 + Math.min(Math.max(W * .042, 48), 64) + 10 + 14; capRight = wide ? cap.offsetLeft + cap.offsetWidth + 22 : 12;
    stage.style.setProperty('--lift', `${-open + 6}px`);
    barFoot = head + open + parseFloat(getComputedStyle($('.enter__key')).height);
    last = ''; fit();
  }
  enter.setAttribute('role', 'button');
  enter.addEventListener('click', (e) => { e.preventDefault(); start(); });
  enter.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); start(); } });
  // The real key works from the top of the page too, while nothing else has the focus.
  addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.repeat && document.activeElement === document.body && seen && step === 0) start(); });
  $('#again').onclick = () => { go(1, true); enter.focus({ preventScroll: true }); };
  $('#back').onclick = () => go(step - 1, false); $('#next').onclick = () => go(step + 1, playing);
  picks.forEach((el) => { el.onclick = () => go(+el.dataset.go, true); });
  play.onclick = () => { if (step === END) return go(1, true); playing = !playing; say(); wait(); };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wait(); }, { threshold: .25 }).observe(stage);
  new ResizeObserver(() => { const size = `${W}x${H}`; measure(); if (`${W}x${H}` !== size) still = true; wait(); }).observe(stage);
  document.addEventListener('click', (e) => { if (e.target.closest('a[data-href]')) e.preventDefault(); });
  document.fonts?.ready.then(() => { if (!stage.classList.contains('is-playing')) { measure(); still = true; wait(); } });

  // For looking at one moment: ?at=2.5 is half way through step 2, held still; ?at=6 is the end.
  const hold = parseFloat(new URLSearchParams(location.search).get('at'));
  measure();
  if (hold >= 1) { go(Math.floor(hold), false); if (step <= LAST) t = (hold % 1) * plan[step - 1].ms; still = true; wait(); }
  else { move(shot(0, 0), 0); paint(0, 0); }
})();
