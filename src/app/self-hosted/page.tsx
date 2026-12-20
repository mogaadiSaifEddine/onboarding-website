import Link from "next/link";
import { DefRows, Headline, PageHero, Panel, Split, StepCards } from "@/components/blocks";
import { Breadcrumbs, Check, ClosingCta, Faq, JsonLd } from "@/components/ui";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";
import { SITE_NAME, links, plans } from "@/lib/site";

const path = "/self-hosted/";

export const metadata = pageMeta({
  title: "Self-Hosted User Onboarding & Product Tours",
  description: `Run ${SITE_NAME} on your own servers with Docker and your own Postgres: product tours, checklists, surveys and analytics, with your users' data kept in-house.`,
  path,
});

// Facts from the app's README and docker-compose.yml. Keep in step with them.
const services: [string, string][] = [
  ["Database", "PostgreSQL in its own container, with its data on a volume on your server. Guides, users, companies and analytics live here."],
  ["Migrate", "Applies the database migrations, then exits. It runs before the app on every start, so upgrades bring their schema changes with them."],
  ["App", "The dashboard, the visual builder and the script your web app loads to show guides."],
  ["Cron", "Runs the scheduled jobs next to the app."],
];

const faq = [
  { q: "What do I need to run it?", a: "A server with Docker and Docker Compose. The compose file starts the database, applies migrations, then starts the app and the scheduled jobs." },
  { q: "Where is the data stored?", a: "In the PostgreSQL database on your server. Your users' data never leaves your infrastructure." },
  { q: "Does the self-hosted version have the same features?", a: "The self-hosted plan includes everything in Growth: tours, checklists, banners, hotspots, surveys, the resource center, session replay and analytics, with no limit on monthly active users." },
  { q: "How do I upgrade?", a: "Pull the new version and run docker compose up -d --build again. The migrate step applies any database changes before the app starts." },
  { q: "Can I move my UserGuiding guides into a self-hosted install?", a: "Yes. The UserGuiding importer is part of the app, so it works the same on your own servers." },
];

export default function SelfHostedPage() {
  const plan = plans.find((p) => p.monthly === null);
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Self-hosted", path }])} />
      <JsonLd data={faqLd(faq)} />

      <PageHero
        crumbs={<Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Self-hosted" }]} />}
        eyebrow="Self-hosted"
        title="User onboarding that runs"
        accent="on your own servers."
        intro={`Product tours, checklists, surveys, session replay and analytics in one Docker Compose setup with your own Postgres. Your users' data stays on your infrastructure.`}
        actions={
          <>
            {plan && (
              <a href={plan.cta.href} className="btn btn-primary">
                {plan.cta.label}
              </a>
            )}
            <Link href="/pricing/" className="btn btn-ghost">
              See the plan
            </Link>
          </>
        }
        visual={
          <Panel>
            <div className="overflow-hidden rounded-2xl bg-gray-950 p-5 font-mono text-[12.5px] leading-7 text-gray-200 shadow-xl" aria-hidden>
              <p>
                <span className="text-gray-400">$</span> cp .env.example .env
              </p>
              <p>
                <span className="text-gray-400">$</span> docker compose up -d --build
              </p>
              {["db", "migrate", "app", "cron"].map((s) => (
                <p key={s} className="flex items-center gap-2 text-emerald-300">
                  <span>✓</span> <span className="text-gray-200">{s}</span>
                </p>
              ))}
              <p>
                <span className="text-gray-400">$</span> docker compose run --rm migrate npm run superadmin -- you@company.com …
              </p>
            </div>
          </Panel>
        }
      />

      <div className="bg-white">
        <Split
          text={<Headline eyebrow="What runs" title="Four containers." accent="One command." intro="The compose file starts them in order: the database first, migrations next, then the app and its scheduled jobs." />}
          visual={<DefRows rows={services} />}
        />
      </div>

      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <Headline eyebrow="Set up" title="From a fresh server" accent="to your first guide." className="max-w-2xl" />
          <StepCards
            steps={[
              {
                title: "Configure",
                text: "Copy .env.example to .env and set the app's address and two secrets.",
                visual: <span className="rounded-lg bg-gray-950 px-3 py-2 font-mono text-[12px] text-gray-200">AUTH_SECRET=…</span>,
              },
              {
                title: "Start it",
                text: "docker compose up -d --build starts the database, migrations, app and cron.",
                visual: <span className="rounded-lg bg-gray-950 px-3 py-2 font-mono text-[12px] text-gray-200">docker compose up -d</span>,
              },
              {
                title: "Create your admin",
                text: "Run the superadmin script once, sign in, create a workspace and paste its snippet into your app.",
                visual: <span className="rounded-lg bg-white px-3 py-2 font-mono text-[12px] text-gray-700 shadow ring-1 ring-gray-200">superadmin ✓</span>,
              },
            ]}
          />
          <p className="mt-6 text-[14px] text-gray-600">
            Then follow the{" "}
            <a href={links.install} className="font-semibold text-brand-700 hover:underline">
              install docs
            </a>{" "}
            to add the snippet to your app.
          </p>
        </div>
      </section>

      {plan && (
        <section className="bg-white px-5 py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-2 [&>*]:min-w-0">
            <Headline eyebrow="The plan" title={`${plan.name}.`} accent={plan.badge ?? ""} intro={plan.blurb} />
            <ul className="grid gap-3 text-base text-gray-800 sm:grid-cols-2">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-2.5 rounded-xl bg-gray-50 p-4 ring-1 ring-gray-200">
                  <Check /> {f}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="px-5 py-20 sm:py-28">
        <h2 className="text-center text-[2.1rem] font-extrabold text-gray-900 sm:text-[3rem]">
          Self-hosting <span className="accent">questions.</span>
        </h2>
        <Faq items={faq} />
      </section>
      <ClosingCta title="Keep your data." accent="Keep your onboarding." />
    </>
  );
}
