import { DefRows, FeatureCard, Headline, PageHero, Panel, Split } from "@/components/blocks";
import { Breadcrumbs, ClosingCta, JsonLd } from "@/components/ui";
import { features } from "@/lib/features";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { SITE_URL, links } from "@/lib/site";

export const metadata = pageMeta({
  title: "Features — Product Tours, Checklists, Surveys & More",
  description: "Every user onboarding feature in one snippet: product tours, onboarding checklists, announcements, hotspots, in-app surveys, a resource center and inline cards.",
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
        <h2 className="sr-only">All guide types</h2>
        <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <FeatureCard key={f.slug} slug={f.slug} name={f.name} summary={f.intro} href={`/features/${f.slug}/`} />
          ))}
          <div className="sticky-note flex flex-col justify-center p-7">
            <p className="text-[13px] font-bold uppercase tracking-wider text-gray-700">Also in the box</p>
            <ul className="mt-3 space-y-1.5 text-[17px] font-extrabold text-gray-900">
              <li>Knowledge base</li>
              <li>Product updates &amp; changelog</li>
              <li>Session replay</li>
              <li>Goals &amp; analytics</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <Split
          text={
            <>
              <Headline eyebrow="Under every guide" title="One platform" accent="behind all seven." />
              <DefRows
                rows={[
                  ["Visual builder", "Opens on your own app. No browser extension."],
                  ["Targeting", "Pages with and/or, user attributes, company, events, schedule and frequency."],
                  ["Analytics", "Step drop-off, goals with lift, active users and session replay."],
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
