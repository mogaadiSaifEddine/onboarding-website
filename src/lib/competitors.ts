// Tools User Onboarder is an alternative to. Each gets /compare/<slug>/ (the
// UserGuiding page is hand-written, with an importer). Keep `what` neutral and
// public: we describe what *we* do and never claim facts about their product we
// can't back up. Names are trademarks of their owners.

export type Competitor = {
  id: string;
  name: string;
  slug: string; // URL segment under /compare/
  what: string; // one neutral line describing the tool
  angle: string; // why someone looking at it might pick us
  // Per-page content for /compare/<slug>/ (all about our product; nothing claimed about theirs).
  fit?: string; // who this comparison is for
  focus?: { slug: string; why: string }[]; // three of our features that matter most here
  note?: string; // an honest limit worth knowing before switching
  faq?: { q: string; a: string }[]; // questions specific to this comparison
};

export const competitors: Competitor[] = [
  {
    id: "userguiding",
    name: "UserGuiding",
    slug: "userguiding-alternative",
    what: "a no-code user onboarding tool for product tours, checklists and resource centers",
    angle: "Same onboarding patterns, a builder that opens on your own app, and a built-in importer for your existing UserGuiding guides.",
  },
  {
    id: "userpilot",
    name: "Userpilot",
    slug: "userpilot-alternative",
    what: "a product growth platform combining in-app onboarding, surveys and product analytics",
    angle: "Tours, checklists, surveys, a resource center and goal analytics in one snippet — with the option to self-host.",
    fit: "You want in-app onboarding plus the numbers to show it works — guide funnels, goals and active users — without paying for a full product-analytics suite you won't use.",
    focus: [
      { slug: "analytics-and-goals", why: "Goals split people into four groups — completed, dismissed, saw it, never saw it — and compare what each went on to do." },
      { slug: "session-replay", why: "When a step loses people, open the replays of those visits and watch what happened." },
      { slug: "in-app-surveys", why: "NPS, rating scales, choices and open text, answered without leaving the page." },
    ],
    note: "Analytics here are about onboarding: guide funnels, goals, active users and accounts. For event-level product analytics across your whole product, keep a dedicated analytics tool next to it.",
    faq: [
      { q: "Does it replace a product analytics tool?", a: "For onboarding questions, yes: who saw each guide, where they dropped off, and whether finishing it changed what they did next. It isn't a general product-analytics suite, so keep one if you rely on product-wide funnels and cohorts." },
      { q: "What survey questions can I ask?", a: "NPS (0–10), rating scales, single choice and open text. Answers show on each user's profile and in the survey's analytics." },
    ],
  },
  {
    id: "appcues",
    name: "Appcues",
    slug: "appcues-alternative",
    what: "a user onboarding and engagement platform for in-app flows, checklists and announcements",
    angle: "Flows that wait for the user's click, hover or input, page rules with and/or, and goal lift built into every guide.",
    fit: "Product and customer-success teams who build flows themselves and need them to react to what the user actually does — a click, a hover, typed text — on exactly the right pages.",
    focus: [
      { slug: "product-tours", why: "Steps can wait for the user's click, hover or input, and reveal menus before pointing at what's inside." },
      { slug: "targeting", why: "Page rules combined with and / or, user attributes, events, element clicks and elements appearing." },
      { slug: "visual-builder", why: "Build on your real app from the dashboard — no browser extension for anyone on the team." },
    ],
    note: "Guides run in web apps, including on phone browsers. There's no native iOS or Android SDK.",
    faq: [
      { q: "Does it work in mobile apps?", a: "In web apps, yes, including on phone and tablet browsers. There's no SDK for native iOS or Android apps." },
      { q: "Can a step wait for the user to do something?", a: "Yes. A step can move on when the user clicks the element, hovers it or types into it, so the tour follows what they really do." },
    ],
  },
  {
    id: "pendo",
    name: "Pendo",
    slug: "pendo-alternative",
    what: "a product analytics and in-app guidance platform used by larger product teams",
    angle: "In-app guidance and the analytics that prove it works, without an enterprise rollout: two script tags and a free plan.",
    fit: "SaaS teams who want in-app guidance and proof it works, set up by the product team in an afternoon rather than rolled out as an enterprise project.",
    focus: [
      { slug: "analytics-and-goals", why: "Step funnels and goals that compare people who finished a guide with those who never saw it." },
      { slug: "users-and-companies", why: "Every user and account with their guide progress, activity and latest replays." },
      { slug: "resource-center", why: "A help panel with guides, searchable articles, product updates and contact options." },
    ],
    note: "There is nothing to tag: guide analytics work from the snippet alone, and goals use events your app sends. It is not a product-wide analytics suite.",
    faq: [
      { q: "Do I need to tag pages or features?", a: "No. Guide analytics work from the snippet. Goals count events your app sends with track() in the browser or from your server with the HTTP API." },
      { q: "Is there a free plan?", a: "Yes. The free plan covers a real flow on a real app, and the 14-day trial unlocks everything without a credit card." },
    ],
  },
  {
    id: "walkme",
    name: "WalkMe",
    slug: "walkme-alternative",
    what: "an enterprise digital adoption platform for employee and customer software",
    angle: "Digital adoption for your own SaaS product, set up in an afternoon by the product team — no services project.",
    fit: "Software companies guiding their own customers through their own web product, owned by the product team — not a services project.",
    focus: [
      { slug: "identity-verification-and-privacy", why: "HMAC identity verification, masking in the browser, no IP addresses stored — and self-hosting if you need it." },
      { slug: "localization", why: "Any language your customers speak, translated by AI in one click." },
      { slug: "resource-center", why: "Self-serve help inside your app: guides, searchable articles and contact options." },
    ],
    note: "It guides users through web apps where you can add the script — your own product. It isn't built for guiding employees through third-party tools or desktop software.",
    faq: [
      { q: "Can I use it on third-party tools like a CRM or HR system?", a: "Only where you can add our script to the page, so it's meant for your own web app rather than software you don't control." },
      { q: "Can we host it ourselves?", a: "Yes. The whole stack runs on your own servers with Docker and your own Postgres database." },
    ],
  },
  {
    id: "whatfix",
    name: "Whatfix",
    slug: "whatfix-alternative",
    what: "a digital adoption platform for in-app guidance and self-help",
    angle: "Walkthroughs, a searchable in-app help center and surveys, priced and sized for SaaS teams.",
    fit: "Teams that want users to help themselves inside the product: walkthroughs, tooltips and a searchable help center in every language.",
    focus: [
      { slug: "resource-center", why: "One help panel with guides, articles, product updates and contact options." },
      { slug: "knowledge-base", why: "Help articles in every language with full-text search — import them from Zendesk, Intercom or UserGuiding." },
      { slug: "hotspots-and-tooltips", why: "Pulsing hotspots and tooltips on the features people miss." },
    ],
    note: "It works in your own web app, where you add the script. It doesn't guide users through third-party software or desktop apps.",
    faq: [
      { q: "Is there a searchable help center?", a: "Yes. The resource center searches the full text of your knowledge-base articles in every language and shows results in the user's own language." },
      { q: "Can I import our existing help articles?", a: "Yes, from Zendesk Guide, Intercom Articles or UserGuiding, with translations and images." },
    ],
  },
  {
    id: "chameleon",
    name: "Chameleon",
    slug: "chameleon-alternative",
    what: "a tool for in-app product tours, tooltips, launchers and microsurveys",
    angle: "Tours, hotspots and surveys plus a knowledge base, product updates and session replay in the same snippet.",
    fit: "Teams that like polished tooltips and microsurveys, and want help articles, release notes and session replay in the same snippet.",
    focus: [
      { slug: "hotspots-and-tooltips", why: "Hotspots and tooltips that point at the exact element, with your theme." },
      { slug: "in-app-surveys", why: "Short in-app surveys: NPS, rating scales, choices and open text." },
      { slug: "product-updates", why: "Release notes in your app's What's new and on a public changelog with RSS." },
    ],
    note: "There's no A/B testing of guides yet. Goals show the difference between people who completed a guide and people who never saw it.",
    faq: [
      { q: "Do I need a browser extension to build?", a: "No. The builder opens on your own app from the dashboard, using the snippet that's already installed." },
      { q: "Can I announce releases too?", a: "Yes. Product updates appear in your app's What's new with an unread badge, and on a public page with an RSS feed." },
    ],
  },
  {
    id: "userflow",
    name: "Userflow",
    slug: "userflow-alternative",
    what: "a no-code builder for onboarding flows, checklists and surveys",
    angle: "The same no-code building blocks, plus one-click AI translation, session replay and self-hosting.",
    fit: "Teams building no-code flows and checklists who sell in several languages and want to see what users did when a flow didn't work.",
    focus: [
      { slug: "onboarding-checklists", why: "Items tick themselves off from events, element clicks or completed guides." },
      { slug: "localization", why: "Translate every flow into any language with one click of AI, then fix any line by hand." },
      { slug: "session-replay", why: "Replay the visits behind a drop-off: clicks, rage clicks, errors and failed API calls." },
    ],
    note: "Tours, hotspots and inline cards are built in the visual builder; checklists, banners and surveys are edited in the dashboard.",
    faq: [
      { q: "Can checklist items complete themselves?", a: "Yes. An item can tick off when your app tracks an event, when the user clicks a matching element, or when they finish a guide — even if the checklist isn't open." },
      { q: "How does translation work?", a: "Add any language, press Translate missing to fill every text with AI, then edit by hand. Each user sees their own language, with English as the fallback." },
    ],
  },
  {
    id: "productfruits",
    name: "Product Fruits",
    slug: "product-fruits-alternative",
    what: "an onboarding tool for tours, checklists, hints and a knowledge base",
    angle: "Tours, checklists, hotspots and a multilingual knowledge base, with goal analytics that show which guides move the numbers.",
    fit: "Multilingual SaaS teams who want onboarding and a knowledge base together, with analytics that show which guides actually help.",
    focus: [
      { slug: "knowledge-base", why: "Searchable help articles in every language, shown inside your app." },
      { slug: "localization", why: "Any language code — ja, hi, pt-BR, fr-CA — translated by AI in one click." },
      { slug: "onboarding-checklists", why: "A short list of the actions that turn a sign-up into an active customer." },
    ],
    note: "Buttons and labels like Next and Close come translated for 12 languages; for any other language you fill them in once, with AI or by hand.",
    faq: [
      { q: "Which languages can guides use?", a: "Any. Pick a language or type its code. Your content is translated with AI or by hand, and English shows for anything not yet translated." },
      { q: "Can I import a knowledge base?", a: "Yes, from Zendesk Guide, Intercom Articles or UserGuiding. Other sources can be copied in, article by article." },
    ],
  },
  {
    id: "introjs",
    name: "Intro.js",
    slug: "introjs-alternative",
    what: "an open-source JavaScript library for coding step-by-step product tours",
    angle: "Tours without writing or redeploying code: your product team builds and edits them, with targeting and analytics included.",
    fit: "Developers tired of hard-coding tours — and product teams who want to edit them without waiting for a release.",
    focus: [
      { slug: "visual-builder", why: "Point at elements on your app and write steps there. Stable selectors survive the next release." },
      { slug: "publishing-and-versions", why: "Draft, preview, publish and roll back — without redeploying your app." },
      { slug: "developer-api", why: "identify(), track() and start() when you want code in the loop." },
    ],
    note: "It's a hosted service (or self-hosted) loaded by a script tag, not a library you bundle. A developer adds it once and calls identify() after sign-in.",
    faq: [
      { q: "Can developers still control tours from code?", a: "Yes. start() opens any guide from your own button, track() sends events that start guides and tick checklist items, and identify() passes the attributes guides target on." },
      { q: "Do I need to redeploy to change a tour?", a: "No. Tours are edited and published from the dashboard; your app's code doesn't change." },
    ],
  },
];

export const competitorNames = competitors.map((c) => c.name);
/** "UserGuiding, Userpilot, Appcues, Pendo and WalkMe" */
export const competitorList = (n = competitors.length) => {
  const names = competitorNames.slice(0, n);
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
};
