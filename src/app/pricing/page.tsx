import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import WebsitePackages from "@/components/sections/WebsitePackages";
import PricingTiers from "@/components/sections/PricingTiers";
import Faq from "@/components/sections/Faq";
import LineReveal from "@/components/motion/LineReveal";
import Reveal from "@/components/motion/Reveal";
import JsonLd from "@/components/seo/JsonLd";
import { everyProject, pricingFaqs, websiteAddOns } from "@/content/pricing";
import { CurrencySwitcher } from "@/components/ui/Price";
import CostCalculator from "@/components/sections/CostCalculator";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Pricing: Website Packages and Growth Retainers",
  description: "Landing pages at one fixed price, plus business websites and Shopify stores quoted to your requirements within 24 hours. Optional monthly growth retainers.",
  path: "/pricing",
});

const faqKeep = [
  "How fast can you build my website?",
  "How do you price business websites and Shopify stores?",
  "What do you need from me?",
  "Can I pay in my own currency?",
  "Do you guarantee leads or revenue?",
  "Is advertising spend included?",
  "Do you take one-off projects?",
];

export default function PricingPage() {
  const faqs = pricingFaqs.filter((f) => faqKeep.includes(f.q));
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <PageHero lines={["Pricing"]} intro="Your price is agreed in writing before we start. No hourly billing, no surprises." />

      <section className="bg-paper pb-28 md:pb-36">
        <div className="container-x">
          <p className="eyebrow text-ink">Websites</p>
          <LineReveal className="font-display mt-4 mb-6 text-display-md leading-[1.02]" lines={["One-off projects.", <span key="w" className="italic text-mute">Delivered fast.</span>]} />
          <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <p className="max-w-xl text-ash">Landing pages have one fixed price. Business websites and Shopify stores depend on what you need, so we send a written quote within 24 hours. Either way, the price and launch date are agreed before any work starts.</p>
            <CurrencySwitcher />
          </Reveal>
          <WebsitePackages />

          {/* what every project includes */}
          <Reveal className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-[20px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {everyProject.map((e, i) => (
              <div key={e.title} className="bg-paper p-7">
                <p className="font-mono text-[0.68rem] text-stone [font-variant-numeric:tabular-nums]">{String(i + 1).padStart(2, "0")}</p>
                <p className="font-display mt-4 text-xl">{e.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ash">{e.body}</p>
              </div>
            ))}
          </Reveal>

          {/* add-ons */}
          <Reveal className="mt-10 flex flex-col gap-5 md:flex-row md:items-center">
            <p className="shrink-0 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-stone md:w-40">Optional add-ons</p>
            <ul className="flex flex-wrap gap-2">
              {websiteAddOns.map((a) => (
                <li key={a} className="rounded-full border border-white/15 px-4 py-2 text-sm text-ash">{a}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-28 md:py-36" aria-label="Website scope calculator">
        <div className="container-x">
          <p className="eyebrow text-ink">Scope calculator</p>
          <LineReveal className="font-display mt-4 mb-6 text-display-md leading-[1.02]" lines={["What will yours", <span key="c" className="italic text-mute">look like?</span>]} />
          <Reveal className="mb-14 max-w-xl text-ash">Answer four questions. You get the scope, timeline and pricing route from our published prices, then send it straight into an enquiry.</Reveal>
          <Reveal><CostCalculator /></Reveal>
        </div>
      </section>

      <section id="retainers" className="scroll-mt-24 border-t border-line bg-paper py-28 md:py-36">
        <div className="container-x">
          <p className="eyebrow text-ink">After launch</p>
          <LineReveal className="font-display mt-4 mb-6 text-display-md leading-[1.02]" lines={["Monthly growth,", <span key="g" className="italic text-mute">when you&rsquo;re ready.</span>]} />
          <Reveal className="mb-14 max-w-xl text-ash">Optional retainers for ads, SEO, leads and automation. Ad budgets are paid separately to the platforms, and nothing is locked in beyond the first three months.</Reveal>
          <div data-hide-cta>
            <PricingTiers />
          </div>
          <p className="mt-8 text-sm text-stone">
            Need something specific? <Link href="/contact?intent=project#enquiry" className="inline-flex min-h-11 items-center underline underline-offset-4">Ask for a custom proposal</Link>.
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-28 md:py-36">
        <div data-hide-cta className="mx-auto max-w-[820px] px-6">
          <p className="eyebrow mb-8 text-ink">Questions</p>
          <Faq items={faqs} />
        </div>
      </section>
    </>
  );
}
