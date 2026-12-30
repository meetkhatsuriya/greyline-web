import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/sections/PageHero";
import LineReveal from "@/components/motion/LineReveal";
import Reveal from "@/components/motion/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import Faq from "@/components/sections/Faq";
import WebsitePackages from "@/components/sections/WebsitePackages";
import { PriceRange } from "@/components/ui/Price";
import JsonLd from "@/components/seo/JsonLd";
import { getService, services } from "@/content/services";
import { featuredPortfolio, portfolio } from "@/content/portfolio";
import { included as retainerIncluded, excluded as retainerExcluded, packages } from "@/content/pricing";
import FeaturedWork from "@/components/sections/FeaturedWork";
import AiDemo from "@/components/sections/AiDemo";
import { pageMeta } from "@/lib/metadata";
import { enquiryHref } from "@/lib/enquiry-options";
import { bookingHref, bookingIsExternal, site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.seo.title, description: s.seo.description, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: Params) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const idx = services.findIndex((x) => x.slug === s.slug);
  const next = services[(idx + 1) % services.length];
  const showRetainers = s.pricing.route !== "website-packages";

  const clarity: { label: string; body: string }[] = [
    { label: "Who it is for", body: s.who },
    { label: "Outcome", body: s.outcome },
    { label: "Timeline", body: `${s.timeline.label}. ${s.timeline.detail}` },
    { label: "Pricing", body: `${s.pricing.label}. ${s.pricing.detail}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${site.url}/services/${s.slug}#service`,
            name: s.title,
            serviceType: s.title,
            description: s.seo.description,
            audience: { "@type": "BusinessAudience", audienceType: s.who },
            provider: { "@type": "ProfessionalService", "@id": `${site.url}/#organisation`, name: site.name, url: site.url },
            areaServed: ["US", "GB", "AE", "EU", "AU", "IN"],
            url: `${site.url}/services/${s.slug}`,
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: site.url },
              { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
              { "@type": "ListItem", position: 3, name: s.title, item: `${site.url}/services/${s.slug}` },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: s.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />
      <PageHero lines={[s.title]} intro={s.headline} />

      {/* Clarity strip: who, outcome, timeline, pricing route */}
      <section aria-label={`${s.title} at a glance`} className="border-b border-line bg-paper">
        <div className="container-x grid gap-px overflow-hidden sm:grid-cols-2 xl:grid-cols-4">
          {clarity.map((c, i) => (
            <Reveal
              key={c.label}
              delay={i * 0.05}
              className="border-line py-8 sm:pr-8 xl:border-l xl:py-10 xl:pl-8 xl:first:border-l-0 xl:first:pl-0"
            >
              <p className="eyebrow text-stone">{c.label}</p>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-ash">{c.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Problem */}
      <section className="bg-paper py-24 md:py-36">
        <div className="container-x grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel index="A">The business problem</SectionLabel>
          </div>
          <div className="md:col-span-8">
            <LineReveal className="font-display text-display-sm leading-[1.08]" lines={[s.problem.title]} />
            <Reveal delay={0.1} className="mt-8 max-w-2xl text-lg leading-relaxed text-mute">{s.problem.body}</Reveal>
            <ul className="mt-12 border-t border-line">
              {s.problem.points.map((p, i) => (
                <Reveal as="li" key={p} delay={i * 0.05} className="flex gap-6 border-b border-line py-5">
                  <span className="eyebrow pt-1 text-stone">0{i + 1}</span>
                  <span>{p}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Solution + included */}
      <section className="theme-dark bg-paper py-24 text-ink md:py-36">
        <div className="container-x grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionLabel index="B" dark>Our solution</SectionLabel>
            <Reveal as="h2" className="font-display mt-8 text-[clamp(1.75rem,1.2rem+1.6vw,2.75rem)] leading-[1.1]">{s.solution.lead}</Reveal>
            <Reveal delay={0.08} className="mt-6 max-w-[34rem] text-[1.05rem] leading-[1.75] text-ash md:text-[1.125rem]">{s.solution.body}</Reveal>
            {s.examples && (
              <div className="mt-12 space-y-8">
                <p className="eyebrow text-stone">What this looks like</p>
                {s.examples.map((e, i) => (
                  <Reveal key={e.title} delay={i * 0.05}>
                    <h3 className="font-display text-2xl leading-tight">{e.title}</h3>
                    <p className="mt-2 max-w-[32rem] leading-relaxed text-mute">{e.body}</p>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="eyebrow mb-6 text-stone">Services included</p>
            <ul className="border-t border-line-dark">
              {s.included.map((item, i) => (
                <Reveal as="li" key={item} delay={i * 0.03} className="flex items-baseline justify-between gap-6 border-b border-line-dark py-4">
                  <span>{item}</span>
                  <span className="eyebrow text-stone">{String(i + 1).padStart(2, "0")}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {s.slug === "ai-automation-for-business" && (
        <section className="border-t border-line bg-paper py-24 md:py-36" aria-label="AI assistant demo">
          <div className="container-x grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionLabel index="B2">See it work</SectionLabel>
              <Reveal as="h2" className="font-display mt-8 text-display-sm leading-[1.08]">
                Answer. Qualify. <span className="italic text-ash">Hand over.</span>
              </Reveal>
              <Reveal as="p" className="mt-6 max-w-md leading-relaxed text-mute">
                Try the example scenarios. This is a demo conversation, not a client chat: your assistant is trained on your services, prices and booking rules, with a human hand-over whenever it matters.
              </Reveal>
            </div>
            <Reveal className="lg:col-span-7" delay={0.08}>
              <AiDemo />
            </Reveal>
          </div>
        </section>
      )}

      {/* How we work */}
      <section className="bg-paper py-24 md:py-36">
        <div className="container-x">
          <SectionLabel index="C">How we work</SectionLabel>
          <Reveal as="p" className="mt-8 max-w-2xl text-lg leading-relaxed text-mute">
            {s.timeline.label}. {s.timeline.detail}
          </Reveal>
          <ol className="mt-14 grid border-t border-line sm:grid-cols-2 md:grid-cols-4">
            {s.process.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.07} className={`border-b border-line py-10 md:border-b-0 md:px-6 ${i > 0 ? "md:border-l" : "md:pl-0"}`}>
                <p className="eyebrow text-mute">Step {i + 1}</p>
                <h3 className="font-display mt-10 text-3xl">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-mute">{p.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Tech + value */}
      <section className="border-t border-line bg-paper py-24 md:py-36">
        <div className="container-x grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionLabel index="D">Relevant technologies</SectionLabel>
            <ul className="mt-10 flex flex-wrap gap-2">
              {s.technologies.map((t) => (
                <li key={t} className="rounded-full border border-line px-4 py-2 text-sm">{t}</li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-stone">Trademarks belong to their owners. Listed to show the tools we work with.</p>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <SectionLabel index="E">Business value</SectionLabel>
            <div className="mt-10 space-y-10">
              {s.value.map((v, i) => (
                <Reveal key={v.title} delay={i * 0.06}>
                  <h3 className="font-display text-3xl">{v.title}</h3>
                  <p className="mt-2 text-mute">{v.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing route */}
      <section className="border-t border-line bg-paper py-24 md:py-36" aria-label={`${s.title} pricing`}>
        <div className="container-x">
          <SectionLabel index="F">Pricing</SectionLabel>
          <LineReveal className="font-display mt-8 text-display-sm leading-[1.05]" lines={[s.pricing.label + "."]} />
          <Reveal as="p" className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">{s.pricing.detail}</Reveal>

          {s.pricing.route === "website-packages" ? (
            <div className="mt-14">
              <WebsitePackages />
            </div>
          ) : (
            showRetainers && (
              <>
                <ul className="mt-14 border-t border-line">
                  {packages.map((p, i) => (
                    <Reveal as="li" key={p.slug} delay={i * 0.05} className="grid items-baseline gap-3 border-b border-line py-8 md:grid-cols-12">
                      <span className="font-display text-3xl md:col-span-4">
                        {p.name}
                        {p.featured && (
                          <span className="ml-3 inline-block translate-y-[-0.4em] rounded-full bg-ink px-3 py-1 align-middle font-mono text-[0.6rem] uppercase tracking-[0.14em] text-paper">
                            Recommended
                          </span>
                        )}
                      </span>
                      <span className="text-ash md:col-span-5">
                        {p.forWho}
                        <span className="mt-1 block text-sm text-stone">{p.cadence}. Suits: {p.bestFor.join(", ")}.</span>
                      </span>
                      <span className="md:col-span-3 md:text-right">
                        <PriceRange usd={p.usd} plus={p.plus} className="font-display text-2xl" />
                        <span className="block text-xs text-stone">per month, indicative</span>
                      </span>
                    </Reveal>
                  ))}
                </ul>
                <div className="mt-12 grid gap-10 md:grid-cols-2">
                  <div>
                    <p className="eyebrow mb-5 text-stone">Every retainer includes</p>
                    <ul className="space-y-3 text-[0.95rem] text-ash">
                      {retainerIncluded.map((x) => (
                        <li key={x} className="flex gap-3"><span aria-hidden className="text-stone">—</span>{x}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="eyebrow mb-5 text-stone">Not included</p>
                    <ul className="space-y-3 text-[0.95rem] text-ash">
                      {retainerExcluded.map((x) => (
                        <li key={x} className="flex gap-3"><span aria-hidden className="text-stone">—</span>{x}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            )
          )}
          <Reveal className="mt-12">
            <Button href={s.pricing.href} variant="outline" track="cta_click" trackLabel={`service_pricing_${s.slug}`}>
              See full pricing
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Proof, or the honest next step where no named proof exists yet */}
      {s.proof.kind === "portfolio" ? (
        <section className="border-t border-line bg-paper py-24 md:py-36">
          <div className="container-x">
            <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div>
                <SectionLabel index="G">Recent builds</SectionLabel>
                <LineReveal className="font-display mt-8 text-display-sm leading-[1.05]" lines={[`${portfolio.length} live websites`, "and counting."]} />
                <Reveal as="p" className="mt-6 max-w-xl text-mute">{s.proof.note}</Reveal>
              </div>
              <Button href="/work#all-projects" variant="outline">See all projects</Button>
            </div>
            <FeaturedWork items={featuredPortfolio.slice(0, 4)} />
          </div>
        </section>
      ) : (
        <section className="border-t border-line bg-paper py-24 md:py-36">
          <div className="container-x grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <SectionLabel index="G">Start with evidence</SectionLabel>
              <LineReveal className="font-display mt-8 text-display-sm leading-[1.08]" lines={["Free growth audit,", <span key="a" className="italic text-ash">before any retainer.</span>]} />
              <Reveal as="p" className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">{s.proof.note}</Reveal>
            </div>
            <div className="md:col-span-4 md:justify-self-end">
              <Button href={enquiryHref("audit", s.title)} variant="outline" track="audit_request" trackLabel={`service_audit_${s.slug}`}>
                Get a free audit
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="border-t border-line bg-paper py-24 md:py-36" aria-label={`${s.title} questions`}>
        <div className="container-x grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel index="H">Questions</SectionLabel>
          </div>
          <div className="md:col-span-8">
            <Faq items={s.faqs} />
          </div>
        </div>
      </section>

      {/* Service CTA */}
      <section className="theme-dark grain section-y overflow-hidden bg-paper text-ink">
        <div className="container-x relative z-[2] flex flex-col justify-between gap-12 md:flex-row md:items-end">
          <LineReveal className="font-display max-w-3xl text-display-md leading-[1]" lines={[`Let's talk about`, <span key="t" className="italic text-ash">{s.title.toLowerCase()}.</span>]} />
          <div className="flex flex-wrap gap-3">
            <Button href={enquiryHref(s.cta.intent, s.title)} variant="light" track="cta_click" trackLabel={`service_${s.slug}`}>
              {s.cta.label}
            </Button>
            <Button
              href={bookingIsExternal ? bookingHref : enquiryHref("discovery-call", s.title)}
              variant="outline-light"
              track="discovery_call_click"
              trackLabel={`service_${s.slug}`}
            >
              Book a call
            </Button>
          </div>
        </div>
        <div className="container-x relative z-[2] mt-20 border-t border-line-dark pt-8">
          <Link href={`/services/${next.slug}`} className="group flex min-h-11 flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <span className="eyebrow text-stone">Next service</span>
            <span className="font-display text-2xl transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-x-2 md:text-4xl">{next.title} →</span>
          </Link>
        </div>
      </section>
    </>
  );
}
