import { Headline, LiveChip, PageHero, Panel, StepCards, TargetChip } from "@/components/blocks";
import { Breadcrumbs, Check, ClosingCta, Faq, JsonLd } from "@/components/ui";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";
import { SITE_NAME, links } from "@/lib/site";

export const metadata = pageMeta({
  title: "UserGuiding Alternative: Import Your Guides in Minutes",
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
  { q: "What does the UserGuiding importer bring over?", a: "Guides with their modal, tooltip and click-to-continue steps, banners, checklists, product update posts and labels, and optionally your theme. You find it under Guides → Import from UserGuiding. Help-center articles import separately, from UserGuiding, Zendesk or Intercom." },
  { q: "Is my UserGuiding account changed?", a: "No. UserGuiding has no export button, so the importer reads the same published data UserGuiding's own script loads on your site. Nothing in your UserGuiding account is touched." },
  { q: "Do I need to rebuild my selectors?", a: "No. Each tooltip step is attached to the most stable of the selectors UserGuiding recorded. Open each guide in the builder to check it; a step with an amber dot needs its element picked again." },
  { q: "Are imported guides live straight away?", a: "Imported guides are drafts unless you tick “Publish guides that are active in UserGuiding”. Leave that off while the UserGuiding snippet is still on your site, or people will see both." },
  { q: "What about images hosted by UserGuiding?", a: "Tick “Copy images to User Onboarder” and every image in the selected guides is downloaded and stored with us, so nothing breaks when you cancel UserGuiding." },
  { q: "Can I run both tools during the switch?", a: "Yes, but don't show the same guide in both. Import, check, publish here, then remove the old snippet." },
];

// From the importer's documentation (content/docs/import-userguiding.md in the app).
const mapping: [string, string][] = [
  ["Guide", "Product tour"],
  ["Modal and tooltip steps", "Modal and tooltip steps, on the same element"],
  ["Click-to-continue step", "Tooltip that advances when the element is clicked"],
  ["Text, images, videos, buttons", "Heading, text, image, video and button blocks with the same actions"],
  ["Start URLs and trigger", "Page rules and automatic or manual start"],
  ["Frequency and priority", "Show-again setting and priority"],
  ["Banner", "Banner, with its buttons, position and colors"],
  ["Checklist", "Checklist; each item ticks off when its guide is completed"],
  ["Product update posts and labels", "Product updates with their dates, labels and translations"],
  ["Theme", "Workspace theme (optional)"],
];

const byHand = [
  "User segments: imported guides show to every identified user until you add user rules.",
  "Translations of guides: only the default language comes across. Translate the rest with one-click AI translation.",
  "Hotspots and surveys: rebuild them in the builder.",
  "Buttons that run JavaScript, scheduling and a locked checklist order.",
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
                {[["Guides", "12"], ["Checklists", "2"], ["Banners", "3"], ["Product updates", "9"]].map(([k, v]) => (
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
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.4fr_1fr] [&>*]:min-w-0">
          <div>
            <Headline eyebrow="The importer" title="What comes across." accent="And what it becomes." />
            <div tabIndex={0} role="region" aria-label="What the importer converts" className="mt-10 overflow-x-auto rounded-2xl ring-1 ring-gray-200">
              <table className="w-full min-w-[480px] text-left text-[15px]">
                <caption className="sr-only">UserGuiding items and what they become in {SITE_NAME}</caption>
                <thead className="bg-gray-50 text-[13px] uppercase tracking-wider text-gray-600">
                  <tr>
                    <th scope="col" className="px-5 py-3.5">In UserGuiding</th>
                    <th scope="col" className="bg-brand-50 px-5 py-3.5 text-brand-800">In {SITE_NAME}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {mapping.map(([a, b]) => (
                    <tr key={a}>
                      <th scope="row" className="px-5 py-3.5 font-semibold text-gray-900">{a}</th>
                      <td className="bg-brand-50/40 px-5 py-3.5 text-gray-800">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="lg:pt-24">
            <div className="rounded-2xl bg-gray-50 p-7 ring-1 ring-gray-200">
              <h3 className="text-xl font-extrabold text-gray-900">Worth redoing by hand</h3>
              <p className="mt-2 leading-relaxed text-gray-600">Each imported guide lists anything it couldn&apos;t bring over, so nothing is lost silently. The usual ones:</p>
              <ul className="mt-4 space-y-3 leading-relaxed text-gray-700">
                {byHand.map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-brand-500" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
              <a href={links.importUserGuiding} className="mt-5 inline-flex min-h-11 items-center font-bold text-brand-700 hover:underline">
                Full import guide →
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:py-28">
        <h2 className="text-center text-[2.1rem] font-extrabold text-gray-900 sm:text-[3rem]">
          Migration <span className="accent">questions.</span>
        </h2>
        <Faq items={migrateFaq} />
      </section>
      <ClosingCta title="Bring your guides." accent="Keep your momentum." />
    </>
  );
}
