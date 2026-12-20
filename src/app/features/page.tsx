import { DefRows, FeatureCard, Headline, PageHero, Panel, Split } from "@/components/blocks";
import { Breadcrumbs, ClosingCta, JsonLd } from "@/components/ui";
import { features, guideTypes, platformFeatures } from "@/lib/features";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { SITE_URL, links } from "@/lib/site";

export const metadata = pageMeta({
  title: "Features: Product Tours, Checklists & Session Replay",
  description: "Product tours, checklists, announcements, hotspots, surveys and a help center, plus session replay, analytics and a knowledge base. All in one snippet.",
  path: "/features/",
});

export default function FeaturesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Features", path: "/features/" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: features.map((f, i) => ({ "@type": "ListItem", position: i + 1, name: f.name, url: `${SITE_URL}/features/${f.slug}/` })),
        }}
      />
      <PageHero
        crumbs={<Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Features" }]} />}
        eyebrow="Features"
        title="Every onboarding pattern."
        accent="One snippet."
        intro="Pick the right tool for each moment of the user journey — and combine them. A checklist starts a tour, a tour ends in a survey, the resource center keeps it all one click away."
        actions={
          <a href={links.signup} className="btn btn-primary">
            Start free
          </a>
        }
      />

      <section className="px-5 pb-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-[1.6rem] font-extrabold text-gray-900 sm:text-[2rem]">
            Guide types <span className="accent">your users see.</span>
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {guideTypes.map((f) => (
              <FeatureCard key={f.slug} slug={f.slug} name={f.name} summary={f.intro} href={`/features/${f.slug}/`} />
            ))}
            <div className="sticky-note flex flex-col justify-center p-7">
              <p className="text-[13px] font-bold uppercase tracking-wider text-gray-700">Also in the box</p>
              <p className="mt-3 text-[17px] font-extrabold text-gray-900">
                Session replay, analytics, a knowledge base, product updates and {platformFeatures.length - 4} more.
              </p>
              <a href="#platform" className="mt-2 inline-flex min-h-11 items-center font-bold text-brand-800 hover:underline after:absolute after:inset-0 after:content-['']">
                See the platform features ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="platform" className="scroll-mt-24 bg-white px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <Headline eyebrow="Platform" title="Everything behind the guides." accent="Included." className="max-w-2xl" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {platformFeatures.map((f) => (
              <FeatureCard key={f.slug} slug={f.slug} name={f.name} summary={f.summary} href={`/features/${f.slug}/`} />
            ))}
          </div>
        </div>
      </section>

      <section>
        <Split
          text={
            <>
              <Headline eyebrow="Under every guide" title="One snippet." accent="One dashboard." />
              <DefRows
                rows={[
                  ["Visual builder", "Opens on your own app. No browser extension."],
                  ["Targeting", "Pages with and/or, user and company attributes, events, schedule and frequency."],
                  ["Analytics", "Step drop-off, goals compared across groups, active users and session replay."],
                  ["Languages", "One-click AI translation, each user in their own language."],
                  ["Themes", "Your colors, corners and font on every guide."],
                ]}
              />
            </>
          }
          visual={
            <Panel>
              <div className="grid grid-cols-2 gap-3" aria-hidden>
                {["Builder", "Targeting", "Analytics", "Languages", "Themes", "Replay"].map((t, i) => (
                  <div key={t} className={`rounded-2xl p-5 text-[15px] font-extrabold shadow-sm ring-1 ${i % 3 === 0 ? "bg-gray-900 text-white ring-gray-800" : "bg-white text-gray-900 ring-gray-200"}`}>
                    <span className="beacon mb-3 block !h-2 !w-2" />
                    {t}
                  </div>
                ))}
              </div>
            </Panel>
          }
        />
      </section>

      <ClosingCta />
    </>
  );
}
