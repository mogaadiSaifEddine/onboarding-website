import Link from "next/link";
import { Breadcrumbs, ClosingCta, JsonLd, SectionTitle } from "@/components/ui";
import { competitorList, competitors } from "@/lib/competitors";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = pageMeta({
  title: "Alternatives to UserGuiding, Userpilot, Appcues, Pendo & WalkMe",
  description: `${SITE_NAME} is a no-code alternative to ${competitorList(5)} and other user onboarding tools. Tours, checklists, surveys and help — self-hostable.`,
  path: "/compare/",
});

export default function CompareHub() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Compare", path: "/compare/" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: competitors.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: `${c.name} alternative`, url: `${SITE_URL}/compare/${c.slug}/` })),
        }}
      />
      <section className="grid-bg px-5 pb-12 pt-12">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Compare" }]} />
        </div>
        <div className="mt-10">
          <SectionTitle
            as="h1"
            title="One alternative"
            accent="to the user onboarding tools you know."
            intro={`Comparing ${competitorList(6)}? ${SITE_NAME} covers the same onboarding patterns — tours, checklists, announcements, hotspots, surveys and an in-app help center — builds on your own app without an extension, and can run on your own servers.`}
          />
        </div>
      </section>
      <section className="px-5 py-16">
        <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {competitors.map((c) => (
            <Link key={c.id} href={`/compare/${c.slug}/`} className="card group p-7">
              <p className="text-[13px] font-bold uppercase tracking-wider text-gray-400">vs. {c.name}</p>
              <h2 className="mt-2 text-xl font-extrabold text-gray-900">{c.name} alternative</h2>
              <p className="mt-2 leading-relaxed text-gray-600">{c.angle}</p>
              <span className="mt-4 inline-block text-[14px] font-bold text-brand-600">Compare →</span>
            </Link>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-6xl text-[12px] text-gray-400">All product names are trademarks of their respective owners and are used only to identify them.</p>
      </section>
      <ClosingCta />
    </>
  );
}
