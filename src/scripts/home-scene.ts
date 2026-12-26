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
  const frameOf: Frame = { W: 0, H: 0, wide: true, barFoot: 0, sheet: 0, roof: 0, capRight: 0 };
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
    fit();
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
  function start(): void {
    stage.classList.add('is-starting');
    setTimeout(() => stage.classList.remove('is-starting'), 1100);
    enter.classList.add('is-down');
    setTimeout(() => enter.classList.remove('is-down'), 190);
    // To the top of the page; where the stage is taller than the window, far enough for its foot, so the caption and the controls show.
    const short = stage.offsetHeight > innerHeight;
    const top = stage.getBoundingClientRect().top + scrollY + (short ? stage.offsetHeight - innerHeight : 0);
    if (Math.abs(scrollY - top) > (short ? 1 : 80)) scrollTo({ top, behavior: calm.matches ? 'auto' : 'smooth' });
    clearTimeout(pending);
    pending = window.setTimeout(
      () => {
        measure();
        go(1, true);
      },
      calm.matches ? 0 : 150,
    );
  }
  /** On a phone the words take the room they need, and the map the rest: the caption, then the controls. */
  function fit(): void {
    if (frameOf.wide || !step) return;
    const caption = steps[step - 1]!;
    const foot = step === END ? 28 : Math.max(140, ctl.offsetHeight + 26);
    frameOf.sheet = Math.min(Math.max(caption.scrollHeight + foot, 300), frameOf.H * 0.66);
    stage.style.setProperty('--sheet', `${Math.round(frameOf.sheet)}px`);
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
    frameOf.roof = head + 6 + Math.min(Math.max(W * 0.042, 48), 64) + 10 + 14;
    frameOf.capRight = wide ? caption.offsetLeft + caption.offsetWidth + 22 : 12;
    stage.style.setProperty('--lift', `${-open + 6}px`);
    stage.style.setProperty('--enter', `${enter.offsetHeight}px`);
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
