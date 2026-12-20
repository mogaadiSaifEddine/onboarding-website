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
    <div className={`${H === "h2" ? "reveal-stack" : ""} ${className}`}>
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
          <dd className={`text-base leading-relaxed ${dark ? "text-gray-300" : "text-gray-600"}`}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Soft violet panel that frames a product visual. */
export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`reveal-zoom relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-brand-100 via-[#eef0ff] to-[#e6f0ff] p-6 ring-1 ring-brand-200/60 sm:p-10 ${className}`}>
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
          <div className="p-3 text-[11px]"><div className="text-[13px] font-extrabold text-gray-900">Reports</div><div className="text-gray-600">12 reports this month</div><div className="mt-1.5 flex justify-between border-t border-gray-100 pt-1.5 font-semibold text-gray-800">Q3 revenue <span className="font-normal text-gray-600">Today</span></div></div>
        </div>,
      );
    case "hotspots-and-tooltips":
      return frame(
        <div className="relative w-56 rounded-xl bg-white p-3 shadow-[0_14px_34px_-12px_rgb(20_21_43/0.35)] ring-1 ring-gray-200">
          <div className="text-[11px]"><div className="text-[13px] font-extrabold text-gray-900">Projects</div><div className="mt-1 flex justify-between font-semibold text-gray-800">Spring launch <span className="rounded bg-emerald-50 px-1 font-normal text-emerald-800">Live</span></div><div className="mt-1 flex justify-between font-semibold text-gray-800">Pricing refresh <span className="rounded bg-gray-100 px-1 font-normal text-gray-700">Draft</span></div></div>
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
    case "session-replay":
      return frame(
        <div className="w-64 overflow-hidden rounded-xl bg-white text-[10px] shadow-[0_14px_34px_-12px_rgb(20_21_43/0.35)] ring-1 ring-gray-200">
          <div className="flex items-center justify-between border-b border-gray-100 px-2.5 py-1.5">
            <span className="font-bold text-gray-900">Anna K. · Acme</span>
            <span className="rounded-full bg-red-50 px-1.5 font-semibold text-red-700">2 rage clicks</span>
          </div>
          <div className="relative flex items-center justify-between bg-gray-50 px-3 py-2.5">
            <div>
              <div className="text-[11px] font-extrabold text-gray-900">Export a report</div>
              <div className="mt-0.5 font-mono text-gray-600">Name: ••••••••••</div>
            </div>
            <span className="relative mr-2 rounded-md bg-gray-900 px-2 py-1 text-[10px] font-bold text-white">
              Export report
              <span className="absolute -bottom-2.5 -right-2.5 h-5 w-5 rounded-full bg-red-500/15 ring-2 ring-red-500/80" />
              <span className="absolute -bottom-4.5 -right-4.5 h-9 w-9 rounded-full ring-1 ring-red-400/40" />
              <svg viewBox="0 0 16 16" className="absolute -bottom-2.5 -right-3 h-3.5 w-3.5 drop-shadow">
                <path d="M2 1l11 6.5-4.6 1.1L6.5 13z" fill="#14152b" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
          <div className="flex items-center gap-2 px-2.5 pt-2">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-600 text-[7px] text-white">❚❚</span>
            <div className="relative h-1 flex-1 rounded-full bg-gray-200">
              <div className="h-full w-[68%] rounded-full bg-brand-500" />
              <i className="absolute -top-1 left-[51%] h-3 w-0.5 rounded bg-rose-700" />
              <i className="absolute -top-1 left-[57%] h-3 w-0.5 rounded bg-amber-500" />
              <i className="absolute -top-1 left-[68%] h-3 w-0.5 rounded bg-red-500" />
              <i className="absolute -top-1 left-[88%] h-3 w-0.5 rounded bg-red-500" />
            </div>
            <span className="font-mono text-gray-600">0:11</span>
          </div>
          <div className="space-y-0.5 px-2.5 py-2 font-mono">
            <div className="flex items-center gap-1.5 text-gray-700"><span className="text-gray-600">0:09</span><i className="h-1.5 w-1.5 rounded-full bg-rose-700" />POST /api/reports/export <b className="ml-auto text-rose-700">500</b></div>
            <div className="flex items-center gap-1.5 rounded bg-brand-50 text-gray-900"><span className="text-gray-700">0:11</span><i className="h-1.5 w-1.5 rounded-full bg-red-500" />Rage click</div>
          </div>
        </div>,
      );
    case "analytics-and-goals":
      return frame(
        <div className={`${tip} w-60`}>
          <div className="flex justify-between text-[11px] font-bold text-gray-900">Welcome tour <span className="text-gray-600">30 days</span></div>
          {[["Step 1", 100], ["Step 2", 82], ["Step 3", 47], ["Step 4", 41]].map(([t, v]) => (
            <div key={t as string} className="mt-1.5 flex items-center gap-2 text-[10px] text-gray-600">
              <span className="w-9">{t as string}</span>
              <div className="h-2.5 flex-1 rounded bg-gray-100"><div className={`h-full rounded ${v === 47 ? "bg-amber-500" : "bg-brand-500"}`} style={{ width: `${v}%` }} /></div>
            </div>
          ))}
          <div className="mt-2 rounded-md bg-amber-50 px-2 py-1 text-[10px] font-semibold text-amber-800">Lost here: step 3</div>
        </div>,
      );
    case "users-and-companies":
      return frame(
        <div className="w-60 overflow-hidden rounded-xl bg-white shadow-[0_14px_34px_-12px_rgb(20_21_43/0.35)] ring-1 ring-gray-200">
          <div className="border-b border-gray-100 px-3 py-2 text-[11px] font-bold text-gray-900">Users · Weekly active</div>
          {[["AK", "Anna K.", "Acme", "Tour ✓"], ["JR", "Jon R.", "Globex", "2/3"], ["ML", "Mia L.", "Acme", "New"]].map(([i, n, c, s]) => (
            <div key={n} className="flex items-center gap-2 px-3 py-1.5 text-[11px]">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-100 text-[9px] font-bold text-brand-800">{i}</span>
              <span className="flex-1 font-semibold text-gray-800">{n}</span>
              <span className="text-gray-600">{c}</span>
              <span className="w-11 rounded bg-gray-100 text-center text-[10px] font-bold text-gray-700">{s}</span>
            </div>
          ))}
        </div>,
      );
    case "knowledge-base":
      return frame(
        <div className="w-60 overflow-hidden rounded-xl bg-white shadow-[0_14px_34px_-12px_rgb(20_21_43/0.35)] ring-1 ring-gray-200">
          <div className="border-b border-gray-100 p-2.5"><div className="rounded-md bg-gray-100 px-2 py-1 text-[11px] text-gray-600">🔍 export</div></div>
          {[["Export a report to PDF", "Reports"], ["Schedule an export", "Reports"], ["Exportar un informe", "ES"]].map(([t, c]) => (
            <div key={t} className="flex items-center justify-between px-3 py-1.5 text-[11px]">
              <span className="font-semibold text-gray-800">📄 {t}</span>
              <span className="text-[10px] text-gray-600">{c}</span>
            </div>
          ))}
        </div>,
      );
    case "product-updates":
      return frame(
        <div className={`${tip} w-60`}>
          <div className="flex items-center gap-1.5 text-[10px] font-bold">
            <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-800">New</span>
            <span className="rounded bg-sky-100 px-1.5 py-0.5 text-sky-800">Improvement</span>
            <span className="ml-auto text-gray-600">📌 Pinned</span>
          </div>
          <div className="mt-2 font-extrabold text-gray-900">Dark mode is here</div>
          <p className="mt-1 text-[11px] leading-snug text-gray-600">Switch themes in Settings → Appearance. It follows your system by default.</p>
          <div className="mt-2 flex gap-1.5 text-[11px]"><span className="rounded-full bg-gray-100 px-1.5">😍 24</span><span className="rounded-full bg-gray-100 px-1.5">😐 3</span><span className="ml-auto text-[10px] text-gray-600">RSS</span></div>
        </div>,
      );
    case "targeting":
      return frame(
        <div className={`${tip} w-64 space-y-1.5 text-[11px]`}>
          <div className="font-bold text-gray-900">Show when</div>
          <div className="flex flex-wrap items-center gap-1">
            <span className="rounded-md bg-brand-50 px-1.5 py-0.5 font-semibold text-brand-800 ring-1 ring-brand-200">URL contains /reports</span>
            <span className="font-bold text-gray-600">and</span>
            <span className="rounded-md bg-brand-50 px-1.5 py-0.5 font-semibold text-brand-800 ring-1 ring-brand-200">plan is trial</span>
          </div>
          <div className="flex flex-wrap items-center gap-1">
            <span className="rounded-md bg-gray-100 px-1.5 py-0.5 font-semibold text-gray-700">On event: project_created</span>
            <span className="rounded-md bg-gray-100 px-1.5 py-0.5 font-semibold text-gray-700">Once</span>
          </div>
        </div>,
      );
    case "localization":
      return frame(
        <div className={`${tip} w-64`}>
          <div className="flex items-center justify-between text-[10px] font-bold">
            <span className="text-gray-900">Welcome tour · Step 2</span>
            <span className="rounded bg-brand-50 px-1.5 py-0.5 text-brand-800">✨ Translate missing</span>
          </div>
          <div className="mt-2 space-y-1 text-[11px]">
            {[["EN", "Create your first project"], ["FR", "Créez votre premier projet"], ["JA", "最初のプロジェクトを作成"], ["HI", "अपना पहला प्रोजेक्ट बनाएं"]].map(([l, t], i) => (
              <div key={l} className="flex items-center gap-2">
                <span className={`w-9 shrink-0 rounded px-1 py-0.5 text-center text-[9px] font-bold ${i === 0 ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-700"}`}>{l}</span>
                <span className={i === 0 ? "text-gray-600" : "font-semibold text-gray-900"}>{t}</span>
              </div>
            ))}
          </div>
          <div className="mt-1.5 text-[10px] font-semibold text-brand-700">+ pt-BR, de, el … any language</div>
        </div>,
      );
    case "visual-builder":
      return frame(
        <div className="flex items-start gap-2">
          <div className="w-40 rounded-xl bg-white p-3 shadow-lg ring-1 ring-gray-200">
            <div className="text-[11px]"><div className="text-[13px] font-extrabold text-gray-900">Projects</div><div className="text-gray-600">3 projects · 2 members</div></div>
            <span className="mt-2 inline-block rounded-md bg-brand-600 px-2 py-1 text-[11px] font-bold text-white outline-2 outline-offset-2 outline-dashed outline-brand-500">+ New project</span>
          </div>
          <div className="w-24 rounded-xl bg-gray-900 p-2 text-[10px] text-white shadow-lg">
            <div className="font-bold">Steps</div>
            {["Welcome", "New project", "Invite"].map((t, i) => <div key={t} className="mt-1 flex items-center gap-1"><i className={`h-1.5 w-1.5 rounded-full ${i === 2 ? "bg-amber-400" : "bg-emerald-400"}`} />{t}</div>)}
          </div>
        </div>,
      );
    case "publishing-and-versions":
      return frame(
        <div className={`${tip} w-60 text-[11px]`}>
          <div className="flex items-center justify-between font-bold text-gray-900">Version history <span className="rounded bg-amber-100 px-1.5 text-[10px] text-amber-800">Unpublished changes</span></div>
          {[["v4", "Today", "Live"], ["v3", "3 days ago", "Restore"], ["v2", "Last week", "Restore"]].map(([v, d, a]) => (
            <div key={v} className="mt-1.5 flex items-center gap-2">
              <span className="font-mono font-bold text-gray-800">{v}</span>
              <span className="flex-1 text-gray-600">{d}</span>
              <span className={`rounded px-1.5 text-[10px] font-bold ${a === "Live" ? "bg-emerald-100 text-emerald-800" : "bg-gray-100 text-gray-700"}`}>{a}</span>
            </div>
          ))}
        </div>,
      );
    case "themes-and-team":
      return frame(
        <div className="flex items-end gap-3">
          <div className={`${tip} w-36`}>
            <div className="text-[10px] font-bold uppercase tracking-wider text-gray-600">Theme</div>
            <div className="mt-2 flex gap-1.5">{["bg-brand-600", "bg-gray-900", "bg-white ring-1 ring-gray-300", "bg-emerald-600"].map((c) => <i key={c} className={`h-5 w-5 rounded-full ${c}`} />)}</div>
            <div className="mt-2 text-[10px] text-gray-600">Radius 12px · Manrope</div>
          </div>
          <div className={`${tip} w-32 text-[11px]`}>
            {[["Anna", "Owner"], ["Jon", "Editor"]].map(([n, r]) => <div key={n} className="flex justify-between py-0.5"><span className="font-semibold text-gray-800">{n}</span><span className="text-gray-600">{r}</span></div>)}
          </div>
        </div>,
      );
    case "identity-verification-and-privacy":
      return frame(
        <div className="w-64 rounded-xl bg-gray-900 p-3 font-mono text-[10.5px] leading-relaxed text-gray-200 shadow-lg">
          <div className="text-gray-400">// on your server</div>
          <div>hash = <span className="text-brand-300">hmacSha256</span>(</div>
          <div className="pl-3">secretKey, user.id)</div>
          <div className="mt-1.5 flex items-center gap-1.5 font-sans text-[10px] font-bold"><span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-emerald-300">✓ Verified</span><span className="rounded bg-white/10 px-1.5 py-0.5">Typing masked</span></div>
        </div>,
      );
    case "developer-api":
      return frame(
        <div className="w-56 rounded-xl bg-gray-900 p-3 font-mono text-[10.5px] leading-relaxed text-gray-200 shadow-lg">
          <div className="text-gray-400">// window.UserOnboarder</div>
          <div>.<span className="text-brand-300">identify</span>(<span className="text-amber-300">&quot;u_42&quot;</span>, {"{"} plan {"}"})</div>
          <div>.<span className="text-brand-300">track</span>(<span className="text-amber-300">&quot;project_created&quot;</span>)</div>
          <div>.<span className="text-brand-300">start</span>(<span className="text-amber-300">&quot;welcome&quot;</span>)</div>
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
        <div className={`hero-grid mt-8 grid items-center gap-12 sm:mt-12 [&>*]:min-w-0 ${visual ? "lg:grid-cols-[1.05fr_1fr]" : ""}`}>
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
    <div className="card group relative has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-brand-500 overflow-hidden">
      <PatternArt slug={slug} />
      <div className="p-6">
        <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-brand-700">
          <Link href={href} className="after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] focus-visible:outline-none">{name}</Link>
        </h3>
        <p className="mt-1.5 leading-relaxed text-gray-600">{summary}</p>
      </div>
    </div>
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
