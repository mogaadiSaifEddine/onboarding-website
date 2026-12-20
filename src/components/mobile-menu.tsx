"use client";

import { useEffect, useRef, useState } from "react";

// Phone/tablet menu: closes on link tap, Escape, or a tap outside, and returns
// focus to the button so keyboard users don't lose their place.
export function MobileMenu({ items }: { items: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div ref={root} className="relative lg:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
        className="flex h-11 w-11 items-center justify-center rounded-xl ring-1 ring-gray-300 hover:bg-white"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      <ul
        id="mobile-menu"
        hidden={!open}
        className="absolute right-0 top-14 w-64 rounded-2xl bg-white p-2 text-[16px] font-semibold shadow-[var(--shadow-window)] ring-1 ring-gray-200"
      >
        {items.map((n) => (
          <li key={n.label}>
            <a href={n.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center rounded-xl px-4 text-gray-800 hover:bg-gray-50 active:bg-gray-100">
              {n.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
