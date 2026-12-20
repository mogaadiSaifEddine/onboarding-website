# User Onboarder — marketing website

SEO-first marketing site for **User Onboarder** (the app in `mogaadiSaifEddine/user-guider`). Next.js 15 App Router + Tailwind v4, exported as **static HTML** so every page is fully crawlable without JavaScript.

## Run

```bash
npm install
npm run dev        # http://localhost:3001
npm run build      # writes the static site to out/
```

Deploy the `out/` folder to any static host (Vercel, Netlify, Cloudflare Pages, S3, nginx).

## Configure (`.env.local`, see `.env.example`)

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical domain of this site — used for canonical URLs, sitemap, robots, OG tags. **Set before launch.** |
| `NEXT_PUBLIC_APP_URL` | The app's dashboard URL (e.g. `https://user-guider.vercel.app/app`). Sign-up, log-in and docs links use its host. |

## Pages

| Route | Search intent |
| --- | --- |
| `/` | no-code product tours / user onboarding software |
| `/features/` | feature overview |
| `/features/<slug>/` | one page per guide type (product tours, checklists, announcements, hotspots, surveys, resource center, inline cards) and per platform feature (session replay, analytics & goals, users & companies, knowledge base, product updates, targeting, languages, visual builder, publishing, themes & team, security & privacy, developer API) |
| `/pricing/` | pricing |
| `/compare/` | hub: alternatives to onboarding tools |
| `/compare/<tool>-alternative/` | "UserGuiding / Userpilot / Appcues / Pendo / WalkMe / Whatfix / Chameleon / Userflow / Product Fruits / Intro.js alternative" — list in `src/lib/competitors.ts` (add an entry → new page, sitemap, footer, llms.txt) |

## SEO built in

- Unique `<title>`, meta description and canonical per page (`src/lib/seo.ts`)
- Open Graph / Twitter cards with `public/og.png` (regenerate: `node scripts/og.mjs`, needs Playwright)
- JSON-LD: Organization, WebSite, SoftwareApplication with offers, FAQPage, BreadcrumbList, ItemList
- AI assistants: `robots.txt` names and allows the ChatGPT, Claude, Gemini, Copilot, Perplexity, Apple, Meta and other AI crawlers; `/llms.txt` (index) and `/llms-full.txt` (full text) are generated from the same data as the pages (`src/lib/llms.ts`)
- `sitemap.xml`, `robots.txt`, web manifest, one `<h1>` per page, semantic sections, skip link, alt/aria labels
- Static HTML, self-hosted fonts (`next/font`), lazy video with poster frames

## Where to edit

- Copy, nav, **pricing** and FAQ: `src/lib/site.ts`
- Feature pages: `src/lib/features.ts` (add an entry → new page + sitemap + llms.txt entry; `category: "platform"` puts it under Platform instead of guide types). Card illustrations: `PatternArt` in `src/components/blocks.tsx`.
- Brand tokens: `src/app/globals.css` (same palette and Manrope font as the app)
- Demo clips: `public/media/*.webm` (copied from the app's `public/landing/`)

## Before launch

- [ ] Real domain in `NEXT_PUBLIC_SITE_URL`, app URL in `NEXT_PUBLIC_APP_URL`
- [ ] **Pricing is placeholder** — the app has no billing yet. Replace plans in `src/lib/site.ts` and the pricing FAQ in `src/app/pricing/page.tsx`
- [ ] Contact email (`hello@useronboarder.com` placeholder) in `src/lib/site.ts`
- [ ] Review the UserGuiding comparison rows in `src/app/compare/userguiding-alternative/page.tsx` and the one-line competitor descriptions in `src/lib/competitors.ts`
- [ ] Submit the sitemap in Google Search Console

## Search engines and indexing

- **Site address**: `NEXT_PUBLIC_SITE_URL`, else Vercel's production domain, else
  `https://onboarding-website-three.vercel.app`. Set it when a custom domain goes live.
- **Search Console / Bing Webmaster Tools**: add the site, pick the "HTML tag" method and put the code
  in Vercel as `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION`, redeploy, then submit
  `/sitemap.xml` in both.
- **IndexNow** (Bing, Yandex, …; Bing also feeds ChatGPT search and Copilot): the key is in
  `src/lib/site.ts` and served at `/<key>.txt`. `.github/workflows/indexnow.yml` pings after every
  production deploy; run it by hand with `npm run indexnow` (`SITE_URL=` to override).
- **Comparison pages**: per-tool copy lives in `src/lib/competitors.ts` (`fit`, `focus`, `note`, `faq`).
  Write only about our product; never state facts about theirs.
