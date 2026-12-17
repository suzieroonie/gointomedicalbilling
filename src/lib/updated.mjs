// When each page last changed in a way a reader would care about. Used for the byline, the page code and the sitemap.
// After a real edit, add or change the page's line. Don't bump dates for tiny fixes.
export const DEFAULT = '2026-12-16';
export const CHANGED = {
  // '/guides/cost/': '2027-01-10',
  '/privacy/': '2026-12-17',
};
export const updated = (path) => CHANGED[path] ?? DEFAULT;
export const longDate = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
