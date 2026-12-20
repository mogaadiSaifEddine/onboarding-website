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
  },
  {
    id: "appcues",
    name: "Appcues",
    slug: "appcues-alternative",
    what: "a user onboarding and engagement platform for in-app flows, checklists and announcements",
    angle: "Flows that wait for the user's click, hover or input, page rules with and/or, and goal lift built into every guide.",
  },
  {
    id: "pendo",
    name: "Pendo",
    slug: "pendo-alternative",
    what: "a product analytics and in-app guidance platform used by larger product teams",
    angle: "In-app guidance and the analytics that prove it works, without an enterprise rollout: two script tags and a free plan.",
  },
  {
    id: "walkme",
    name: "WalkMe",
    slug: "walkme-alternative",
    what: "an enterprise digital adoption platform for employee and customer software",
    angle: "Digital adoption for your own SaaS product, set up in an afternoon by the product team — no services project.",
  },
  {
    id: "whatfix",
    name: "Whatfix",
    slug: "whatfix-alternative",
    what: "a digital adoption platform for in-app guidance and self-help",
    angle: "Walkthroughs, a searchable in-app help center and surveys, priced and sized for SaaS teams.",
  },
  {
    id: "chameleon",
    name: "Chameleon",
    slug: "chameleon-alternative",
    what: "a tool for in-app product tours, tooltips, launchers and microsurveys",
    angle: "Tours, hotspots and surveys plus a knowledge base, product updates and session replay in the same snippet.",
  },
  {
    id: "userflow",
    name: "Userflow",
    slug: "userflow-alternative",
    what: "a no-code builder for onboarding flows, checklists and surveys",
    angle: "The same no-code building blocks, plus one-click AI translation, session replay and self-hosting.",
  },
  {
    id: "productfruits",
    name: "Product Fruits",
    slug: "product-fruits-alternative",
    what: "an onboarding tool for tours, checklists, hints and a knowledge base",
    angle: "Tours, checklists, hotspots and a multilingual knowledge base, with goal analytics that show which guides move the numbers.",
  },
  {
    id: "introjs",
    name: "Intro.js",
    slug: "introjs-alternative",
    what: "an open-source JavaScript library for coding step-by-step product tours",
    angle: "Tours without writing or redeploying code: your product team builds and edits them, with targeting and analytics included.",
  },
];

export const competitorNames = competitors.map((c) => c.name);
/** "UserGuiding, Userpilot, Appcues, Pendo and WalkMe" */
export const competitorList = (n = competitors.length) => {
  const names = competitorNames.slice(0, n);
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
};
