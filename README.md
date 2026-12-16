# Go Into Medical Billing

The website for gointomedicalbilling.com, built with Astro.

## Where things are

| To change | Edit |
|---|---|
| Launch switch, author name, ESYOH IDs | `src/config.ts` |
| Clicky visitor stats ID | `clickyId` in `src/config.ts` |
| Any guide, job, exam, path or "get hired" page | the Markdown file in `src/content/` |
| Colors and fonts | the top of `src/styles/global.css` |
| The menu | `src/components/Header.astro` |
| The sponsored school box | `src/components/Ads.astro` |
| School and pay data | `src/data/schools.json` and `src/data/pay.json` |

Add a guide by copying a file in `src/content/guides/` and changing its name. The file name becomes the web address.

The site launched December 16, 2026. Setting `launched` to `false` hides it from search engines again.

## Still to do

1. Once ESYOH approves the site, add the IDs and set `live` to `true`.

## Contact form

`worker/index.js` emails each message using Cloudflare Email Service. The address it sends to is a secret named `CONTACT_TO`, set in the Cloudflare dashboard under the Worker's settings. It isn't in this repo because the repo is public. The address must be verified under Email Routing, Destination Addresses.

## Run it on your computer

Needs Node 22.23.4 or newer.

    npm install
    npm run dev

## Publish

Cloudflare builds and publishes every push to `main`: build command `npm run build`, deploy command `npx wrangler deploy`.
