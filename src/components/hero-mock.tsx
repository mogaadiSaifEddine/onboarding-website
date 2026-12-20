// A sample host app ("Acme") with a tour step, a hotspot and the onboarding
// checklist drawn on top — pure HTML/CSS so it's crisp, light and crawlable-free.
export function HeroMock() {
  return (
    <div className="relative mx-auto mt-16 max-w-5xl" aria-hidden>
      <div className="overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-window)] ring-1 ring-gray-200">
        <div className="flex items-center gap-3 border-b border-gray-200 bg-gray-50 px-4 py-2">
          <span className="flex gap-1.5">
            <i className="h-2.5 w-2.5 rounded-full bg-[#ff6159]" />
            <i className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
            <i className="h-2.5 w-2.5 rounded-full bg-[#28c941]" />
          </span>
          <span className="mx-auto rounded bg-white px-3 py-0.5 font-mono text-[11px] text-gray-500 ring-1 ring-gray-200">app.acme.io/projects</span>
        </div>
        <div className="grid min-h-[380px] grid-cols-[170px_1fr] text-[13px] max-sm:grid-cols-1">
          <aside className="border-r border-gray-100 bg-gray-50/70 p-4 max-sm:hidden">
            <div className="mb-5 flex items-center gap-2 font-extrabold text-gray-800">
              <span className="h-5 w-5 rounded-md bg-emerald-500" /> Acme
            </div>
            {["Dashboard", "Projects", "Reports", "Team", "Settings"].map((x, i) => (
              <div key={x} className={`mb-1 rounded-md px-2.5 py-1.5 ${i === 1 ? "bg-white font-bold text-gray-900 shadow-sm ring-1 ring-gray-200" : "text-gray-500"}`}>
                {x}
              </div>
            ))}
          </aside>
          <div className="relative p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lg font-extrabold text-gray-900">Projects</div>
                <div className="text-gray-500">You don&apos;t have any projects yet.</div>
              </div>
              <span className="relative rounded-lg bg-emerald-500 px-3.5 py-2 font-bold text-white ring-4 ring-brand-400/50">+ New project</span>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 max-md:grid-cols-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-24 rounded-xl border border-dashed border-gray-200 bg-gray-50/60" />
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 text-gray-400">
              <span className="beacon" /> <span>Import from CSV</span>
            </div>

            {/* Tour tooltip pointing at "New project" */}
            <div className="absolute right-6 top-[84px] w-[280px] rounded-xl bg-white p-4 text-left shadow-[0_18px_50px_-12px_rgb(20_21_43/0.35)] ring-1 ring-gray-200 max-sm:right-3 max-sm:w-[240px]">
              <span className="absolute -top-1.5 right-14 h-3 w-3 rotate-45 bg-white ring-1 ring-gray-200 [clip-path:polygon(0_0,100%_0,0_100%)]" />
              <div className="text-[11px] font-bold uppercase tracking-wider text-brand-600">Step 2 of 4</div>
              <div className="mt-1 text-[15px] font-extrabold text-gray-900">Create your first project</div>
              <p className="mt-1 leading-relaxed text-gray-600">Click <b>New project</b> — we&apos;ll wait right here.</p>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex gap-1">
                  {[0, 1, 2, 3].map((i) => (
                    <i key={i} className={`h-1.5 w-4 rounded-full ${i <= 1 ? "bg-brand-500" : "bg-gray-200"}`} />
                  ))}
                </div>
                <span className="text-[12px] font-semibold text-gray-400">Waiting for click…</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating checklist */}
      <div className="absolute -bottom-10 -left-6 hidden w-[250px] rounded-2xl bg-white p-4 text-[13px] shadow-[0_24px_60px_-18px_rgb(20_21_43/0.35)] ring-1 ring-gray-200 md:block">
        <div className="flex items-center justify-between font-extrabold text-gray-900">
          Get started <span className="text-[12px] font-bold text-brand-600">2/4</span>
        </div>
        <div className="mt-2 h-1.5 rounded-full bg-gray-100">
          <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-brand-400 to-brand-600" />
        </div>
        {[
          ["Create your account", true],
          ["Invite a teammate", true],
          ["Create a project", false],
          ["Connect Slack", false],
        ].map(([t, done]) => (
          <div key={t as string} className="mt-2.5 flex items-center gap-2">
            <span className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] text-white ${done ? "bg-brand-500" : "ring-2 ring-gray-300"}`}>{done ? "✓" : ""}</span>
            <span className={done ? "text-gray-400 line-through" : "font-semibold text-gray-800"}>{t as string}</span>
          </div>
        ))}
      </div>

      {/* Floating NPS */}
      <div className="absolute -bottom-8 -right-4 hidden w-[260px] rounded-2xl bg-white p-4 text-[13px] shadow-[0_24px_60px_-18px_rgb(20_21_43/0.35)] ring-1 ring-gray-200 lg:block">
        <div className="font-bold text-gray-900">How likely are you to recommend Acme?</div>
        <div className="mt-3 grid grid-cols-11 gap-0.5">
          {Array.from({ length: 11 }, (_, i) => (
            <span key={i} className={`rounded py-1 text-center text-[10px] font-bold ${i === 9 ? "bg-brand-500 text-white" : "bg-gray-100 text-gray-500"}`}>
              {i}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
