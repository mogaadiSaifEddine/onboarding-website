// Hero visual: the builder open on a sample app ("Acme"), with the step being
// written right next to the button it points at. Pure HTML/CSS.
export function HeroMock() {
  return (
    <div className="relative" aria-hidden>
      <div className="hm-frame rounded-[1.6rem] bg-gradient-to-br from-brand-400 via-brand-600 to-brand-800 p-2.5 shadow-[0_40px_80px_-30px_rgb(82_54_224/0.6)]">
        <div className="overflow-hidden rounded-[1.1rem] bg-white">
          <div className="flex items-center gap-3 border-b border-gray-200 bg-gray-50 px-4 py-2">
            <span className="flex gap-1.5">
              <i className="h-2.5 w-2.5 rounded-full bg-[#ff6159]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[#28c941]" />
            </span>
            <span className="mx-auto rounded bg-white px-3 py-0.5 font-mono text-[11px] text-gray-500 ring-1 ring-gray-200">app.acme.io/projects</span>
          </div>
          <div className="grid min-h-[250px] grid-cols-[120px_1fr] sm:min-h-[330px] text-[12px] max-sm:grid-cols-1">
            <aside className="border-r border-gray-100 bg-gray-50/70 p-3 max-sm:hidden">
              <div className="mb-4 flex items-center gap-2 font-extrabold text-gray-800">
                <span className="h-4 w-4 rounded bg-gray-900" /> Acme
              </div>
              {["Home", "Projects", "Reports", "Team"].map((x, i) => (
                <div key={x} className={`mb-1 rounded-md px-2 py-1.5 ${i === 1 ? "bg-white font-bold text-gray-900 shadow-sm ring-1 ring-gray-200" : "text-gray-500"}`}>
                  {x}
                </div>
              ))}
            </aside>
            <div className="relative p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-base font-extrabold text-gray-900">Projects</div>
                  <div className="text-gray-600">No projects yet — pick a template.</div>
                </div>
                <span className="relative rounded-lg bg-gray-900 px-3 py-1.5 font-bold text-white outline-2 outline-offset-4 outline-brand-500 [outline-style:dashed]">
                  + New project
                  <span className="absolute -top-8 right-0 whitespace-nowrap rounded bg-brand-600 px-1.5 py-0.5 font-mono text-[10px] font-normal text-white">#new-project</span>
                </span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {[["📋", "Blank project", "Start from scratch"], ["🚀", "Product launch", "12 tasks"], ["🐞", "Bug tracker", "Board · 3 columns"], ["📊", "Weekly report", "Auto-filled"]].map(([e, t, d]) => (
                  <div key={t} className="h-16 rounded-lg border border-dashed border-gray-300 bg-gray-50/60 px-2.5 py-2">
                    <div className="font-bold text-gray-800">{e} {t}</div>
                    <div className="text-[11px] text-gray-600">{d}</div>
                  </div>
                ))}
              </div>

              {/* The step being written in the builder */}
              <div className="hm-step absolute right-4 top-[78px] w-[230px] rounded-xl bg-white p-3.5 text-left shadow-[0_18px_50px_-12px_rgb(20_21_43/0.4)] ring-2 ring-brand-500">
                <div className="text-[10px] font-bold uppercase tracking-wider text-brand-600">Step 2 of 4 · editing</div>
                <div className="mt-1 text-[14px] font-extrabold text-gray-900">
                  Create your first project<span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 animate-pulse bg-brand-600" />
                </div>
                <p className="mt-1 leading-relaxed text-gray-600">
                  Click <b>New project</b>. We&apos;ll wait.
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {["Wait for click", "Bottom", "Brand theme"].map((c, i) => (
                    <span key={c} className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${i === 0 ? "bg-brand-100 text-brand-800" : "bg-gray-100 text-gray-600"}`}>
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Status pill */}
      <div className="hm-pill absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full bg-white px-4 py-2 text-[13px] font-bold text-gray-900 shadow-[0_14px_34px_-12px_rgb(20_21_43/0.35)] ring-1 ring-gray-200">
        <span className="beacon !h-2.5 !w-2.5" /> Builder
        <span className="text-gray-300">|</span>
        <span className="text-gray-600">4 steps</span>
        <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] text-emerald-800">Ready to publish</span>
      </div>
    </div>
  );
}
