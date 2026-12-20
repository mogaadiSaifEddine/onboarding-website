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
  video?: { src: string; label: string; url?: string };
  intro: string;
  points: { title: string; text: string }[];
  useCases: string[];
  faq: { q: string; a: string }[];
  docs: string; // docs page slug in the app
  category?: "guide" | "platform"; // guide types (default) or platform capabilities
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
  // ---- Platform: what sits behind every guide. Facts checked against the app's docs. ----
  {
    slug: "session-replay",
    category: "platform",
    name: "Session replay",
    keyword: "session replay software",
    title: "Session Replay — See What Users Did Before They Got Stuck",
    h1: "Watch the visit,",
    h1Accent: "not just the numbers.",
    description:
      "Session replay for web apps: replay real visits with clicks, rage clicks, errors and failed API calls. Typing masked in the browser. Same snippet as your guides.",
    summary: "Replay real visits with clicks, rage clicks, errors and API calls.",
    icon: "replay",
    video: { src: "/media/replay.webm", label: "A real session replay: a failed export, the error it caused and the rage clicks that followed", url: "app.useronboarder.com/replays" },
    intro:
      "Session replay rebuilds real visits to your app so you can play them back: the pages people opened, where they clicked, what went wrong. It runs through the snippet you already installed — turn it on in settings.",
    points: [
      { title: "What it captures", text: "Pages and every change to them, mouse movement, clicks, scrolling, masked typing and single-page-app navigation." },
      { title: "What went wrong", text: "Rage clicks, JavaScript errors and your app's API calls with method, URL, status and time." },
      { title: "Guide activity", text: "See where a tour was started, completed or abandoned, right on the timeline." },
      { title: "Find the right session", text: "Filter by user, company, page, duration, browser, device, rage clicks, errors, failed requests or unwatched — and share a filtered view." },
      { title: "A player built for it", text: "Coloured timeline marks, an activity list, skip inactivity, 0.5× to 8× speed and keyboard shortcuts." },
      { title: "Private by default", text: "Masking happens in the browser before anything is sent, at Strict, Medium or Light — plus block and mask selectors. Passwords are never recorded." },
      { title: "You decide who and where", text: "Record everyone, identified users only, or chosen users; include or exclude pages; set a sample rate, retention and a cap." },
    ],
    useCases: ["See why a tour is abandoned", "What people did before contacting support", "How a new feature is really used", "Debug errors and failed API calls"],
    faq: [
      { q: "Do I need to add code for session replay?", a: "No. Turn it on under Session replay → Settings. Until you do, the recorder isn't even downloaded." },
      { q: "Are passwords or typed text recorded?", a: "Passwords never are, at any masking level. Other typing is masked according to your masking level, in the visitor's browser, so masked text never reaches the server." },
    ],
    docs: "session-replay",
  },
  {
    slug: "analytics-and-goals",
    category: "platform",
    name: "Analytics & goals",
    keyword: "user onboarding analytics",
    title: "Onboarding Analytics & Goals — See Which Guides Move the Numbers",
    h1: "Know which step loses people.",
    h1Accent: "And what the guide changed.",
    description:
      "People-based onboarding analytics: step funnels, completion and dismissal, active users and stickiness, plus goals that compare users who finished a guide with those who didn't see it.",
    summary: "Step funnels, active users and goals with a before/after comparison.",
    icon: "chart",
    intro:
      "Every number counts people, not clicks. See who saw each guide, who finished and who dismissed it — then set a goal and compare what those groups went on to do.",
    points: [
      { title: "Step funnels", text: "For every tour step, how many people got there — and a ‘lost here’ hint when a step's element can't be found." },
      { title: "Per guide type", text: "Items completed for checklists, hotspots opened, a question funnel for surveys, most-used items in the resource center." },
      { title: "Goals", text: "Pick an event and a window of 1 to 90 days. People are split into completed, dismissed, saw but didn't finish, and didn't see it." },
      { title: "A clear comparison", text: "Completed versus didn't see it, shown once each group is big enough to mean something. Works on past data too." },
      { title: "Active users", text: "New, daily, weekly and monthly active, stickiness and inactive — with browser, OS, device and language breakdowns." },
      { title: "Media", text: "Uploaded audio and video show how many people played them to the end." },
    ],
    useCases: ["Find the step where people drop off", "Show that a tour leads to ‘project created’", "Track stickiness after a launch", "Spot tours broken by a release"],
    faq: [
      { q: "Does a goal work on data from before I set it?", a: "Yes. A goal applies to analytics as soon as you save it, including earlier data, and doesn't need a publish." },
      { q: "Can events from my server count toward a goal?", a: "Yes — send them with the HTTP API and they count like events tracked in the browser." },
    ],
    docs: "analytics",
  },
  {
    slug: "users-and-companies",
    category: "platform",
    name: "Users & companies",
    keyword: "user and account activity tracking",
    title: "Users & Companies — Who Saw What, and Which Accounts Are Active",
    h1: "Every user and account,",
    h1Accent: "with their onboarding story.",
    description:
      "See every identified user and company: activity, devices, language, attributes, survey answers and the state of each guide. Filter, search and export to CSV.",
    summary: "Profiles for every user and account, with guide progress and activity.",
    icon: "target",
    intro:
      "Find any user and see their whole onboarding: attributes, guides started, completed or dismissed, survey answers, recent activity and their latest session replays. Companies roll up from the attributes you send.",
    points: [
      { title: "User list", text: "New, weekly active, monthly active and inactive tabs, with filters for company, browser, OS, device and language, plus search." },
      { title: "Profiles", text: "Details, attributes, survey answers, the state of every guide and recent activity — answering ‘why didn't Anna see the tour?’" },
      { title: "Companies", text: "Users per account, new, active and inactive counts, guides completed and last seen — sortable and searchable." },
      { title: "Export", text: "Download the user list as CSV, attributes included." },
      { title: "Automatic context", text: "Browser, OS, device, language and time zone are captured for you. No IP address or location is stored." },
    ],
    useCases: ["Answer a support question about one user", "Check onboarding health per customer account", "Find accounts going inactive", "Export users for your own analysis"],
    faq: [
      { q: "Do I need to send browser or device details?", a: "No. They're captured automatically. You only send a user id and the attributes you want to target on." },
      { q: "How are companies created?", a: "From company attributes you pass when identifying users, such as company_id and company_name." },
    ],
    docs: "identify",
  },
  {
    slug: "knowledge-base",
    category: "platform",
    name: "Knowledge base",
    keyword: "in-app knowledge base",
    title: "In-App Knowledge Base — Help Articles Inside Your Product",
    h1: "Help articles where",
    h1Accent: "the question happens.",
    description:
      "Write help articles in every language and show them inside your app's resource center, with full-text search. Import from Zendesk, Intercom or UserGuiding.",
    summary: "Searchable help articles in every language, inside your app.",
    icon: "book",
    intro:
      "Write help articles once, organise them in collections, and let users search them from the resource center without leaving your app — in their own language.",
    points: [
      { title: "Rich articles", text: "Headings, text, images, videos, buttons and dividers." },
      { title: "Collections", text: "Group, rename, translate and order collections of articles." },
      { title: "Search", text: "Full-text search across every language, in the dashboard and in the help panel." },
      { title: "Every language", text: "A translation tab per language, with one-click AI translation and status dots for what's missing." },
      { title: "Import", text: "Bring articles over from Zendesk Guide, Intercom Articles or UserGuiding, translations and images included." },
      { title: "Draft, then publish", text: "Articles stay drafts until you publish; bulk publish, unpublish and move." },
    ],
    useCases: ["Self-serve help inside the app", "Moving off Zendesk or Intercom", "A multilingual help center", "Fewer ‘how do I…’ tickets"],
    faq: [
      { q: "Can I import my existing help center?", a: "Yes — from Zendesk Guide, Intercom Articles or UserGuiding. No credentials are stored, and re-importing updates the articles you brought in." },
      { q: "Where do users read the articles?", a: "In the resource center inside your app, with search, in their own language." },
    ],
    docs: "knowledge-base",
  },
  {
    slug: "product-updates",
    category: "platform",
    name: "Product updates",
    keyword: "product changelog tool",
    title: "Product Updates & Changelog — In-App What's New and a Public Page",
    h1: "Release notes people",
    h1Accent: "actually read.",
    description:
      "Publish product updates once: they appear in your app's What's new with an unread badge, and on a public changelog page with RSS, reactions and comments.",
    summary: "A changelog in your app and on a public page, from one post.",
    icon: "megaphone",
    intro:
      "Write a release note once. It appears in the What's new section of your app's resource center with an unread badge, and on a public updates page you can link anywhere.",
    points: [
      { title: "Labels", text: "New, Improvement and Fix — readers can filter by them." },
      { title: "Schedule", text: "Publish now, schedule for later, or backdate — and pin the important one to the top." },
      { title: "Public page", text: "Your logo, a link back to your app, a page per post and an RSS feed." },
      { title: "In the app", text: "An unread badge on the launcher and an optional card announcing a new post." },
      { title: "Feedback", text: "Reactions and comments on each post." },
      { title: "Every language", text: "Translate posts with AI; the public page has a language switcher." },
    ],
    useCases: ["Release notes", "Launch announcements", "Scheduled launch-day posts", "Collecting reactions to new features"],
    faq: [
      { q: "Can I schedule a post?", a: "Yes. Use Schedule… to publish at a set time, or backdate a post." },
      { q: "Is there an RSS feed?", a: "Yes, the public updates page has its own RSS feed." },
    ],
    docs: "product-updates",
  },
  {
    slug: "targeting",
    category: "platform",
    name: "Targeting & triggers",
    keyword: "in-app message targeting",
    title: "Targeting & Triggers — Show Each Guide to the Right Users",
    h1: "Shown to the people who need it.",
    h1Accent: "Never to everyone.",
    description:
      "Target guides by page rules with and/or, user attributes, events, clicks and elements. Add delays, schedules, repeat rules and priority — no code.",
    summary: "Pages, user attributes, events, schedules and repeat rules.",
    icon: "target",
    intro:
      "Each guide has its own rules: where it appears, who sees it, what starts it and whether it comes back. Attributes and values come as dropdowns from the data your app already sends.",
    points: [
      { title: "Page rules", text: "URL contains or doesn't, path is or starts with, regex, URL parameters — combined with and / or. Single-page apps included." },
      { title: "User rules", text: "Any attribute you send: is, is not, contains, greater or less than, is set, is not set." },
      { title: "Built-in recency", text: "A days-since-last-visit attribute, computed for you." },
      { title: "Triggers", text: "Start automatically, on an event your app tracks, on a click, when an element appears, or only when you call start()." },
      { title: "Timing", text: "A delay of up to 10 minutes, and From / Until dates in your time zone." },
      { title: "Repeat rules", text: "Show once, on later visits until completed, or on every load." },
      { title: "Priority", text: "Decide which guide goes first when several match, and whether anonymous visitors see it." },
    ],
    useCases: ["A tips tour after the first project is created", "A banner when the plan ends within five days", "Help when an error message appears", "A time-boxed maintenance notice"],
    faq: [
      { q: "Can events from my server start a guide?", a: "No — guides start from events tracked in the browser. Server events tick checklist items and count toward goals." },
      { q: "Can user rules be combined with OR?", a: "User rules must all match. Page rules support both and and or." },
    ],
    docs: "targeting",
  },
  {
    slug: "localization",
    category: "platform",
    name: "Languages & AI translation",
    keyword: "multilingual user onboarding",
    title: "Multilingual Onboarding in Any Language — One-Click AI Translation",
    h1: "Write in English.",
    h1Accent: "Onboard in any language.",
    description:
      "Show tours, checklists, help articles and the resource center in any language your users speak — French, Japanese, Hindi, Brazilian Portuguese or any other. One-click AI translation; English is the fallback.",
    summary: "Any language your users speak, translated by AI in one click.",
    icon: "globe",
    intro:
      "Not a fixed list: add any language your customers speak, translate every guide with one click of AI, then fix any line by hand. Each user sees their own language, with English as the fallback.",
    points: [
      { title: "Any language", text: "Pick one from the list or type any language code — ja, hi, el, fr-CA, pt-BR. There is no fixed set." },
      { title: "AI translation", text: "Translate everything that's missing in one click — formatting and placeholders kept. Give the AI context about your product." },
      { title: "Stay in sync", text: "Filters for missing and outdated translations, and a ‘still correct’ option after small English edits." },
      { title: "Safe reordering", text: "Translations are attached to each piece of text, so moving steps around keeps them." },
      { title: "Right language, automatically", text: "From your app's language switcher, the user's profile, the page language or the browser." },
      { title: "Interface text", text: "Buttons and labels like Next and Close come translated for 12 languages; for any other, fill them in with AI or by hand." },
    ],
    useCases: ["A SaaS sold in several countries", "Follow your app's language switcher", "Localize an imported help center", "Add a new market in an afternoon"],
    faq: [
      { q: "Which languages are supported?", a: "Any. Pick a language from the list or type its code, such as ja, hi or pt-BR. Your content is translated with AI or by hand, and the few interface words (Next, Close, Back) come built in for 12 languages and can be added for any other." },
      { q: "What happens if a text isn't translated?", a: "The English text shows instead, so nothing is ever blank." },
      { q: "Do translations go live straight away?", a: "They're part of the guide's draft and go live when you publish changes." },
    ],
    docs: "localization",
  },
  {
    slug: "visual-builder",
    category: "platform",
    name: "Visual builder",
    keyword: "no-code product tour builder",
    title: "Visual Builder — Build Product Tours on Your Own App, No Extension",
    h1: "Build on your real app.",
    h1Accent: "No extension, no code.",
    description:
      "A no-code builder that opens on your own web app. Click an element, write the step next to it, preview as a visitor and publish. No browser extension needed.",
    summary: "Point, click and write steps on your own app — no extension.",
    icon: "tour",
    intro:
      "Open the builder from the dashboard and your app loads with an editing panel on top. Click the element a step should point at and write it right there — for product tours, hotspots and inline cards.",
    points: [
      { title: "Click to pick", text: "Choose any element; selectors prefer stable ids and data attributes so steps survive your next release." },
      { title: "Broken-selector warnings", text: "Coloured dots show which steps can't find their element on the current page." },
      { title: "Edit in place", text: "Change text, buttons and images inline, and add, move or delete blocks." },
      { title: "Reuse", text: "Duplicate steps, save steps to reuse, start from modal or tooltip templates." },
      { title: "Preview", text: "Preview a step, or play the whole tour as a visitor across pages." },
      { title: "No extension", text: "It works through a secure link and the snippet already on your app — nothing to install for your team." },
    ],
    useCases: ["Product managers building tours themselves", "Fixing a tour after a redesign", "Multi-page tours", "Reusing steps across guides"],
    faq: [
      { q: "Do I need a browser extension?", a: "No. The builder opens through a link from the dashboard, using the snippet already on your app. You need to be logged into your app on that page." },
      { q: "Which guides are built in the builder?", a: "Product tours, hotspots and inline cards. Checklists, announcements, banners and surveys are edited in the dashboard." },
    ],
    docs: "builder",
  },
  {
    slug: "publishing-and-versions",
    category: "platform",
    name: "Publishing & versions",
    keyword: "guide version history",
    title: "Publishing, Preview & Version History for In-App Guides",
    h1: "Edit safely.",
    h1Accent: "Publish when it's right.",
    description:
      "Every guide has a draft and a live version. Preview on your real site or share a preview link, publish in one click, and restore any earlier version.",
    summary: "Drafts, previews, one-click publish and version history.",
    icon: "checklist",
    intro:
      "Edits never reach users by accident. Every guide has a draft and a live version; you preview the draft on your real site, publish when it's ready, and can go back to any earlier version.",
    points: [
      { title: "Draft and live", text: "Text, settings and targeting changes wait in the draft until you publish." },
      { title: "Clear status", text: "Draft, live, unpublished changes or archived — visible at a glance." },
      { title: "Preview", text: "See the draft on your real site, ignoring targeting, and share a preview link that lasts 24 hours." },
      { title: "Publish all", text: "One button publishes every guide with pending changes." },
      { title: "Version history", text: "See what changed between versions — texts, settings, translations, targeting — and restore one." },
      { title: "Tidy up", text: "Unpublish, archive, duplicate or delete, one at a time or in bulk." },
    ],
    useCases: ["Review a tour with your team before launch", "Ship a set of guides together", "Roll back a change that hurt completion", "Retire seasonal guides"],
    faq: [
      { q: "Can I test a guide before users see it?", a: "Yes. Preview it on your real site, or share a preview link with a colleague. Previews aren't counted in analytics." },
      { q: "Will people who finished a tour see my edited version?", a: "No. To show a reworked tour to people who already completed it, duplicate it and publish the copy." },
    ],
    docs: "publishing",
  },
  {
    slug: "themes-and-team",
    category: "platform",
    name: "Themes & team",
    keyword: "branded in-app guides",
    title: "Themes & Team — Guides in Your Brand, Built by Your Whole Team",
    h1: "Dressed in your brand.",
    h1Accent: "Built by your team.",
    description:
      "Set your colors, corner radius and font once and every guide follows. Invite teammates as editors or owners; manage and rotate keys.",
    summary: "Your colors and font on every guide, and roles for your team.",
    icon: "card",
    intro:
      "Set the look once per workspace — every tour, checklist, banner and survey follows it. Then bring in your team: editors build guides, owners manage members and keys.",
    points: [
      { title: "Your colors", text: "Primary, text and background colors from your own palette." },
      { title: "Your shape", text: "Corner radius from sharp 0px to soft 24px." },
      { title: "Your font", text: "Use the font your app already loads, so guides feel native." },
      { title: "Roles", text: "Editors build and publish guides; owners also manage members, keys and the workspace." },
      { title: "Keys", text: "A public key for the snippet and a secret key for your server — both can be rotated." },
    ],
    useCases: ["Match your design system", "Let product and success teams build guides", "Keep workspace settings with owners", "Rotate keys after a staff change"],
    faq: [
      { q: "Can I upload a custom font?", a: "Guides use a font your app already loads, so they match your interface without extra downloads." },
      { q: "What roles are there?", a: "Editor and Owner. Everyone can edit guides; owners also manage members, keys and the workspace." },
    ],
    docs: "workspace",
  },
  {
    slug: "identity-verification-and-privacy",
    category: "platform",
    name: "Security & privacy",
    keyword: "secure user onboarding",
    title: "Identity Verification & Privacy for In-App Onboarding",
    h1: "Your users' data.",
    h1Accent: "Your rules.",
    description:
      "Sign each user with HMAC-SHA256 so nobody can impersonate another account, mask session replays in the browser, store no IP addresses — or self-host it all.",
    summary: "HMAC identity verification, in-browser masking and self-hosting.",
    icon: "help",
    intro:
      "Send only what targeting needs, prove each user is who they say they are, and keep sensitive data out of recordings. If you need to, run the whole stack on your own servers.",
    points: [
      { title: "Identity verification", text: "Your server signs each user id with HMAC-SHA256 using your secret key; a wrong signature is always rejected." },
      { title: "Safe rollout", text: "Send signatures first, then switch on ‘require identity verification’ — no broken sessions." },
      { title: "Covers the API too", text: "Verification also applies to server-side events, reactions and attribute definitions." },
      { title: "Owner-only secrets", text: "Only owners see the secret key, and they can rotate it at any time." },
      { title: "Minimal data", text: "You choose the attributes you send. No IP address or location is stored." },
      { title: "Masked replays", text: "Session replay masks typing in the browser before anything is sent." },
      { title: "Self-hosting", text: "Run User Onboarder on your own servers with Docker and your own Postgres." },
    ],
    useCases: ["Apps with sensitive customer data", "Preventing user impersonation", "Security reviews", "Data that must stay on your servers"],
    faq: [
      { q: "Does identity verification affect anonymous visitors?", a: "No. It applies to identified users; anonymous visitors aren't affected." },
      { q: "What if our secret key leaks?", a: "An owner rotates it in the dashboard, and you update the key on your server." },
    ],
    docs: "identity-verification",
  },
  {
    slug: "developer-api",
    category: "platform",
    name: "Developer API",
    keyword: "product tour JavaScript API",
    title: "Developer API — JavaScript and HTTP APIs for In-App Onboarding",
    h1: "Two script tags to start.",
    h1Accent: "An API when you need it.",
    description:
      "A small JavaScript API to identify users, track events, start guides and switch language — plus an HTTP API for server-side events and attribute definitions.",
    summary: "identify, track, start and more — plus server-side events.",
    icon: "card",
    intro:
      "Most teams only call identify() after sign-in. When you want more, a small JavaScript API and an HTTP API connect guides to everything your app and server know.",
    points: [
      { title: "identify()", text: "Tell guides who the user is and pass the attributes you want to target on." },
      { title: "track()", text: "Send events that start guides, tick checklist items and count toward goals." },
      { title: "start()", text: "Open a tour, announcement or survey from your own Help button or menu." },
      { title: "More methods", text: "setLocale(), page(), reset(), openResourceCenter(), closeResourceCenter() and defineAttributes()." },
      { title: "Safe to call early", text: "Calls are queued until the script loads, and none of them ever throw." },
      { title: "HTTP API", text: "Send up to 50 server-side events per call, and manage typed attribute definitions with your secret key." },
    ],
    useCases: ["Start a tour from a Help menu", "Tick checklist items from server events", "Follow your app's language switcher", "Give authors friendly attribute names"],
    faq: [
      { q: "Can a server event start a guide?", a: "No. Server events tick checklist items and count toward goals; guides start from browser events or start()." },
      { q: "Does it work before the script has loaded?", a: "Yes. Calls are queued and run once it loads." },
    ],
    docs: "javascript-api",
  },
];

export const featureBySlug = (slug: string) => features.find((f) => f.slug === slug);
export const guideTypes = features.filter((f) => (f.category ?? "guide") === "guide");
export const platformFeatures = features.filter((f) => f.category === "platform");
