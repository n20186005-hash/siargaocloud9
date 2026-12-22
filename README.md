# Cloud 9 Siargao Visitor Guide

A one-page, English (Philippines) visitor guide for Cloud 9 Surfing Area in General Luna, Siargao. Built with Astro, Tailwind CSS and TypeScript and deployed as static assets on Cloudflare Workers.

## Runtime

- Node.js: `24.18.1` (`.node-version` and `engines`)
- pnpm: `11.21.0` (`packageManager` and `engines`)
- Astro: `7.2.0`
- Tailwind CSS: `4.3.3`
- TypeScript: `6.0.3`
- Wrangler: `4.113.0`

All package versions are exact; the lockfile is committed.

## Local development

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Validation:

```bash
pnpm check
pnpm build
```

## Production domain

The production origin has exactly one project-level configuration point: the `site` constant in `astro.config.ts`.

It is set to `https://siargaocloud9.org`. That single value drives every absolute URL the site emits:

- `<link rel="canonical">` on `/` and `/fil/`;
- `og:url`, `og:image`, `twitter:*` tags;
- absolute `hreflang` alternate URLs (required by Google — relative hreflang values are ignored);
- absolute `url` / `image` fields in JSON-LD;
- `@astrojs/sitemap`, which emits `sitemap-index.xml` into `dist/`.

If the domain ever changes, update that one constant and rebuild; nothing else references the host.

## HTTPS-only delivery (HTTP → HTTPS 301)

Search Console must only ever see the HTTPS origin. Three layers provide that:

1. **`worker/index.js` (code-level, always on)** — the Worker 301-redirects any `http://` request to the equivalent `https://` URL before serving assets. This guarantees HTTPS even if a request bypasses the edge rewrite.
2. **Cloudflare dashboard (authoritative, do this once)** — SSL/TLS → Edge Certificates → **Always Use HTTPS: On**. This issues the 301 from `http://siargaocloud9.org/*` to `https://siargaocloud9.org/*`. Also keep **Automatic HTTPS Rewrites** on.
3. **`public/_headers`** — ships `Strict-Transport-Security` plus hardening headers and a seven-day cache policy for `/images/*`, applied by Workers Static Assets to static asset responses.

`_redirects` cannot do this: Cloudflare's `_redirects` support applies to file paths only and explicitly does not support domain-level redirects.

## Search Console / SEO checklist

- `public/robots.txt` allows everything and points to the generated `https://siargaocloud9.org/sitemap-index.xml`.
- Each page emits `TouristAttraction` (with `LocalBusiness`) and `FAQPage` JSON-LD, both generated from `src/i18n/ui.ts`, so English and Filipino stay in sync.
- Titles, meta descriptions and Open Graph copy live in the `meta` block of each language in `src/i18n/ui.ts`. Keep them intentional: `title` under ~60 characters, `description` under ~160.
- After a deploy, submit the HTTPS sitemap once in Search Console and request indexing for `/` and `/fil/`.

## Cloudflare Workers

The site is fully static, so Wrangler deploys `./dist` through Workers Static Assets; no server adapter, database, login or CMS is used.

```bash
pnpm deploy
```

## Visitor itinerary privacy

The trip-list feature uses only browser `localStorage` under the key `cloud9-siargao-itinerary-v1`. It has no API calls and sends no itinerary data to a server.

## Weather and external information

Weather and marine links lead to PAGASA's regional forecasts and warnings. The site does not automatically fetch weather data. Following an external link connects the visitor to the destination provider; the trip list remains on this device.

## Media

Attraction photos are stored locally in `public/images`. Attribution is included in the site footer; all four supplied photos are CC BY-SA 4.0 files from Wikimedia Commons. The logo and all favicon sizes are local assets and share the same wave / sun / boardwalk visual mark.
