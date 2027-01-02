import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import TemplateCover from "@/components/sections/TemplateCover";
import FinanceDashboardPreview from "@/components/sections/FinanceDashboardPreview";
import LeadCrmDashboardPreview from "@/components/sections/LeadCrmDashboardPreview";
import TemplateDashboardPreview, { hasDistinctPreview } from "@/components/sections/TemplateDashboardPreview";
import PersonalFinanceSections from "@/components/sections/PersonalFinanceSections";
import TemplateInfoSections, { BundleUpgradeNote } from "@/components/sections/TemplateInfoSections";
import { templateDetails } from "@/content/templateDetails";
import TemplateCard, { TemplateBadges, TemplateBuyButton, TemplatePrice, TemplateSocialProof } from "@/components/sections/TemplateCard";
import Faq from "@/components/sections/Faq";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { TemplateCurrencySwitcher } from "@/components/ui/Price";
import SectionLabel from "@/components/ui/SectionLabel";
import JsonLd from "@/components/seo/JsonLd";
import { checkoutFor, isBuyable, statusLabel, templateFaqs, templates } from "@/content/templates";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const t = templates.find((x) => x.slug === slug);
  if (!t) return {};
  return pageMeta({
    title: `${t.name}: Notion Template`,
    description: `${t.tagline} ${t.description}`,
    path: `/templates/${t.slug}`,
  });
}

export default async function TemplatePage({ params }: Params) {
  const slug = (await params).slug;
  const idx = templates.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const t = templates[idx];
  const buyable = isBuyable(t);
  const isFinance = t.slug === "personal-finance-management-system";
  const isLeadCrm = t.slug === "lead-crm-follow-up-system";
  const isBuilt = t.status !== "build-queue";
  const detail = templateDetails[t.slug];
  const related = [...templates]
    .filter((x) => x.slug !== t.slug)
    .sort((a, b) => {
      const score = (x: typeof a) =>
        (x.category === t.category ? 0 : 2) + (x.slug === "greyline-templates-bundle" ? 1 : 0);
      return score(a) - score(b) || a.buildOrder - b.buildOrder;
    })
    .slice(0, 3);
  const baseIndex = isFinance ? 7 : 4;
  const customHref = `/contact?${new URLSearchParams({
    intent: "project",
    service: "Notion Templates",
    details: `I would like the ${t.name} Notion template set up / customised for my business.`,
  }).toString()}#enquiry`;

  /* Product schema. Offer only when the template is genuinely buyable,
     so search engines never see a price/checkout that does not exist. */
  const productLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${t.name} (Notion template)`,
    description: t.description,
    category: t.category,
    brand: { "@type": "Brand", name: "Greyline Templates" },
    url: `${site.url}/templates/${t.slug}`,
  };
  if (buyable) {
    productLd.offers = {
      "@type": "Offer",
      price: t.price,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: checkoutFor(t),
    };
  }

  return (
    <>
      <JsonLd
        data={[
          productLd,
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: site.url },
              { "@type": "ListItem", position: 2, name: "Templates", item: `${site.url}/templates` },
              { "@type": "ListItem", position: 3, name: t.name, item: `${site.url}/templates/${t.slug}` },
            ],
          },
        ]}
      />

      <section className="grain overflow-hidden bg-paper pt-36 text-ink md:pt-44">
        <div className="container-x relative z-[2]">
          <Reveal>
            <Link href="/templates" className="inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.14em] text-stone transition-colors hover:text-ink">
              ← All templates
            </Link>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 items-start gap-x-12 gap-y-10 pb-20 md:pb-28 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <p className="eyebrow text-stone">
                {t.category} · Notion template{t.flagship ? " · Flagship" : ` · Build ${String(t.buildOrder).padStart(2, "0")} of ${templates.length}`} · {statusLabel(t)}
              </p>
              <TemplateBadges template={t} limit={4} className="mt-5" />
              <Reveal>
                <h1 className="font-display mt-5 max-w-[14ch] text-display-lg leading-[1]">{t.name}</h1>
              </Reveal>
              <Reveal as="p" delay={0.08} className="mt-6 max-w-xl text-lg leading-relaxed text-ash">
                {t.tagline}
              </Reveal>
              <Reveal as="p" delay={0.12} className="mono-note mt-5 max-w-xl">
                {t.description}
              </Reveal>
              <Reveal delay={0.16} className="mt-10 border-t border-line pt-8 lg:hidden">
                <TemplatePrice template={t} />
                <TemplateCurrencySwitcher className="mt-4" />
                <ul className="mt-5 space-y-2">
                  {t.highlights.map((h) => (
                    <li key={h} className="mono-note flex gap-3">
                      <span aria-hidden className="text-ash">·</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <TemplateSocialProof template={t} className="mt-5" />
                <div className="mt-6 flex flex-wrap gap-3">
                  <TemplateBuyButton template={t} />
                  <Button href={customHref} variant="outline">Set it up for me</Button>
                </div>
                <p className="mono-note mt-5 max-w-md">
                  {buyable
                    ? "Secure checkout with our payment provider. Your Notion duplicate link and setup guide are delivered through checkout."
                    : isFinance
                      ? "Built in Notion and now in visual QA. Join the waitlist and we will send the launch link first. No checkout is open yet and the launch price is still to confirm."
                      : isLeadCrm
                        ? "Built in Notion and now in visual QA. Join the waitlist and we will send the launch link first. No checkout is open yet and the launch price is still to confirm."
                        : "Built in Notion and now in visual QA. Join the waitlist and we will send the launch link first. No checkout is open yet and the launch price is still to confirm."}
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.16} className="hidden min-w-0 rounded-[1.2rem] border border-white/10 bg-[linear-gradient(160deg,rgba(255,255,255,0.07),rgba(255,255,255,0.02))] p-7 shadow-[0_30px_70px_-40px_rgba(0,0,0,0.9)] lg:col-span-5 lg:block">
              <TemplatePrice template={t} />
              <TemplateCurrencySwitcher className="mt-4" />
              <ul className="mt-5 space-y-2 border-t border-line pt-5">
                {t.highlights.map((h) => (
                  <li key={h} className="mono-note flex gap-3">
                    <span aria-hidden className="text-ash">·</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <TemplateSocialProof template={t} className="mt-5" />
              <div className="mt-6 flex flex-wrap gap-3">
                <TemplateBuyButton template={t} />
                <Button href={customHref} variant="outline">Set it up for me</Button>
              </div>
              <p className="mono-note mt-5">
                Built in Notion and now in visual QA. Join the waitlist for launch access and we will send the launch link first. Checkout opens after visual QA. No checkout is open yet and the launch price is still to confirm.
              </p>
              <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-line pt-6 text-center">
                <div><dt className="eyebrow text-stone">Status</dt><dd className="mt-2 text-sm font-medium">Visual QA</dd></div>
                <div><dt className="eyebrow text-stone">Data</dt><dd className="mt-2 text-sm font-medium">Labelled demo</dd></div>
                <div><dt className="eyebrow text-stone">Delivery</dt><dd className="mt-2 text-sm font-medium">Duplicate link</dd></div>
              </dl>
            </Reveal>
            <Reveal delay={0.1} className="group min-w-0 lg:col-span-12 [&>div:last-of-type]:shadow-[0_40px_90px_-45px_rgba(0,0,0,0.85)]">
              <p className="eyebrow mb-4 flex items-center gap-3 text-stone">
                Template preview
                <span aria-hidden className="h-px flex-1 bg-line" />
                <span>Preview · Demo data</span>
              </p>
              {isFinance ? (
                <FinanceDashboardPreview />
              ) : isLeadCrm ? (
                <LeadCrmDashboardPreview />
              ) : hasDistinctPreview(t.slug) ? (
                <TemplateDashboardPreview slug={t.slug} />
              ) : (
                <TemplateCover motif={t.motif} name={t.name} large />
              )}
              <p className="mt-4 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-stone">
Preview rebuilt from the actual Notion build structure with demo data · Not a screenshot · Duplicate link at launch
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {isFinance && <PersonalFinanceSections />}

      <TemplateInfoSections template={t} startIndex={isFinance ? 4 : 1} />

      <section className="bg-paper py-20 md:py-28" aria-label="What is inside">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel index={String(baseIndex).padStart(2, "0")}>{isBuilt || buyable ? "What\u2019s inside" : "Planned modules"}</SectionLabel>
            <Reveal as="h2" className="font-display mt-8 text-[clamp(2.2rem,1.5rem+2.6vw,3.8rem)] leading-[1.1]">
              {isBuilt || buyable ? "Built to run," : "Planned to run,"}
              <br />
              <span className="italic text-ash">not to admire.</span>
            </Reveal>
            <div className="mt-10 border-t border-line pt-8">
              <p className="eyebrow text-stone">Who it is for</p>
              <ul className="mt-5 space-y-3">
                {t.whoFor.map((w) => (
                  <li key={w} className="mono-note flex gap-3">
                    <span aria-hidden className="text-ash">·</span>
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-8">
            <ol className="border-t border-line">
              {t.inside.map((item, i) => (
                <Reveal as="li" key={item} delay={i * 0.04} className="flex items-baseline gap-6 border-b border-line py-6">
                  <span className="font-mono text-xs text-stone">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[clamp(1.25rem,1rem+0.8vw,1.75rem)] leading-snug">{item}</span>
                </Reveal>
              ))}
            </ol>
            <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-3">
              {t.includes.map((inc) => (
                <div key={inc} className="bg-paper p-6">
                  <p className="eyebrow text-stone">{isBuilt || buyable ? "Included" : "Planned inclusion"}</p>
                  <p className="mono-note mt-3">{inc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-bone py-20 md:py-24" aria-label="Setup steps">
        <div className="container-x">
          <SectionLabel index={String(baseIndex + 1).padStart(2, "0")}>Setup</SectionLabel>
          <Reveal as="h2" className="font-display mt-8 max-w-[900px] text-[clamp(2.2rem,1.5rem+2.6vw,3.8rem)] leading-[1.1]">
            Duplicate, practise,
            <br />
            <span className="italic text-ash">then go live.</span>
          </Reveal>
          <Reveal as="p" className="mono-note mt-6 max-w-2xl">
            Estimate only: most people can duplicate the template and learn the dashboard in one sitting.
            Customising categories, stages and owners usually takes one focused setup session. Your data
            volume decides the real time, so this is not a promise.
          </Reveal>
          <ol className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-5">
            {[
              ["Duplicate at launch", "When checkout opens, use your private duplicate link and choose your Notion workspace. The link is delivered through checkout, never published here."],
              ["Practise with demo data", "Open Start Here and the Demo Guide. Check the dashboard, charts and queues with labelled DEMO rows before touching real records."],
              ["Clear the demo", "Remove DEMO rows database by database in the order the Demo Guide gives. Keep starter templates and settings you plan to rename."],
              ["Customise for your work", detail?.setupCustomise ?? "Rename categories, stages and owners for your business."],
              ["Run the weekly review", detail?.workflow.weekly ?? "Use the built-in review views once a week."],
            ].map(([title, body], i) => (
              <Reveal as="li" key={title} delay={i * 0.05} className="bg-bone p-7">
                <p className="font-mono text-xs text-stone">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="font-display mt-5 text-2xl leading-snug">{title}</h3>
                <p className="mono-note mt-4">{body}</p>
              </Reveal>
            ))}
          </ol>
          <BundleUpgradeNote template={t} />
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28" aria-label="Template questions">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel index={String(baseIndex + 2).padStart(2, "0")}>Questions</SectionLabel>
            <Reveal as="h2" className="font-display mt-8 text-[clamp(2.2rem,1.5rem+2.6vw,3.8rem)] leading-[1.1]">
              Before you
              <br />
              <span className="italic text-ash">duplicate it.</span>
            </Reveal>
            <Reveal className="mt-8 flex flex-wrap gap-3">
              <TemplateBuyButton template={t} />
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Faq items={[...(detail?.faqs ?? []), ...templateFaqs]} />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-paper pb-24 md:pb-32" aria-label="Related templates">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <SectionLabel index={String(baseIndex + 3).padStart(2, "0")}>Keep building</SectionLabel>
                <Reveal as="h2" className="font-display mt-8 text-[clamp(2.2rem,1.5rem+2.6vw,3.8rem)] leading-[1.1]">
                  Related templates
                </Reveal>
              </div>
              <Link href="/templates" className="inline-flex min-h-11 items-center font-mono text-sm text-ink underline decoration-white/30 underline-offset-[6px] transition-colors hover:decoration-white">
                View all templates &gt;
              </Link>
            </div>
            <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <TemplateCard template={r} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
