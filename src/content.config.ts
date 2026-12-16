import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
const page = z.object({
  title: z.string(),          // browser tab and Google result
  description: z.string(),
  h1: z.string(),
  lead: z.string(),
  short: z.string(),          // name used in menus and cards
  blurb: z.string(),          // one line used on cards
  order: z.number().default(50),
  group: z.string().optional(),
  pay: z.enum(['biller', 'coder']).optional(),
  facts: z.array(z.tuple([z.string(), z.string()])).default([]),
  faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  sources: z.array(z.object({ t: z.string(), u: z.string() })).default([]),
  related: z.array(z.string()).default([]),
});
const col = (name: string) => defineCollection({ loader: glob({ pattern: '**/*.md', base: `./src/content/${name}` }), schema: page });
export const collections = { start: col('start'), guides: col('guides'), careers: col('careers'), certs: col('certs'), paths: col('paths'), hired: col('hired') };
