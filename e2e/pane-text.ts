/**
 * Every text drawn in the Network pane, as it stands now: is it whole, and does it keep off every other? It walks the text nodes, not
 * a list of selectors, so a string nobody thought of is looked at too. Handed to `page.evaluate`, so it uses nothing from outside itself.
 *
 * - `cut`: its letters pass the edge of an ancestor that hides what passes it, or of the pane.
 * - `touch`: its letters and another text's share more than half a pixel both ways, or stand on one row with less than 2px between them.
 * - `under`: a box with a ground of its own (the window, the moving words) covers its letters.
 *
 * A letter's own height is measured (its ink), not the line's. The words painted on the drawing itself, on the plates, the laptop's
 * screen and the message, lie in its perspective and are part of the picture: they are known by their slant, and left out.
 */
export type TextFault = { is: 'cut' | 'touch' | 'under'; text: string; by: string; px: number };

export function paneText(): TextFault[] {
  const pane = document.querySelector('.stage__figure')!;
  const pen = document.createElement('canvas').getContext('2d')!;
  const rounds = /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent);
  type Box = { l: number; t: number; r: number; b: number };
  type Text = { node: Node; el: Element; text: string; boxes: Box[] };
  const texts: Text[] = [];
  const grounds = new Set<Element>();
  const nameOf = (el: Element) => (el === pane ? 'the pane' : `${el.tagName.toLowerCase()}.${el.getAttribute('class') ?? ''}`);
  const boxOf = (el: Element): Box => {
    const { left: l, top: t, right: r, bottom: b } = el.getBoundingClientRect();
    return { l, t, r, b };
  };
  const seen = (el: Element): boolean => {
    // A layer the lesson does not draw still has a range's boxes, and no box of its own.
    if (getComputedStyle(el).visibility !== 'visible' || el.getBoundingClientRect().width === 0 || !el.checkVisibility()) return false;
    let opacity = 1;
    for (let at: Element | null = el; at !== null && at !== pane.parentElement; at = at.parentElement) opacity *= Number(getComputedStyle(at).opacity);
    return opacity > 0.05;
  };
  const filled = (el: Element) => !(el instanceof SVGElement) && !/^(transparent|rgba\(.*, 0\))$/.test(getComputedStyle(el).backgroundColor);

  const walk = document.createTreeWalker(pane, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const node = walk.currentNode as globalThis.Text;
    const el = node.parentElement!;
    if (node.data.trim() === '' || el.closest('style, script, title, desc') !== null || !seen(el)) continue;
    if (el instanceof SVGGraphicsElement) {
      const m = el.getScreenCTM();
      if (m === null || Math.abs(m.b) > 0.01 || Math.abs(m.c) > 0.01) continue;
    }
    const style = getComputedStyle(el);
    pen.font = style.font;
    const spacing = parseFloat(style.letterSpacing) || 0;
    const boxes: Box[] = [];
    // WebKit puts a part of an SVG text's node at a wrong height (its place along the line is right), so the line is the whole node's.
    const whole = document.createRange();
    whole.selectNodeContents(node);
    const lineBox = el instanceof SVGElement ? whole.getBoundingClientRect() : null;
    for (const word of node.data.matchAll(/\S+/g)) {
      const range = document.createRange();
      range.setStart(node, word.index);
      range.setEnd(node, word.index + word[0].length);
      const ink = pen.measureText(style.textTransform === 'uppercase' ? word[0].toUpperCase() : word[0]);
      for (const r of range.getClientRects()) {
        if (r.width === 0 || r.height === 0) continue;
        const { top, height } = lineBox ?? r;
        const scale = height / (ink.fontBoundingBoxAscent + ink.fontBoundingBoxDescent);
        const line = top + ink.fontBoundingBoxAscent * scale;
        // WebKit rounds a word's range outwards, past its own element by under a px, so that two elements on one line seem to
        // share it. There, and there alone, such a range is brought back to the element. A word that passes its element by a px
        // or more really does, and keeps its range.
        const own = rounds && !(el instanceof SVGElement) ? el.getBoundingClientRect() : null;
        const left = own !== null && own.left - r.left > 0 && own.left - r.left < 1 ? own.left : r.left;
        const right = own !== null && r.right - own.right > 0 && r.right - own.right < 1 ? own.right : r.right;
        boxes.push({ l: left, r: right - Math.max(0, spacing * scale), t: line - ink.actualBoundingBoxAscent * scale, b: line + ink.actualBoundingBoxDescent * scale });
      }
    }
    if (boxes.length > 0) texts.push({ node, el, text: node.data.trim(), boxes });
  }
  // What a style adds to an element (`::before`, `::after`) has no node: the element has to hold it, so its box is looked at, less the space round its lines.
  for (const el of pane.querySelectorAll('*')) {
    if (el instanceof SVGElement || !seen(el) || el.getClientRects().length === 0) continue;
    if (!['::before', '::after'].some((which) => /[^\s"'\\]/.test(getComputedStyle(el, which).content.replace(/^(none|normal)$/, '')))) continue;
    const { l, t, r, b } = boxOf(el);
    texts.push({ node: el, el, text: `${el.textContent!.trim()} (+)`, boxes: [{ l, r: Math.max(r, l + el.scrollWidth), t: t + 3, b: Math.max(b, t + el.scrollHeight) - 3 }] });
  }

  const out: TextFault[] = [];
  const add = (is: TextFault['is'], text: string, by: string, px: number) => out.push({ is, text: text.slice(0, 48), by: by.slice(0, 48), px: Math.round(px * 10) / 10 });
  for (const { el, text, boxes } of texts) {
    for (let at: Element | null = el; at !== null && at !== pane.parentElement; at = at.parentElement) {
      if (filled(at) && at !== pane) grounds.add(at);
      const style = getComputedStyle(at);
      if (at !== pane && (at instanceof SVGElement || (style.overflowX === 'visible' && style.overflowY === 'visible'))) continue;
      const edge = boxOf(at);
      const [l, t] = [edge.l + parseFloat(style.borderLeftWidth), edge.t + parseFloat(style.borderTopWidth)];
      const [r, b] = [edge.r - parseFloat(style.borderRightWidth), edge.b - parseFloat(style.borderBottomWidth)];
      const past = Math.max(...boxes.map((x) => Math.max(l - x.l, t - x.t, x.r - r, x.b - b)));
      if (past > 0.5) add('cut', text, nameOf(at), past);
    }
  }
  const shared = (a: Box, b: Box) => Math.min(Math.min(a.r, b.r) - Math.max(a.l, b.l), Math.min(a.b, b.b) - Math.max(a.t, b.t));
  const joined = (a: Box, b: Box) => (Math.min(a.b, b.b) - Math.max(a.t, b.t) > 3 ? 2 + Math.min(a.r, b.r) - Math.max(a.l, b.l) : 0);
  const most = (a: Box[], b: Box[]) => Math.max(...a.flatMap((x) => b.map((y) => shared(x, y))));
  texts.forEach((a, i) => {
    for (const b of texts.slice(i + 1)) {
      if (a.node.contains(b.node) || b.node.contains(a.node)) continue;
      const px = most(a.boxes, b.boxes);
      if (px > 0.5) add('touch', a.text, b.text, px);
      else if (!a.el.contains(b.el) && !b.el.contains(a.el) && a.boxes.some((x) => b.boxes.some((y) => joined(x, y) > 0))) add('touch', a.text, b.text, 0);
    }
    for (const ground of grounds) {
      if (ground.contains(a.el) || a.el.contains(ground)) continue;
      const px = most(a.boxes, [boxOf(ground)]);
      // The one that comes later is over the other: nothing in the pane has a level of its own.
      if (px > 0.5 && (ground.compareDocumentPosition(a.el) & Node.DOCUMENT_POSITION_PRECEDING) !== 0) add('under', a.text, nameOf(ground), px);
    }
  });
  return out;
}
