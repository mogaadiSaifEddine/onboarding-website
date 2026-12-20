import Link from "next/link";
import { HeroMock } from "@/components/hero-mock";
import { PricingTable } from "@/components/pricing";
import { Check, ClosingCta, DemoVideo, Faq, IconTile, JsonLd, SectionTitle } from "@/components/ui";
import { competitors } from "@/lib/competitors";
import { features } from "@/lib/features";
import { faqLd, organizationLd, pageMeta } from "@/lib/seo";
import { CURRENCY, SITE_DESCRIPTION, SITE_NAME, SITE_URL, faq, links, plans } from "@/lib/site";

export const metadata = pageMeta({
  title: `No-Code Product Tours, Onboarding Checklists & In-App Surveys | ${SITE_NAME}`,
  description:
    "Build product tours, onboarding checklists, announcements, hotspots, NPS surveys and an in-app help center on your own web app — no code, no extension. Start free.",
  path: "/",
  absoluteTitle: true,
});

const stats = [
  ["2", "script tags to install"],
  ["7", "guide types, one snippet"],
  ["0", "browser extensions to build"],
  ["1", "click to translate a guide"],
];

const targeting = [
  { icon: "globe" as const, title: "Pages", text: "Contains, equals, starts with, regex, query params — combined with and / or. Single-page-app routes included." },
  { icon: "target" as const, title: "User attributes", text: "Plan, role, days left in trial, days since last visit — anything you pass to identify()." },
  { icon: "card" as const, title: "Company", text: "Target whole accounts: company size, plan or any company property." },
  { icon: "tour" as const, title: "Triggers", text: "Show on page load, after a tracked event, when an element appears, or when a button is clicked." },
  { icon: "checklist" as const, title: "History", text: "Only users who finished — or never saw — another guide." },
  { icon: "chart" as const, title: "Frequency & schedule", text: "Once, until completed, or always. Start and end dates, and a delay in seconds." },
];

const steps = [
  { title: "Paste the snippet", text: "Two script tags in your app's layout, and identify() after sign-in. Works with React, Angular, Vue or plain HTML." },
  { title: "Build on your own page", text: "Open the visual builder from the dashboard. Click the element a step should point at and write the step right there." },
  { title: "Publish and measure", text: "Pick who sees it and press publish — no release. Watch completions, drop-off and goal lift come in." },
];

const themes = [
  { name: "Brand", bg: "#ffffff", fg: "#14152b", accent: "#6847f5", r: 14 },
  { name: "Midnight", bg: "#14152b", fg: "#ffffff", accent: "#9c7fff", r: 14 },
  { name: "Mint", bg: "#f0fdf8", fg: "#063b2c", accent: "#047857", r: 20 },
  { name: "Sharp", bg: "#ffffff", fg: "#111111", accent: "#111111", r: 0 },
  { name: "Sunrise", bg: "#fff7ed", fg: "#431407", accent: "#c2410c", r: 10 },
  { name: "Ocean", bg: "#eff6ff", fg: "#0c254d", accent: "#2563eb", r: 24 },
];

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
              featureList: features.map((f) => f.name).concat(["Targeting", "Analytics and goals", "Localization", "Session replay"]),
              offers: { "@type": "AggregateOffer", priceCurrency: CURRENCY === "€" ? "EUR" : "USD", lowPrice: "0", highPrice: String(growth?.monthly ?? 0), offerCount: plans.length },
            },
          ],
        }}
      />
      <JsonLd data={faqLd(faq)} />

      {/* HERO */}
      <section className="grid-bg relative overflow-hidden px-5 pb-28 pt-16 sm:pt-24">
        <div className="mx-auto max-w-4xl text-center">
          <a href="#how" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 py-1 text-[13px] font-semibold text-gray-600 ring-1 ring-gray-200 hover:ring-brand-300">
            <span className="beacon !h-2 !w-2" /> No-code user onboarding for web apps
          </a>
          <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.05] text-gray-900 sm:text-7xl">
            Product tours, checklists and surveys. <span className="accent">Built on your own app.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 sm:text-xl">
            Show every new user the way in. Build onboarding on top of your real interface in minutes, ship it without a release, and see exactly who finished.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href={links.signup} className="btn btn-primary text-base">
              Start free
            </a>
            <a href="#how" className="btn btn-ghost text-base">
              See how it works
            </a>
          </div>
          <p className="mt-4 text-[13px] text-gray-500">Free plan · No credit card · No browser extension</p>
        </div>
        <HeroMock />
      </section>

      {/* STATS */}
      <section aria-label="At a glance" className="border-y border-gray-200 bg-white">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 divide-gray-200 md:grid-cols-4 md:divide-x">
          {stats.map(([n, l]) => (
            <div key={l} className="px-4 py-7 text-center md:py-10">
              <dt className="sr-only">{l}</dt>
              <dd className="bg-gradient-to-br from-brand-500 to-brand-800 bg-clip-text text-6xl font-extrabold text-transparent">{n}</dd>
              <dd className="mt-2 text-[14px] font-semibold text-gray-600">{l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* PITCH */}
      <section className="px-5 py-20">
        <p className="mx-auto max-w-3xl text-center text-2xl font-bold leading-snug text-gray-800 sm:text-3xl">
          Your onboarding shouldn&apos;t wait three sprints for a front-end ticket.{" "}
          <span className="text-gray-500">Product, success and support teams build it themselves — engineering adds two script tags, once.</span>
        </p>
      </section>

      {/* PATTERNS */}
      <section id="features" className="px-5 py-16">
        <SectionTitle eyebrow="Features" title="One snippet." accent="Every onboarding pattern." intro="Mix them freely. A checklist can start a tour, a tour can end in a survey, and the resource center keeps all of it one click away." />
        <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Link key={f.slug} href={`/features/${f.slug}/`} className="card group p-7">
              <IconTile name={f.icon} />
              <h3 className="mt-5 text-xl font-extrabold text-gray-900">{f.name}</h3>
              <p className="mt-2 leading-relaxed text-gray-600">{f.summary}</p>
              <span className="mt-4 inline-block text-[14px] font-bold text-brand-600 group-hover:translate-x-0.5">Learn more →</span>
            </Link>
          ))}
          <div className="sticky-note flex flex-col justify-center p-7">
            <p className="font-mono text-[13px] uppercase tracking-wider text-gray-700">Also included</p>
            <ul className="mt-3 space-y-1.5 text-[16px] font-bold text-gray-900">
              <li>Knowledge base</li>
              <li>Product updates &amp; changelog</li>
              <li>Session replay</li>
              <li>Goals &amp; analytics</li>
            </ul>
          </div>
        </div>
      </section>

      {/* DEMOS */}
      <section className="px-5 py-20">
        <SectionTitle title="What your users will see." accent="Real widgets, real app." intro="Recorded on a sample app. Every clip is a guide built in the dashboard — no code." />
        <div className="mx-auto mt-16 max-w-6xl space-y-24">
          {features
            .filter((f) => f.video && f.slug !== "hotspots-and-tooltips")
            .slice(0, 4)
            .map((f, i) => (
              <div key={f.slug} className="grid items-center gap-10 lg:grid-cols-2">
                <div className={i % 2 ? "lg:order-2" : ""}>
                  <DemoVideo src={f.video!.src} label={f.video!.label} />
                </div>
                <div>
                  <IconTile name={f.icon} />
                  <h3 className="mt-5 text-3xl font-extrabold text-gray-900">
                    {f.h1} <span className="accent">{f.h1Accent}</span>
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-gray-600">{f.intro}</p>
                  <ul className="mt-6 space-y-3">
                    {f.points.slice(0, 3).map((p) => (
                      <li key={p.title} className="flex gap-3">
                        <Check />
                        <span className="text-gray-700">
                          <b className="text-gray-900">{p.title}.</b> {p.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Link href={`/features/${f.slug}/`} className="mt-4 inline-flex min-h-11 items-center font-bold text-brand-600 hover:underline">
                    More about {f.name} →
                  </Link>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* BUILDER */}
      <section id="builder" className="bg-gray-950 px-5 py-24 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2 [&>*]:min-w-0">
          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-brand-300">Visual builder</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-[2.6rem] sm:leading-[1.1]">
              Build on your own page. <span className="italic font-medium text-brand-300">No extension to install.</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-gray-300">
              Press <b className="text-white">Open builder</b> in the dashboard and your app opens with the editor on top. Click any element, write the step, preview it, publish. Your teammates need a login — not a Chrome extension or admin rights on their laptop.
            </p>
            <ul className="mt-7 space-y-3 text-gray-200">
              {[
                "Point-and-click element picking with selectors that survive deploys",
                "Reveal steps: hover or click a menu first, then point inside it",
                "Advance on click, hover or typing — not just ‘Next’",
                "Preview exactly what a user will see before you publish",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative rounded-2xl bg-gray-900 p-5 ring-1 ring-white/10" aria-hidden>
            <div className="flex items-center justify-between rounded-xl bg-gray-800 px-4 py-2.5 text-[13px]">
              <span className="font-bold">Builder · Welcome tour</span>
              <span className="rounded-md bg-brand-600 px-2.5 py-1 text-[12px] font-bold">Publish</span>
            </div>
            <div className="mt-4 grid gap-4 text-[13px] sm:grid-cols-[1fr_190px]">
              <div className="relative rounded-xl bg-white p-4 text-gray-800">
                <div className="h-3 w-24 rounded bg-gray-200" />
                <div className="mt-3 h-2 w-40 rounded bg-gray-100" />
                <div className="relative mt-6 inline-block rounded-lg bg-emerald-700 px-3 py-1.5 font-bold text-white outline outline-2 outline-offset-4 outline-dashed outline-brand-500">
                  + New project
                  <span className="absolute -top-7 left-0 whitespace-nowrap rounded bg-brand-600 px-1.5 py-0.5 font-mono text-[10px] text-white">button#new-project</span>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-2">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="h-12 rounded-lg bg-gray-100" />
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                {["1 · Welcome", "2 · New project", "3 · Name it", "4 · Done!"].map((s, i) => (
                  <div key={s} className={`rounded-lg px-3 py-2 ${i === 1 ? "bg-brand-600 font-bold" : "bg-gray-800 text-gray-300"}`}>
                    {s}
                  </div>
                ))}
                <div className="rounded-lg border border-dashed border-gray-600 px-3 py-2 text-gray-400">+ Add step</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THEMES */}
      <section id="themes" className="px-5 py-24">
        <SectionTitle title="Make it look like your app." accent="Not like a widget." intro="Set your color, text, background, corner radius and font once. Every tour, checklist and survey follows." />
        <div className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-5 md:grid-cols-3">
          {themes.map((t) => (
            <div key={t.name} className="card p-5">
              <div className="p-4 text-[13px] shadow-sm ring-1 ring-black/5" style={{ background: t.bg, color: t.fg, borderRadius: t.r }} aria-hidden>
                <div className="font-extrabold">Welcome aboard 👋</div>
                <div className="mt-1 opacity-70">Let&apos;s set up your first project.</div>
                <div className="mt-3 flex justify-end">
                  <span className="px-3 py-1 text-[12px] font-bold" style={{ background: t.accent, color: t.bg === "#14152b" ? "#14152b" : "#fff", borderRadius: Math.min(t.r, 10) }}>
                    Next
                  </span>
                </div>
              </div>
              <p className="mt-3 text-[14px] font-bold text-gray-700">{t.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TARGETING */}
      <section id="targeting" className="bg-white px-5 py-24">
        <SectionTitle eyebrow="Targeting" title="The right tip, for the right person," accent="at the right moment." intro="A tour nobody needs is noise. Decide exactly who sees each guide, where, and when." />
        <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {targeting.map((t) => (
            <div key={t.title} className="rounded-2xl bg-gray-50 p-7 ring-1 ring-gray-200">
              <IconTile name={t.icon} />
              <h3 className="mt-5 text-lg font-extrabold text-gray-900">{t.title}</h3>
              <p className="mt-2 leading-relaxed text-gray-600">{t.text}</p>
            </div>
          ))}
        </div>
        <div tabIndex={0} role="region" aria-label="Targeting rule example" className="mx-auto mt-10 max-w-3xl overflow-x-auto rounded-2xl bg-gray-950 p-6 font-mono text-[13px] leading-relaxed text-gray-300">
          <span className="text-gray-400">{"// Show the upgrade tour to trial users in their last 3 days"}</span>
          {"\n"}
          <br />
          page <span className="text-emerald-300">starts with</span> <span className="text-amber-200">&quot;/billing&quot;</span> <span className="text-brand-300">or</span> page <span className="text-emerald-300">contains</span>{" "}
          <span className="text-amber-200">&quot;upgrade&quot;</span>
          <br />
          user.plan <span className="text-emerald-300">equals</span> <span className="text-amber-200">&quot;trial&quot;</span> <span className="text-brand-300">and</span> user.plan_days_left{" "}
          <span className="text-emerald-300">&lt;</span> <span className="text-amber-200">3</span>
        </div>
      </section>

      {/* ANALYTICS */}
      <section id="analytics" className="px-5 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionTitle center={false} eyebrow="Analytics & goals" title="See where people drop off." accent="Then prove the tour worked." />
            <p className="mt-6 text-lg leading-relaxed text-gray-600">
              Every guide reports views, completions and drop-off per step. Goals go further: pick the event that means success — <i>created a project</i>, <i>invited a teammate</i> — and compare users who finished the guide with those who never saw it.
            </p>
            <ul className="mt-6 space-y-3 text-gray-700">
              {["Step-by-step funnel for every tour", "Goal conversion and lift vs. users who didn't see it", "Daily, weekly and monthly active users", "Survey results and NPS, exportable to CSV", "Session replay of the moments that matter"].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-7" aria-hidden>
            <div className="flex items-center justify-between">
              <div className="font-extrabold text-gray-900">Welcome tour · last 30 days</div>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[12px] font-bold text-emerald-700">Goal lift +38%</span>
            </div>
            <div className="mt-6 space-y-3">
              {[
                ["Step 1 · Welcome", 100],
                ["Step 2 · New project", 84],
                ["Step 3 · Name it", 71],
                ["Step 4 · Invite team", 46],
                ["Completed", 44],
              ].map(([l, v]) => (
                <div key={l as string}>
                  <div className="flex justify-between text-[13px] font-semibold text-gray-600">
                    <span>{l}</span>
                    <span>{v}%</span>
                  </div>
                  <div className="mt-1 h-3 rounded-full bg-gray-100">
                    <div className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-700" style={{ width: `${v}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 text-center">
              <div className="rounded-xl bg-brand-50 p-4">
                <div className="text-2xl font-extrabold text-brand-700">62%</div>
                <div className="text-[12px] font-semibold text-gray-600">created a project · finished tour</div>
              </div>
              <div className="rounded-xl bg-gray-50 p-4">
                <div className="text-2xl font-extrabold text-gray-700">45%</div>
                <div className="text-[12px] font-semibold text-gray-600">created a project · didn&apos;t see it</div>
              </div>
            </div>
            <p className="mt-4 text-center text-[12px] text-gray-500">Illustrative data</p>
          </div>
        </div>
      </section>

      {/* LANGUAGES */}
      <section id="languages" className="bg-white px-5 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
          <div className="order-2 grid grid-cols-2 gap-4 lg:order-1" aria-hidden>
            {[
              ["EN", "Create your first project"],
              ["FR", "Créez votre premier projet"],
              ["DE", "Erstellen Sie Ihr erstes Projekt"],
              ["ES", "Crea tu primer proyecto"],
            ].map(([c, t]) => (
              <div key={c} className="card p-5">
                <span className="rounded bg-gray-900 px-1.5 py-0.5 font-mono text-[11px] font-bold text-white">{c}</span>
                <div className="mt-3 font-extrabold text-gray-900">{t}</div>
              </div>
            ))}
          </div>
          <div className="order-1 lg:order-2">
            <SectionTitle center={false} eyebrow="Languages" title="Write once in English." accent="Speak every language." />
            <p className="mt-6 text-lg leading-relaxed text-gray-600">
              Add the languages your customers use, translate every guide and help article with one click of AI translation, and fix any line by hand. Each user sees guides in their own language — from your app, their profile or their browser — with English as the fallback.
            </p>
          </div>
        </div>
      </section>

      {/* HOW */}
      <section id="how" className="px-5 py-24">
        <SectionTitle eyebrow="How it works" title="Live in an afternoon." accent="Not a sprint." />
        <ol className="mx-auto mt-14 grid max-w-6xl gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="card p-7">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-lg font-extrabold text-white shadow-[var(--shadow-brand)]">{i + 1}</span>
              <h3 className="mt-5 text-xl font-extrabold text-gray-900">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-gray-600">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-2xl bg-gray-950 ring-1 ring-gray-800">
          <div className="border-b border-white/10 px-5 py-2.5 font-mono text-[12px] text-gray-400">index.html</div>
          <pre tabIndex={0} aria-label="Install snippet" className="overflow-x-auto p-5 font-mono text-[12.5px] leading-relaxed text-gray-300">
            <code>
              <span className="text-sky-300">&lt;script</span> <span className="text-violet-300">async</span> <span className="text-violet-300">src</span>=<span className="text-emerald-300">&quot;https://…/sdk.js&quot;</span>{" "}
              <span className="text-violet-300">data-key</span>=<span className="text-emerald-300">&quot;pk_…&quot;</span>
              <span className="text-sky-300">&gt;&lt;/script&gt;</span>
              {"\n\n"}
              <span className="text-gray-400">{"// after sign-in"}</span>
              {"\nUserOnboarder.identify(user.id, { plan: "}
              <span className="text-emerald-300">&quot;trial&quot;</span>
              {", role: "}
              <span className="text-emerald-300">&quot;admin&quot;</span>
              {" });"}
            </code>
          </pre>
        </div>
        <p className="mt-4 text-center text-[14px] text-gray-500">
          Full snippet and framework guides in the{" "}
          <a href={links.install} className="font-semibold text-brand-600 hover:underline">
            install docs
          </a>
          .
        </p>
      </section>

      {/* SECURITY */}
      <section id="security" className="bg-white px-5 py-24">
        <SectionTitle eyebrow="Privacy & security" title="Your users' data." accent="Your rules." />
        <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["You choose what's sent", "A user id and the attributes you need for targeting — nothing else is required."],
            ["Identity verification", "Each user is signed with HMAC-SHA256, so nobody can impersonate another account."],
            ["Privacy-safe replay", "Session replay masks typing in the browser, before anything is sent, and can block whole elements or pages."],
            ["Self-host it", "Run the whole stack on your own servers with Docker and your own Postgres."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-200">
              <h3 className="font-extrabold text-gray-900">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-gray-600">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ALTERNATIVES */}
      <section id="alternatives" className="px-5 pt-20">
        <SectionTitle
          eyebrow="Alternatives"
          title="Switching from another onboarding tool?"
          accent="Here's how we compare."
          intro="User Onboarder is a no-code alternative to the user onboarding and digital adoption tools you already know — with a builder that opens on your own app, and the option to self-host."
        />
        <ul className="mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-3">
          {competitors.map((c) => (
            <li key={c.id}>
              <Link href={`/compare/${c.slug}/`} className="inline-flex min-h-11 items-center rounded-full bg-white px-4 py-2 text-[15px] font-bold text-gray-800 ring-1 ring-gray-200 hover:text-brand-700 hover:ring-brand-300">
                {c.name} alternative
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* MIGRATE */}
      <section className="px-5 py-20">
        <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 rounded-3xl bg-brand-50 p-10 ring-1 ring-brand-100 md:flex-row md:items-center">
          <div className="flex-1">
            <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Coming from UserGuiding? <span className="accent">Bring everything.</span>
            </h2>
            <p className="mt-3 text-gray-600">Import your guides, checklists, product updates and help articles in a few clicks — then switch the snippet.</p>
          </div>
          <Link href="/compare/userguiding-alternative/" className="btn btn-primary">
            See the comparison
          </Link>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="px-5 py-20">
        <SectionTitle eyebrow="Pricing" title="Start free." accent="Pay when it pays off." />
        <div className="mx-auto max-w-6xl">
          <PricingTable />
        </div>
        <p className="mt-8 text-center text-[14px] text-gray-500">
          <Link href="/pricing/" className="font-semibold text-brand-600 hover:underline">
            Compare plans in detail →
          </Link>
        </p>
      </section>

      {/* FAQ */}
      <section id="faq" className="px-5 py-20">
        <SectionTitle title="Questions," accent="answered." />
        <Faq items={faq} />
      </section>

      <ClosingCta />
    </>
  );
}
