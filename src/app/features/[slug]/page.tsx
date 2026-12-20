import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, Check, ClosingCta, DemoVideo, Faq, IconTile, JsonLd, SectionTitle } from "@/components/ui";
import { featureBySlug, features } from "@/lib/features";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";
import { APP_URL, links } from "@/lib/site";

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
  const others = features.filter((o) => o.slug !== f.slug).slice(0, 3);
  const path = `/features/${f.slug}/`;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Features", path: "/features/" }, { name: f.name, path }])} />
      <JsonLd data={faqLd(f.faq)} />

      <section className="grid-bg px-5 pb-20 pt-12">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Features", href: "/features/" }, { name: f.name }]} />
          <div className="mt-10 grid items-center gap-12 lg:grid-cols-2">
            <div>
              <IconTile name={f.icon} />
              <p className="mt-5 text-[13px] font-bold uppercase tracking-[0.16em] text-brand-600">{f.name}</p>
              <h1 className="mt-3 text-4xl font-extrabold leading-[1.08] text-gray-900 sm:text-5xl">
                {f.h1} <span className="accent">{f.h1Accent}</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-gray-600">{f.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={links.signup} className="btn btn-primary">
                  Start free
                </a>
                <a href={`${APP_URL}/docs/${f.docs}`} className="btn btn-ghost">
                  Read the docs
                </a>
              </div>
            </div>
            {f.video ? (
              <DemoVideo src={f.video.src} label={f.video.label} />
            ) : (
              <div className="card p-8" aria-hidden>
                <div className="rounded-xl border-2 border-dashed border-gray-200 p-8 text-center">
                  <div className="mx-auto h-12 w-12 rounded-full bg-brand-50" />
                  <div className="mt-4 text-lg font-extrabold text-gray-900">No reports yet</div>
                  <p className="mt-1 text-gray-500">Create your first report in under a minute.</p>
                  <div className="mt-5 inline-flex gap-2">
                    <span className="rounded-lg bg-brand-600 px-3 py-1.5 text-[13px] font-bold text-white">Show me how</span>
                    <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-[13px] font-bold text-gray-700">Watch video</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20">
        <SectionTitle title={`What you get with ${f.name}`} />
        <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {f.points.map((p) => (
            <div key={p.title} className="rounded-2xl bg-gray-50 p-7 ring-1 ring-gray-200">
              <h3 className="flex gap-3 text-lg font-extrabold text-gray-900">
                <Check />
                {p.title}
              </h3>
              <p className="mt-2 leading-relaxed text-gray-600">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1fr_1.2fr]">
          <h2 className="text-3xl font-extrabold text-gray-900">
            Popular uses <span className="accent">for {f.name}</span>
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {f.useCases.map((u) => (
              <li key={u} className="card flex gap-3 p-4 font-semibold text-gray-800">
                <Check />
                {u}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-16">
        <SectionTitle title="Frequently asked" accent="questions." />
        <Faq items={f.faq} />
      </section>

      <section className="px-5 py-16">
        <h2 className="text-center text-2xl font-extrabold text-gray-900">Works even better with</h2>
        <div className="mx-auto mt-8 grid max-w-5xl gap-5 md:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/features/${o.slug}/`} className="card p-6">
              <IconTile name={o.icon} />
              <h3 className="mt-4 text-lg font-extrabold text-gray-900">{o.name}</h3>
              <p className="mt-1 text-[15px] text-gray-600">{o.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
