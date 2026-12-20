import { notFound } from "next/navigation";
import { DefRows, FeatureCard, Headline, LiveChip, PageHero, Panel, PatternArt, SnippetChip, Split, StepCards, TargetChip } from "@/components/blocks";
import { Breadcrumbs, Check, ClosingCta, DemoVideo, Faq, JsonLd } from "@/components/ui";
import { featureBySlug, features } from "@/lib/features";
import { breadcrumbLd, faqLd, pageMeta, videoLd } from "@/lib/seo";
import { APP_URL, SITE_NAME, links } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return features.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const f = featureBySlug((await params).slug);
  if (!f) return {};
  return pageMeta({ title: f.title, description: f.description, path: `/features/${f.slug}/` });
}

export default async function FeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const f = featureBySlug((await params).slug);
  if (!f) notFound();
  const isGuide = (f.category ?? "guide") === "guide";
  const others = features.filter((o) => o.slug !== f.slug && (o.category ?? "guide") === (f.category ?? "guide")).slice(0, 3);
  const path = `/features/${f.slug}/`;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Features", path: "/features/" }, { name: f.name, path }])} />
      <JsonLd data={faqLd(f.faq)} />
      {f.video && <JsonLd data={videoLd({ src: f.video.src, name: `${f.name} demo`, description: `${f.video.label}. Recorded in ${SITE_NAME}.` })} />}

      <PageHero
        crumbs={<Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Features", href: "/features/" }, { name: f.name }]} />}
        eyebrow={f.name}
        title={f.h1}
        accent={f.h1Accent}
        intro={f.intro}
        actions={
          <>
            <a href={links.signup} className="btn btn-primary">
              Start free
            </a>
            <a href={`${APP_URL}/docs/${f.docs}`} className="btn btn-ghost">
              Read the docs
            </a>
          </>
        }
        visual={
          f.video ? (
            <Panel className="!p-4 sm:!p-6">
              <DemoVideo src={f.video.src} label={f.video.label} url={f.video.url ?? "app.acme.io/projects"} />
            </Panel>
          ) : (
            <Panel className="!p-0">
              <div className="[&>div]:h-80 [&>div>div:last-child]:scale-[1.2] sm:[&>div>div:last-child]:scale-[1.45]">
                <PatternArt slug={f.slug} />
              </div>
            </Panel>
          )
        }
      />

      <section className="bg-white">
        <Split
          text={
            <>
              <Headline eyebrow="What you get" title={`${f.name},`} accent="done properly." />
              <DefRows rows={f.points.map((p) => [p.title, p.text])} />
            </>
          }
          visual={
            <Panel>
              <div className="overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-gray-200">
                <PatternArt slug={f.slug} />
                <div className="p-6">
                  <h3 className="text-[13px] font-bold uppercase tracking-wider text-gray-500">Popular uses</h3>
                  <ul className="mt-3 space-y-2.5">
                    {f.useCases.map((u) => (
                      <li key={u} className="flex gap-3 font-semibold text-gray-800">
                        <Check />
                        {u}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Panel>
          }
        />
      </section>

      {isGuide && (
      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <Headline eyebrow="Setup" title={`${f.name} in three steps.`} accent="No release needed." className="max-w-2xl" />
          <StepCards
            steps={[
              { title: "Add the snippet", text: "Two script tags in your app, once. Works with React, Angular, Vue or plain HTML.", visual: <SnippetChip /> },
              { title: "Build it on your page", text: "Open the builder from the dashboard and point at the elements right in your app.", visual: <TargetChip /> },
              { title: "Target and publish", text: "Choose who sees it and when, then publish — no release needed.", visual: <LiveChip label={f.name} /> },
            ]}
          />
        </div>
      </section>
      )}

      <section className={`px-5 py-20 sm:py-28 ${isGuide ? "bg-white" : ""}`}>
        <h2 className="text-center text-[2.1rem] font-extrabold text-gray-900 sm:text-[3rem]">
          {f.name}: <span className="accent">your questions.</span>
        </h2>
        <Faq items={f.faq} />
      </section>

      <section className={`px-5 py-20 sm:py-28 ${isGuide ? "" : "bg-white"}`}>
        <div className="mx-auto max-w-6xl">
          <Headline
            eyebrow="Works even better with"
            title={isGuide ? "Combine guide types." : "One platform."}
            accent={isGuide ? "Same snippet." : "Under every guide."}
            className="max-w-2xl"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {others.map((o) => (
              <FeatureCard key={o.slug} slug={o.slug} name={o.name} summary={o.summary} href={`/features/${o.slug}/`} />
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
