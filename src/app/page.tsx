import Link from "next/link";
import { Headline, Panel, PatternArt } from "@/components/blocks";
import { DemoTabs, type DemoTab } from "@/components/demo-tabs";
import { HeroMock } from "@/components/hero-mock";
import { Check, ClosingCta, Faq, IconTile, JsonLd } from "@/components/ui";
import { competitors } from "@/lib/competitors";
import { features, guideTypes, platformFeatures } from "@/lib/features";
import { faqLd, organizationLd, pageMeta, videoLd } from "@/lib/seo";
import { APP_URL, CURRENCY, SITE_DESCRIPTION, SITE_NAME, SITE_URL, faq, links, plans } from "@/lib/site";

export const metadata = pageMeta({
  title: `${SITE_NAME}: No-Code User Onboarding & Product Tours`,
  description:
    "Product tours, onboarding checklists, surveys and an in-app help center, built on your own web app. No code, no browser extension. Free plan.",
  path: "/",
  absoluteTitle: true,
});

const demos: DemoTab[] = [
  { id: "tour", label: "Tour", src: "/media/tour.webm", caption: "A tour that waits for each click", alt: "A product tour creating a project in a sample app" },
  { id: "checklist", label: "Checklist", src: "/media/checklist.webm", caption: "Tasks that tick themselves off", alt: "An onboarding checklist being completed in a sample app" },
  { id: "hints", label: "Banner & hotspots", src: "/media/hints.webm", caption: "A release banner and two hotspots", alt: "A banner and two hotspots in a sample app" },
  { id: "survey", label: "Survey", src: "/media/survey.webm", caption: "NPS plus a follow-up question", alt: "An NPS survey answered in a sample app" },
  { id: "help", label: "Help center", src: "/media/help.webm", caption: "Search answers without leaving the page", alt: "Searching the in-app help center in a sample app" },
  { id: "replay", label: "Session replay", src: "/media/replay.webm", caption: "A real recording: failed export, then rage clicks", url: `${new URL(APP_URL).host}/replays`, alt: "A real session replay: a failed export, the error it caused and the rage clicks that followed" },
];

const stats: [string, string][] = [
  ["2", "script tags, added once by a developer"],
  ["7", "guide types from the same snippet"],
  ["0", "browser extensions for your team"],
  ["1", "click to translate a whole guide"],
];

// Platform features shown on the homepage; the rest are one click away.
const highlights = ["session-replay", "analytics-and-goals", "targeting", "localization", "visual-builder", "identity-verification-and-privacy"];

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
              image: `${SITE_URL}/og/home.png`,
              screenshot: `${SITE_URL}/media/tour.webp`,
              offers: { "@type": "AggregateOffer", priceCurrency: CURRENCY === "€" ? "EUR" : "USD", lowPrice: "0", highPrice: String(growth?.monthly ?? 0), offerCount: plans.length },
            },
          ],
        }}
      />
      <JsonLd data={faqLd(faq)} />
      <JsonLd data={videoLd({ src: demos[0].src, name: `${SITE_NAME} product tour demo`, description: `${demos[0].alt}. Recorded in ${SITE_NAME}.` })} />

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

      {/* PLATFORM */}
      <section id="platform" className="bg-white px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Headline eyebrow="Platform" title="Everything behind the guides." accent="Included." className="max-w-2xl" />
            <Link href="/features/#platform" className="btn btn-ghost">
              All {platformFeatures.length} platform features →
            </Link>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((slug) => {
              const f = platformFeatures.find((x) => x.slug === slug)!;
              return (
                <li key={slug}>
                  <Link href={`/features/${slug}/`} className="group flex h-full gap-4 rounded-2xl bg-gray-50 p-5 ring-1 ring-gray-200 transition hover:bg-white hover:ring-brand-300">
                    <IconTile name={f.icon} />
                    <span>
                      <span className="block text-lg font-extrabold text-gray-900 group-hover:text-brand-700">{f.name}</span>
                      <span className="mt-1 block leading-relaxed text-gray-600">{f.summary}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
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
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Headline eyebrow="Pricing" title="Free while you start." accent="Fair when you grow." className="max-w-2xl" />
            <Link href="/pricing/" className="btn btn-ghost">
              Compare plans →
            </Link>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {plans.map((p) => (
              <li key={p.id} className="card flex flex-col p-6">
                <h3 className="text-lg font-extrabold text-gray-900">{p.name}</h3>
                <p className="mt-1 text-3xl font-extrabold text-gray-900">
                  {typeof p.monthly === "number" ? `${CURRENCY}${p.monthly}` : "Custom"}
                  {typeof p.monthly === "number" && p.monthly > 0 && <span className="text-base font-semibold text-gray-600"> /month</span>}
                </p>
                <p className="mt-2 flex-1 leading-relaxed text-gray-600">{p.blurb}</p>
                <a href={p.cta.href} className="mt-5 inline-flex min-h-11 items-center font-bold text-brand-700 hover:underline">
                  {p.cta.label} →
                </a>
              </li>
            ))}
          </ul>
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
