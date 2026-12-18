// One place for the switches you'll actually change.

// LAUNCH SWITCH. While this is false, search engines are asked not to index
// the site and the sample school listings can show. Set it to true on launch day.
const launched = true;

export const site = {
  name: 'Go Into Medical Billing',
  url: 'https://gointomedicalbilling.com',
  launched,
  // Shown as a byline on guides once filled in. Use real people only.
  author: 'Jill Caren',
  reviewer: '',
  // The seven-day email course on the homepage. Turn on once an email service is connected.
  emailCourse: false,
  updated: 'December 16, 2026',
  // Clicky visitor stats (clicky.com). Blank turns tracking off.
  clickyId: '101516375',
};

// ESYOH. Until the site is approved, leave `live` false and the IDs blank.
export const esyoh = {
  live: false,
  showSample: !launched,
  pixelId: '',
  widgetId: '',
  domain: 'gointomedicalbilling.com',
  // Online programs list on state school pages, below the school list. Tested on Alabama, then
  // turned on for every state at Jill's request (December 18, 2026). City pages don't have it.
  // To limit it again, list state slugs here instead, e.g. ['alabama'].
  stateWidget: '940985',
  stateWidgetPages: 'all' as string[] | 'all',
  // ZIP code search in a callout in the hero of each state page (December 18, 2026).
  heroWidget: '931799',
  heroWidgetResults: '2',
  heroWidgetPages: 'all' as string[] | 'all',
  // The same ZIP search callout on city pages (December 18, 2026). false turns it off there.
  heroWidgetOnCities: true,
  // The online programs list below the school list on city pages too (December 18, 2026). false turns it off there.
  stateWidgetOnCities: true,
  // The online programs list below the school list on /schools/online/ too (December 18, 2026).
  stateWidgetOnOnlinePage: true,
  // The ZIP search callout in the hero of /schools/online/ too (December 18, 2026).
  heroWidgetOnOnlinePage: true,
  // Pay page (December 18, 2026, swapped at Jill's request): the ZIP search in the hero with the offset design,
  // and the two-school programs list (compact table layout) between the state and city tables.
  zipOnPayPage: true,
  payListWidget: '940985',
  payListOn: true,
  // A test at Jill's request (December 18, 2026): widget 865487, two results, at the bottom of the pay page only.
  payBottomWidget: '865487',
  payBottomOn: true,
  // Also a test (December 18, 2026): widget 931799 with two results, right above 865487, to compare them.
  payCompareOn: true,
};
