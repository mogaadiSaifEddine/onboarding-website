# SEO Audit Report

**Site**: https://onboarding-website-three.vercel.app
**Date**: 2026-12-20
**Pages analyzed**: 34 indexable pages + 404 (static build), Lighthouse on the live site
**Overall score before fixes**: 72/100

How it was checked: a crawler over every built page (titles, descriptions, canonicals, Open Graph,
Twitter, headings, images, JSON-LD, internal links, orphans, sitemap coverage), 5-gram similarity
between pages, Lighthouse (mobile) on the live deployment, and HTTP checks of every outbound app link.

## Critical issues (must fix)

- [x] **Canonical URLs, sitemap, robots.txt, llms.txt and og:image all point to `useronboarder.com`,
  a placeholder domain that doesn't resolve.** Google reads each canonical as "the real page is on
  another site", and link previews show a broken image. — `src/lib/site.ts:11`
  Fix: the site URL now comes from `NEXT_PUBLIC_SITE_URL`, then Vercel's production domain
  (`VERCEL_PROJECT_PRODUCTION_URL`), then `https://onboarding-website-three.vercel.app`.
- [x] **Every "Start free", "Log in" and "Docs" link points to `app.useronboarder.com`, which doesn't
  resolve** (broken outbound links on every page). — `src/lib/site.ts:12`
  Interim fix: defaults to where the app is deployed, `https://guides.locatify.com` (all 25 linked
  paths return 200). **Open question:** confirm the address these buttons should use; override with
  `NEXT_PUBLIC_APP_URL`.

## Warnings (should fix)

- [x] **All 34 titles are over 60 characters** (68–89), so Google truncates them. — `src/lib/seo.ts`, `features.ts`, compare pages
- [x] **5 descriptions over 160 characters** (home, /features/, /compare/, analytics, localization).
- [ ] **The 9 competitor pages are 77% identical** (5-gram overlap): the same template with only the
  name and two sentences changed. Risk: treated as thin/duplicate and left out of the index. —
  `src/app/compare/[slug]/page.tsx`
  Planned fix (not done yet): give each page its own "who it suits" copy, three matching features,
  an honest "worth knowing" note and its own FAQ entries.
- [x] **Homepage title doesn't contain "user onboarding"**, the core search term.

## Opportunities (nice to have)

- [x] One generic `og.png` for every page: per-page social images now show each page's headline,
  written as real files at `/og/<page>.png` (`src/app/og/[file]/route.ts`).
- [x] Sitemap `lastmod` was the build time on every page, which tells crawlers that every page changed on
  every deploy; `changefreq`/`priority` are ignored by Google. Now a single content date.
- [x] `Host:` in robots.txt is a Yandex-only directive; removed.
- [ ] Contact address `hello@useronboarder.com` (pricing, self-hosted plan) is on the placeholder domain.
- [ ] Pricing figures are placeholders (see README pre-launch checklist).
- [ ] Add `sameAs` links (LinkedIn, X, GitHub) to the Organization schema once those profiles exist.
- [ ] Next.js ships ~11 KB of legacy polyfills (Lighthouse "legacy JavaScript"); not worth a custom build.

## Passing

- robots.txt allows all crawlers and 21 named AI crawlers; sitemap lists all 33 pages; 404 is `noindex`.
- One `<h1>` per page, no skipped heading levels, no empty headings.
- Every image has alt text; demo videos are labelled.
- Canonical, Open Graph and Twitter Card tags on every page; `lang="en"`; viewport set.
- JSON-LD parses everywhere: Organization, WebSite, SoftwareApplication with offers, FAQPage,
  BreadcrumbList, ItemList.
- No broken internal links, no orphan pages, at most 96 links per page.
- Feature pages are distinct (13% average overlap), 340–490 words each.
- Lighthouse on the live site (mobile): performance 97–98, SEO 100, accessibility 100, best practices 100;
  LCP 1.6–2.1 s, CLS 0.
- llms.txt and llms-full.txt for AI assistants.

---

# Re-audit after fixes (live site, 2026-12-20)

**Pages analyzed**: 33 (every sitemap URL fetched from the live site)
**Overall score**: 88/100 (was 72)

## Critical issues

- [x] **Share images didn't load cleanly** (found in this re-audit, caused by the first round of fixes):
  each `og:image` answered with a 308 redirect to a trailing-slash URL, then `application/octet-stream`.
  Facebook, LinkedIn and X can refuse that. Fixed: images are now real `.png` files at `/og/<page>.png`.

## Warnings

- [x] **Comparison pages were 77% identical.** Each now has its own fit, three matched features, an honest
  "worth knowing" note and two specific FAQs: average similarity 26% (max 32%).
- [ ] **Sign-up / log-in / docs links go to `guides.locatify.com`**: they work (all 25 outbound links return 200),
  but the address is awaiting confirmation.

## Opportunities

- [ ] `hello@useronboarder.com` contact address and pricing are still placeholders.
- [ ] `sameAs` profile links in the Organization schema once social profiles exist.
- [ ] Homepage total blocking time 280 ms in one Lighthouse run (others 100–150 ms): the demo-tabs and
  video client code; fine today, watch it if more client components are added.

## Passing

- All 33 sitemap URLs return 200; URLs without a trailing slash 308 to the canonical form; unknown URLs 404;
  HTTPS with HSTS preload.
- Canonicals, sitemap, robots.txt and llms.txt all on `onboarding-website-three.vercel.app`.
- Titles 45–60 characters and unique; descriptions under 160 and unique; one h1 per page; no heading skips.
- Open Graph and Twitter tags on every page; JSON-LD valid (Organization, WebSite, SoftwareApplication,
  FAQPage, BreadcrumbList, ItemList).
- No broken internal links, no orphans, no broken outbound links.
- Lighthouse (mobile, live): SEO 100, accessibility 100, best practices 100, performance 93–99;
  LCP 1.8–2.2 s, CLS 0.

## Indexing additions (2026-12-20)

- [x] Search Console / Bing verification meta tags from `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION`.
- [x] IndexNow key file, `npm run indexnow`, and a GitHub workflow that pings after each production deploy.
- [ ] Owner action: verify the site in Search Console and Bing Webmaster Tools and submit the sitemap.

---

# Third audit (live site, 2026-12-20)

**Pages analyzed**: 33 + 404. **Score**: 93/100 (was 88).

Fixed in this round:
- [x] Demo videos had no structured data: `VideoObject` (name, description, thumbnail, duration, upload
  date) on the 7 feature pages with a clip and on the homepage, so they can show in video results.
- [x] Pricing had no offer data: `SoftwareApplication` with an `Offer` per priced plan.
- [x] Homepage software data had no image: `image` and `screenshot` added.
- [x] Decorative browser-bar label still showed the placeholder domain; it now shows the app's host.
- [x] 404 page linked only to the homepage: now also links to features, product tours, session replay,
  pricing and alternatives.
- [x] Body text under 16px on phones (DefRows descriptions, pricing lists and blurbs): raised to 16px / 15px.

Still open (owner decisions):
- [ ] "Talk to us" CTA emails `hello@useronboarder.com`, a domain that can't receive mail. Left as is (CTA links unchanged on request).
- [ ] Software rich results in Google need real `aggregateRating` / reviews; add them once you have genuine reviews (never invent them).
- [ ] Verify the site in Search Console and Bing Webmaster Tools; add `sameAs` once social profiles exist.

## Seobility check (homepage, 83%) – fixes

- [x] Logo images had empty `alt`: now `alt="User Onboarder"` (the visible name is hidden from screen readers so it isn't read twice).
- [x] Link text too long: whole cards were links, so the anchor text was the mock UI plus the summary (up to 168 characters). The link is now only the card's title and still covers the whole card, so clicking anywhere on it works as before.
- [x] 34 headings: FAQ questions and footer column titles are no longer headings (34 → 21 on the homepage).
- [x] H1 lacked title words: H1 is now "No-code user onboarding. Built on your own app."
- Not fixable in code: subdomain hosting (use a custom domain), backlinks (1 referring domain), repeated anchors (header and footer nav), sharing buttons (not needed for a B2B site).
