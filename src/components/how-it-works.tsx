import type { CSSProperties, ReactNode } from "react";
import { links } from "@/lib/site";
import { Headline } from "./blocks";

// "How it works" as a scroll story. On wide screens with scroll-driven
// animation support (and no reduced-motion preference) the steps scroll past a
// sticky app window that changes scene with each step: the snippet is typed,
// the step is built on the page, then it goes live and numbers come in.
// Everywhere else it is the plain three-card grid below; see .how-* in globals.css.

const steps: { t: string; d: string; mini: ReactNode }[] = [
  {
    t: "Paste the snippet",
    d: "Two script tags in your app's layout, and identify() after sign-in. React, Angular, Vue or plain HTML.",
    mini: (
      <code className="block rounded-lg bg-gray-950 px-3 py-2.5 font-mono text-[11px] text-gray-300">
        <span className="text-sky-300">&lt;script</span> <span className="text-violet-300">src</span>=<span className="text-emerald-300">&quot;…/sdk.js&quot;</span>
        <span className="text-sky-300">&gt;</span>
      </code>
    ),
  },
  {
    t: "Build on your own page",
    d: "Open the builder from the dashboard, click the element a step points at, and write it there.",
    mini: <span className="inline-block rounded-lg bg-gray-900 px-3 py-1.5 text-[12px] font-bold text-white outline-2 outline-offset-4 outline-brand-500 [outline-style:dashed]">+ New project</span>,
  },
  {
    t: "Publish and measure",
    d: "Choose who sees it and press publish — no release. Completions and goal lift start coming in.",
    mini: (
      <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[12px] font-bold text-gray-900 shadow ring-1 ring-gray-200">
        <span className="rounded bg-emerald-100 px-1.5 text-emerald-800">Live</span> Welcome tour
      </span>
    ),
  },
];

const code: ReactNode[] = [
  <><span className="text-sky-300">&lt;head&gt;</span></>,
  <>{"  "}<span className="text-sky-300">&lt;script</span> <span className="text-violet-300">src</span>=<span className="text-emerald-300">&quot;…/sdk.js&quot;</span> <span className="text-violet-300">defer</span><span className="text-sky-300">&gt;&lt;/script&gt;</span></>,
  <>{"  "}<span className="text-sky-300">&lt;script&gt;</span></>,
  <>{"    "}<span className="text-gray-400">{"// after sign-in"}</span></>,
  <>{"    "}<span className="text-amber-200">identify</span>(user.id, {"{"} plan: <span className="text-emerald-300">&quot;pro&quot;</span> {"}"})</>,
  <>{"  "}<span className="text-sky-300">&lt;/script&gt;</span></>,
  <><span className="text-sky-300">&lt;/head&gt;</span></>,
];

const bars = [100, 86, 74, 68];

const n = (i: number) => ({ "--n": i }) as CSSProperties;

function Stage() {
  return (
    <div className="how-stage" aria-hidden>
      <div className="how-window rounded-[1.6rem] bg-gradient-to-br from-brand-400 via-brand-600 to-brand-800 p-2.5 shadow-[0_40px_80px_-30px_rgb(82_54_224/0.6)]">
        <div className="relative h-[25rem] overflow-hidden rounded-[1.1rem] bg-white text-[12px]">
          <div className="flex items-center gap-3 border-b border-gray-200 bg-gray-50 px-4 py-2">
            <span className="flex gap-1.5">
              <i className="h-2.5 w-2.5 rounded-full bg-[#ff6159]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[#28c941]" />
            </span>
            <span className="mx-auto rounded bg-white px-3 py-0.5 font-mono text-[11px] text-gray-700 ring-1 ring-gray-200">app.acme.io</span>
          </div>

          {/* Scene 1: the snippet is typed into the app's layout */}
          <div className="how-scene how-s1 absolute inset-x-0 bottom-0 top-[37px] bg-gray-950 p-5">
            <div className="mb-3 inline-flex rounded-md bg-white/10 px-2.5 py-1 font-mono text-[11px] text-gray-300">app/layout.tsx</div>
            <pre className="font-mono text-[12.5px] leading-7 text-gray-200">
              {code.map((line, i) => (
                <span key={i} className="how-line block" style={n(i)}>
                  <span className="mr-4 inline-block w-4 text-right text-gray-400">{i + 1}</span>
                  {line}
                </span>
              ))}
            </pre>
            <div className="how-toast absolute bottom-5 right-5 flex items-center gap-2 rounded-xl bg-white px-3.5 py-2.5 font-bold text-gray-900 shadow-xl">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-500 text-[11px] text-white">✓</span> Snippet detected
            </div>
          </div>

          {/* Scene 2: the step is built right next to the button */}
          <div className="how-scene how-s2 absolute inset-x-0 bottom-0 top-[37px] p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lg font-extrabold text-gray-900">Projects</div>
                <div className="text-gray-600">No projects yet — pick a template.</div>
              </div>
              <span className="how-target rounded-lg bg-gray-900 px-3.5 py-2 font-bold text-white">+ New project</span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {["Blank project", "Product launch", "Bug tracker", "Weekly report"].map((t) => (
                <div key={t} className="h-16 rounded-lg border border-dashed border-gray-300 bg-gray-50/60 px-3 py-2.5 font-bold text-gray-700">
                  {t}
                </div>
              ))}
            </div>
            <div className="how-tip absolute right-6 top-[88px] w-[240px] rounded-xl bg-white p-4 shadow-[0_18px_50px_-12px_rgb(20_21_43/0.4)] ring-2 ring-brand-500">
              <div className="text-[10px] font-bold uppercase tracking-wider text-brand-600">Step 1 of 3</div>
              <div className="mt-1 text-[14px] font-extrabold text-gray-900">Create your first project</div>
              <p className="mt-1 text-gray-600">
                Click <b>New project</b>. We&apos;ll wait.
              </p>
              <div className="mt-3 flex items-center justify-between">
                <span className="flex gap-1">
                  <i className="h-1.5 w-4 rounded-full bg-brand-500" />
                  <i className="h-1.5 w-4 rounded-full bg-gray-200" />
                  <i className="h-1.5 w-4 rounded-full bg-gray-200" />
                </span>
                <span className="rounded-md bg-brand-600 px-2.5 py-1 text-[11px] font-bold text-white">Next</span>
              </div>
            </div>
            <svg viewBox="0 0 24 24" className="how-cursor absolute left-[45%] top-[70%] h-6 w-6 drop-shadow" fill="#14152b" stroke="#fff" strokeWidth="1.5">
              <path d="M5 3l14 8-6 1.5L10 19z" />
            </svg>
          </div>

          {/* Scene 3: published, and the numbers come in */}
          <div className="how-scene how-s3 absolute inset-x-0 bottom-0 top-[37px] bg-gray-50 p-6">
            <div className="flex items-center justify-between">
              <div className="text-lg font-extrabold text-gray-900">
                Welcome tour <span className="ml-1 align-middle text-[11px] font-semibold text-gray-600">Sample data</span>
              </div>
              <span className="how-live rounded-md bg-emerald-100 px-2.5 py-1 text-[12px] font-bold text-emerald-800">● Live</span>
            </div>
            <div className="mt-4 rounded-xl bg-white p-4 ring-1 ring-gray-200">
              <div className="flex items-baseline justify-between">
                <span className="font-bold text-gray-700">Step completion</span>
                <span className="text-2xl font-extrabold text-gray-900">68%</span>
              </div>
              <div className="mt-4 flex h-32 items-end gap-3">
                {bars.map((h, i) => (
                  <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                    <div className="flex h-24 w-full items-end"><div className="how-bar w-full rounded-t-md bg-gradient-to-t from-brand-600 to-brand-400" style={{ ...n(i), height: `${h}%` }} /></div>
                    <span className="text-[10px] font-bold text-gray-500">Step {i + 1}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="how-goal mt-3 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 font-bold text-gray-900 shadow ring-1 ring-gray-200">
              Goal: created a project <span className="rounded bg-emerald-100 px-1.5 text-emerald-800">+23%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HowItWorks() {
  return (
    <section id="how" className="how px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Headline eyebrow="How it works" title="Live in an afternoon." accent="Not a sprint." className="max-w-2xl" />
        <div className="how-layout mt-12">
          <ol className="how-steps grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.t} className="how-step card overflow-hidden">
                <div className="how-mini flex h-32 items-center justify-center bg-gradient-to-br from-brand-50 to-[#eef3ff] px-6" aria-hidden>
                  {s.mini}
                </div>
                <div className="how-text p-6">
                  <p className="how-num text-[13px] font-bold text-brand-700">Step {i + 1}</p>
                  <h3 className="mt-1 text-xl font-extrabold text-gray-900">{s.t}</h3>
                  <p className="mt-2 leading-relaxed text-gray-600">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <Stage />
        </div>
        <p className="mt-6 text-[14px] text-gray-600">
          Full snippet and framework notes in the{" "}
          <a href={links.install} className="font-semibold text-brand-700 hover:underline">
            install docs
          </a>
          .
        </p>
      </div>
    </section>
  );
}
