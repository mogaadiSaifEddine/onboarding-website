import Link from "next/link";
import type { ReactNode } from "react";
import type { IconName } from "@/lib/features";
import { SITE_NAME, links, nav } from "@/lib/site";
import { features } from "@/lib/features";
import { competitors } from "@/lib/competitors";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-extrabold tracking-tight text-gray-900 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.svg" alt="" width={28} height={28} />
      {SITE_NAME}
    </span>
  );
}

export function Header() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <div className="bg-gray-900 px-4 py-2 text-center text-[13px] text-gray-200">
        <span className="mr-2 rounded bg-brand-500 px-1.5 py-0.5 text-[11px] font-bold uppercase text-white">New</span>
        Switching from UserGuiding, Userpilot or Appcues? See how we compare.{" "}
        <Link href="/compare/" className="font-semibold text-white underline-offset-2 hover:underline">
          See how →
        </Link>
      </div>
      <header className="sticky top-0 z-40 border-b border-gray-200/70 bg-[#fbfbfd]/85 backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5">
          <Link href="/" aria-label={`${SITE_NAME} home`}>
            <Logo />
          </Link>
          <ul className="hidden flex-1 items-center gap-5 text-[14px] font-semibold text-gray-600 lg:flex">
            {nav.map((n) => (
              <li key={n.label}>
                <a href={n.href} className="hover:text-gray-900">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="ml-auto flex items-center gap-2">
            <a href={links.login} className="hidden px-3 text-[14px] font-semibold text-gray-600 hover:text-gray-900 sm:inline">
              Log in
            </a>
            <a href={links.signup} className="btn btn-primary !py-2 text-[14px]">
              Start free
            </a>
            <details className="relative lg:hidden">
              <summary aria-label="Menu" className="flex h-10 w-10 items-center justify-center rounded-lg ring-1 ring-gray-300">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </summary>
              <ul className="absolute right-0 top-12 w-56 rounded-2xl bg-white p-2 text-[15px] font-semibold shadow-[var(--shadow-window)] ring-1 ring-gray-200">
                {nav.concat([{ label: "Log in", href: links.login }]).map((n) => (
                  <li key={n.label}>
                    <a href={n.href} className="block rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-50">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </nav>
      </header>
    </>
  );
}

export function Footer() {
  const cols: { title: string; items: [string, string][] }[] = [
    { title: "Product", items: features.map((f) => [f.name, `/features/${f.slug}/`]) },
    {
      title: "Platform",
      items: [
        ["Targeting", "/#targeting"],
        ["Analytics & goals", "/#analytics"],
        ["Languages", "/#languages"],
        ["Pricing", "/pricing/"],
        ["All features", "/features/"],
      ],
    },
    {
      title: "Alternatives",
      items: competitors.slice(0, 6).map((c) => [`${c.name} alternative`, `/compare/${c.slug}/`] as [string, string]).concat([["All alternatives", "/compare/"]]),
    },
    {
      title: "Developers",
      items: [
        ["Documentation", links.docs],
        ["Install the snippet", links.install],
        ["Quick start", links.quickStart],
      ],
    },
  ];
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-gray-600">
            Product tours, checklists and surveys built on top of your own app. Show the way once.
          </p>
          <a href={links.signup} className="btn btn-primary mt-5 !py-2 text-[14px]">
            Start free
          </a>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h2 className="text-[13px] font-bold uppercase tracking-wider text-gray-400">{c.title}</h2>
            <ul className="mt-3 space-y-2 text-[14px]">
              {c.items.map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="text-gray-700 hover:text-brand-600">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-100 py-6 text-center text-[13px] text-gray-500">
        © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
      </div>
    </footer>
  );
}

/** Section title in the "statement. *lighter clause.*" pattern. */
export function SectionTitle({
  eyebrow,
  title,
  accent,
  intro,
  center = true,
  as: H = "h2",
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  intro?: ReactNode;
  center?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-brand-600">{eyebrow}</p>}
      <H className={`mt-3 font-extrabold text-gray-900 ${H === "h1" ? "text-4xl sm:text-6xl" : "text-3xl sm:text-[2.6rem] sm:leading-[1.1]"}`}>
        {title} {accent && <span className="accent">{accent}</span>}
      </H>
      <div className={`mt-5 h-1 w-14 rounded-full bg-gradient-to-r from-brand-400 to-brand-700 ${center ? "mx-auto" : ""}`} aria-hidden />
      {intro && <p className="mt-5 text-lg leading-relaxed text-gray-600">{intro}</p>}
    </div>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 flex-none text-brand-500" aria-hidden>
      <circle cx="10" cy="10" r="10" fill="currentColor" opacity=".14" />
      <path d="M6 10.2l2.6 2.6L14 7.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const paths: Record<IconName, ReactNode> = {
  tour: <path d="M4 5h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-5l-4 4v-4H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />,
  checklist: <path d="M9 6h11M9 12h11M9 18h11M3.5 6l1.5 1.5L7.5 5M3.5 12l1.5 1.5L7.5 11M3.5 18l1.5 1.5L7.5 17" />,
  megaphone: <path d="M3 10v4a1 1 0 0 0 1 1h3l6 4V5L7 9H4a1 1 0 0 0-1 1zM17 8a5 5 0 0 1 0 8" />,
  beacon: (
    <>
      <circle cx="12" cy="12" r="3" />
      <circle cx="12" cy="12" r="8" opacity=".5" />
    </>
  ),
  survey: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01" />
    </>
  ),
  card: <path d="M3 5h18v14H3zM3 10h18M7 15h5" />,
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  chart: <path d="M3 3v18h18M7 15l4-4 3 3 6-6" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
    </>
  ),
  replay: <path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M10 9l5 3-5 3z" />,
  book: <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 5v16M8 7h7" />,
};

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths[name]}
    </svg>
  );
}

export function IconTile({ name }: { name: IconName }) {
  return (
    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
      <Icon name={name} />
    </span>
  );
}

/** Autoplaying muted demo clip inside a browser frame. */
export function DemoVideo({ src, label, url = "app.example.com" }: { src: string; label: string; url?: string }) {
  return (
    <figure className="overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-window)] ring-1 ring-gray-200">
      <div className="flex items-center gap-3 border-b border-gray-200 bg-gray-50 px-4 py-2" aria-hidden>
        <span className="flex gap-1.5">
          <i className="h-2.5 w-2.5 rounded-full bg-gray-300" />
          <i className="h-2.5 w-2.5 rounded-full bg-gray-300" />
          <i className="h-2.5 w-2.5 rounded-full bg-gray-300" />
        </span>
        <span className="mx-auto rounded bg-white px-3 py-0.5 font-mono text-[11px] text-gray-500 ring-1 ring-gray-200">{url}</span>
      </div>
      <video className="block aspect-[11/7] w-full bg-gray-100 object-cover" src={src} poster={src.replace(/\.webm$/, ".webp")} autoPlay muted loop playsInline preload="metadata" aria-label={label} />
      <figcaption className="sr-only">{label}</figcaption>
    </figure>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="mx-auto mt-12 max-w-3xl divide-y divide-gray-200 rounded-2xl bg-white ring-1 ring-gray-200">
      {items.map((f) => (
        <details key={f.q} className="group px-6 py-5">
          <summary className="flex items-center justify-between gap-6 text-left text-[17px] font-bold text-gray-900">
            <h3>{f.q}</h3>
            <span className="faq-plus text-2xl font-light text-brand-500 transition-transform" aria-hidden>
              +
            </span>
          </summary>
          <p className="mt-3 leading-relaxed text-gray-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function ClosingCta({ title = "Your next user signs up today.", accent = "Have a tour waiting." }: { title?: string; accent?: string }) {
  return (
    <section className="px-5 py-24">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-gray-950 px-8 py-16 text-center text-white sm:px-16">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-brand-600/40 blur-3xl" aria-hidden />
        <h2 className="relative text-3xl font-extrabold sm:text-5xl">
          {title} <span className="italic font-medium text-brand-300">{accent}</span>
        </h2>
        <p className="relative mx-auto mt-5 max-w-xl text-lg text-gray-300">Free to start. Two script tags to install. Your first tour live this afternoon.</p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          <a href={links.signup} className="btn btn-primary">
            Start free — no card needed
          </a>
          <a href={links.docs} className="btn bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/15">
            Read the docs
          </a>
        </div>
      </div>
    </section>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[13px] text-gray-500">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={it.name} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden>/</span>}
            {it.href ? (
              <Link href={it.href} className="hover:text-brand-600">
                {it.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-gray-700">
                {it.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
