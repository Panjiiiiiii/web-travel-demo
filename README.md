# Maju Jaya Tour & Travel — demo website

SEO-focused marketing site (demo) for an intercity travel business in East Java.
Next.js (App Router, TypeScript), Tailwind CSS, fully static, deployable to Vercel.
No CMS, database, login or payments: all content lives in `src/data/*.ts`.

> ⚠️ **Demo with fake data.** The site is **noindex by default** (see `NEXT_PUBLIC_ALLOW_INDEXING`).

## Quick start

```bash
pnpm install
cp .env.example .env.local
pnpm dev              # http://localhost:3000
pnpm check            # lint + typecheck + build (zero warnings)
```

Quality scripts (run against a production server: `pnpm build && pnpm start`):

```bash
node scripts/seo-audit.mjs http://localhost:3000   # titles, descriptions, canonical, OG, H1, JSON-LD, alt
scripts/lighthouse.sh http://localhost:3000 / /travel-reguler/malang-blitar   # mobile Lighthouse
```

## Environment variables

| Name | Example | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://web-travel-demo.vercel.app` | Base for canonical, OG, sitemap, JSON-LD. No trailing slash. |
| `NEXT_PUBLIC_WA_NUMBER` | `6281200000000` | Format `62812xxxxxxx`. The default is a dummy number. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `false` | `false` → `robots.txt` `Disallow: /` + `<meta name="robots" content="noindex, nofollow">`. Set `true` **only** in production on the real domain. |

These are `NEXT_PUBLIC_*` values, so they are inlined at **build time**. Redeploy after changing them.

## Structure

```
src/app/                     routes (all statically generated)
  page.tsx                   home (TravelAgency JSON-LD)
  travel-reguler/[rute]/     4 route pages via generateStaticParams
  carter/, open-trip/[slug]/, blog/[slug]/, kontak/, not-found.tsx
  sitemap.ts, robots.ts      dynamic sitemap + env-controlled robots
  **/opengraph-image.tsx     dynamic OG images (next/og)
  logo.png/route.tsx, icon.tsx, apple-icon.tsx   placeholder "MJ" logo / favicons
src/components/              Header, Footer, PlaceholderImage, BookingForm (client), JsonLd, Breadcrumbs, ...
src/data/                    site, routes, vehicles, trips, posts, testimonials, faqs  (edit content here)
src/lib/                     formatRupiah, metadata builder, JSON-LD builders, WhatsApp link helper
docs/reference-notes.md      patterns adopted from reference sites
```

## Replacing placeholders

- **Photos:** pass `src="/foto/xxx.jpg"` to `<PlaceholderImage>`. The caption hides automatically and the image goes through `next/image` optimization.
- **Logo:** replace the "MJ" mark in `src/components/Logo.tsx`, `src/app/logo.png/route.tsx` and `src/app/icon.tsx`.
- **Business data:** `src/data/site.ts` (address, email, hours). Everything marked `DUMMY` must be replaced.
- **Map:** `/kontak` shows a placeholder; swap it for a static map image or a lazy-loaded embed.

## Deploy (Vercel)

1. Import the GitHub repo in Vercel (framework preset: Next.js, package manager: pnpm).
2. Set the three env vars for Preview and Production.
3. Push to a branch for a preview deploy, then promote or merge to `main` for production.
