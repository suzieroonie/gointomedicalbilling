# Go Into Medical Billing

The website for gointomedicalbilling.com, built with Astro.

## Where things are

| To change | Edit |
|---|---|
| Launch switch, contact email, author name, ESYOH IDs | `src/config.ts` |
| Any guide, job, exam, path or "get hired" page | the Markdown file in `src/content/` |
| Colors and fonts | the top of `src/styles/global.css` |
| The menu | `src/components/Header.astro` |
| The sponsored school box | `src/components/Ads.astro` |
| School and pay data | `src/data/schools.json` and `src/data/pay.json` |

Add a guide by copying a file in `src/content/guides/` and changing its name. The file name becomes the web address.

## Before launch

1. In `src/config.ts`, set `launched` to `true`. Until then search engines are told to stay away and sample school listings show.
2. Add a contact email.
3. Once ESYOH approves the site, add the IDs and set `live` to `true`.

## Run it on your computer

Needs Node 22.23.4 or newer.

    npm install
    npm run dev

## Publish

Cloudflare builds and publishes every push to `main`: build command `npm run build`, deploy command `npx wrangler deploy`.
