import { PricingTable } from "@/components/pricing";
import { Breadcrumbs, ClosingCta, Faq, JsonLd, SectionTitle } from "@/components/ui";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Pricing — Free Plan, Growth and Self-Hosted",
  description: "Simple pricing for product tours, onboarding checklists and in-app surveys. Start free, upgrade when it pays off, or self-host on your own servers.",
  path: "/pricing/",
});

const pricingFaq = [
  { q: "What counts as a monthly active user?", a: "A user identified by your app who loaded at least one page with the snippet in a calendar month. Anonymous visitors only count if you turn on guides for anonymous visitors." },
  { q: "Is there a free trial of Growth?", a: "Yes — 14 days with every Growth feature, no credit card required. You drop back to the Free plan if you don't upgrade." },
  { q: "Can I change plans later?", a: "Any time. Upgrades apply immediately; downgrades apply at the end of the billing period." },
  { q: "Do you offer discounts for startups and non-profits?", a: "Yes. Write to us with a few words about your company." },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing/" }])} />
      <JsonLd data={faqLd(pricingFaq)} />
      <section className="grid-bg px-5 pb-20 pt-12">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Pricing" }]} />
          <div className="mt-10">
            <SectionTitle as="h1" title="Free while you start." accent="Fair when you grow." intro="Every plan includes the visual builder and unlimited teammates." />
          </div>
          <h2 className="sr-only">Plans</h2>
          <PricingTable />
        </div>
      </section>
      <section className="px-5 py-16">
        <SectionTitle title="Pricing" accent="questions." />
        <Faq items={pricingFaq} />
      </section>
      <ClosingCta />
    </>
  );
}
