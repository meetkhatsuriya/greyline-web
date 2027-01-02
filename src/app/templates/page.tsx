import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import TemplatesShop from "@/components/sections/TemplatesShop";
import TemplateCover from "@/components/sections/TemplateCover";
import FinanceDashboardPreview from "@/components/sections/FinanceDashboardPreview";
import LeadCrmDashboardPreview from "@/components/sections/LeadCrmDashboardPreview";
import { TemplateBadges, TemplateBuyButton, TemplatePrice } from "@/components/sections/TemplateCard";
import Faq from "@/components/sections/Faq";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import SectionLabel from "@/components/ui/SectionLabel";
import JsonLd from "@/components/seo/JsonLd";
import { statusLabel, templateFaqs, templates } from "@/content/templates";
import { TemplateCurrencySwitcher, TemplateMoney } from "@/components/ui/Price";
import { chooseGuide, everyTemplateIncludes, templateDetails, templateRequirements, type TemplateStat } from "@/content/templateDetails";
import { TemplateTrustStrip } from "@/components/sections/TemplateInfoSections";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Notion Templates for Business, CRM, Content and AI Workflows",
  description:
    "Greyline Templates: all ten Notion systems built and in visual QA, from Personal Finance and Lead CRM to agency operations, onboarding, website projects, content, e-commerce, AI workflows, Starter Kit and Bundle. Waitlist open, nothing sold before QA passes.",
  path: "/templates",
});

const steps = [
  { n: "01", title: "Join the waitlist", body: "Pick the system you need and join its waitlist. Nothing is sold before its Notion build passes visual QA." },
  { n: "02", title: "All ten built", body: "Personal Finance, Lead CRM, Agency Operations, Client Onboarding, Website Project Planner, Content Calendar, E-commerce Launch Planner, AI Workflow Library, Starter Kit and Bundle are built in Notion and in visual QA." },
  { n: "03", title: "Get the launch link", body: "When a template goes live, waitlist members get the checkout link first. Launch price, licence, refund and support details will be confirmed before sale." },
  { n: "04", title: "Duplicate and set up", body: "After checkout, your private duplicate link and setup guide arrive by email. Duplicate into Notion and follow the guide." },
];

function StatCell({ stat, extraDetail }: { stat: TemplateStat; extraDetail?: string }) {
  const detail = [stat.detail, extraDetail].filter(Boolean).join(" · ");
  return (
    <td className="px-5 py-5">
      <span className="font-display text-2xl leading-none text-ink [font-variant-numeric:tabular-nums]">{stat.value}</span>
      {detail ? <span className="mt-1.5 block text-xs leading-relaxed text-stone">{detail}</span> : null}
    </td>
  );
}

export default function TemplatesPage() {
  const bundle = templates.find((t) => t.slug === "greyline-templates-bundle")!;
  const finance = templates.find((t) => t.slug === "personal-finance-management-system")!;
  const leadCrm = templates.find((t) => t.slug === "lead-crm-follow-up-system")!;
  const builtCount = templates.filter((t) => t.status !== "build-queue").length;
  const starter = templates.find((t) => t.slug === "greyline-starter-kit-free")!;
  const aiWorkflows = templates.find((t) => t.slug === "ai-automation-workflow-library")!;
  const featuredSystems = [
    { label: "Flagship", item: finance, line: "Multi-currency money dashboard with 18 chart views." },
    { label: "Start free", item: starter, line: "Leads, tasks, money, content and goals. Free at launch." },
    { label: "Most complete", item: bundle, line: "All 9 systems in one setup order, best value at launch prices." },
    { label: "New system", item: aiWorkflows, line: "8 example AI workflows with tests and human hand-off." },
  ];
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
        intro="For founders, freelancers, agencies and small teams who want money, leads, clients, projects, content, commerce and automation organised in Notion. All ten systems are built as monochrome graph dashboards and are in visual QA, with labelled demo data. Each one opens for sale only after visual QA, duplicate testing and checkout setup pass."
      />

      <TemplateTrustStrip />
      <div className="border-b border-line bg-paper">
        <div className="container-x flex flex-wrap items-center justify-between gap-3 py-4">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-stone">
            Demo figures shown in USD · Prices set in USD
          </p>
          <TemplateCurrencySwitcher />
        </div>
      </div>

      {/* Featured systems: honest highlights, no invented sales claims */}
      <section className="border-b border-line bg-paper py-14 md:py-16" aria-label="Featured template systems">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionLabel index="00">Featured systems</SectionLabel>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-stone">
              Built in Notion · Demo inside · Waitlist open
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {featuredSystems.map(({ label, item, line }) => (
              <li key={item.slug}>
                <Link
                  href={`/templates/${item.slug}`}
                  className="group flex h-full flex-col gap-4 rounded-[1.1rem] border border-black/10 bg-white p-6 text-black shadow-[0_24px_50px_-38px_rgba(0,0,0,0.9)] transition-[translate,box-shadow] duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:shadow-[0_34px_64px_-38px_rgba(0,0,0,0.95)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-black px-3 py-1.5 font-mono text-[0.62rem] font-medium uppercase tracking-[0.12em] text-white">{label}</span>
                    <span aria-hidden className="text-lg leading-none text-[#555555] transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">&rarr;</span>
                  </span>
                  <span className="font-display text-2xl leading-tight">{item.name}</span>
                  <span className="flex-1 text-sm leading-relaxed text-[#555555]">{line}</span>
                  <span className="flex flex-wrap items-baseline gap-x-3 border-t border-black/10 pt-4">
                    <TemplateMoney usd={item.price} className="font-display text-2xl leading-none" />
                    <span className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[#777777]">
                      {item.price === 0 ? "Free at launch" : "Launch price · to confirm"}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mono-note mt-6 max-w-2xl">
            Join the waitlist for launch access. Checkout opens after visual QA, duplicate testing
            and price confirmation, so every highlight above is a real attribute of the build,
            not a sales claim.
          </p>
        </div>
      </section>

      {/* Flagship: Personal Finance Management System */}
      <section className="grain overflow-hidden border-b border-line bg-bone" aria-label="Flagship template: Personal Finance Management System">
        <div className="container-x relative z-[2] grid grid-cols-1 items-center gap-12 py-20 md:py-28 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <SectionLabel index="01">Flagship template</SectionLabel>
            <TemplateBadges template={finance} limit={4} className="mt-6" />
            <Reveal as="h2" className="font-display mt-8 text-[clamp(2.05rem,1.5rem+3vw,4.4rem)] leading-[1.08]">
              Personal Finance
              <br />
              <span className="italic text-ash">Management System.</span>
            </Reveal>
            <Reveal as="p" className="mono-note mt-8 max-w-[520px]">
              {finance.tagline} Expense donut with live total, monthly cards, income versus
              expenses beside a savings trend line, budget versus actual, and income and expense
              tables side by side. Analytics adds 13 grey charts. USD reporting, with AED, EUR, GBP and INR
              kept in their original currency.
            </Reveal>
            <Reveal className="mt-8">
              <TemplatePrice template={finance} />
            </Reveal>
            <Reveal className="mt-8 flex flex-wrap gap-3">
              <TemplateBuyButton template={finance} />
              <Button href={`/templates/${finance.slug}`} variant="outline">See the dashboard</Button>
            </Reveal>
            <p className="mono-note mt-5 max-w-md">
              Built in Notion (monochrome graph dashboard, 22 dashboard views and 18 chart views) and now in visual QA. Preview is rebuilt from the actual Notion build structure with labelled demo data, not a screenshot. Checkout stays closed and the launch price is still to confirm.
            </p>
          </div>
          <Reveal delay={0.08} className="min-w-0 lg:col-span-7">
            <Link href={`/templates/${finance.slug}`} className="group block" aria-label="Personal Finance Management System: view template">
              <FinanceDashboardPreview compact />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Build 02: Lead CRM and Follow-Up System */}
      <section className="overflow-hidden border-b border-line bg-paper" aria-label="Lead CRM and Follow-Up System template">
        <div className="container-x grid grid-cols-1 items-center gap-12 py-20 md:py-28 lg:grid-cols-12">
          <Reveal delay={0.08} className="order-2 min-w-0 lg:order-1 lg:col-span-7">
            <Link href={`/templates/${leadCrm.slug}`} className="group block" aria-label="Lead CRM and Follow-Up System: view template">
              <LeadCrmDashboardPreview compact />
            </Link>
          </Reveal>
          <div className="order-1 min-w-0 lg:order-2 lg:col-span-5">
            <SectionLabel index="02">Build 02 · Built in Notion · Visual QA</SectionLabel>
            <TemplateBadges template={leadCrm} limit={4} className="mt-6" />
            <Reveal as="h2" className="font-display mt-8 text-[clamp(2.05rem,1.5rem+3vw,4.4rem)] leading-[1.08]">
              Lead CRM &amp;
              <br />
              <span className="italic text-ash">Follow-Up System.</span>
            </Reveal>
            <Reveal as="p" className="mono-note mt-8 max-w-[520px]">
              {leadCrm.tagline} Five column navigation hub, grouped Quick Add, monthly pipeline
              and leads charts side by side, source donut, stage chart, pipeline board and a
              Reports page. 28 views across dashboard and Reports, with 16 grey charts.
            </Reveal>
            <Reveal className="mt-8">
              <TemplatePrice template={leadCrm} />
            </Reveal>
            <Reveal className="mt-8 flex flex-wrap gap-3">
              <TemplateBuyButton template={leadCrm} />
              <Button href={`/templates/${leadCrm.slug}`} variant="outline">See the dashboard</Button>
            </Reveal>
            <p className="mono-note mt-5 max-w-md">
              Built in Notion and now in visual QA. Preview is rebuilt from the actual Notion build structure with labelled demo data and QA figures, not a screenshot. No checkout is open yet and the launch price is still
              to confirm, so the waitlist is the way in.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper pb-24 pt-20 md:pb-32 md:pt-28" aria-label="Template shop">
        <div className="container-x">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <SectionLabel index="03">Catalogue</SectionLabel>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-stone">
              {templates.length} systems · {builtCount} built in visual QA · Waitlist open
            </p>
          </div>
          <TemplatesShop items={templates} />
        </div>
      </section>


      {/* How to choose */}
      <section className="border-t border-line bg-paper py-20 md:py-28" aria-label="How to choose a template">
        <div className="container-x">
          <SectionLabel index="04">How to choose</SectionLabel>
          <Reveal as="h2" className="font-display mt-8 max-w-[900px] text-[clamp(2.4rem,1.5rem+3vw,4.4rem)] leading-[1.1]">
            Start with the problem,
            <br />
            <span className="italic text-ash">not the template list.</span>
          </Reveal>
          <Reveal as="p" className="mono-note mt-8 max-w-2xl">
            Pick the system that matches the work slipping today. Every product page explains who it is
            for, who it is not for, the daily, weekly and monthly workflow, databases, formulas, demo
            data and honest limits before you join the waitlist.
          </Reveal>
          <ul className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-5">
            {chooseGuide.map(([need, slug, body], i) => {
              const item = templates.find((x) => x.slug === slug)!;
              return (
                <Reveal as="li" key={slug} delay={(i % 5) * 0.04} className="bg-paper p-7">
                  <p className="font-mono text-xs text-stone">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="font-display mt-5 text-2xl leading-snug">{need}</h3>
                  <p className="mono-note mt-4">{body}</p>
                  <Link href={`/templates/${slug}`} className="mt-6 inline-flex min-h-11 items-center font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink underline decoration-white/30 underline-offset-[6px] transition-colors hover:decoration-white">
                    {item.name}
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Comparison */}
      <section className="border-y border-line bg-bone py-20 md:py-28" aria-label="Compare all templates">
        <div className="container-x">
          <SectionLabel index="05">Compare all ten</SectionLabel>
          <Reveal as="h2" className="font-display mt-8 max-w-[900px] text-[clamp(2.4rem,1.5rem+3vw,4.4rem)] leading-[1.1]">
            The full system,
            <br />
            <span className="italic text-ash">side by side.</span>
          </Reveal>
          <Reveal as="p" className="mono-note mt-8 max-w-2xl">
            Database, page, view and chart counts are verified from each Notion build blueprint.
            Prices are launch prices to confirm. Status is honest: built in Notion, in visual QA,
            checkout not open yet.
          </Reveal>
          <Reveal className="mt-12 overflow-x-auto border border-line bg-paper">
            <table className="w-full min-w-[1080px] table-fixed text-left text-sm">
              <colgroup>
                <col className="w-[16%]" /><col className="w-[18%]" /><col className="w-[10%]" />
                <col className="w-[9%]" /><col className="w-[10%]" /><col className="w-[19%]" />
                <col className="w-[8%]" /><col className="w-[10%]" />
              </colgroup>
              <caption className="sr-only">Comparison of all ten Greyline Notion templates</caption>
              <thead>
                <tr className="border-b border-line bg-bone font-mono text-[0.65rem] uppercase tracking-[0.12em] text-stone">
                  <th scope="col" className="px-5 py-4 font-medium">Template</th>
                  <th scope="col" className="px-5 py-4 font-medium">Best for</th>
                  <th scope="col" className="px-5 py-4 font-medium">Databases</th>
                  <th scope="col" className="px-5 py-4 font-medium">Views</th>
                  <th scope="col" className="px-5 py-4 font-medium">Charts</th>
                  <th scope="col" className="px-5 py-4 font-medium">Key outcome</th>
                  <th scope="col" className="px-5 py-4 font-medium">Price</th>
                  <th scope="col" className="px-5 py-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {templates.map((item) => {
                  const d = templateDetails[item.slug];
                  return (
                    <tr key={item.slug} className="border-b border-line align-top last:border-b-0">
                      <th scope="row" className="px-5 py-5 font-medium text-ink">
                        <Link href={`/templates/${item.slug}`} className="link-underline">{item.name}</Link>
                        <span className="mt-2 block font-mono text-[0.65rem] font-normal uppercase tracking-[0.12em] text-stone">
                          Build {String(item.buildOrder).padStart(2, "0")} · {item.category}
                        </span>
                        <TemplateBadges template={item} limit={1} className="mt-3" />
                      </th>
                      <td className="px-5 py-5 leading-relaxed text-ash">{d.bestFor}</td>
                      <StatCell stat={d.stats.databases} extraDetail={d.stats.systems ? `${d.stats.systems.value} systems included` : undefined} />
                      <StatCell stat={d.stats.views} />
                      <StatCell stat={d.stats.charts} />
                      <td className="px-5 py-5 leading-relaxed text-ash">{d.outcome}</td>
                      <td className="whitespace-nowrap px-5 py-5 text-ash">
                        <TemplateMoney usd={item.price} className="font-mono text-ink" />
                        <span className="mt-1 block text-xs text-stone">{item.price === 0 ? "Free at launch" : "Price to confirm"}</span>
                      </td>
                      <td className="px-5 py-5 leading-relaxed text-ash">{statusLabel(item)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Reveal>
          <p className="mt-4 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-stone">
            Scroll sideways on small screens · Counts verified from build blueprints
          </p>
        </div>
      </section>

      {/* Standard and requirements */}
      <section className="bg-paper py-20 md:py-28" aria-label="What every template includes">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <SectionLabel index="06">The Greyline standard</SectionLabel>
            <Reveal as="h2" className="font-display mt-8 text-[clamp(2.4rem,1.5rem+3vw,4.4rem)] leading-[1.1]">
              Every template,
              <br />
              <span className="italic text-ash">built as a product.</span>
            </Reveal>
            <ul className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2">
              {everyTemplateIncludes.map(([title, body], i) => (
                <Reveal as="li" key={title} delay={(i % 2) * 0.05} className="bg-paper p-7">
                  <p className="font-mono text-xs text-stone">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="font-display mt-5 text-2xl leading-snug">{title}</h3>
                  <p className="mono-note mt-4">{body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="min-w-0 lg:col-span-5">
            <div className="border border-line bg-bone/50 p-8">
              <p className="eyebrow text-stone">Requirements and honest limits</p>
              <ul className="mt-6 space-y-4">
                {templateRequirements.map((item) => (
                  <li key={item} className="mono-note flex gap-3">
                    <span aria-hidden className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-ash" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 border border-line p-8">
              <p className="eyebrow text-stone">How to read the previews</p>
              <p className="mono-note mt-4">
                Previews are rebuilt from the actual Notion build structure with labelled demo data, not screenshots and not client
                results. They show the dashboard structure, charts and decisions each system supports.
                Final visual QA happens in Notion before checkout opens.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bundle highlight */}
      <section className="grain overflow-hidden border-y border-line bg-bone" aria-label="The Greyline Bundle">
        <div className="container-x relative z-[2] grid items-center gap-12 py-20 md:py-28 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <Link href={`/templates/${bundle.slug}`} className="group block" aria-label={`${bundle.name}: view bundle`}>
              <TemplateCover motif={bundle.motif} name={bundle.name} large />
            </Link>
          </Reveal>
          <div className="lg:col-span-6">
            <SectionLabel index="07">Bundle · Built in Notion · Visual QA</SectionLabel>
            <TemplateBadges template={bundle} limit={4} className="mt-6" />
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
          <SectionLabel index="08">How it works</SectionLabel>
          <Reveal as="h2" className="font-display mt-8 max-w-[900px] text-[clamp(2.4rem,1.5rem+3vw,4.4rem)] leading-[1.1]">
            Built properly.
            <br />
            <span className="italic text-ash">Opened after QA.</span>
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
            All ten templates are built in Notion and in visual QA. Previews are rebuilt from the actual Notion build structure with labelled demo data, not screenshots. Checkout stays closed until visual QA, duplicate testing, price, licence, refund and support details are confirmed, so the waitlist is the honest way in until then.
          </Reveal>
        </div>
      </section>

      {/* FAQ + custom */}
      <section className="bg-paper pb-24 md:pb-32" aria-label="Template questions">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel index="09">Questions</SectionLabel>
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
