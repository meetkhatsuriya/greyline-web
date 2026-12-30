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
  { n: "01", title: "Join the waitlist", body: "Pick the system you need and join its waitlist. Nothing is sold before its Notion build passes visual QA." },
  { n: "02", title: "We build in order", body: "Personal Finance is built and in visual QA first. Then Lead CRM, Agency Operations, Client Onboarding and the rest of the queue, one by one." },
  { n: "03", title: "Get the launch link", body: "When a template goes live, waitlist members get the checkout link first, with launch pricing held for them." },
  { n: "04", title: "Duplicate and set up", body: "After checkout, your private duplicate link and setup guide arrive by email. Duplicate into Notion and follow the guide." },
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
        intro="Notion systems being built in public order: Personal Finance first, then leads, agency operations, onboarding, projects, content, e-commerce and AI workflows. Each one opens only after its Notion build passes visual QA."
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
              Built in Notion (V3, monochrome) and now in visual QA and final polish. Preview shows example demo data, clearly labelled. We will open checkout only when the build is ready to use every day.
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
            <SectionLabel index="02">Build queue</SectionLabel>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-stone">
              10 systems · Built in this order · Waitlist open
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
            <SectionLabel index="03">Bundle · Last in queue</SectionLabel>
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
            Built properly.
            <br />
            <span className="italic text-ash">Opened one by one.</span>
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
            Why are the other templates still previews? They are the planned build queue, not finished products. We build, test and screenshot each Notion system before opening checkout, so the waitlist is the honest way in until then.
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
