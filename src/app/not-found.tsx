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
    </section>
  );
}
