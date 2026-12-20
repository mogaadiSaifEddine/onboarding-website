import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, Check, ClosingCta, Faq, JsonLd, SectionTitle } from "@/components/ui";
import { competitors } from "@/lib/competitors";
import { features } from "@/lib/features";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";
import { SITE_NAME, links } from "@/lib/site";

// UserGuiding has its own hand-written page (with the importer); this route
// renders every other competitor.
const others = competitors.filter((c) => c.id !== "userguiding");
const bySlug = (slug: string) => others.find((c) => c.slug === slug);

export const dynamicParams = false;
export function generateStaticParams() {
  return others.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const c = bySlug((await params).slug);
  if (!c) return {};
  return pageMeta({
    title: `${c.name} Alternative — No-Code Product Tours, Checklists & Surveys`,
    description: `Looking for a ${c.name} alternative? ${SITE_NAME} builds product tours, checklists, surveys and an in-app help center on your app. Free plan, self-hostable.`,
    path: `/compare/${c.slug}/`,
  });
}

const strengths = [
  ["Builds on your own app", "The visual builder opens on your product from the dashboard. No browser extension for anyone on your team."],
  ["Every pattern, one snippet", "Product tours, checklists, announcements, banners, hotspots, surveys, inline cards and a resource center."],
  ["Proves what works", "Step drop-off, plus goals that compare users who finished a guide with those who never saw it."],
  ["Every language", "One-click AI translation of guides and help articles, with each user seeing their own language."],
  ["Your data, your servers", "Identity verification, masked session replay, and the option to self-host on Docker and Postgres."],
  ["Start free", "A free plan to try it on a real flow, and a 14-day trial of everything."],
];

export default async function AlternativePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = bySlug((await params).slug);
  if (!c) notFound();
  const path = `/compare/${c.slug}/`;
  const faq = [
    { q: `Is ${SITE_NAME} a good ${c.name} alternative?`, a: `If you need in-app onboarding for a web app — product tours, checklists, announcements, hotspots, surveys and a help center — ${SITE_NAME} covers it with a no-code builder that runs on your own app, goal analytics, localization and optional self-hosting.` },
    { q: `How do I switch from ${c.name}?`, a: `Add the ${SITE_NAME} snippet next to your current one, rebuild your most important flows in the visual builder (most teams start with 3–5), publish, then remove the old script. Help-center articles can be imported from Zendesk or Intercom.` },
    { q: `Can I try it before cancelling ${c.name}?`, a: "Yes. The free plan and the 14-day trial need no credit card. Just don't show the same guide from both tools to the same users." },
  ];
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Compare", path: "/compare/" }, { name: `${c.name} alternative`, path }])} />
      <JsonLd data={faqLd(faq)} />
      <section className="grid-bg px-5 pb-16 pt-12">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Compare", href: "/compare/" }, { name: `${c.name} alternative` }]} />
          <div className="mt-10">
            <SectionTitle as="h1" title={`The ${c.name} alternative`} accent="built on your own app." intro={`${c.name} is ${c.what}. ${c.angle}`} />
          </div>
          <div className="mt-8 flex justify-center gap-3">
            <a href={links.signup} className="btn btn-primary">Start free</a>
            <Link href="/features/" className="btn btn-ghost">See every feature</Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20">
        <SectionTitle title={`Why teams look beyond ${c.name}`} accent={`and pick ${SITE_NAME}.`} />
        <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {strengths.map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-gray-50 p-7 ring-1 ring-gray-200">
              <h3 className="flex gap-3 text-lg font-extrabold text-gray-900"><Check />{t}</h3>
              <p className="mt-2 leading-relaxed text-gray-600">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-20">
        <SectionTitle title="Everything you'd use" accent={`in ${c.name} — and more.`} />
        <div className="mx-auto mt-12 grid max-w-5xl gap-3 sm:grid-cols-2">
          {features.map((f) => (
            <Link key={f.slug} href={`/features/${f.slug}/`} className="card flex gap-3 p-5">
              <Check />
              <span><b className="text-gray-900">{f.name}</b> <span className="text-gray-600">— {f.summary}</span></span>
            </Link>
          ))}
          {["Targeting by page, attributes, company and events", "Goals, drop-off and session replay", "Knowledge base and product updates", "Self-hosting on your own servers"].map((t) => (
            <div key={t} className="card flex gap-3 p-5 font-semibold text-gray-800"><Check />{t}</div>
          ))}
        </div>
      </section>

      <section className="px-5 py-16">
        <SectionTitle title="Switching" accent="questions." />
        <Faq items={faq} />
        <p className="mx-auto mt-8 max-w-3xl text-center text-[14px] text-gray-500">
          Also comparing other tools? <Link href="/compare/" className="font-semibold text-brand-600 hover:underline">See all alternatives →</Link>
        </p>
        <p className="mx-auto mt-4 max-w-3xl text-center text-[12px] text-gray-500">{c.name} is a trademark of its owner, used only to identify the product.</p>
      </section>
      <ClosingCta />
    </>
  );
}
