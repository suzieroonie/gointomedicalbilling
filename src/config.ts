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
  // Online programs table on state school pages. A test at Jill's request (December 18, 2026):
  // Alabama only for now. Add state slugs here, or set to 'all', once she's happy with the look.
  stateWidget: '940985',
  stateWidgetPages: ['alabama'] as string[] | 'all',
};
