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

- [x] One generic `og.png` for every page: per-page social images now show each page's headline
  (`opengraph-image.tsx` routes; `vercel.json` serves them as `image/png`).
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
