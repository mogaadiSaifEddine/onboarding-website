import Link from "next/link";
import { DefRows, Headline, PageHero, Panel, Split } from "@/components/blocks";
import { Breadcrumbs, ClosingCta, JsonLd } from "@/components/ui";
import { competitorList, competitors } from "@/lib/competitors";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { SITE_NAME, SITE_URL, links } from "@/lib/site";

export const metadata = pageMeta({
  title: "Alternatives to UserGuiding, Userpilot & Appcues",
  description: `A no-code alternative to ${competitorList(4)} and other onboarding tools: tours, checklists, surveys and help. Free plan.`,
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
      <PageHero
        crumbs={<Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Compare" }]} />}
        eyebrow="Alternatives"
        title="One alternative"
        accent="to the onboarding tools you know."
        intro={`Comparing ${competitorList(6)}? ${SITE_NAME} covers the same onboarding patterns, builds on your own app without an extension, and can run on your own servers.`}
        actions={
          <>
            <a href={links.signup} className="btn btn-primary">
              Start free
            </a>
            <a href="#tools" className="btn btn-ghost">
              Pick your tool ↓
            </a>
          </>
        }
        visual={
          <Panel>
            <div className="flex flex-wrap justify-center gap-2.5" aria-hidden>
              {competitors.map((c, i) => (
                <span key={c.id} className={`rounded-full px-4 py-2 text-[14px] font-bold shadow-sm ${i % 4 === 1 ? "bg-gray-900 text-white" : "bg-white text-gray-800 ring-1 ring-gray-200"}`}>
                  {c.name}
                </span>
              ))}
            </div>
            <div className="mx-auto mt-6 flex w-fit items-center gap-3 rounded-2xl bg-white px-5 py-3 shadow-xl ring-2 ring-brand-500" aria-hidden>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt={SITE_NAME} width={28} height={28} />
              <span className="font-extrabold text-gray-900">{SITE_NAME}</span>
              <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[12px] font-bold text-emerald-800">Free to try</span>
            </div>
          </Panel>
        }
      />

      <section id="tools" className="px-5 pb-20">
        <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {competitors.map((c) => (
            <div key={c.id} className="card group relative has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-brand-500 flex flex-col p-7">
              <p className="text-[13px] font-bold uppercase tracking-wider text-gray-500">vs {c.name}</p>
              <h2 className="mt-2 text-xl font-extrabold text-gray-900 group-hover:text-brand-700">
                <Link href={`/compare/${c.slug}/`} className="after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] focus-visible:outline-none">{c.name} alternative</Link>
              </h2>
              <p className="mt-2 flex-1 leading-relaxed text-gray-600">{c.angle}</p>
              <span className="mt-4 text-[14px] font-bold text-brand-600" aria-hidden>Compare →</span>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-6xl text-[12px] text-gray-500">All product names are trademarks of their respective owners and are used only to identify them.</p>
      </section>

      <section className="bg-white">
        <Split
          text={
            <>
              <Headline eyebrow="Why teams switch" title="What you keep." accent="What you gain." />
              <DefRows
                rows={[
                  ["Every pattern", "Tours, checklists, announcements, banners, hotspots, surveys, inline cards and a resource center."],
                  ["Own-app builder", "Build on your product from the dashboard — no browser extension for anyone."],
                  ["Proof", "Goals compare users who finished a guide with those who never saw it."],
                  ["Languages", "One-click AI translation; each user sees their own language."],
                  ["Your servers", "Self-host the whole stack on Docker and Postgres if you need to."],
                ]}
              />
            </>
          }
          visual={
            <Panel>
              <ul className="space-y-3" aria-hidden>
                {["Import guides from UserGuiding", "Import articles from Zendesk or Intercom", "Rebuild key flows in the builder", "Swap the snippet and publish"].map((t, i) => (
                  <li key={t} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 font-semibold text-gray-800 shadow-sm ring-1 ring-gray-200">
                    <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-brand-600 text-[12px] font-extrabold text-white">{i + 1}</span>
                    {t}
                  </li>
                ))}
              </ul>
            </Panel>
          }
        />
      </section>

      <ClosingCta title="Bring your onboarding." accent="Leave the friction." />
    </>
  );
}
