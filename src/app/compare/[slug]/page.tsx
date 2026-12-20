import Link from "next/link";
import { notFound } from "next/navigation";
import { DefRows, FeatureCard, Headline, LiveChip, PageHero, Panel, SnippetChip, Split, StepCards, TargetChip } from "@/components/blocks";
import { Breadcrumbs, Check, ClosingCta, Faq, JsonLd } from "@/components/ui";
import { competitors } from "@/lib/competitors";
import { guideTypes } from "@/lib/features";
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

const strengths: [string, string][] = [
  ["Own-app builder", "The visual builder opens on your product from the dashboard. No browser extension for anyone on your team."],
  ["Every pattern", "Product tours, checklists, announcements, banners, hotspots, surveys, inline cards and a resource center."],
  ["Proof it works", "Step drop-off, plus goals that compare users who finished a guide with those who never saw it."],
  ["Every language", "One-click AI translation of guides and help articles, with each user seeing their own language."],
  ["Your servers", "Identity verification, masked session replay, and the option to self-host on Docker and Postgres."],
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

      <PageHero
        crumbs={<Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Compare", href: "/compare/" }, { name: `${c.name} alternative` }]} />}
        eyebrow={`${c.name} alternative`}
        title={`The ${c.name} alternative`}
        accent="built on your own app."
        intro={`${c.name} is ${c.what}. ${c.angle}`}
        actions={
          <>
            <a href={links.signup} className="btn btn-primary">
              Start free
            </a>
            <Link href="/features/" className="btn btn-ghost">
              See every feature
            </Link>
          </>
        }
        visual={
          <Panel>
            <div className="mx-auto max-w-sm space-y-3" aria-hidden>
              <div className="rounded-2xl bg-white/70 p-5 ring-1 ring-gray-200">
                <p className="text-[12px] font-bold uppercase tracking-wider text-gray-500">Today</p>
                <p className="mt-1 text-lg font-extrabold text-gray-700">{c.name}</p>
              </div>
              <div className="flex justify-center text-2xl text-brand-600">↓</div>
              <div className="rounded-2xl bg-white p-5 shadow-xl ring-2 ring-brand-500">
                <p className="text-[12px] font-bold uppercase tracking-wider text-brand-700">This afternoon</p>
                <p className="mt-1 flex items-center gap-2 text-lg font-extrabold text-gray-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logo.svg" alt="" width={24} height={24} /> {SITE_NAME}
                </p>
                <ul className="mt-3 space-y-1.5 text-[13px] font-semibold text-gray-700">
                  {["Builder on your own app", "Goals with lift", "Self-hosting option"].map((t) => (
                    <li key={t} className="flex gap-2">
                      <Check /> {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Panel>
        }
      />

      <section className="bg-white">
        <Split
          text={
            <>
              <Headline eyebrow="Why teams switch" title={`Looking beyond ${c.name}?`} accent={`Here's what ${SITE_NAME} brings.`} />
              <DefRows rows={strengths} />
            </>
          }
          visual={
            <Panel>
              <div className="grid grid-cols-2 gap-3" aria-hidden>
                {["Tours", "Checklists", "Banners", "Hotspots", "Surveys", "Help center"].map((t, i) => (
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

      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <Headline eyebrow="Everything included" title={`What you'd use in ${c.name}.`} accent="And a little more." className="max-w-3xl" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {guideTypes.map((f) => (
              <FeatureCard key={f.slug} slug={f.slug} name={f.name} summary={f.summary} href={`/features/${f.slug}/`} />
            ))}
            <div className="sticky-note flex flex-col justify-center p-7">
              <p className="text-[13px] font-bold uppercase tracking-wider text-gray-700">Plus</p>
              <ul className="mt-3 space-y-1.5 text-[17px] font-extrabold text-gray-900">
                <li>Targeting &amp; schedules</li>
                <li>Goals &amp; session replay</li>
                <li>Knowledge base</li>
                <li>Self-hosting</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <Headline eyebrow="Switching" title={`Moving from ${c.name}`} accent="in three steps." className="max-w-2xl" />
          <StepCards
            steps={[
              { title: "Add the snippet", text: "Put it next to your current script. Two tags, once.", visual: <SnippetChip /> },
              { title: "Rebuild what matters", text: "Recreate your 3–5 most important flows in the builder, right on your app.", visual: <TargetChip /> },
              { title: "Publish and switch", text: "Publish here, then remove the old script. Users only notice the improvements.", visual: <LiveChip /> },
            ]}
          />
        </div>
      </section>

      <section className="px-5 py-20 sm:py-28">
        <h2 className="text-center text-[2.1rem] font-extrabold text-gray-900 sm:text-[3rem]">
          Switching <span className="accent">questions.</span>
        </h2>
        <Faq items={faq} />
        <p className="mx-auto mt-8 max-w-3xl text-center text-[14px] text-gray-600">
          Also comparing other tools?{" "}
          <Link href="/compare/" className="font-semibold text-brand-700 hover:underline">
            See all alternatives →
          </Link>
        </p>
        <p className="mx-auto mt-4 max-w-3xl text-center text-[12px] text-gray-500">{c.name} is a trademark of its owner, used only to identify the product.</p>
      </section>

      <ClosingCta />
    </>
  );
}
