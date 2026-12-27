# Gemma Vet Website (`www.gemma.vet`)

Marketing, legal and redirect site for [Gemma Vet](https://www.gemma.vet), built with [Astro](https://astro.build) as a fully static site and deployed to GitHub Pages by [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

## Develop

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # static output in ./dist
npm run preview  # serve ./dist
```

## Structure

| Path | Purpose |
| --- | --- |
| `src/data/site.ts` | Links, stats, board of advisors, testimonials and FAQs (single source of truth for copy) |
| `src/layouts/Base.astro` | `<head>` (SEO, Open Graph, Smart App Banner, JSON-LD), header and footer |
| `src/components/` | Sections and UI (phone/SMS mockups, FAQ, CTA, store badges, icons) |
| `src/lib/` | Small helpers (`nowrap.ts`: names that must never wrap) |
| `src/pages/` | Routes (see below) |
| `src/assets/` | Photos and board portraits (optimized to WebP at build time) |
| `public/` | Fonts, logos, store badges, favicons, share image, `robots.txt` |

## Routes

| Route | Notes |
| --- | --- |
| `/` | Dual-audience home |
| `/vets` | For veterinary teams |
| `/pet-parents` | For pet parents |
| `/about` | Story and board of advisors (`/about#board`) |
| `/contact` | Contact form (EmailJS `contactform` template) |
| `/privacy` | Privacy policy — **linked from the App Store, Google Play and the app** (`ApiConsts.privacyPolicyUrl`) |
| `/delete` | Account-deletion instructions — **required by Google Play** |
| `/app` | Redirects phones to the App Store / Google Play |
| `/join`, `/join/<code>`, `/session/<id>[/posts\|/feedback]` | Forwarded to `app.gemma.vet` (`/join` page and `404.astro`) |
| `/howItWorks` | Legacy URL → `/vets` |

Keep `/privacy`, `/delete`, `/app` and the forwarders working — deployed app builds, store listings and old SMS/email links depend on them.
