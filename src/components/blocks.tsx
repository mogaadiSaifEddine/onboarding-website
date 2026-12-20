import Link from "next/link";
import type { ReactNode } from "react";

// Layout blocks for the editorial sections: a left-aligned two-tone headline,
// label/description rows, and the soft tinted panel that holds each visual.

export function Headline({
  eyebrow,
  title,
  accent,
  intro,
  as: H = "h2",
  className = "",
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  intro?: ReactNode;
  as?: "h1" | "h2";
  className?: string;
  dark?: boolean;
}) {
  return (
    <div className={className}>
      {eyebrow && (
        <p className={`flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em] ${dark ? "text-brand-300" : "text-brand-600"}`}>
          <span className="beacon ml-1.5 mr-1 !h-2 !w-2" aria-hidden /> {eyebrow}
        </p>
      )}
      <H
        className={`mt-4 font-extrabold ${dark ? "text-white" : "text-gray-900"} ${
          H === "h1" ? "text-[2.75rem] leading-[1.04] sm:text-[4.1rem]" : "text-[2.1rem] leading-[1.08] sm:text-[3rem]"
        }`}
      >
        {title}
        {accent && (
          <>
            {" "}
            <span className={dark ? "italic font-medium text-brand-300" : "accent"}>{accent}</span>
          </>
        )}
      </H>
      {intro && <p className={`mt-5 max-w-xl text-lg leading-relaxed ${dark ? "text-gray-300" : "text-gray-600"}`}>{intro}</p>}
    </div>
  );
}

/** Label | description rows separated by hairlines. */
export function DefRows({ rows, dark = false }: { rows: [string, ReactNode][]; dark?: boolean }) {
  return (
    <dl className={`mt-8 divide-y border-y ${dark ? "divide-white/10 border-white/10" : "divide-gray-200 border-gray-200"}`}>
      {rows.map(([k, v]) => (
        <div key={k} className="grid gap-1 py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
          <dt className={`font-bold ${dark ? "text-white" : "text-gray-900"}`}>{k}</dt>
          <dd className={`text-[15px] leading-relaxed ${dark ? "text-gray-300" : "text-gray-600"}`}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Soft violet panel that frames a product visual. */
export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-brand-100 via-[#eef0ff] to-[#e6f0ff] p-6 ring-1 ring-brand-200/60 sm:p-10 ${className}`}>
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="relative">{children}</div>
    </div>
  );
}

/** Two columns: text on one side, visual on the other. */
export function Split({ text, visual, flip = false, id }: { text: ReactNode; visual: ReactNode; flip?: boolean; id?: string }) {
  return (
    <section id={id} className="px-5 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16 [&>*]:min-w-0">
        <div className={flip ? "lg:order-2" : ""}>{text}</div>
        <div>{visual}</div>
      </div>
    </section>
  );
}

const tip = "rounded-xl bg-white p-3 text-left text-[12px] shadow-[0_14px_34px_-12px_rgb(20_21_43/0.35)] ring-1 ring-gray-200";
const line = (w: string, c = "bg-gray-200") => <i className={`block h-2 rounded-full ${c}`} style={{ width: w }} />;

/** Small illustration on top of each guide-type card. */
export function PatternArt({ slug }: { slug: string }) {
  const frame = (child: ReactNode) => (
    <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-brand-50 to-[#eef3ff]" aria-hidden>
      <div className="grid-bg absolute inset-0 opacity-70" />
      <div className="relative">{child}</div>
    </div>
  );
  switch (slug) {
    case "product-tours":
      return frame(
        <div className="flex flex-col items-center">
          <span className="rounded-lg bg-brand-600 px-3 py-1.5 text-[12px] font-bold text-white ring-4 ring-brand-300/50">+ New project</span>
          <div className={`${tip} mt-3 w-52`}>
            <div className="text-[10px] font-bold uppercase tracking-wider text-brand-600">Step 2 of 4</div>
            <div className="mt-1 font-extrabold text-gray-900">Create your first project</div>
            <div className="mt-2 flex items-center justify-between">
              <span className="flex gap-1">{[1, 1, 0, 0].map((on, i) => <i key={i} className={`h-1.5 w-3 rounded-full ${on ? "bg-brand-500" : "bg-gray-200"}`} />)}</span>
              <span className="rounded-md bg-brand-600 px-2 py-0.5 text-[11px] font-bold text-white">Next</span>
            </div>
          </div>
        </div>,
      );
    case "onboarding-checklists":
      return frame(
        <div className={`${tip} w-52`}>
          <div className="flex justify-between font-extrabold text-gray-900">Get started <span className="text-brand-600">2/3</span></div>
          <div className="mt-2 h-1.5 rounded-full bg-gray-100"><div className="h-full w-2/3 rounded-full bg-brand-500" /></div>
          {[["Create account", 1], ["Invite a teammate", 1], ["Connect Slack", 0]].map(([t, d]) => (
            <div key={t as string} className="mt-2 flex items-center gap-2">
              <span className={`flex h-3.5 w-3.5 items-center justify-center rounded-full text-[8px] text-white ${d ? "bg-brand-600" : "ring-2 ring-gray-300"}`}>{d ? "✓" : ""}</span>
              <span className={d ? "text-gray-500 line-through" : "font-semibold text-gray-800"}>{t as string}</span>
            </div>
          ))}
        </div>,
      );
    case "announcements-and-banners":
      return frame(
        <div className="w-60 overflow-hidden rounded-xl bg-white shadow-[0_14px_34px_-12px_rgb(20_21_43/0.35)] ring-1 ring-gray-200">
          <div className="flex items-center justify-between bg-brand-600 px-3 py-1.5 text-[11px] font-semibold text-white">
            New: export reports to PDF <span className="rounded bg-white px-1.5 text-brand-800">Try it</span>
          </div>
          <div className="space-y-2 p-3">{line("70%")}{line("90%", "bg-gray-100")}{line("55%", "bg-gray-100")}</div>
        </div>,
      );
    case "hotspots-and-tooltips":
      return frame(
        <div className="relative w-56 rounded-xl bg-white p-3 shadow-[0_14px_34px_-12px_rgb(20_21_43/0.35)] ring-1 ring-gray-200">
          <div className="space-y-2">{line("60%")}{line("85%", "bg-gray-100")}{line("40%", "bg-gray-100")}</div>
          <span className="beacon absolute -right-1.5 top-3" />
          <div className="absolute -right-6 top-8 w-36 rounded-lg bg-gray-900 p-2 text-[11px] leading-snug text-white shadow-lg">Filter by owner, status or date.</div>
        </div>,
      );
    case "in-app-surveys":
      return frame(
        <div className={`${tip} w-60`}>
          <div className="font-bold text-gray-900">How likely are you to recommend us?</div>
          <div className="mt-2 grid grid-cols-11 gap-0.5">
            {Array.from({ length: 11 }, (_, i) => (
              <span key={i} className={`rounded py-0.5 text-center text-[9px] font-bold ${i === 9 ? "bg-brand-600 text-white" : "bg-gray-100 text-gray-600"}`}>{i}</span>
            ))}
          </div>
        </div>,
      );
    case "resource-center":
      return frame(
        <div className="flex items-end gap-3">
          <div className="w-48 overflow-hidden rounded-xl bg-white shadow-[0_14px_34px_-12px_rgb(20_21_43/0.35)] ring-1 ring-gray-200">
            <div className="bg-brand-600 p-2.5 text-[12px] font-bold text-white">Help</div>
            <div className="space-y-1.5 p-2.5 text-[11px] text-gray-700">
              <div className="rounded-md bg-gray-100 px-2 py-1 text-gray-600">Search articles…</div>
              <div>📘 Export a report</div>
              <div>🧭 Replay the welcome tour</div>
            </div>
          </div>
          <span className="rounded-full bg-brand-600 px-3 py-1.5 text-[11px] font-bold text-white shadow-[var(--shadow-brand)]">? Help</span>
        </div>,
      );
    default:
      return frame(
        <div className="w-60 rounded-xl border-2 border-dashed border-brand-300 bg-white/80 p-4 text-center">
          <div className="text-[13px] font-extrabold text-gray-900">No reports yet</div>
          <div className="mt-1 text-[11px] text-gray-500">Build your first one in a minute.</div>
          <span className="mt-2 inline-block rounded-md bg-brand-600 px-2 py-1 text-[11px] font-bold text-white">Show me how</span>
        </div>,
      );
  }
}

/** Top of an inner page: breadcrumbs, left-aligned headline and CTAs, visual on the right. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  accent,
  intro,
  actions,
  visual,
}: {
  crumbs: ReactNode;
  eyebrow?: string;
  title: string;
  accent?: string;
  intro?: ReactNode;
  actions?: ReactNode;
  visual?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f3f0ff] to-[#fbfbfd] px-5 pb-16 pt-8 sm:pb-24">
      <div className="mx-auto max-w-6xl">
        {crumbs}
        <div className={`mt-8 grid items-center gap-12 sm:mt-12 [&>*]:min-w-0 ${visual ? "lg:grid-cols-[1.05fr_1fr]" : ""}`}>
          <div className={visual ? "" : "max-w-3xl"}>
            <Headline as="h1" eyebrow={eyebrow} title={title} accent={accent} intro={intro} />
            {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
          </div>
          {visual}
        </div>
      </div>
    </section>
  );
}

/** Illustrated card linking to a feature page (same card as the homepage grid). */
export function FeatureCard({ slug, name, summary, href }: { slug: string; name: string; summary: string; href: string }) {
  return (
    <Link href={href} className="card group overflow-hidden">
      <PatternArt slug={slug} />
      <div className="p-6">
        <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-brand-700">{name}</h3>
        <p className="mt-1.5 leading-relaxed text-gray-600">{summary}</p>
      </div>
    </Link>
  );
}

/** Numbered step cards with a small visual on top. */
export function StepCards({ steps }: { steps: { title: string; text: string; visual: ReactNode }[] }) {
  return (
    <ol className="mt-12 grid gap-5 md:grid-cols-3">
      {steps.map((s, i) => (
        <li key={s.title} className="card overflow-hidden">
          <div className="flex h-32 items-center justify-center bg-gradient-to-br from-brand-50 to-[#eef3ff] px-6" aria-hidden>
            {s.visual}
          </div>
          <div className="p-6">
            <p className="text-[13px] font-bold text-brand-700">Step {i + 1}</p>
            <h3 className="mt-1 text-xl font-extrabold text-gray-900">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-gray-600">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function GettingStarted() {
  return (
    <div className="mt-8 grid gap-4 rounded-2xl bg-gray-100/80 p-6 text-[14px] ring-1 ring-gray-200 md:grid-cols-[auto_1fr] md:items-start md:gap-8">
      <h3 className="font-extrabold text-gray-900">Getting started</h3>
      <ol className="grid gap-4 md:grid-cols-3">
        {[
          ["Create a free workspace", "No card. Every new workspace gets 14 days of Growth."],
          ["Add the snippet", "Two script tags, then build your first guide in the builder."],
          ["Upgrade when it works", "Pick a plan from the dashboard whenever you're ready."],
        ].map(([t, d], i) => (
          <li key={t} className="flex gap-3">
            <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-white text-[12px] font-extrabold text-gray-900 ring-1 ring-gray-300">{i + 1}</span>
            <span>
              <b className="text-gray-900">{t}</b>
              <span className="block text-gray-600">{d}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Small mono chip used in step visuals. */
export const SnippetChip = () => (
  <code className="block rounded-lg bg-gray-950 px-3 py-2.5 font-mono text-[11px] text-gray-300">
    <span className="text-sky-300">&lt;script</span> <span className="text-violet-300">src</span>=<span className="text-emerald-300">&quot;…/sdk.js&quot;</span>
    <span className="text-sky-300">&gt;</span>
  </code>
);
export const TargetChip = () => (
  <span className="inline-block rounded-lg bg-gray-900 px-3 py-1.5 text-[12px] font-bold text-white outline-2 outline-offset-4 outline-brand-500 [outline-style:dashed]">+ New project</span>
);
export const LiveChip = ({ label = "Welcome tour" }: { label?: string }) => (
  <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[12px] font-bold text-gray-900 shadow ring-1 ring-gray-200">
    <span className="rounded bg-emerald-100 px-1.5 text-emerald-800">Live</span> {label}
  </span>
);
