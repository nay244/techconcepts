// The 404 page's address bar (prototypes/d29-pages.md, "404"; rulings H1 and H14 of d29-cases.md). The text typed there
// can come from a link a stranger made, so where Enter goes is worked out here and tried against hostile input.

export const SAME_ADDRESS = 'Same address. Change it, then press Enter.';

/**
 * Typed text as a path of this site: tabs and line breaks out (the URL parser drops them, so `/<tab>/x` would read as
 * `//x`), then trimmed, then every leading slash and backslash for exactly one slash.
 */
export const typedPath = (typed: string): string => `/${typed.replace(/[\t\r\n]/g, '').trim().replace(/^[/\\]+/, '')}`;

/** `path` as an address on `origin`; null when it would leave it. */
export function onThisSite(path: string, origin: string): URL | null {
  const url = new URL(path, origin);
  return url.origin === origin ? url : null;
}

/**
 * What Enter does with the typed text on the page at `here`: the full address to go to, `'same'` when it is this page's
 * own (the fragment aside), or null when it would leave the site. Go to the address as returned: its path alone can
 * begin `//`, which a browser reads as another site.
 */
export function enterAddress(typed: string, here: { origin: string; pathname: string; search: string }): string | 'same' | null {
  const url = onThisSite(typedPath(typed), here.origin);
  if (url === null) return null;
  return typedPath(url.pathname) === typedPath(here.pathname) && url.search === here.search ? 'same' : url.href;
}
