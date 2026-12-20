import { Breadcrumbs, Check, ClosingCta, Faq, JsonLd, SectionTitle } from "@/components/ui";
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
      <section className="grid-bg px-5 pb-16 pt-12">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Compare", href: "/compare/" }, { name: "UserGuiding alternative" }]} />
          <div className="mt-10">
            <SectionTitle
              as="h1"
              title="The UserGuiding alternative"
              accent="you can move to in an afternoon."
              intro={`${SITE_NAME} covers the same onboarding patterns, builds right on your app without an extension, and imports what you already have.`}
            />
          </div>
          <div className="mt-8 flex justify-center gap-3">
            <a href={links.signup} className="btn btn-primary">
              Start free
            </a>
            <a href={links.importUserGuiding} className="btn btn-ghost">
              Import guide
            </a>
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div tabIndex={0} role="region" aria-label="Feature comparison table" className="mx-auto max-w-4xl overflow-x-auto rounded-2xl bg-white ring-1 ring-gray-200">
          <table className="w-full text-left text-[15px]">
            <caption className="sr-only">{SITE_NAME} compared with UserGuiding</caption>
            <thead className="bg-gray-50 text-[13px] uppercase tracking-wider text-gray-600">
              <tr>
                <th scope="col" className="px-6 py-4">Feature</th>
                <th scope="col" className="px-6 py-4 text-brand-700">{SITE_NAME}</th>
                <th scope="col" className="px-6 py-4">UserGuiding</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {rows.map(([f, us, them]) => (
                <tr key={f}>
                  <th scope="row" className="px-6 py-4 font-semibold text-gray-900">{f}</th>
                  <td className="px-6 py-4 font-semibold text-gray-900">
                    <span className="flex gap-2"><Check />{us}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">{them}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mx-auto mt-4 max-w-4xl text-[12px] text-gray-500">UserGuiding is a trademark of its owner. Comparison based on publicly available information as of December 2026; tell us if something has changed.</p>
      </section>

      <section className="bg-white px-5 py-20">
        <SectionTitle title="Switch in three steps." accent="Keep your work." />
        <ol className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
          {[
            ["Import", "Paste your UserGuiding container id. Guides, checklists and product updates come across."],
            ["Check in the builder", "Open each tour on your app, confirm every step finds its element, tweak the theme."],
            ["Swap the snippet", "Replace the old script with ours and publish. Your users won't notice the switch — only the improvements."],
          ].map(([t, d], i) => (
            <li key={t} className="card p-7">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 font-extrabold text-white">{i + 1}</span>
              <h3 className="mt-5 text-xl font-extrabold text-gray-900">{t}</h3>
              <p className="mt-2 text-gray-600">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="px-5 py-16">
        <SectionTitle title="Migration" accent="questions." />
        <Faq items={migrateFaq} />
      </section>
      <ClosingCta title="Bring your guides." accent="Keep your momentum." />
    </>
  );
}
