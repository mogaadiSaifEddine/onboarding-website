// One entry per feature landing page (/features/<slug>/). Each page targets one
// search intent: its `keyword` drives the title, H1 and meta description.

export type Feature = {
  slug: string;
  name: string; // short name for cards and nav
  keyword: string; // primary search phrase
  title: string; // <title> (without site name)
  h1: string;
  h1Accent: string; // second, lighter half of the headline
  description: string; // meta description, ~150 chars
  summary: string; // one line for cards
  icon: IconName;
  video?: { src: string; label: string };
  intro: string;
  points: { title: string; text: string }[];
  useCases: string[];
  faq: { q: string; a: string }[];
  docs: string; // docs page slug in the app
};

export type IconName =
  | "tour"
  | "checklist"
  | "megaphone"
  | "beacon"
  | "survey"
  | "help"
  | "card"
  | "target"
  | "chart"
  | "globe"
  | "replay"
  | "book";

export const features: Feature[] = [
  {
    slug: "product-tours",
    name: "Product tours",
    keyword: "product tour software",
    title: "Product Tour Software — Interactive Walkthroughs Without Code",
    h1: "Product tours that point at the real button.",
    h1Accent: "And wait for the click.",
    description:
      "Build interactive product tours and walkthroughs on your own web app with no code. Tooltips and modals that wait for the user's click, hover or input.",
    summary: "Tooltips and modals that walk users through the real interface.",
    icon: "tour",
    video: { src: "/media/tour.webm", label: "A product tour creating a project in a sample app" },
    intro:
      "Show new users how your app works by doing it with them. Each step points at a real element on the page, and can wait until the user clicks, hovers or types before moving on.",
    points: [
      { title: "Tooltips and modals", text: "Mix pointed tooltips with centered modals. Pick placement and size per step, add images, video and buttons." },
      { title: "Waits for the user", text: "Advance on click, hover or input instead of ‘Next’, so people learn by doing — not by reading." },
      { title: "Handles dynamic UI", text: "Steps can reveal menus by hovering or clicking first, and skip themselves when an element is present or missing." },
      { title: "Resilient targeting", text: "Steps keep finding their element across deploys and route changes in React, Angular and Vue single-page apps." },
      { title: "Start from anywhere", text: "Launch tours automatically, from a checklist, a button click, a tracked event, or any button via the JavaScript API." },
      { title: "Looks like your app", text: "Your colors, font and corner radius, set once per workspace and applied to every step." },
    ],
    useCases: ["First-run onboarding", "Feature adoption after a release", "Trial-to-paid activation", "Internal tool training"],
    faq: [
      { q: "What is a product tour?", a: "A product tour is a sequence of in-app messages — usually tooltips and modals — that guide a user through a workflow in the real interface, step by step." },
      { q: "Do product tours need developer time?", a: "Only once: an engineer adds the snippet. After that, product and customer-success teams build and publish tours in the visual builder without a release." },
    ],
    docs: "tours",
  },
  {
    slug: "onboarding-checklists",
    name: "Checklists",
    keyword: "onboarding checklist",
    title: "Onboarding Checklists — Get Every Account to Its First Success",
    h1: "An onboarding checklist that",
    h1Accent: "ticks itself off.",
    description:
      "Add an in-app onboarding checklist to your SaaS. Tasks complete automatically from user events and clicks, and each task can launch a guided tour.",
    summary: "The tasks that get a new account to value, ticked off automatically.",
    icon: "checklist",
    video: { src: "/media/checklist.webm", label: "An onboarding checklist being completed in a sample app" },
    intro:
      "List the handful of actions that turn a sign-up into an active customer. Each task completes on its own when the user does the thing — and can start a tour for anyone who gets stuck.",
    points: [
      { title: "Completes automatically", text: "Tick tasks from tracked events, element clicks or a finished tour. No manual check boxes." },
      { title: "Launches tours", text: "Every task can start the tour that shows how to do it." },
      { title: "Progress that motivates", text: "A progress bar shows how close a new account is to done." },
      { title: "Lives in the resource center", text: "Users can reopen the checklist any time from the help launcher." },
    ],
    useCases: ["New-account activation", "Trial conversion", "Admin setup (invite team, connect integrations)", "Feature discovery"],
    faq: [
      { q: "What should go in an onboarding checklist?", a: "Three to six actions that correlate with retention — for example ‘create your first project’, ‘invite a teammate’, ‘connect an integration’. Fewer is better." },
    ],
    docs: "checklists",
  },
  {
    slug: "announcements-and-banners",
    name: "Announcements & banners",
    keyword: "in-app announcements",
    title: "In-App Announcements & Banners for Releases, Trials and Outages",
    h1: "Tell users what changed.",
    h1Accent: "Inside the app, not their inbox.",
    description:
      "Publish in-app announcements, modals and banners for releases, trial reminders and incidents. Target by page and user, schedule start and end dates.",
    summary: "Modals and banners for releases, trial reminders and incidents.",
    icon: "megaphone",
    video: { src: "/media/hints.webm", label: "A banner and two hotspots in a sample app" },
    intro:
      "Ship the news where people will actually read it. Announce a release with a modal, remind trial users with a banner, and keep a public changelog in sync.",
    points: [
      { title: "Modals and banners", text: "Top or bottom banners that overlay or push the page, in your brand color or info, success and warning tones." },
      { title: "Scheduled", text: "Set a start and end date so a promo or maintenance notice disappears on its own." },
      { title: "Product updates", text: "Publish release notes once: they appear in the in-app ‘What's new’ and on a public changelog page." },
      { title: "Right audience", text: "Show a trial reminder only to trial accounts with fewer than 3 days left." },
    ],
    useCases: ["Feature launches", "Trial expiry reminders", "Maintenance and outage notices", "Pricing changes"],
    faq: [
      { q: "Can banners link to a tour?", a: "Yes. Any button in an announcement or banner can start a tour, open a URL or fire an event." },
    ],
    docs: "announcements",
  },
  {
    slug: "hotspots-and-tooltips",
    name: "Hotspots & tooltips",
    keyword: "in-app tooltips",
    title: "Hotspots & In-App Tooltips for Features People Miss",
    h1: "A gentle nudge",
    h1Accent: "next to the feature people miss.",
    description:
      "Add pulsing hotspots and contextual tooltips to any element of your web app without code. Open on hover or click, show once or always.",
    summary: "A pulsing beacon with a short tip, right where it's needed.",
    icon: "beacon",
    video: { src: "/media/hints.webm", label: "Hotspots with tooltips in a sample app" },
    intro:
      "Not every tip deserves a tour. Hotspots sit quietly next to an element and explain it when the user is curious — on hover or click.",
    points: [
      { title: "Beacon or icon", text: "A pulsing dot or a small help icon, placed on any element." },
      { title: "Hover or click", text: "Open the tip on hover for quick hints, on click for longer ones." },
      { title: "Once or always", text: "Retire a hotspot after it's seen, or keep it as permanent contextual help." },
    ],
    useCases: ["Explain a complex field", "Highlight a new button", "Contextual help on settings pages"],
    faq: [
      { q: "What's the difference between a hotspot and a tour?", a: "A tour is a sequence the user steps through. A hotspot is a single, optional hint the user discovers on their own." },
    ],
    docs: "hotspots",
  },
  {
    slug: "in-app-surveys",
    name: "Surveys & NPS",
    keyword: "in-app NPS survey",
    title: "In-App Surveys & NPS — Ask Users Without Leaving the Page",
    h1: "Ask at the right moment.",
    h1Accent: "Get answers, not open rates.",
    description:
      "Run in-app NPS, rating, multiple-choice and open-text surveys inside your web app. Target by behavior, export responses to CSV.",
    summary: "NPS, ratings, choices and open text, answered in the app.",
    icon: "survey",
    video: { src: "/media/survey.webm", label: "An NPS survey answered in a sample app" },
    intro:
      "Email surveys get ignored. In-app surveys catch users right after they did something — when the answer is fresh.",
    points: [
      { title: "Every question type", text: "NPS 0–10, rating scales, single and multiple choice, and open text — up to 20 questions." },
      { title: "Triggered by behavior", text: "Ask after a user finishes a tour, uses a feature for the third time, or hits a page." },
      { title: "Results you can use", text: "See the score and every answer in the dashboard, or export to CSV." },
    ],
    useCases: ["Net Promoter Score", "Feature feedback", "Churn reasons", "Onboarding satisfaction"],
    faq: [
      { q: "Do in-app surveys get better response rates than email?", a: "Usually, yes — the question appears while the user is already engaged with your product, so it takes one click to answer." },
    ],
    docs: "surveys",
  },
  {
    slug: "resource-center",
    name: "Resource center",
    keyword: "in-app help center",
    title: "In-App Resource Center & Knowledge Base for Self-Serve Support",
    h1: "Answers one click away.",
    h1Accent: "Fewer tickets.",
    description:
      "Add an in-app resource center with tours, checklist, knowledge-base articles, what's new and contact options. Import articles from Zendesk or Intercom.",
    summary: "One help panel with guides, articles, updates and contact options.",
    icon: "help",
    video: { src: "/media/help.webm", label: "Searching the in-app help center in a sample app" },
    intro:
      "Put everything a stuck user needs in one launcher: tours to replay, the onboarding checklist, searchable help articles, what's new, and a way to reach you.",
    points: [
      { title: "Knowledge base", text: "Write articles in every language, or import them from Zendesk, Intercom or UserGuiding." },
      { title: "Search", text: "Users search help articles and guides without leaving the page." },
      { title: "What's new", text: "Your latest product updates, with an unread badge." },
      { title: "Contact", text: "Email, a link to your support portal, or an event that opens your chat widget." },
    ],
    useCases: ["Self-serve support", "Ticket deflection", "Replayable onboarding", "Release notes"],
    faq: [
      { q: "Can I keep my existing help center?", a: "Yes. Import the articles, or link to your existing portal from the resource center." },
    ],
    docs: "resource-center",
  },
  {
    slug: "inline-cards",
    name: "Inline cards",
    keyword: "empty state onboarding",
    title: "Inline Cards — Onboarding Inside Your Own Pages and Empty States",
    h1: "Turn empty states",
    h1Accent: "into the first step.",
    description:
      "Insert onboarding content directly into your pages — empty states with a video and a button that starts a tour — without a code release.",
    summary: "Content placed inside your pages, like a helpful empty state.",
    icon: "card",
    intro:
      "Some help belongs in the page itself, not floating above it. Inline cards are inserted next to any element and look like part of your app.",
    points: [
      { title: "Inside the layout", text: "Placed before, after, inside or instead of any element — no overlay." },
      { title: "Rich content", text: "Text, images, video and buttons that start a tour." },
      { title: "Edited without a release", text: "Change the wording any time from the dashboard." },
    ],
    useCases: ["Empty states", "Upgrade prompts", "Contextual tips in dashboards"],
    faq: [{ q: "Are inline cards visible to search engines?", a: "They're rendered by the SDK in the browser, so they're meant for signed-in app screens rather than public SEO pages." }],
    docs: "inline-cards",
  },
];

export const featureBySlug = (slug: string) => features.find((f) => f.slug === slug);
