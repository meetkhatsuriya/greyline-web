import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import TemplatesShop from "@/components/sections/TemplatesShop";
import TemplateCover from "@/components/sections/TemplateCover";
import FinanceDashboardPreview from "@/components/sections/FinanceDashboardPreview";
import { TemplateBuyButton, TemplatePrice } from "@/components/sections/TemplateCard";
import Faq from "@/components/sections/Faq";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import SectionLabel from "@/components/ui/SectionLabel";
import JsonLd from "@/components/seo/JsonLd";
import { templateFaqs, templates } from "@/content/templates";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Notion Templates for Business, CRM, Content and AI Workflows",
  description:
    "Greyline Templates: Notion systems for personal finance, leads and CRM, website projects, content, client onboarding, agency operations, e-commerce launches and AI automation. Duplicate, customise, run your business.",
  path: "/templates",
});

const steps = [
  { n: "01", title: "Choose your template", body: "Pick the system that matches the job: leads, content, onboarding, finance or the full bundle." },
  { n: "02", title: "Check out securely", body: "Payment is handled by Lemon Squeezy, Gumroad, Payhip or Stripe. Taxes and receipts are sorted for you." },
  { n: "03", title: "Duplicate into Notion", body: "Your private duplicate link arrives by email instantly. One click copies the template into your workspace." },
  { n: "04", title: "Follow the setup guide", body: "A short guide walks you through customising it for your business. Free plan friendly, no paid Notion needed." },
];

export default function TemplatesPage() {
  const bundle = templates.find((t) => t.slug === "greyline-templates-bundle")!;
  const finance = templates.find((t) => t.slug === "personal-finance-management-system")!;
  const customHref = `/contact?${new URLSearchParams({
    intent: "project",
    service: "Notion Templates",
    details: "I would like a custom Notion template / template setup for my business.",
  }).toString()}#enquiry`;

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Greyline Templates: Notion templates for business",
            url: `${site.url}/templates`,
            isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
            about: "Notion templates for CRM, content, agency operations, e-commerce, finance and AI automation",
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: site.url },
              { "@type": "ListItem", position: 2, name: "Templates", item: `${site.url}/templates` },
            ],
          },
        ]}
      />

      <PageHero
        lines={["Systems, not", "spreadsheets."]}
        intro="Notion templates built from the systems we set up for clients: personal finance, leads, projects, content, onboarding and AI workflows. Duplicate one into your workspace and run the business from it."
      />


      {/* Flagship: Personal Finance Management System */}
      <section className="grain overflow-hidden border-b border-line bg-bone" aria-label="Flagship template: Personal Finance Management System">
        <div className="container-x relative z-[2] grid items-center gap-12 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel index="01">Flagship template</SectionLabel>
            <Reveal as="h2" className="font-display mt-8 text-[clamp(2.05rem,1.5rem+3vw,4.4rem)] leading-[1.08]">
              Personal Finance
              <br />
              <span className="italic text-ash">Management System.</span>
            </Reveal>
            <Reveal as="p" className="mono-note mt-8 max-w-[520px]">
              {finance.tagline} Dashboard KPI cards, income versus expenses and category charts,
              budgets, goals, debts, recurring payments and monthly reports, connected to one
              transaction ledger. AED reporting with USD, INR and GBP kept original.
            </Reveal>
            <Reveal className="mt-8">
              <TemplatePrice template={finance} />
            </Reveal>
            <Reveal className="mt-8 flex flex-wrap gap-3">
              <TemplateBuyButton template={finance} />
              <Button href={`/templates/${finance.slug}`} variant="outline">See the dashboard</Button>
            </Reveal>
            <p className="mono-note mt-5 max-w-md">
              In final build and testing. Preview shows example demo data. Join the waitlist for the launch link.
            </p>
          </div>
          <Reveal delay={0.08} className="lg:col-span-7">
            <Link href={`/templates/${finance.slug}`} data-cursor="view" className="group block" aria-label="Personal Finance Management System: view template">
              <FinanceDashboardPreview compact />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper pb-24 pt-20 md:pb-32 md:pt-28" aria-label="Template shop">
        <div className="container-x">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <SectionLabel index="02">The shop</SectionLabel>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-stone">
              Launching soon · Join the waitlist for first access
            </p>
          </div>
          <TemplatesShop items={templates} />
        </div>
      </section>

      {/* Bundle highlight */}
      <section className="grain overflow-hidden border-y border-line bg-bone" aria-label="The Greyline Bundle">
        <div className="container-x relative z-[2] grid items-center gap-12 py-20 md:py-28 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <Link href={`/templates/${bundle.slug}`} data-cursor="view" className="group block" aria-label={`${bundle.name}: view bundle`}>
              <TemplateCover motif={bundle.motif} name={bundle.name} large />
            </Link>
          </Reveal>
          <div className="lg:col-span-6">
            <SectionLabel index="03">Best value</SectionLabel>
            <Reveal as="h2" className="font-display mt-8 text-[clamp(2.4rem,1.5rem+3vw,4.4rem)] leading-[1.08]">
              Every system.
              <br />
              <span className="italic text-ash">One bundle.</span>
            </Reveal>
            <Reveal as="p" className="mono-note mt-8 max-w-[520px]">
              {bundle.description}
            </Reveal>
            <Reveal className="mt-8">
              <TemplatePrice template={bundle} />
            </Reveal>
            <Reveal className="mt-8 flex flex-wrap gap-3">
              <TemplateBuyButton template={bundle} />
              <Button href={`/templates/${bundle.slug}`} variant="outline">What&rsquo;s inside</Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-paper py-24 md:py-32" aria-label="How buying a template works">
        <div className="container-x">
          <SectionLabel index="04">How it works</SectionLabel>
          <Reveal as="h2" className="font-display mt-8 max-w-[900px] text-[clamp(2.4rem,1.5rem+3vw,4.4rem)] leading-[1.1]">
            Bought in a minute.
            <br />
            <span className="italic text-ash">Running the same day.</span>
          </Reveal>
          <ol className="mt-16 grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 0.06} className="bg-paper p-8">
                <p className="font-mono text-xs text-stone">{s.n}</p>
                <h3 className="font-display mt-6 text-2xl leading-snug">{s.title}</h3>
                <p className="mono-note mt-4">{s.body}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal as="p" className="mono-note mt-10 max-w-2xl">
            Templates are launching soon. Join the waitlist on any template and we will send the launch link first, with launch pricing held for waitlist members.
          </Reveal>
        </div>
      </section>

      {/* FAQ + custom */}
      <section className="bg-paper pb-24 md:pb-32" aria-label="Template questions">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel index="05">Questions</SectionLabel>
            <Reveal as="h2" className="font-display mt-8 text-[clamp(2.2rem,1.5rem+2.6vw,3.8rem)] leading-[1.1]">
              Licence, delivery
              <br />
              <span className="italic text-ash">and refunds.</span>
            </Reveal>
            <Reveal as="p" className="mono-note mt-8 max-w-[440px]">
              Licence and refund wording below is the draft for launch, to be confirmed by Greyline Web before the first sale. Want a template built or set up for you instead?
            </Reveal>
            <Reveal className="mt-8">
              <Button href={customHref} variant="outline">Ask for a custom template</Button>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Faq items={templateFaqs} />
          </div>
        </div>
      </section>
    </>
  );
}
