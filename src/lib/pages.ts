import { getCollection } from 'astro:content';
export const BASE: Record<string, string> = { guides: '/guides/', careers: '/careers/', certs: '/certifications/', paths: '/paths/', hired: '/get-hired/' };
export const loose = [
  { url: '/what-is-medical-billing/', short: 'What is medical billing?', blurb: 'The job in plain words, from check-in to paid claim.' },
  { url: '/is-it-for-me/', short: 'Is it for me?', blurb: 'An honest look at who enjoys this work and who does not.' },
  { url: '/test-your-skills/', short: 'Test your skills', blurb: 'Fix three denied claims and see if you like the work.' },
  { url: '/find-my-path/', short: 'Find my path', blurb: 'Six questions, one starting plan.' },
  { url: '/cost-calculator/', short: 'Cost calculator', blurb: 'Add up the whole bill and see how long it takes to earn back.' },
  { url: '/compare-schools/', short: 'Compare schools', blurb: 'Put three schools side by side.' },
  { url: '/schools/', short: 'Schools by state', blurb: 'More than 650 schools, with prices where they report them.' },
  { url: '/schools/online/', short: 'Online schools', blurb: 'Schools that report a distance option.' },
  { url: '/research/medical-billing-school-prices/', short: 'School price study', blurb: 'What 366 schools charge, and which states cost least.' },
  { url: '/pay/', short: 'Pay by state', blurb: 'Both jobs, every state, adjusted for living costs.' },
];
export async function allPages() {
  const out: any[] = [...loose];
  for (const c of Object.keys(BASE)) for (const e of await getCollection(c as any)) out.push({ url: BASE[c] + e.id + '/', short: e.data.short, blurb: e.data.blurb, order: e.data.order, group: e.data.group, col: c, h1: e.data.h1 });
  return out;
}
export const inCol = async (c: string) => (await allPages()).filter((p) => p.col === c).sort((a, b) => a.order - b.order);
