"use client";

import type { CSSProperties } from "react";
import { useRef } from "react";
import { DemoClip } from "./demo-video";
import type { DemoTab } from "./demo-tabs";

// The demo recordings as a horizontal reel, in the same panel as the tabbed
// version: the section pins under the header and scrolling down slides the
// clips sideways, easing into a hold on each one. The tab for the clip in view
// lights up, its caption fades in, and clicking a tab scrolls to its clip.
// Shown only where scroll-driven animations run and motion isn't reduced (see
// .reel in globals.css); everywhere else the page shows <DemoTabs> instead.
export function DemoReel({ tabs }: { tabs: DemoTab[] }) {
  const reel = useRef<HTMLDivElement>(null);

  const go = (k: number) => {
    const el = reel.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (travel * k) / (tabs.length - 1), behavior: "smooth" });
  };

  return (
    <div ref={reel} className="reel" style={{ "--n": tabs.length } as CSSProperties}>
      {/* Snap points, one per clip, so a scroll comes to rest on a clip. */}
      {tabs.map((t, k) => (
        <span key={t.id} className="reel-snap" style={{ "--k": k } as CSSProperties} aria-hidden />
      ))}
      <div className="reel-sticky">
        <div className="mx-auto w-full max-w-6xl px-5">
          <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-brand-100 via-[#eef0ff] to-[#e6f0ff] p-4 ring-1 ring-brand-200/60 sm:p-8">
            <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden />
            <div className="relative flex flex-wrap items-center justify-between gap-3">
              <div className="flex max-w-full flex-wrap gap-1 rounded-2xl bg-gray-900 p-1.5" aria-label="Guide examples" role="group">
                {tabs.map((t, k) => (
                  <button key={t.id} type="button" onClick={() => go(k)} className="reel-pill min-h-11 shrink-0 whitespace-nowrap rounded-xl px-4 text-[14px] font-bold max-sm:px-3 max-sm:text-[13px]">
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="grid max-sm:w-full" aria-hidden>
                {tabs.map((t) => (
                  <p key={t.id} className="reel-cap col-start-1 row-start-1 w-fit rounded-full bg-gray-900 px-4 py-2 text-[13px] font-semibold text-white">
                    {t.caption}
                  </p>
                ))}
              </div>
            </div>
            <div className="reel-window relative mt-4">
              <div className="reel-track">
                {tabs.map((t) => (
                  <figure key={t.id} className="reel-slide">
                    <div className="reel-frame overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-window)] ring-1 ring-gray-200">
                      <div className="flex items-center gap-3 border-b border-gray-200 bg-gray-50 px-4 py-2" aria-hidden>
                        <span className="flex gap-1.5">
                          <i className="h-2.5 w-2.5 rounded-full bg-gray-300" />
                          <i className="h-2.5 w-2.5 rounded-full bg-gray-300" />
                          <i className="h-2.5 w-2.5 rounded-full bg-gray-300" />
                        </span>
                        <span className="mx-auto rounded bg-white px-3 py-0.5 font-mono text-[11px] text-gray-600 ring-1 ring-gray-200">{t.url ?? "app.acme.io/projects"}</span>
                      </div>
                      <DemoClip src={t.src} label={t.alt} />
                    </div>
                    <figcaption className="sr-only">
                      {t.label}: {t.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
            <div className="reel-bar relative mx-auto mt-4 h-1 w-32 overflow-hidden rounded-full bg-white/70" aria-hidden>
              <div className="h-full w-full origin-left rounded-full bg-brand-600" />
            </div>
          </div>
          <p className="mt-3 text-center text-[13px] text-gray-600">Real recordings: every clip is a guide built in the dashboard and running on a sample app.</p>
        </div>
      </div>
    </div>
  );
}
