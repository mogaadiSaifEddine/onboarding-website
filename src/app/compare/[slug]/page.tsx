import Link from "next/link";
import { notFound } from "next/navigation";
import { DefRows, FeatureCard, Headline, LiveChip, PageHero, Panel, SnippetChip, Split, StepCards, TargetChip } from "@/components/blocks";
import { Breadcrumbs, Check, ClosingCta, Faq, JsonLd } from "@/components/ui";
import { competitors } from "@/lib/competitors";
import { featureBySlug } from "@/lib/features";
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
    title: `${c.name} Alternative: No-Code Tours & Checklists`,
    description: `Looking for a ${c.name} alternative? Build product tours, checklists, surveys and a help center on your own app. Free plan, self-hostable.`,
    path: `/compare/${c.slug}/`,
  });
}


export default async function AlternativePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = bySlug((await params).slug);
  if (!c) notFound();
  const path = `/compare/${c.slug}/`;
  const focus = (c.focus ?? []).map((x) => ({ ...x, f: featureBySlug(x.slug)! }));
  const faq = [
    ...(c.faq ?? []),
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
                  <img src="/logo.svg" alt={SITE_NAME} width={24} height={24} /> <span aria-hidden>{SITE_NAME}</span>
                </p>
                <ul className="mt-3 space-y-1.5 text-[13px] font-semibold text-gray-700">
                  {focus.map((x) => x.f.name).map((t) => (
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
              <Headline eyebrow="Who it suits" title={`Looking beyond ${c.name}?`} accent="Start here." intro={c.fit} />
              <DefRows
                rows={focus.map((x) => [
                  x.f.name,
                  <>
                    {x.why}{" "}
                    <Link href={`/features/${x.slug}/`} className="inline-flex min-h-11 items-center font-semibold text-brand-700 hover:underline md:min-h-0">
                      {x.f.name} in detail →
                    </Link>
                  </>,
                ])}
              />
            </>
          }
          visual={
            <Panel>
              <div className="rounded-2xl bg-white p-6 shadow-xl ring-1 ring-gray-200">
                <p className="text-[13px] font-bold uppercase tracking-wider text-gray-600">Worth knowing</p>
                <p className="mt-2 text-[17px] font-semibold leading-relaxed text-gray-900">{c.note}</p>
                <p className="mt-4 text-[14px] text-gray-600">
                  We&apos;d rather you switch once and stay, so check this against how you use {c.name} today.
                </p>
              </div>
            </Panel>
          }
        />
      </section>

      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Headline eyebrow="Where to look first" title={`Coming from ${c.name}?`} accent="Try these three." className="max-w-3xl" />
            <Link href="/features/" className="btn btn-ghost">
              All features →
            </Link>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {focus.map((x) => (
              <FeatureCard key={x.slug} slug={x.slug} name={x.f.name} summary={x.f.summary} href={`/features/${x.slug}/`} />
            ))}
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
