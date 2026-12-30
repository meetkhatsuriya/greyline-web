import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import BrowserFrame from "@/components/visuals/BrowserFrame";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import SectionLabel from "@/components/ui/SectionLabel";
import JsonLd from "@/components/seo/JsonLd";
import { domainOf, portfolio } from "@/content/portfolio";
import { pageMeta } from "@/lib/metadata";
import { site, startWebsiteHref } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return portfolio.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = portfolio.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({
    title: `${p.name}: ${p.platform ?? "Website"} for ${p.category}`,
    description: `${p.name}, ${p.sells.toLowerCase()}, based in ${p.location}. Designed and built by Greyline Web. Visit the live site at ${domainOf(p.url)}.`,
    path: `/work/${p.slug}`,
  });
}

/**
 * Project profile built only from portfolio data: name, category, platform,
 * location and the live link. No metrics or testimonials are claimed here.
 */
export default async function ProjectPage({ params }: Params) {
  const slug = (await params).slug;
  const idx = portfolio.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const p = portfolio[idx];
  const next = portfolio[(idx + 1) % portfolio.length];
  const related = portfolio.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 3);
  const isShopify = p.platform === "Shopify";

  const facts = [
    { label: "Client", value: p.name },
    { label: "Sector", value: p.category },
    { label: "Platform", value: p.platform ?? "Website" },
    { label: "Based in", value: p.location },
    { label: "Live at", value: domainOf(p.url) },
  ];

  const highlights = isShopify
    ? [
        "Custom-designed Shopify storefront, built to sell from day one",
        "Product, collection and checkout configuration",
        "Payments, shipping and tracking set up before launch",
        "Mobile-first, fast-loading and ready for search",
      ]
    : [
        "Custom-designed website, designed from scratch",
        "Mobile-first, fast-loading and ready for search",
        "Clear path from landing to enquiry",
        "Built to load fast and turn visitors into enquiries",
      ];

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: `${p.name} website`,
            about: p.sells,
            url: `${site.url}/work/${p.slug}`,
            creator: { "@type": "ProfessionalService", "@id": `${site.url}/#organisation`, name: site.name, url: site.url },
            isPartOf: { "@type": "CollectionPage", name: "Greyline Web work", url: `${site.url}/work` },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: site.url },
              { "@type": "ListItem", position: 2, name: "Work", item: `${site.url}/work` },
              { "@type": "ListItem", position: 3, name: p.name, item: `${site.url}/work/${p.slug}` },
            ],
          },
        ]}
      />

      <section className="grain overflow-hidden bg-paper pt-36 text-ink md:pt-44">
        <div className="container-x relative z-[2]">
          <Reveal>
            <Link href="/work#all-projects" className="inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.14em] text-stone transition-colors hover:text-ink">
              ← All projects
            </Link>
          </Reveal>
          <p className="eyebrow mt-8 text-stone">{p.category} · {p.location}</p>
          <Reveal><h1 className="font-display mt-5 max-w-[14ch] text-display-lg leading-[1]">{p.name}</h1></Reveal>
          <Reveal as="p" delay={0.08} className="mt-6 max-w-2xl text-lg leading-relaxed text-ash">
            {p.sells}. {isShopify ? "A Shopify store" : "A website"} designed and built by Greyline Web.
          </Reveal>
          <Reveal delay={0.14} className="mt-10 flex flex-wrap gap-3">
            <Button href={p.url} external track="portfolio_click" trackLabel={p.slug}>Visit live site</Button>
            <Button href={startWebsiteHref} variant="outline">Start yours</Button>
          </Reveal>

          <Reveal delay={0.1} className="group mt-16 md:mt-20">
            <a href={p.url} target="_blank" rel="noopener noreferrer" data-cursor="view" data-track="portfolio_click" data-track-label={p.slug} aria-label={`${p.name}: visit live website (opens in a new tab)`} className="block">
              <BrowserFrame item={p} priority sizes="(min-width: 1024px) 88vw, 100vw" />
            </a>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <div className="container-x grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel index="01">Project profile</SectionLabel>
            <dl className="mt-10 border-t border-line">
              {facts.map((f) => (
                <div key={f.label} className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                  <dt className="eyebrow text-stone">{f.label}</dt>
                  <dd className="text-right text-ash">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <SectionLabel index="02">What we built</SectionLabel>
            <Reveal as="h2" className="font-display mt-8 text-display-sm leading-[1.08]">
              Designed to sell, <span className="italic text-ash">not just to look good.</span>
            </Reveal>
            <ul className="mt-10 border-t border-line">
              {highlights.map((h, i) => (
                <Reveal as="li" key={h} delay={i * 0.05} className="flex gap-6 border-b border-line py-5">
                  <span className="eyebrow pt-1 text-stone">0{i + 1}</span>
                  <span className="text-ash">{h}</span>
                </Reveal>
              ))}
            </ul>
            <Reveal as="p" className="mt-8 max-w-xl leading-relaxed text-mute">
              Every Greyline build is custom designed, mobile-first and launched on a date agreed in writing. Open the live site to see this one working.
            </Reveal>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-line bg-paper py-24 md:py-32">
          <div className="container-x">
            <SectionLabel index="03">More in {p.category}</SectionLabel>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => (
                <Reveal as="li" key={r.slug} delay={i * 0.06}>
                  <Link href={`/work/${r.slug}`} data-cursor="view" className="group block">
                    <BrowserFrame item={r} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw" />
                    <p className="mt-4 flex items-baseline justify-between gap-4">
                      <span className="font-display text-xl"><span className="link-underline">{r.name}</span></span>
                      <span className="font-mono text-[0.68rem] text-stone">{r.location}</span>
                    </p>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="grain section-y overflow-hidden border-t border-line bg-paper">
        <div className="container-x relative z-[2] flex flex-col justify-between gap-12 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-stone">Next project</p>
            <Link href={`/work/${next.slug}`} className="group mt-4 inline-flex min-h-11 items-baseline gap-3">
              <span className="font-display text-display-md leading-none transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-1">{next.name}</span>
              <ArrowUpRight className="h-6 w-6 shrink-0 text-stone transition-transform duration-[360ms] group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
          <Button href={startWebsiteHref}>Start your website</Button>
        </div>
      </section>
    </>
  );
}
