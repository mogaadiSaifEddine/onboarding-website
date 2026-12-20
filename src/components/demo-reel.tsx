"use client";

import type { CSSProperties } from "react";
import { useRef } from "react";
import { DemoClip } from "./demo-video";
import type { DemoTab } from "./demo-tabs";

// The demo recordings as a horizontal reel: the section pins under the header
// and scrolling down slides the clips sideways, holding on each one. The pills
// light up for the clip in view, and clicking one scrolls to it. Shown only
// where scroll-driven animations run and motion isn't reduced (see .reel in
// globals.css); everywhere else the page shows <DemoTabs> instead.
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
      <div className="reel-sticky">
        <p className="mx-auto max-w-xl px-5 text-center text-[14px] text-gray-600">
          <b className="text-gray-900">Real recordings.</b> Every clip is a guide built in the dashboard and running on a sample app. Keep scrolling to see the next one.
        </p>
        <div className="mx-auto flex w-full max-w-6xl flex-wrap justify-center gap-1.5 px-5">
          {tabs.map((t, k) => (
            <button key={t.id} type="button" onClick={() => go(k)} className="reel-pill min-h-11 rounded-full bg-white px-4 text-[14px] font-bold text-gray-700 ring-1 ring-gray-200 max-sm:px-3 max-sm:text-[13px]">
              {t.label}
            </button>
          ))}
        </div>
        <div className="reel-bar mx-auto h-1 w-40 overflow-hidden rounded-full bg-gray-200" aria-hidden>
          <div className="h-full w-full origin-left rounded-full bg-brand-600" />
        </div>
        <div className="reel-window">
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
                <figcaption className="mt-3 text-center text-[15px] font-bold text-gray-900">
                  <span className="text-brand-700">{t.label}:</span> {t.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
