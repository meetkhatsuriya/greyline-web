import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/sections/PageHero";
import LineReveal from "@/components/motion/LineReveal";
import Reveal from "@/components/motion/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import JsonLd from "@/components/seo/JsonLd";
import { getService, services } from "@/content/services";
import { featuredPortfolio, portfolio } from "@/content/portfolio";
import FeaturedWork from "@/components/sections/FeaturedWork";
import { pageMeta } from "@/lib/metadata";
import { bookingHref, site } from "@/lib/site";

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

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          description: s.seo.description,
          provider: { "@type": "ProfessionalService", name: site.name, url: site.url },
          areaServed: ["US", "GB", "AE", "EU", "AU"],
          url: `${site.url}/services/${s.slug}`,
        }}
      />
      <PageHero lines={[s.title]} intro={s.headline} />

      {/* Problem */}
      <section className="bg-paper py-28 md:py-40">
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
      <section className="theme-dark bg-paper py-28 text-ink md:py-40">
        <div className="container-x grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionLabel index="B" dark>Our solution</SectionLabel>
            <Reveal as="h2" className="font-display mt-8 text-[clamp(1.75rem,1.2rem+1.6vw,2.75rem)] leading-[1.1]">{s.solution.lead}</Reveal>
            <Reveal delay={0.08} className="mt-6 max-w-[34rem] text-[1.05rem] leading-[1.75] text-ash md:text-[1.125rem]">{s.solution.body}</Reveal>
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

      {/* How we work */}
      <section className="bg-paper py-28 md:py-40">
        <div className="container-x">
          <SectionLabel index="C">How we work</SectionLabel>
          <ol className="mt-14 grid border-t border-line md:grid-cols-4">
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
      <section className="border-t border-line bg-paper py-28 md:py-40">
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

      {s.slug === "website-development" && (
        <section className="border-t border-line bg-paper py-28 md:py-40">
          <div className="container-x">
            <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div>
                <SectionLabel index="F">Recent builds</SectionLabel>
                <LineReveal className="font-display mt-8 text-display-sm leading-[1.05]" lines={[`${portfolio.length} live websites`, "and counting."]} />
              </div>
              <Button href="/work#all-projects" variant="outline">See all projects</Button>
            </div>
            <FeaturedWork items={featuredPortfolio.slice(0, 4)} />
          </div>
        </section>
      )}


      {/* Service CTA */}
      <section className="theme-dark grain section-y overflow-hidden bg-paper text-ink">
        <div className="container-x relative z-[2] flex flex-col justify-between gap-12 md:flex-row md:items-end">
          <LineReveal className="font-display max-w-3xl text-display-md leading-[1]" lines={[`Let's talk about`, <span key="t" className="italic text-ash">{s.title.toLowerCase()}.</span>]} />
          <div className="flex flex-wrap gap-3">
            <Button href={`/contact?intent=project&service=${encodeURIComponent(s.title)}#enquiry`} variant="light" track="cta_click" trackLabel={`service_${s.slug}`}>
              Start a project
            </Button>
            <Button href={bookingHref} variant="outline-light" track="discovery_call_click" trackLabel={`service_${s.slug}`}>Book a call</Button>
          </div>
        </div>
        <div className="container-x relative z-[2] mt-20 border-t border-line-dark pt-8">
          <Link href={`/services/${next.slug}`} className="group flex items-baseline justify-between gap-6">
            <span className="eyebrow text-stone">Next service</span>
            <span className="font-display text-2xl transition-transform duration-700 group-hover:-translate-x-2 md:text-4xl">{next.title} →</span>
          </Link>
        </div>
      </section>

    </>
  );
}
