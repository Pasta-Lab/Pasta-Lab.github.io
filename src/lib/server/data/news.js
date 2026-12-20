// @ts-nocheck
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/* Lines look like:  - * `2026-08-11` Body text with [links](...) */
const ITEM = /^-\s*(\*\s*)?`(\d{4})-(\d{2})(?:-(\d{2}))?`\s*(.+)$/;

export function parseNews(source) {
  return source
    .split('\n')
    .map((line) => line.trim().match(ITEM))
    .filter(Boolean)
    .map((match) => ({
      pinned: Boolean(match[1]),
      year: Number(match[2]),
      month: Number(match[3]),
      day: Number(match[4] || 1),
      body: match[5].trim(),
    }))
    .sort((a, b) => b.year - a.year || b.month - a.month || b.day - a.day);
}
