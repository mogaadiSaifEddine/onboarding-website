import { PricingTable } from "@/components/pricing";
import { GettingStarted, Headline } from "@/components/blocks";
import { Breadcrumbs, ClosingCta, Faq, JsonLd } from "@/components/ui";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";
import { CURRENCY, SITE_NAME, SITE_URL, plans } from "@/lib/site";

export const metadata = pageMeta({
  title: "Pricing: Free Plan, Growth and Self-Hosted",
  description: "Simple pricing for product tours, onboarding checklists and in-app surveys. Start free, upgrade when it works, or self-host on your own servers.",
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
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: SITE_NAME,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          url: SITE_URL,
          image: `${SITE_URL}/og/pricing.png`,
          offers: plans
            .filter((p) => typeof p.monthly === "number")
            .map((p) => ({
              "@type": "Offer",
              name: p.name,
              description: p.blurb,
              price: String(p.monthly),
              priceCurrency: CURRENCY === "€" ? "EUR" : "USD",
              url: `${SITE_URL}/pricing/`,
              ...(p.monthly ? { priceSpecification: { "@type": "UnitPriceSpecification", price: String(p.monthly), priceCurrency: CURRENCY === "€" ? "EUR" : "USD", unitCode: "MON" } } : {}),
            })),
        }}
      />
      <section className="bg-gradient-to-b from-[#f3f0ff] to-[#fbfbfd] px-5 pb-20 pt-8 sm:pb-28">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Pricing" }]} />
          <div className="mt-8 sm:mt-12">
            <PricingTable
              plansHeading="Plans"
              heading={
                <Headline
                  as="h1"
                  eyebrow="Pricing"
                  title="Free while you start."
                  accent="Fair when you grow."
                  intro="Every plan includes the visual builder and unlimited teammates."
                  className="max-w-2xl"
                />
              }
            />
          </div>
          <h2 className="sr-only">How to get started</h2>
          <GettingStarted />
        </div>
      </section>
      <section className="bg-white px-5 py-20 sm:py-28">
        <h2 className="text-center text-[2.1rem] font-extrabold text-gray-900 sm:text-[3rem]">
          Pricing <span className="accent">questions.</span>
        </h2>
        <Faq items={pricingFaq} />
      </section>
      <ClosingCta />
    </>
  );
}
