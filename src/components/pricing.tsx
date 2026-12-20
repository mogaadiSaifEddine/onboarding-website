"use client";

import { useState, type ReactNode } from "react";
import { CURRENCY, plans } from "@/lib/site";
import { Check } from "./ui";

export function PricingTable({ heading, plansHeading }: { heading?: ReactNode; plansHeading?: string }) {
  const [yearly, setYearly] = useState(true);
  return (
    <div>
      <div className={heading ? "flex flex-wrap items-end justify-between gap-6" : "mt-10 flex justify-center"}>
        {heading}
        <div role="group" aria-label="Billing period" className="inline-flex rounded-full bg-white p-1 text-[14px] font-bold ring-1 ring-gray-200">
          {[
            ["Monthly", false],
            ["Yearly", true],
          ].map(([label, val]) => (
            <button
              key={label as string}
              type="button"
              aria-pressed={yearly === val}
              onClick={() => setYearly(val as boolean)}
              className={`min-h-11 rounded-full px-5 py-2 transition-colors ${yearly === val ? "bg-gray-900 text-white" : "text-gray-600 hover:text-gray-900"}`}
            >
              {label as string}
              {val && <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] text-emerald-700">−20%</span>}
            </button>
          ))}
        </div>
      </div>
      {plansHeading && <h2 className="sr-only">{plansHeading}</h2>}
      <div className="mt-10 grid gap-6 pt-3 lg:grid-cols-3">
        {plans.map((p) => {
          const price = yearly ? p.yearlyPerMonth : p.monthly;
          return (
            <div
              key={p.id}
              className={`relative flex flex-col rounded-3xl p-8 ${p.highlight ? "bg-gray-950 text-white shadow-[0_30px_70px_-20px_rgb(82_54_224/0.55)] ring-2 ring-brand-500" : "card"}`}
            >
              {p.badge && (
                <span className={`absolute -top-3 left-8 rounded-full px-3 py-1 text-[12px] font-bold ${p.highlight ? "bg-brand-600 text-white" : "bg-note text-gray-900"}`}>{p.badge}</span>
              )}
              <h3 className="text-xl font-extrabold">{p.name}</h3>
              <p className={`mt-2 text-[14px] ${p.highlight ? "text-gray-300" : "text-gray-600"}`}>{p.blurb}</p>
              <div className="mt-6 flex items-baseline gap-1">
                {price === null ? (
                  <span className="text-4xl font-extrabold">Custom</span>
                ) : (
                  <>
                    <span className="text-5xl font-extrabold">
                      {CURRENCY}
                      {price}
                    </span>
                    <span className={p.highlight ? "text-gray-400" : "text-gray-500"}>/ month</span>
                  </>
                )}
              </div>
              <p className={`mt-1 h-5 text-[13px] ${p.highlight ? "text-gray-400" : "text-gray-500"}`}>
                {price ? (yearly ? `Billed yearly (${CURRENCY}${price * 12})` : "Billed monthly") : price === 0 ? "Free forever" : "Annual contract"}
              </p>
              <a href={p.cta.href} className={`btn mt-6 w-full ${p.highlight ? "btn-primary" : "btn-ghost"}`}>
                {p.cta.label}
              </a>
              <ul className="mt-8 space-y-3 text-[14px]">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check />
                    <span className={p.highlight ? "text-gray-200" : "text-gray-700"}>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
