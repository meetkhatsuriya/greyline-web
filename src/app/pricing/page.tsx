import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import WebsitePackages from "@/components/sections/WebsitePackages";
import Faq from "@/components/sections/Faq";
import LineReveal from "@/components/motion/LineReveal";
import Reveal from "@/components/motion/Reveal";
import JsonLd from "@/components/seo/JsonLd";
import { packages, pricingFaqs, websiteAddOns } from "@/content/pricing";
import { CurrencySwitcher, PriceRange } from "@/components/ui/Price";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Pricing: Website Packages and Growth Retainers",
  description: "Fixed-price website packages (landing pages, business websites and Shopify stores) delivered in about a week, plus optional monthly growth retainers.",
  path: "/pricing",
});

const faqKeep = [
  "How fast can you build my website?",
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
      <PageHero lines={["Pricing"]} intro="One fixed price, agreed before we start. No hourly billing, no surprises." />

      <section className="bg-paper pb-28 md:pb-36">
        <div className="container-x">
          <p className="eyebrow text-ink">Websites</p>
          <LineReveal className="font-display mt-4 mb-6 text-display-md leading-[1.02]" lines={["One-off projects.", <span key="w" className="italic text-mute">Delivered fast.</span>]} />
          <Reveal className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <p className="max-w-xl text-sm text-stone">Add-ons: {websiteAddOns.join(" · ")}.</p>
            <CurrencySwitcher />
          </Reveal>
          <WebsitePackages />
        </div>
      </section>

      <section id="retainers" className="scroll-mt-24 border-t border-line bg-paper py-28 md:py-36">
        <div className="container-x">
          <p className="eyebrow text-ink">After launch</p>
          <LineReveal className="font-display mt-4 mb-6 text-display-md leading-[1.02]" lines={["Monthly growth,", <span key="g" className="italic text-mute">when you&rsquo;re ready.</span>]} />
          <Reveal className="mb-14 max-w-xl text-ash">Optional retainers for ads, SEO, leads and automation. Ad budgets are paid separately to the platforms, and nothing is locked in beyond the first three months.</Reveal>
          <ul className="border-t border-line">
            {packages.map((p) => (
              <Reveal as="li" key={p.slug} className="grid items-baseline gap-3 border-b border-line py-8 md:grid-cols-12">
                <span className="font-display text-3xl md:col-span-4">{p.name}</span>
                <span className="text-ash md:col-span-5">{p.forWho}</span>
                <span className="md:col-span-3 md:text-right">
                  <PriceRange usd={p.usd} plus={p.plus} className="font-display text-2xl" />
                  <span className="block text-xs text-stone">per month</span>
                </span>
              </Reveal>
            ))}
          </ul>
          <p className="mt-8 text-sm text-stone">
            Need something specific? <Link href="/contact?intent=project#enquiry" className="underline underline-offset-4">Ask for a custom proposal</Link>.
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-28 md:py-36">
        <div className="mx-auto max-w-[820px] px-6">
          <p className="eyebrow mb-8 text-ink">Questions</p>
          <Faq items={faqs} />
        </div>
      </section>
    </>
  );
}
