import { Headline, LiveChip, PageHero, Panel, StepCards, TargetChip } from "@/components/blocks";
import { Breadcrumbs, Check, ClosingCta, Faq, JsonLd } from "@/components/ui";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";
import { SITE_NAME, links } from "@/lib/site";

export const metadata = pageMeta({
  title: "UserGuiding Alternative — Import Your Guides in Minutes",
  description: `A UserGuiding alternative that imports your guides, checklists and help articles, builds without a browser extension, and can be self-hosted.`,
  path: "/compare/userguiding-alternative/",
});

// Keep competitor rows to things that are publicly documented; review before launch.
const rows: [string, string, string][] = [
  ["Product tours, checklists, hotspots, surveys", "Yes", "Yes"],
  ["Resource center & knowledge base", "Yes", "Yes"],
  ["Visual builder", "Opens on your own app — no extension", "Chrome extension"],
  ["Advance a step on click, hover or input", "Yes", "Click"],
  ["Page rules combined with and / or", "Yes", "Varies"],
  ["Goal lift vs. users who didn't see a guide", "Yes", "—"],
  ["Session replay", "Built in", "—"],
  ["One-click AI translation", "Yes", "—"],
  ["Self-hosting on your servers", "Docker + Postgres", "Cloud only"],
  ["Import from UserGuiding", "Built in", "—"],
];

const migrateFaq = [
  { q: "What does the UserGuiding importer bring over?", a: "Guides (tours and modals), checklists and product updates, matched by container id. Help-center articles import separately from UserGuiding, Zendesk or Intercom." },
  { q: "Do I need to rebuild my selectors?", a: "Imported steps keep their target selectors. Open each tour in the builder to confirm the element is found, then publish." },
  { q: "Can I run both tools during the switch?", a: "Yes, but don't show the same guide in both. Import, check, publish here, then remove the old snippet." },
];

export default function ComparePage() {
  const path = "/compare/userguiding-alternative/";
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Compare", path: "/compare/" }, { name: "UserGuiding alternative", path }])} />
      <JsonLd data={faqLd(migrateFaq)} />

      <PageHero
        crumbs={<Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Compare", href: "/compare/" }, { name: "UserGuiding alternative" }]} />}
        eyebrow="UserGuiding alternative"
        title="The UserGuiding alternative"
        accent="you can move to in an afternoon."
        intro={`${SITE_NAME} covers the same onboarding patterns, builds right on your app without an extension, and imports what you already have.`}
        actions={
          <>
            <a href={links.signup} className="btn btn-primary">
              Start free
            </a>
            <a href={links.importUserGuiding} className="btn btn-ghost">
              Import guide
            </a>
          </>
        }
        visual={
          <Panel>
            <div className="mx-auto max-w-sm rounded-2xl bg-white p-5 shadow-xl ring-1 ring-gray-200" aria-hidden>
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-gray-900">Import from UserGuiding</span>
                <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">Done</span>
              </div>
              <div className="mt-3 rounded-lg bg-gray-100 px-3 py-2 font-mono text-[12px] text-gray-700">container id · 48213</div>
              <ul className="mt-4 space-y-2.5 text-[13px] font-semibold text-gray-800">
                {[["Guides", "12"], ["Checklists", "2"], ["Product updates", "9"], ["Help articles", "31"]].map(([k, v]) => (
                  <li key={k} className="flex items-center justify-between">
                    <span className="flex gap-2">
                      <Check /> {k}
                    </span>
                    <span className="font-mono text-gray-500">{v}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[11px] text-gray-500">Sample import</p>
            </div>
          </Panel>
        }
      />

      <section className="bg-white px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <Headline eyebrow="Side by side" title="UserGuiding and User Onboarder," accent="feature by feature." className="max-w-3xl" />
          <div tabIndex={0} role="region" aria-label="Feature comparison table" className="mt-12 overflow-x-auto rounded-2xl ring-1 ring-gray-200">
            <table className="w-full min-w-[560px] text-left text-[15px]">
              <caption className="sr-only">{SITE_NAME} compared with UserGuiding</caption>
              <thead className="bg-gray-50 text-[13px] uppercase tracking-wider text-gray-600">
                <tr>
                  <th scope="col" className="px-6 py-4">Feature</th>
                  <th scope="col" className="bg-brand-50 px-6 py-4 text-brand-800">{SITE_NAME}</th>
                  <th scope="col" className="px-6 py-4">UserGuiding</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {rows.map(([f, us, them]) => (
                  <tr key={f}>
                    <th scope="row" className="px-6 py-4 font-semibold text-gray-900">{f}</th>
                    <td className="bg-brand-50/40 px-6 py-4 font-semibold text-gray-900">
                      <span className="flex gap-2">
                        <Check />
                        {us}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[12px] text-gray-500">UserGuiding is a trademark of its owner. Comparison based on publicly available information as of December 2026; tell us if something has changed.</p>
        </div>
      </section>

      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <Headline eyebrow="Migration" title="Switch in three steps." accent="Keep your work." className="max-w-2xl" />
          <StepCards
            steps={[
              {
                title: "Import",
                text: "Paste your UserGuiding container id. Guides, checklists and product updates come across.",
                visual: <span className="rounded-lg bg-white px-3 py-2 font-mono text-[12px] text-gray-700 shadow ring-1 ring-gray-200">container id · 48213</span>,
              },
              { title: "Check in the builder", text: "Open each tour on your app, confirm every step finds its element, tweak the theme.", visual: <TargetChip /> },
              { title: "Swap the snippet", text: "Replace the old script with ours and publish. Users only notice the improvements.", visual: <LiveChip /> },
            ]}
          />
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:py-28">
        <h2 className="text-center text-[2.1rem] font-extrabold text-gray-900 sm:text-[3rem]">
          Migration <span className="accent">questions.</span>
        </h2>
        <Faq items={migrateFaq} />
      </section>
      <ClosingCta title="Bring your guides." accent="Keep your momentum." />
    </>
  );
}
