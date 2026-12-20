// Everything about the site that is not a page layout lives here and in
// features.ts, so copy, prices and links change in one place.

export const SITE_NAME = "User Onboarder";
export const SITE_TAGLINE = "No-code product tours, checklists and surveys for web apps";
export const SITE_DESCRIPTION =
  "Build product tours, onboarding checklists, announcements, hotspots, surveys and an in-app help center on top of your own web app — no code, no release. Then see who finished.";

// The site's own address: NEXT_PUBLIC_SITE_URL, else Vercel's production domain
// (worked out in next.config.ts). Drives canonicals, sitemap and social images.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://onboarding-website-three.vercel.app").replace(/\/$/, "");
// The app's dashboard. Sign-up, log-in and docs live at the root of the same host.
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://user-guider.vercel.app/app").replace(/\/$/, "");
export const APP_ORIGIN = new URL(APP_URL).origin;
/** The dashboard address without the scheme, for decorative browser bars. */
export const APP_ADDRESS = APP_URL.replace(/^https?:\/\//, "");

// IndexNow key (public by design: served at /<key>.txt so Bing, Yandex and others can
// check that pings come from this site). See scripts/indexnow.mjs.
export const INDEXNOW_KEY = "f633f003a1c10ee3383dc80051df2087";

// Bump when page content changes meaningfully: the sitemap's lastmod for every page.
export const CONTENT_UPDATED = "2026-12-20";

export const links = {
  signup: `${APP_ORIGIN}/signup`,
  login: `${APP_ORIGIN}/login`,
  docs: `${APP_ORIGIN}/docs`,
  install: `${APP_ORIGIN}/docs/install`,
  quickStart: `${APP_ORIGIN}/docs/quick-start`,
  importUserGuiding: `${APP_ORIGIN}/docs/import-userguiding`,
};

export const nav: { label: string; href: string }[] = [
  { label: "Features", href: "/features/" },
  { label: "Targeting", href: "/features/targeting/" },
  { label: "Session replay", href: "/features/session-replay/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Alternatives", href: "/compare/" },
  { label: "FAQ", href: "/#faq" },
  { label: "Docs", href: links.docs },
];

export type Plan = {
  id: string;
  name: string;
  badge?: string;
  monthly: number | null; // null = custom / contact
  yearlyPerMonth: number | null;
  blurb: string;
  cta: { label: string; href: string };
  features: string[];
  highlight?: boolean;
};

// PLACEHOLDER PRICING: the app has no billing yet. Replace these numbers and
// limits with the real plans before launch.
export const CURRENCY = "€";
export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    monthly: 0,
    yearlyPerMonth: 0,
    blurb: "For trying it on a side project or a single flow.",
    cta: { label: "Start free", href: links.signup },
    features: [
      "1 workspace, 1 app",
      "Up to 1,000 monthly active users",
      "3 published guides",
      "Tours, checklists, hotspots, banners",
      "Basic analytics",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    badge: "Most popular",
    monthly: 49,
    yearlyPerMonth: 39,
    blurb: "For SaaS teams onboarding real customers every day.",
    cta: { label: "Try Growth free for 14 days", href: links.signup },
    highlight: true,
    features: [
      "Unlimited guides and surveys",
      "Up to 10,000 monthly active users",
      "Resource center and knowledge base",
      "Targeting by attributes, company and events",
      "Goals, drop-off and step analytics",
      "Languages with one-click AI translation",
      "Session replay",
      "Your theme, no badge",
    ],
  },
  {
    id: "self-hosted",
    name: "Self-hosted",
    badge: "Own your data",
    monthly: null,
    yearlyPerMonth: null,
    blurb: "Run it on your own servers. Your users' data never leaves them.",
    cta: { label: "Talk to us", href: "mailto:hello@useronboarder.com" },
    features: [
      "Everything in Growth",
      "Unlimited monthly active users",
      "Docker image, your Postgres",
      "Identity verification (HMAC)",
      "Import from UserGuiding, Zendesk, Intercom",
      "Priority support",
    ],
  },
];

export const faq: { q: string; a: string }[] = [
  {
    q: "What is User Onboarder?",
    a: "User Onboarder is a no-code digital adoption platform. You add one script to your web app, then build product tours, onboarding checklists, announcements, hotspots, surveys and a help center on top of it — without asking engineering for a release.",
  },
  {
    q: "Do I need to install a browser extension to build guides?",
    a: "No. The visual builder opens directly on your own app from the dashboard. You click the element a step should point at and write the step right there. Nothing to install for you or your teammates.",
  },
  {
    q: "Which frameworks does it work with?",
    a: "Any web app: React, Next.js, Angular, Vue or plain HTML. Single-page-app navigation is detected automatically, so guides follow route changes without extra code.",
  },
  {
    q: "Will it slow my app down?",
    a: "The SDK loads asynchronously after your page, so it never blocks rendering. Guides are fetched once per page view and only the ones that match the current user and page are drawn.",
  },
  {
    q: "Can I show guides in several languages?",
    a: "Yes, in any language: add any language code, from French to Japanese or Hindi. Write in English, translate every guide with one click using AI, then fix any line by hand. Each user sees guides in their own language, with English as the fallback.",
  },
  {
    q: "Is User Onboarder an alternative to UserGuiding, Userpilot or Appcues?",
    a: "Yes. User Onboarder is a no-code alternative to user onboarding and digital adoption tools such as UserGuiding, Userpilot, Appcues, Pendo, WalkMe, Whatfix, Chameleon, Userflow and Product Fruits. It covers product tours, checklists, announcements, hotspots, surveys and an in-app help center, builds on your own app without a browser extension, and can be self-hosted.",
  },
  {
    q: "Can I move from UserGuiding?",
    a: "Yes. The built-in importer brings over your guides, checklists and product updates by container id, and knowledge-base articles can be imported from UserGuiding, Zendesk or Intercom.",
  },
  {
    q: "How do I know if a guide works?",
    a: "Every guide reports views, completions and drop-off per step. Goals go further: pick an event, like ‘created a project’, and compare users who finished the guide with those who didn't see it.",
  },
  {
    q: "Is my users' data safe?",
    a: "You choose what to send: a user id and the attributes you need for targeting. Identity verification signs each user with HMAC-SHA256 so nobody can impersonate another account, session replay masks inputs, and you can self-host the whole stack.",
  },
];
