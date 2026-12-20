import Link from "next/link";
import { Breadcrumbs, ClosingCta, IconTile, JsonLd, SectionTitle } from "@/components/ui";
import { features } from "@/lib/features";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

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
      <section className="grid-bg px-5 pb-10 pt-12">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Features" }]} />
        </div>
        <div className="mt-10">
          <SectionTitle as="h1" title="Every onboarding pattern." accent="One snippet." intro="Pick the right tool for each moment of the user journey — and combine them. A checklist starts a tour, a tour ends in a survey." />
        </div>
      </section>
      <section className="px-5 py-16">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          {features.map((f) => (
            <Link key={f.slug} href={`/features/${f.slug}/`} className="card group flex gap-5 p-8">
              <IconTile name={f.icon} />
              <div>
                <h2 className="text-2xl font-extrabold text-gray-900">{f.name}</h2>
                <p className="mt-2 leading-relaxed text-gray-600">{f.intro}</p>
                <span className="mt-4 inline-block font-bold text-brand-600">Explore {f.name} →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
