// Home's scene (prototypes/d27-home.md): its steps, controls and keys. Everything on screen is worked out from two numbers, the step and the time into
// it, so pause, back, next, a step pick, a replay and reduced motion are all the same function. Only the camera remembers
// where it was. The words are the lesson's, put on the page by src/pages/index.astro;
// the drawing is home-picture.ts's.

import { homePicture, type Frame } from './home-picture';

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document): T => r.querySelector<T>(s)!;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document): T[] => [...r.querySelectorAll<T>(s)];

function scene(): void {
  const stage = $('#stage');
  const enter = $<HTMLAnchorElement>('#enter');
  const live = $('#live');
  const ctl = $('.ctl', stage);
  const back = $<HTMLButtonElement>('#back');
  const next = $<HTMLButtonElement>('#next');
  const play = $<HTMLButtonElement>('#play');
  const steps = $$('.step', stage);
  const picks = $$<HTMLButtonElement>('.pick', stage);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const LAST = picks.length;
  const END = LAST + 1;

  const words = steps.map((el) => $$('h2,.step__words', el).map((x) => x.textContent).join(' ').split(/\s+/).length);
  const frameOf: Frame = { W: 0, H: 0, wide: true, barFoot: 0, sheet: 0, roof: 0, capRight: 0, keep: [] };
  const picture = homePicture(stage, frameOf, words);

  let step = 0;
  let t = 0;
  let playing = false;
  let seen = true;
  let then = 0;
  let frame = 0;

  // ---- running it
  const wait = (): void => {
    if (!frame) {
      then = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };
  function tick(now: number): void {
    frame = 0;
    const dt = Math.min((now - then) / 1000, 0.05);
    then = now;
    if (playing && seen) {
      t += dt * 1000;
      if (step <= LAST && t >= picture.ms(step)) return go(step + 1, true);
    }
    const settled = picture.draw(step, t, dt);
    enter.style.setProperty('--done', step === END ? '1' : step ? ((step - 1 + Math.min(t / picture.ms(step), 1)) / LAST).toFixed(4) : '0');
    if ((playing && seen) || !settled) frame = requestAnimationFrame(tick);
  }
  function go(n: number, run: boolean): void {
    const fromControls = ctl.contains(document.activeElement);
    step = Math.min(Math.max(n, 1), END);
    t = calm.matches && step <= LAST ? picture.ms(step) : 0;
    playing = run && !calm.matches && step <= LAST;
    if (calm.matches) picture.cut();
    stage.classList.add('is-playing');
    stage.classList.toggle('is-end', step === END);
    steps.forEach((el) => el.classList.toggle('is-on', Number(el.dataset.step) === step));
    picks.forEach((el) => {
      const pick = Number(el.dataset.go);
      el.classList.toggle('was', pick < step);
      if (pick === step) el.setAttribute('aria-current', 'step');
      else el.removeAttribute('aria-current');
    });
    // Not `disabled`: at step 1 Back keeps the focus it has and does nothing.
    back.setAttribute('aria-disabled', String(step === 1));
    next.disabled = step === END;
    // The controls go at the end; a reader who was on them is taken to what comes next.
    if (step === END && fromControls) $('.end .key', stage).focus({ preventScroll: true });
    measure();
    say();
    const now = steps[step - 1]!;
    live.textContent = `${step <= LAST ? `Step ${step} of ${LAST}. ` : ''}${$('h2', now).textContent} ${step <= LAST ? $('.step__name', now).textContent : ''}`;
    wait();
  }
  function say(): void {
    play.firstElementChild!.textContent = playing ? 'Pause' : 'Play';
    // Less motion asked for while the focus is on Play: the focus goes to Next, or to what follows at the end, not to nowhere.
    if (calm.matches && document.activeElement === play) (next.disabled ? $('.end .key', stage) : next).focus({ preventScroll: true });
    play.hidden = calm.matches;
  }

  let pending = 0;
  // Just after Enter the stage may still grow, as the bar arrives at its height, so the page is sent after its foot once
  // more: when the bar has arrived and the page has come to rest (a send from rest carries no speed into the next one, as
  // Firefox's would), and only if the reader has not taken over: by touching it, or by a scroll that goes against the way
  // it was sent or past where it was sent to, which is all a scrollbar tells.
  let pressed = -Infinity;
  let held = false;
  let sentTo = 0;
  let down = false;
  /** The furthest the page has come the way it was sent. */
  let reached = 0;
  let resting = 0;
  const root = document.documentElement;
  for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const) addEventListener(type, () => (held = true), { capture: true, passive: true });
  addEventListener('scroll', () => {
    reached = down ? Math.max(reached, scrollY) : Math.min(reached, scrollY);
    const way = down ? 1 : -1;
    if (way * (reached - scrollY) > 2 || way * (scrollY - sentTo) > 2) held = true;
  }, { passive: true });
  function follow(): void {
    let y = scrollY;
    let still = performance.now();
    const look = (): void => {
      const now = performance.now();
      // Nothing moves the page long after the press.
      if (!held && now - pressed <= 5000) {
        if (scrollY !== y || easing()) [y, still] = [scrollY, now];
        if (now - still < 100) {
          resting = requestAnimationFrame(look);
          return;
        }
        if (stage.offsetHeight > Math.max(innerHeight, 640)) toStage(stage.offsetHeight);
      }
      root.style.overflowAnchor = '';
    };
    resting = requestAnimationFrame(look);
  }
  function start(): void {
    stage.classList.add('is-starting');
    setTimeout(() => stage.classList.remove('is-starting'), 1100);
    enter.classList.add('is-down');
    setTimeout(() => enter.classList.remove('is-down'), 190);
    pressed = performance.now();
    held = false;
    cancelAnimationFrame(resting);
    // Until then the browser does not move the page to keep its place while the stage changes height: Firefox adds that
    // to a smooth scroll under way, which then ends past where it was sent and would be taken for the reader's.
    root.style.overflowAnchor = 'none';
    // While it plays the stage is as tall as the window (home.css), whatever the waiting page took.
    toStage(Math.min(stage.offsetHeight, Math.max(innerHeight, 640)));
    clearTimeout(pending);
    pending = window.setTimeout(
      () => {
        measure();
        go(1, true);
        follow();
      },
      calm.matches ? 0 : 150,
    );
  }
  /** To the top of the page; where the stage is taller than the window, far enough for its foot, so the caption and the controls show. */
  function toStage(height: number): void {
    const short = height > innerHeight;
    const top = stage.getBoundingClientRect().top + scrollY + (short ? height - innerHeight : 0);
    const send = Math.abs(scrollY - top) > (short ? 1 : 80);
    // Sent nowhere, the page is where it was going: a scroll either way from here is the reader's.
    sentTo = send ? top : scrollY;
    down = sentTo >= scrollY;
    reached = scrollY;
    if (send) scrollTo({ top, behavior: calm.matches ? 'auto' : 'smooth' });
  }
  /** On a phone the words take the room they need, and the map the rest: the caption, then the controls. The words
      give way to the message's slip, which stands between them and the bar; where the text is so large that the window
      cannot hold the bar, a slip, a heading and the controls, the stage grows. */
  function fit(): void {
    if (!step) return;
    if (frameOf.wide) stage.style.removeProperty('--need');
    else {
      const caption = steps[step - 1]!;
      const foot = step === END ? 28 : Math.max(140, ctl.offsetHeight + 26);
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const tallest = Math.max(...picks.map((_, i) => picture.slip(i + 1)));
      stage.style.setProperty('--need', `${Math.ceil(frameOf.roof + tallest + 6 * rem + Math.max(140, ctl.offsetHeight + 26))}px`);
      frameOf.H = stage.clientHeight;
      frameOf.sheet = Math.min(Math.max(caption.scrollHeight + foot, 300), frameOf.H * 0.66, frameOf.H - frameOf.roof - picture.slip(step));
      stage.style.setProperty('--sheet', `${Math.round(frameOf.sheet)}px`);
    }
    // Where the words and the controls are now: a name of a place stands clear of them.
    const from = stage.getBoundingClientRect();
    // The words' own lines, as far as the caption shows them, the controls and the bar.
    const scroller = $('#steps').getBoundingClientRect();
    const words = $$('h2, .step__name, .step__words', steps[step - 1]!).flatMap((el) => {
      const range = document.createRange();
      range.selectNodeContents(el);
      return [...range.getClientRects()].filter((r) => r.top < scroller.bottom && r.bottom > scroller.top);
    });
    const others = [ctl, enter].map((el) => el.getBoundingClientRect());
    frameOf.keep = step === END ? [] : [...words, ...others].map((r) => [r.left - from.left, r.top - from.top, r.right - from.left, r.bottom - from.top]);
    picture.repaint();
  }
  const easing = (): boolean => enter.getAnimations({ subtree: true }).some((a) => a instanceof CSSTransition && a.playState === 'running');
  /** The foot of the small bar, and a gap. Enlarged text makes the bar taller than its one row, or puts the key under it. */
  function roof(head: number, W: number): number {
    const row = Math.min(Math.max(W * 0.042, 48), 64) + 10;
    // While the bar is still easing to its small size its height says nothing yet.
    const settled = stage.classList.contains('is-playing') && !easing();
    // (offsetHeight is whole pixels: a row's own fraction is not a taller bar.)
    return head + 6 + (settled && enter.offsetHeight > row + 1 ? enter.offsetHeight : row) + 14;
  }
  function measure(): void {
    const W = stage.clientWidth;
    const wide = W >= 1000;
    const head = $('.site-head').offsetHeight;
    const open = $('.open', stage).offsetHeight;
    const caption = $('#steps');
    frameOf.W = W;
    frameOf.H = stage.clientHeight;
    frameOf.wide = wide;
    frameOf.roof = roof(head, W);
    frameOf.capRight = wide ? caption.offsetLeft + caption.offsetWidth + 22 : 12;
    // A slip that lists a message's lines is as wide as the room beside the words, at most.
    stage.style.setProperty('--room', `${W - frameOf.capRight - 12}px`);
    stage.style.setProperty('--lift', `${-open + 6}px`);
    stage.style.setProperty('--ctl', `${ctl.offsetHeight}px`);
    frameOf.barFoot = head + open + enter.offsetHeight;
    picture.repaint();
    fit();
  }
  /** The window or the faces changed under the scene: the same step and time, placed again. */
  function remeasure(): void {
    measure();
    picture.cut();
    wait();
  }

  enter.setAttribute('role', 'button');
  const modified = (e: MouseEvent | KeyboardEvent): boolean => e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;
  /** A key with a modifier is the browser's, and one that is putting a character together is the input method's. */
  const theirs = (e: KeyboardEvent): boolean => modified(e) || e.isComposing;
  enter.addEventListener('click', (e) => {
    if (modified(e)) return; // the link opens in a new tab or window, as any link does
    e.preventDefault();
    start();
  });
  enter.addEventListener('keydown', (e) => {
    if (theirs(e)) return;
    if (e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault();
    else if (e.key === ' ') {
      e.preventDefault();
      start();
    }
  });
  // The real key works from the top of the page too, while nothing else has the focus.
  addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.repeat && !theirs(e) && document.activeElement === document.body && seen && step === 0 && scrollY < 80) start();
  });
  $('#again').addEventListener('click', () => {
    go(1, true);
    enter.focus({ preventScroll: true });
  });
  back.addEventListener('click', () => {
    if (step > 1) go(step - 1, false);
  });
  next.addEventListener('click', () => go(step + 1, playing));
  picks.forEach((el) => el.addEventListener('click', () => go(Number(el.dataset.go), true)));
  play.addEventListener('click', () => {
    playing = !playing;
    say();
    wait();
  });
  calm.addEventListener('change', () => {
    if (calm.matches) {
      // The current step goes at once to its settled state, and playing ends. Nothing starts by itself on the way back.
      if (step >= 1 && step <= LAST) t = picture.ms(step);
      playing = false;
      picture.cut();
    }
    say();
    fit();
    wait();
  });
  new IntersectionObserver(
    ([e]) => {
      seen = e!.isIntersecting;
      if (seen) wait();
    },
    { threshold: 0.25 },
  ).observe(stage);
  // The words, the bar and the controls too: their sizes change under a stage that keeps its own (enlarged text, a
  // rotation that the key is still easing through), and the picture is placed against them.
  const resized = new ResizeObserver(() => {
    const before = `${frameOf.W}x${frameOf.H}x${step ? 0 : frameOf.barFoot}`;
    measure();
    if (`${frameOf.W}x${frameOf.H}x${step ? 0 : frameOf.barFoot}` !== before) picture.cut();
    wait();
  });
  for (const el of [stage, $('.open', stage), enter, ctl]) resized.observe(el);
  // The bar's height is read once it has arrived.
  enter.addEventListener('transitionend', () => {
    measure();
    wait();
  });

  measure();
  picture.draw(0, 0, 0);
  enter.style.setProperty('--done', '0');
  // Enter pressed before this script ran was followed as the link it is, to #steps: the scene it asked for starts now.
  if (location.hash === '#steps') {
    history.replaceState(history.state, '', location.pathname + location.search);
    start();
  }
  // The faces may arrive after a reader has pressed Enter: what was measured in the fallback is measured again.
  document.fonts.ready.then(remeasure);
  document.fonts.addEventListener('loadingdone', remeasure);
}

scene();
