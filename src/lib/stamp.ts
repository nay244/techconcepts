// The day a check passed, in words. Nothing from the content registry, so the lesson page's island can show it too.

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** '2026-11-08' as '8 Nov 2026'. */
export function stampDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  const name = MONTHS[(month ?? 0) - 1];
  if (year === undefined || day === undefined || name === undefined) throw new RangeError(`"${iso}" is not a YYYY-MM-DD date.`);
  return `${day} ${name} ${year}`;
}
