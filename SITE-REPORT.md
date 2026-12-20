# Site review: onboarding-website-three.vercel.app

**Date:** 20 December 2026. This covers every check that can be run without account access. The checks that need Search Console, analytics or real visitors are listed at the end.

## Scorecard

| Area | Result | Status |
|---|---|---|
| Speed (Lighthouse, phone, all 34 pages) | Performance 95–100 (average 98.8). Main content loads in 1.7–2.4 s. Nothing jumps around (CLS 0). Blocking time 32–224 ms. | ✅ Good |
| Accessibility | Lighthouse 100 on every page. axe finds no issues at 390 px and 1440 px. Buttons are at least 44 px. | ✅ Good |
| Best practices | Lighthouse 100 on every page. No console errors or failed requests. | ✅ Good |
| Technical SEO | Lighthouse SEO 100 everywhere. Crawler: 0 errors and 0 warnings on 36 pages. All 34 sitemap URLs return 200. Canonicals are correct and every page has one h1. Titles are 30–60 characters, descriptions 120–160. | ✅ Good |
| Structured data | Organization, WebSite, SoftwareApplication with Offers, VideoObject, FAQPage, BreadcrumbList and ItemList. All of it parses. | ✅ Good |
| Security headers | HSTS was the only one. **Fixed:** nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy and COOP are now on every page. | ✅ Fixed |
| Caching | Recordings (0.2–0.7 MB each) were downloaded fresh on every visit. **Fixed:** they are now cached for 7 days, social images for 1 day. | ✅ Fixed |
| AI access | robots.txt allows the AI crawlers. llms.txt and llms-full.txt are served. | ✅ Good |
| **Search visibility** | **No pages found in search results.** A `site:` search returns nothing, and neither does "User Onboarder". | ❌ Needs the owner |
| **Authority** | 1 referring domain (Seobility). The site is on a `vercel.app` subdomain. | ❌ Needs the owner |
| **Trust signals** | No customer logos, testimonials, ratings, case studies or security page. Competitors all show these. | ❌ Needs real data |
| Signups | Not measurable yet: there are no analytics. | ⚪ Needs tracking |

## Tools used

- **Lighthouse 12:** all sitemap URLs on the live site, phone settings, plus desktop on key pages.
- **axe-core in Playwright:** at 390 px and 1440 px, after scrolling each page through so the scroll animations finish.
- **Crawler:** titles, descriptions, canonicals, Open Graph tags, JSON-LD, headings, links and the sitemap.
- **curl:** headers, caching, redirects (http to https, adding the trailing slash) and the 404 page.
- **Content:** word count per page.
- **Search engine research:** `site:` checks, the top results for 8 target keywords, and a review of two competitor homepages and two competitor "X alternative" pages: UserGuiding and Userpilot.
- **Seobility check** (run by you): 83% on the homepage, then fixed.

## Findings

### What competitors have that we don't

The pages compared: userguiding.com/alternatives/userpilot, userpilot.com/options/userguiding-alternative, and both vendors' homepages.

- **Proof.** Competitors show 1,000–2,000+ customer logos, G2 ratings (4.6–4.7), named testimonials, case studies with numbers, SOC 2 or GDPR badges and integration lists.
- **Depth.** Their "X alternative" pages run 1,600–4,000 words and include a price comparison, an author, a "last updated" date, and a note on how the comparison was made.
- **Ranking for comparison searches.** "X alternative" searches are held by G2, Capterra, Gartner, AlternativeTo and those long vendor articles. A new site gets there by being **listed** on those sites, not by outranking them.

### What we do better

- **Differentiators:** we have clear, concrete ones that competitors don't stress:
  - building without a browser extension
  - self-hosting
  - a built-in UserGuiding importer
  - steps that wait for a hover or typed input
  - and/or page rules
  - goal lift
  - one-click AI translation
- **Demos and pricing:** we show real demo recordings and a transparent free plan.
- **Speed:** we're faster. Their pages are heavier.

### Searches a new site can realistically rank for

- "migrate from UserGuiding" / "UserGuiding import"
- "self-hosted product tour tool"
- "product tour without Chrome extension"
- "in-app NPS survey"
- "Intro.js alternative" / open-source tour library searches

## Fixes made in this round

1. **Security headers** on every page, and longer caching for recordings and social images (`vercel.json`).
2. **UserGuiding comparison page:** it is the most important comparison and was the thinnest, at 349 words. It is now 675 words. The new content comes from the importer's own documentation:
   - a table of what each UserGuiding item becomes
   - an honest "worth redoing by hand" list
   - six migration FAQs (account untouched, selectors, drafts, images)
3. **New page `/self-hosted/`:** it targets the self-hosted searches and is built from the app's README and Docker setup:
   - the four containers
   - three setup steps
   - the plan
   - five FAQs

   It is added to the sitemap, the footer, llms.txt and the social images, and IndexNow was pinged.
4. **Checklist page:** its title now targets *in-app* onboarding checklists. "Onboarding checklist" searches mostly mean HR new-hire checklists.
5. **Earlier in this session:**
   - Cards no longer stay faded when a page opens.
   - All buttons are at least 44 px.
   - The "How it works" story works on phones.
   - The demo reel is in the site's own design.
   - The Seobility issues are fixed: alt text, link text, headings and the h1.

**Left as is:**
- **Old-browser code:** about 11 KiB of it remains. It comes from Next.js's own framework bundle, not from site code, and costs about 0–2 performance points.
- **Sitemap dates:** every page shares one "last modified" date. That's accurate today because every page changed this month.

## What needs you (in order of impact)

1. **Google Search Console and Bing Webmaster Tools.**
   - Set `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` in Vercel and redeploy.
   - Submit `/sitemap.xml`.
   - Request indexing for `/`, `/compare/userguiding-alternative/` and `/self-hosted/`.

   Until this is done, nothing will show up in search.
2. **A custom domain:** for example useronboarder.com. Set `NEXT_PUBLIC_SITE_URL` to it. A `vercel.app` subdomain carries no brand trust.
3. **Listings, the realistic route into "X alternative" searches:**
   - G2 (Digital Adoption Platforms)
   - Capterra / GetApp
   - AlternativeTo: mark it as an alternative to UserGuiding, Appcues and Userpilot
   - Product Hunt
   - SaaSHub
   - TrustRadius
   - outreach to independent listicles: cpoclub.com, prodpad.com, rocketlane.com, posthog.com/compare
   - a "Show HN" or dev.to post for first backlinks
4. **Real trust content:** customer logos, 2–3 testimonials, one case study with a number, and a security page (where data is hosted, GDPR). I can build the sections as soon as you have the material. Nothing will be invented.
5. **Analytics:** Vercel Analytics, or your own User Onboarder script for session replay on the site. This makes it possible to measure demo engagement and clicks on "Start free".
6. **Competitor prices on the comparison pages:** only if you want them. They need a source and a "checked on" date, and they must be kept up to date.

## How to judge it from here (check in 4–6 weeks)

| Metric | Target | Where to look |
|---|---|---|
| Pages indexed | 34 of 34 | Search Console → Pages |
| Impressions | Growing month over month | Search Console → Performance |
| Core Web Vitals (real visitors) | All "Good" | Search Console → Core Web Vitals |
| Visitors who scroll past the demo | > 50% | Analytics or session replay |
| Visitors who click "Start free" | 2–5% | Analytics |
| AI assistants mention you for "UserGuiding alternative" | Yes | Ask ChatGPT, Claude, Gemini and Perplexity monthly |
