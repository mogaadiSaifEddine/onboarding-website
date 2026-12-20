"use client";

import { useRef, useState } from "react";
import { DemoClip } from "./demo-video";

export type DemoTab = { id: string; label: string; src: string; caption: string; alt: string; url?: string };

// Tabbed panel of real recordings: each tab is a guide built in the dashboard
// and recorded on a sample app. Arrow keys move between tabs (WAI-ARIA tabs).
export function DemoTabs({ tabs }: { tabs: DemoTab[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const t = tabs[active];

  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (active + d + tabs.length) % tabs.length;
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Guide examples" onKeyDown={onKey} className="flex max-w-full gap-1 overflow-x-auto rounded-2xl bg-gray-900 p-1.5 [scrollbar-width:none]">
          {tabs.map((tab, i) => (
            <button
              key={tab.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={i === active}
              aria-controls="demo-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`min-h-11 shrink-0 whitespace-nowrap rounded-xl px-4 text-[14px] font-bold transition-colors ${i === active ? "bg-white text-gray-900" : "text-gray-300 hover:text-white"}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <p className="rounded-full bg-gray-900 px-4 py-2 text-[13px] font-semibold text-white" aria-live="polite">
          {t.caption}
        </p>
      </div>
      <div id="demo-panel" role="tabpanel" aria-labelledby={`tab-${t.id}`} className="mt-4 overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-window)] ring-1 ring-gray-200">
        <div className="flex items-center gap-3 border-b border-gray-200 bg-gray-50 px-4 py-2" aria-hidden>
          <span className="flex gap-1.5">
            <i className="h-2.5 w-2.5 rounded-full bg-gray-300" />
            <i className="h-2.5 w-2.5 rounded-full bg-gray-300" />
            <i className="h-2.5 w-2.5 rounded-full bg-gray-300" />
          </span>
          <span className="mx-auto rounded bg-white px-3 py-0.5 font-mono text-[11px] text-gray-500 ring-1 ring-gray-200">{t.url ?? "app.acme.io/projects"}</span>
        </div>
        <DemoClip key={t.id} src={t.src} label={t.alt} />
      </div>
    </div>
  );
}
