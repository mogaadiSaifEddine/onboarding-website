import Link from "next/link";
import { DefRows, GettingStarted, Headline, Panel, PatternArt, Split } from "@/components/blocks";
import { DemoTabs, type DemoTab } from "@/components/demo-tabs";
import { HeroMock } from "@/components/hero-mock";
import { PricingTable } from "@/components/pricing";
import { Check, ClosingCta, Faq, JsonLd } from "@/components/ui";
import { competitors } from "@/lib/competitors";
import { features, guideTypes, platformFeatures } from "@/lib/features";
import { faqLd, organizationLd, pageMeta } from "@/lib/seo";
import { CURRENCY, SITE_DESCRIPTION, SITE_NAME, SITE_URL, faq, links, plans } from "@/lib/site";

export const metadata = pageMeta({
  title: `No-Code Product Tours, Onboarding Checklists & In-App Surveys | ${SITE_NAME}`,
  description:
    "Build product tours, onboarding checklists, announcements, hotspots, NPS surveys and an in-app help center on your own web app — no code, no extension. Start free.",
  path: "/",
  absoluteTitle: true,
});

const demos: DemoTab[] = [
  { id: "tour", label: "Tour", src: "/media/tour.webm", caption: "A tour that waits for each click", alt: "A product tour creating a project in a sample app" },
  { id: "checklist", label: "Checklist", src: "/media/checklist.webm", caption: "Tasks that tick themselves off", alt: "An onboarding checklist being completed in a sample app" },
  { id: "hints", label: "Banner & hotspots", src: "/media/hints.webm", caption: "A release banner and two hotspots", alt: "A banner and two hotspots in a sample app" },
  { id: "survey", label: "Survey", src: "/media/survey.webm", caption: "NPS plus a follow-up question", alt: "An NPS survey answered in a sample app" },
  { id: "help", label: "Help center", src: "/media/help.webm", caption: "Search answers without leaving the page", alt: "Searching the in-app help center in a sample app" },
  { id: "replay", label: "Session replay", src: "/media/replay.webm", caption: "A real recording: failed export, then rage clicks", url: "app.useronboarder.com/replays", alt: "A real session replay: a failed export, the error it caused and the rage clicks that followed" },
];

const stats: [string, string][] = [
  ["2", "script tags, added once by a developer"],
  ["7", "guide types from the same snippet"],
  ["0", "browser extensions for your team"],
  ["1", "click to translate a whole guide"],
];

const themes = [
  { name: "Brand", bg: "#ffffff", fg: "#14152b", accent: "#6847f5", r: 14 },
  { name: "Midnight", bg: "#14152b", fg: "#ffffff", accent: "#9c7fff", r: 14 },
  { name: "Mint", bg: "#f0fdf8", fg: "#063b2c", accent: "#047857", r: 20 },
  { name: "Sharp", bg: "#ffffff", fg: "#111111", accent: "#111111", r: 0 },
  { name: "Sunrise", bg: "#fff7ed", fg: "#431407", accent: "#c2410c", r: 10 },
  { name: "Ocean", bg: "#eff6ff", fg: "#0c254d", accent: "#1d4ed8", r: 24 },
];

const chip = (t: string, on = false) => (
  <span key={t} className={`rounded-lg px-2.5 py-1 text-[12px] font-bold ${on ? "bg-gray-900 text-white" : "bg-white text-gray-700 ring-1 ring-gray-200"}`}>
    {t}
  </span>
);

export default function Home() {
  const growth = plans.find((p) => p.id === "growth");
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            organizationLd,
            { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: SITE_NAME, publisher: { "@id": `${SITE_URL}/#org` } },
            {
              "@type": "SoftwareApplication",
              name: SITE_NAME,
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              description: SITE_DESCRIPTION,
              url: SITE_URL,
              featureList: features.map((f) => f.name),
              offers: { "@type": "AggregateOffer", priceCurrency: CURRENCY === "€" ? "EUR" : "USD", lowPrice: "0", highPrice: String(growth?.monthly ?? 0), offerCount: plans.length },
            },
          ],
        }}
      />
      <JsonLd data={faqLd(faq)} />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f3f0ff] to-[#fbfbfd] px-5 pb-20 pt-14 sm:pt-20">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_1fr] [&>*]:min-w-0">
          <div>
            <Headline
              as="h1"
              eyebrow="No-code user onboarding"
              title="Product tours, checklists and surveys."
              accent="Built on your own app."
              intro="Show every new user the way in. Point at the real buttons in your product, write the step right there, and publish without a release. Then see exactly who finished."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={links.signup} className="btn btn-primary text-base">
                Start free
              </a>
              <a href="#demo" className="btn btn-ghost text-base">
                Watch it work ↓
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-semibold text-gray-600">
              {["Free plan", "No credit card", "No browser extension"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <Check /> {t}
                </li>
              ))}
            </ul>
          </div>
          <HeroMock />
        </div>
      </section>

      {/* DEMO */}
      <section id="demo" className="px-5 pb-6">
        <div className="mx-auto max-w-6xl">
          <Panel>
            <DemoTabs tabs={demos} />
          </Panel>
          <p className="mt-3 text-center text-[13px] text-gray-500">Real recordings: every clip is a guide built in the dashboard and running on a sample app.</p>
        </div>
      </section>

      {/* STATS */}
      <section aria-label="At a glance" className="mt-14 border-y border-gray-200 bg-white">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
          {stats.map(([n, l], i) => (
            <div key={l} className={`flex flex-col-reverse justify-end px-5 py-8 md:py-10 ${i ? "md:border-l" : ""} ${i % 2 ? "border-l" : ""} border-gray-200`}>
              <dt className="mt-2 max-w-[13rem] text-[14px] leading-snug text-gray-600">{l}</dt>
              <dd className="text-5xl font-extrabold text-gray-900 sm:text-6xl">{n}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* PITCH BAND */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-100 via-[#e9e6ff] to-[#dfe7ff] px-5 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.3fr_1fr]">
          <p className="text-[1.75rem] font-extrabold leading-snug text-gray-900 sm:text-4xl">
            A developer adds two script tags, once. <span className="accent">After that, onboarding belongs to the people who talk to your users.</span>
          </p>
          <div className="relative mx-auto h-56 w-72" aria-hidden>
            <div className="absolute left-2 top-6 h-40 w-56 -rotate-6 rounded-2xl bg-white/70 shadow-lg ring-1 ring-brand-200" />
            <div className="absolute left-8 top-2 h-44 w-60 rotate-2 rounded-2xl bg-white p-4 shadow-[0_24px_50px_-20px_rgb(82_54_224/0.5)] ring-1 ring-brand-200">
              <div className="text-[15px] font-extrabold text-gray-900">Welcome to Acme 👋</div>
              <div className="mt-1 text-[12px] text-gray-600">Let&apos;s set up your first project.</div>
              <span className="mt-5 inline-block rounded-lg bg-brand-600 px-3 py-1.5 text-[12px] font-bold text-white ring-4 ring-brand-300/60">Get started</span>
              <span className="beacon absolute right-6 top-6" />
            </div>
            <svg viewBox="0 0 24 24" className="absolute left-36 top-28 h-9 w-9 drop-shadow-md">
              <path d="M4 3l15 7-6.5 2L10 19z" fill="#14152b" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
            <div className="sticky-note absolute -right-2 bottom-0 w-32 p-3 text-[12px] font-bold leading-snug text-gray-900">Published. No deploy needed.</div>
          </div>
        </div>
      </section>

      {/* PATTERNS */}
      <section id="features" className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Headline eyebrow="Guide types" title="Seven guide types." accent="One script tag." className="max-w-2xl" />
            <Link href="/features/" className="btn btn-ghost">
              All features →
            </Link>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {guideTypes.map((f) => (
              <Link key={f.slug} href={`/features/${f.slug}/`} className="card group overflow-hidden">
                <PatternArt slug={f.slug} />
                <div className="p-6">
                  <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-brand-700">{f.name}</h3>
                  <p className="mt-1.5 leading-relaxed text-gray-600">{f.summary}</p>
                </div>
              </Link>
            ))}
            <div className="sticky-note flex flex-col justify-center p-7">
              <p className="text-[13px] font-bold uppercase tracking-wider text-gray-700">Also in the box</p>
              <ul className="mt-2 text-[17px] font-extrabold text-gray-900">
                {["session-replay", "analytics-and-goals", "knowledge-base", "product-updates"].map((slug) => {
                  const p = platformFeatures.find((x) => x.slug === slug)!;
                  return (
                    <li key={slug}>
                      <Link href={`/features/${slug}/`} className="inline-flex min-h-11 items-center hover:text-brand-700 hover:underline md:min-h-9">
                        {p.name}
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link href="/features/#platform" className="inline-flex min-h-11 items-center text-[15px] text-brand-800 hover:underline md:min-h-9">
                    + {platformFeatures.length - 4} more platform features
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* BUILDER */}
      <section id="builder" className="bg-white">
        <Split
          text={
            <>
              <Headline eyebrow="Visual builder" title="Write the step next to the button." accent="Not in a settings form." />
              <p className="mt-5 text-lg leading-relaxed text-gray-600">
                Press <b className="text-gray-900">Open builder</b> in the dashboard and your own app opens with the editor on top. Teammates only need a login — no extension, no admin rights on their laptop.
              </p>
              <DefRows
                rows={[
                  ["Point and click", "Pick any element. Selectors are chosen to keep working after your next deploy."],
                  ["Waits for users", "Advance on click, hover or typing, so people learn by doing instead of pressing Next."],
                  ["Hidden menus", "Hover or click to reveal a menu first, then point at the item inside it."],
                  ["Preview", "See exactly what a user will see before anything goes live."],
                ]}
              />
              <Link href="/features/visual-builder/" className="mt-6 inline-flex min-h-11 items-center font-bold text-brand-600 hover:underline">
                More about the visual builder →
              </Link>
            </>
          }
          visual={
            <Panel>
              <div className="rounded-2xl bg-gray-900 p-4 text-white shadow-xl" aria-hidden>
                <div className="flex items-center justify-between rounded-xl bg-gray-800 px-4 py-2.5 text-[13px]">
                  <span className="font-bold">Welcome tour</span>
                  <span className="rounded-md bg-brand-600 px-2.5 py-1 text-[12px] font-bold">Publish</span>
                </div>
                <div className="mt-3 grid grid-cols-[1fr_150px] gap-3 text-[12px] max-sm:grid-cols-1">
                  <div className="relative rounded-xl bg-white p-4 text-gray-800">
                    <div className="text-[14px] font-extrabold text-gray-900">Projects</div>
                    <div className="text-[11px] text-gray-600">3 projects · 2 members</div>
                    <div className="relative mt-8 inline-block rounded-lg bg-gray-900 px-3 py-1.5 font-bold text-white outline-2 outline-offset-4 outline-brand-500 [outline-style:dashed]">
                      + New project
                      <span className="absolute -top-7 left-0 whitespace-nowrap rounded bg-brand-600 px-1.5 py-0.5 font-mono text-[10px] font-normal text-white">#new-project</span>
                    </div>
                    <div className="mt-5 grid grid-cols-3 gap-2">
                      {[["Active", "3"], ["Reports", "12"], ["Members", "2"]].map(([k, v]) => (
                        <div key={k} className="rounded-lg bg-gray-100 px-2 py-1.5">
                          <div className="text-[10px] text-gray-600">{k}</div>
                          <div className="text-[13px] font-extrabold text-gray-900">{v}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    {["1 · Welcome", "2 · New project", "3 · Name it", "4 · Done"].map((s, i) => (
                      <div key={s} className={`rounded-lg px-3 py-2 ${i === 1 ? "bg-brand-600 font-bold" : "bg-gray-800 text-gray-300"}`}>
                        {s}
                      </div>
                    ))}
                    <div className="rounded-lg border border-dashed border-gray-600 px-3 py-2 text-gray-400">+ Add step</div>
                  </div>
                </div>
              </div>
            </Panel>
          }
        />
      </section>

      {/* THEMES */}
      <Split
        id="themes"
        flip
        text={
          <>
            <Headline eyebrow="Themes" title="Dressed in your brand." accent="Never in ours." />
            <p className="mt-5 text-lg leading-relaxed text-gray-600">Set the look once per workspace. Every tour, checklist, banner and survey follows it, so guides feel like part of your product.</p>
            <DefRows
              rows={[
                ["Colors", "Primary, text and background colors from your own palette."],
                ["Shape", "Corner radius from sharp 0px to soft 24px."],
                ["Type", "Use your app's own font, so nothing looks bolted on."],
                ["No badge", "On paid plans, nothing says who built the guide."],
              ]}
            />
          </>
        }
        visual={
          <Panel>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3" aria-hidden>
              {themes.map((t) => (
                <div key={t.name}>
                  <div className="p-3.5 text-[12px] shadow-[0_10px_24px_-12px_rgb(20_21_43/0.35)] ring-1 ring-black/5" style={{ background: t.bg, color: t.fg, borderRadius: t.r }}>
                    <div className="font-extrabold">Invite your team</div>
                    <div className="mt-1 opacity-75">Projects are better together.</div>
                    <div className="mt-3 flex justify-end">
                      <span className="px-2.5 py-1 text-[11px] font-bold" style={{ background: t.accent, color: t.bg === "#14152b" ? "#14152b" : "#fff", borderRadius: Math.min(t.r, 8) }}>
                        Next
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 text-center text-[12px] font-bold text-gray-700">{t.name}</p>
                </div>
              ))}
            </div>
          </Panel>
        }
      />

      {/* TARGETING (bento) */}
      <section id="targeting" className="bg-white px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <Headline
            eyebrow="Targeting"
            title="Shown to the people who need it."
            accent="Never to everyone."
            intro="Each guide carries its own rules: where it appears, who sees it, what starts it and how often."
            className="max-w-3xl"
          />
          <div className="mt-12 grid gap-4 md:grid-cols-6">
            <div className="rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-200 md:col-span-3">
              <h3 className="text-lg font-extrabold text-gray-900">Pages, with and / or</h3>
              <p className="mt-1 text-[15px] text-gray-600">Contains, equals, starts with, regex or query parameters — combined the way you think about them.</p>
              <div className="mt-5 space-y-2 font-mono text-[12px]" aria-hidden>
                <div className="rounded-lg bg-white px-3 py-2 ring-1 ring-gray-200">
                  url <span className="text-brand-700">starts with</span> /billing
                </div>
                <div className="pl-3 text-[11px] font-bold text-brand-700">OR</div>
                <div className="rounded-lg bg-gray-900 px-3 py-2 text-white">
                  url <span className="text-brand-300">contains</span> upgrade <span className="text-brand-300">AND</span> url <span className="text-brand-300">not contains</span> /admin
                </div>
              </div>
            </div>
            <div className="rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-200 md:col-span-3">
              <h3 className="text-lg font-extrabold text-gray-900">Your own user data</h3>
              <p className="mt-1 text-[15px] text-gray-600">Plan, role, trial days left, days since the last visit — anything you pass when a user signs in.</p>
              <pre tabIndex={0} aria-label="identify example" className="mt-5 overflow-x-auto rounded-lg bg-gray-950 p-4 font-mono text-[12px] leading-relaxed text-gray-300">
                <code>
                  {"UserOnboarder.identify(user.id, {\n  plan: "}
                  <span className="text-emerald-300">&quot;trial&quot;</span>
                  {", role: "}
                  <span className="text-emerald-300">&quot;admin&quot;</span>
                  {",\n  plan_days_left: "}
                  <span className="text-amber-200">3</span>
                  {"\n});"}
                </code>
              </pre>
            </div>
            <div className="rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-200 md:col-span-2">
              <h3 className="text-lg font-extrabold text-gray-900">What starts it</h3>
              <p className="mt-1 text-[15px] text-gray-600">Page load, a tracked event, a click, or an element appearing.</p>
              <div className="mt-5 flex flex-wrap gap-2" aria-hidden>
                {chip("Page load")}
                {chip("Event", true)}
                {chip("Click")}
                {chip("Element appears")}
              </div>
            </div>
            <div className="rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-200 md:col-span-2">
              <h3 className="text-lg font-extrabold text-gray-900">How often</h3>
              <p className="mt-1 text-[15px] text-gray-600">Once, until completed or always — with start and end dates.</p>
              <div className="mt-5 flex flex-wrap gap-2" aria-hidden>
                {chip("Once")}
                {chip("Until completed", true)}
                {chip("Always")}
              </div>
            </div>
            <div className="rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-200 md:col-span-2">
              <h3 className="text-lg font-extrabold text-gray-900">Their language</h3>
              <p className="mt-1 text-[15px] text-gray-600">Any language you add — picked from your app, the user&apos;s profile or the browser. English as fallback.</p>
              <div className="mt-5 flex flex-wrap gap-2" aria-hidden>
                {chip("en", true)}
                {chip("fr")}
                {chip("de")}
                {chip("ja")}
                {chip("hi")}
                {chip("+ any")}
              </div>
            </div>
            <div className="rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-200 md:col-span-3">
              <h3 className="text-lg font-extrabold text-gray-900">Whole accounts</h3>
              <p className="mt-1 text-[15px] text-gray-600">Send company details such as company_id or the account&apos;s plan with identify(), and target on them — so every seat in an account gets the same welcome.</p>
            </div>
            <div className="rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-200 md:col-span-3">
              <h3 className="text-lg font-extrabold text-gray-900">When, and which first</h3>
              <p className="mt-1 text-[15px] text-gray-600">From / Until dates in your time zone, a delay of up to 10 minutes, and a priority for when several guides match.</p>
            </div>
          </div>
          <Link href="/features/targeting/" className="mt-6 inline-flex min-h-11 items-center font-bold text-brand-600 hover:underline">
            More about targeting &amp; triggers →
          </Link>
        </div>
      </section>

      {/* ANALYTICS */}
      <Split
        id="analytics"
        text={
          <>
            <Headline eyebrow="Analytics & goals" title="Know which step loses people." accent="And whether the tour paid off." />
            <DefRows
              rows={[
                ["Funnels", "Views, completions and drop-off for every step of every tour."],
                ["Goals", "Pick the event that means success and compare users who finished a guide with those who never saw it."],
                ["Audience", "Daily, weekly and monthly active users, devices and companies."],
                ["Replay", "Watch the session behind a drop-off, with typing masked."],
                ["Export", "Survey answers and NPS to CSV."],
              ]}
            />
            <Link href="/features/analytics-and-goals/" className="mt-6 inline-flex min-h-11 items-center font-bold text-brand-600 hover:underline">
              More about analytics & goals →
            </Link>
          </>
        }
        visual={
          <Panel>
            <div className="rounded-2xl bg-white p-6 shadow-xl ring-1 ring-gray-200" aria-hidden>
              <div className="flex items-center justify-between">
                <div className="font-extrabold text-gray-900">Welcome tour</div>
                <span className="font-mono text-[11px] font-bold uppercase text-gray-500">Sample data</span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3 border-b border-gray-100 pb-4">
                {[["Viewed", "2,140"], ["Completed", "44%"], ["Goal lift", "+38%"]].map(([k, v], i) => (
                  <div key={k}>
                    <div className="text-[11px] font-semibold text-gray-500">{k}</div>
                    <div className={`text-2xl font-extrabold ${i === 2 ? "text-emerald-700" : "text-gray-900"}`}>{v}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4 space-y-2.5">
                {[["Welcome", 100], ["New project", 84], ["Name it", 71], ["Invite team", 46]].map(([l, v]) => (
                  <div key={l as string} className="grid grid-cols-[90px_1fr_36px] items-center gap-2 text-[12px] font-semibold text-gray-600">
                    <span>{l}</span>
                    <div className="h-2.5 rounded-full bg-gray-100">
                      <div className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-700" style={{ width: `${v}%` }} />
                    </div>
                    <span className="text-right font-mono">{v}%</span>
                  </div>
                ))}
              </div>
            </div>
          </Panel>
        }
      />

      {/* HELP CENTER */}
      <section id="help" className="bg-white">
        <Split
          flip
          text={
            <>
              <Headline eyebrow="Resource center" title="Answer the question" accent="before it becomes a ticket." />
              <p className="mt-5 text-lg leading-relaxed text-gray-600">One launcher in the corner of your app holds everything a stuck user needs.</p>
              <DefRows
                rows={[
                  ["Knowledge base", "Articles in every language — or import them from Zendesk, Intercom or UserGuiding."],
                  ["Search", "Answers and guides found without leaving the page."],
                  ["What's new", "Your latest product updates, also published as a public changelog."],
                  ["Contact", "Email, your support portal, or an event that opens your chat."],
                ]}
              />
              <Link href="/features/resource-center/" className="mt-6 inline-flex min-h-11 items-center font-bold text-brand-600 hover:underline">
                More about the resource center →
              </Link>
            </>
          }
          visual={
            <Panel>
              <div className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-gray-200" aria-hidden>
                <div className="bg-gradient-to-br from-brand-600 to-brand-800 p-5 text-white">
                  <div className="text-lg font-extrabold">Hi Ada 👋</div>
                  <div className="text-[13px] text-brand-100">How can we help?</div>
                  <div className="mt-3 rounded-lg bg-white px-3 py-2 text-[13px] text-gray-500">Search for answers…</div>
                </div>
                <div className="divide-y divide-gray-100 text-[13px]">
                  {[["🧭", "Replay: Welcome tour"], ["✅", "Get started · 2 of 4 done"], ["📘", "Export a report as PDF"], ["✨", "What's new · 2 updates"], ["💬", "Contact support"]].map(([i, t]) => (
                    <div key={t} className="flex items-center gap-3 px-5 py-3 font-semibold text-gray-800">
                      <span>{i}</span>
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            </Panel>
          }
        />
      </section>

      {/* HOW */}
      <section id="how" className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <Headline eyebrow="How it works" title="Live in an afternoon." accent="Not a sprint." className="max-w-2xl" />
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                t: "Paste the snippet",
                d: "Two script tags in your app's layout, and identify() after sign-in. React, Angular, Vue or plain HTML.",
                v: (
                  <code className="block rounded-lg bg-gray-950 px-3 py-2.5 font-mono text-[11px] text-gray-300">
                    <span className="text-sky-300">&lt;script</span> <span className="text-violet-300">src</span>=<span className="text-emerald-300">&quot;…/sdk.js&quot;</span>
                    <span className="text-sky-300">&gt;</span>
                  </code>
                ),
              },
              {
                t: "Build on your own page",
                d: "Open the builder from the dashboard, click the element a step points at, and write it there.",
                v: <span className="inline-block rounded-lg bg-gray-900 px-3 py-1.5 text-[12px] font-bold text-white outline-2 outline-offset-4 outline-brand-500 [outline-style:dashed]">+ New project</span>,
              },
              {
                t: "Publish and measure",
                d: "Choose who sees it and press publish — no release. Completions and goal lift start coming in.",
                v: (
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[12px] font-bold text-gray-900 shadow ring-1 ring-gray-200">
                    <span className="rounded bg-emerald-100 px-1.5 text-emerald-800">Live</span> Welcome tour
                  </span>
                ),
              },
            ].map((s, i) => (
              <li key={s.t} className="card overflow-hidden">
                <div className="flex h-32 items-center justify-center bg-gradient-to-br from-brand-50 to-[#eef3ff] px-6" aria-hidden>
                  {s.v}
                </div>
                <div className="p-6">
                  <p className="text-[13px] font-bold text-brand-700">Step {i + 1}</p>
                  <h3 className="mt-1 text-xl font-extrabold text-gray-900">{s.t}</h3>
                  <p className="mt-2 leading-relaxed text-gray-600">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[14px] text-gray-600">
            Full snippet and framework notes in the{" "}
            <a href={links.install} className="font-semibold text-brand-700 hover:underline">
              install docs
            </a>
            .
          </p>
        </div>
      </section>

      {/* DARK BAND */}
      <section className="relative overflow-hidden bg-gray-950 px-5 py-24 text-white">
        <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] [background-size:22px_22px]" aria-hidden />
        <div className="pointer-events-none absolute -right-20 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-brand-600/40 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-6xl">
          <p className="max-w-3xl text-4xl font-extrabold leading-[1.08] sm:text-6xl">
            Every new user gets a guide. <span className="italic font-medium text-brand-300">Nobody gets lost.</span>
          </p>
          <div className="mt-10 flex gap-6" aria-hidden>
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="beacon" style={{ animationDelay: `${i * 0.3}s` }} />
            ))}
          </div>
        </div>
      </section>

      {/* SECURITY */}
      <Split
        id="security"
        text={
          <>
          <Headline
            eyebrow="Privacy & security"
            title="Your users' data."
            accent="Your rules."
            intro="Send only what targeting needs, verify who's who, and keep everything on your own servers if you prefer."
          />
          <Link href="/features/identity-verification-and-privacy/" className="mt-6 inline-flex min-h-11 items-center font-bold text-brand-600 hover:underline">
            More about security &amp; privacy →
          </Link>
          </>
        }
        visual={
          <ul className="divide-y divide-gray-200 border-y border-gray-200">
            {[
              ["You choose what's sent", "A user id and the attributes you target on. Nothing else is required."],
              ["Identity verification", "Each user is signed with HMAC-SHA256, so nobody can pose as another account."],
              ["Masked session replay", "Typing is masked in the browser before anything is sent; block whole elements or pages."],
              ["Self-hosting", "Run the whole stack on your own servers with Docker and your own Postgres."],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-3 py-5">
                <Check />
                <div>
                  <h3 className="font-extrabold text-gray-900">{t}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-gray-600">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        }
      />

      {/* ALTERNATIVES */}
      <section id="alternatives" className="bg-white px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <Headline
            eyebrow="Alternatives"
            title="Switching from another onboarding tool?"
            accent="Here's how we compare."
            intro="User Onboarder is a no-code alternative to the onboarding and digital adoption tools you already know. Coming from UserGuiding? Import your guides in a few clicks."
            className="max-w-3xl"
          />
          <ul className="mt-10 flex flex-wrap gap-3">
            {competitors.map((c) => (
              <li key={c.id}>
                <Link href={`/compare/${c.slug}/`} className="inline-flex min-h-11 items-center rounded-full bg-gray-50 px-4 py-2 text-[15px] font-bold text-gray-800 ring-1 ring-gray-200 hover:text-brand-700 hover:ring-brand-300">
                  vs {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <PricingTable heading={<Headline eyebrow="Pricing" title="Free while you start." accent="Fair when you grow." className="max-w-2xl" />} />
          <GettingStarted />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white px-5 py-20 sm:py-28">
        <h2 className="text-center text-[2.1rem] font-extrabold text-gray-900 sm:text-[3rem]">
          Before you ask. <span className="accent">Answers.</span>
        </h2>
        <Faq items={faq} />
      </section>

      <ClosingCta />
    </>
  );
}
