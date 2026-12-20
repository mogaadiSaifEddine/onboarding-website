import Link from "next/link";
import { FeatureCard, Headline, Panel } from "@/components/blocks";
import { DemoTabs, type DemoTab } from "@/components/demo-tabs";
import { HowItWorks } from "@/components/how-it-works";
import { DemoReel } from "@/components/demo-reel";
import { HeroMock } from "@/components/hero-mock";
import { Check, ClosingCta, Faq, IconTile, JsonLd } from "@/components/ui";
import { competitors } from "@/lib/competitors";
import { features, guideTypes, platformFeatures } from "@/lib/features";
import { faqLd, organizationLd, pageMeta, videoLd } from "@/lib/seo";
import { APP_ADDRESS, CURRENCY, SITE_DESCRIPTION, SITE_NAME, SITE_URL, faq, links, plans } from "@/lib/site";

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
  { id: "replay", label: "Session replay", src: "/media/replay.webm", caption: "A real recording: failed export, then rage clicks", url: `${APP_ADDRESS}/replays`, alt: "A real session replay: a failed export, the error it caused and the rage clicks that followed" },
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
        <div className="hero-grid mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_1fr] [&>*]:min-w-0">
          <div>
            <Headline
              as="h1"
              eyebrow="Product tours · Checklists · Surveys"
              title="No-code user onboarding."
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
      <section id="demo" className="pb-6">
        <div className="demo-tabs mx-auto max-w-6xl px-5">
          <Panel>
            <DemoTabs tabs={demos} />
          </Panel>
          <p className="mt-3 text-center text-[13px] text-gray-600">Real recordings: every clip is a guide built in the dashboard and running on a sample app.</p>
        </div>
        <div className="demo-reel">
          <DemoReel tabs={demos} />
        </div>
      </section>

      {/* STATS */}
      <section aria-label="At a glance" className="mt-14 border-y border-gray-200 bg-white">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
          {stats.map(([n, l], i) => (
            <div key={l} className={`flex flex-col-reverse justify-end px-5 py-8 md:py-10 ${i ? "md:border-l" : ""} ${i % 2 ? "border-l" : ""} border-gray-200`}>
              <dt className="mt-2 max-w-[13rem] text-[14px] leading-snug text-gray-600">{l}</dt>
              <dd className="stat-num text-5xl font-extrabold text-gray-900 sm:text-6xl">{n}</dd>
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
              <FeatureCard key={f.slug} slug={f.slug} name={f.name} summary={f.summary} href={`/features/${f.slug}/`} />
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
                <li key={slug} className="reveal">
                  <div className="group relative flex h-full gap-4 rounded-2xl bg-gray-50 p-5 ring-1 ring-gray-200 transition hover:bg-white hover:ring-brand-300 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-brand-500">
                    <IconTile name={f.icon} />
                    <span>
                      <Link href={`/features/${slug}/`} className="block text-lg font-extrabold text-gray-900 group-hover:text-brand-700 after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] focus-visible:outline-none">{f.name}</Link>
                      <span className="mt-1 block leading-relaxed text-gray-600">{f.summary}</span>
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* HOW */}
      <HowItWorks />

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
