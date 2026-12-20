import Link from "next/link";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="grid-bg px-5 py-32 text-center">
      <p className="font-mono text-sm font-bold text-brand-600">404</p>
      <h1 className="mt-3 text-4xl font-extrabold text-gray-900">
        This step points at nothing. <span className="accent">Let&apos;s go back.</span>
      </h1>
      <Link href="/" className="btn btn-primary mt-8">
        Back to the homepage
      </Link>
      <nav aria-label="Popular pages" className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-3">
        {[
          ["All features", "/features/"],
          ["Product tours", "/features/product-tours/"],
          ["Session replay", "/features/session-replay/"],
          ["Pricing", "/pricing/"],
          ["Alternatives", "/compare/"],
        ].map(([label, href]) => (
          <Link key={href} href={href} className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-[15px] font-bold text-gray-800 ring-1 ring-gray-200 hover:text-brand-700 hover:ring-brand-300">
            {label}
          </Link>
        ))}
      </nav>
    </section>
  );
}
