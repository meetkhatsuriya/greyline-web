import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import type { CSSProperties } from "react";
import HomeHero from "@/components/sections/HomeHero";
import LogoWall from "@/components/sections/LogoWall";
import ResultsSlider, { type Result } from "@/components/sections/ResultsSlider";
import EnquiryForm from "@/components/forms/EnquiryForm";
import BrowserFrame from "@/components/visuals/BrowserFrame";
import BrandGlyph, { type BrandName } from "@/components/ui/BrandGlyph";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { Price } from "@/components/ui/Price";
import { brandIcons } from "@/content/brandIcons";
import { portfolio } from "@/content/portfolio";
import { websitePackages } from "@/content/pricing";
import { site, startWebsiteHref, whatsappHref } from "@/lib/site";

const services: { n: string; title: [string, string]; body: string; icon: BrandName; href: string }[] = [
  {
    n: "01",
    title: ["Website Design", "& Development"],
    body: "Custom, mobile-first websites that load fast and turn visitors into enquiries. Designed, built and live in about a week.",
    icon: "framer",
    href: "/services/website-development",
  },
  {
    n: "02",
    title: ["Shopify", "Stores"],
    body: "Conversion-focused online stores with payments, shipping and tracking set up, ready to take orders from day one.",
    icon: "shopify",
    href: "/services/website-development",
  },
  {
    n: "03",
    title: ["Digital", "Marketing"],
    body: "Google and Meta ads, SEO and content that bring the right people to your site, with clear monthly reporting.",
    icon: "meta",
    href: "/services/digital-marketing",
  },
  {
    n: "04",
    title: ["Leads &", "Automation"],
    body: "Enquiry forms, WhatsApp, CRM and automatic follow-ups, so every lead gets an answer and nothing slips.",
    icon: "n8n",
    href: "/services/crm-automation",
  },
];

const timelines = [
  { from: 3, to: 5, unit: "Days", label: "Landing pages" },
  { from: 7, unit: "Days", label: "Business websites" },
  { from: 2, to: 3, unit: "Weeks", label: "Shopify stores" },
];

const galleryOrder = ["the-fabrique", "only-watches", "stylemeghd", "greyweave", "ancora", "loukiya", "arlo-stone", "artisan-virasat", "magana", "handicraft-haveli", "silksouq", "emerald-house-jaipur", "unsaid", "hobbyz"];
const galleryShape = [
  { w: "clamp(300px,34vw,560px)", y: "0vh" },
  { w: "clamp(260px,27vw,440px)", y: "11vh" },
  { w: "clamp(280px,31vw,500px)", y: "3vh" },
  { w: "clamp(300px,33vw,540px)", y: "14vh" },
  { w: "clamp(260px,27vw,440px)", y: "1vh" },
  { w: "clamp(280px,31vw,500px)", y: "9vh" },
];

const tools: BrandName[] = ["shopify", "wordpress", "webflow", "figma", "nextjs", "googleanalytics", "googleads", "meta", "whatsapp", "hubspot", "zapier"];

const process = [
  { step: "Brief", when: "Day 1", slug: "stylemeghd", tint: "#c026d3" },
  { step: "Design", when: "Days 2–3", slug: "arlo-stone", tint: "#b7791f" },
  { step: "Build", when: "Days 4–6", slug: "the-fabrique", tint: "#16a34a" },
  { step: "Launch", when: "Day 7", slug: "padma-events", tint: "#0891b2" },
];

const results: Result[] = [
  { client: "Only Watches", metric: "+38% jump in mobile checkout completion.", photo: "/hero/only-watches.webp", url: "https://onlywatches.in/" },
  { client: "Savatori", metric: "$140k+ in recovered cart revenue.", figure: "$140k+" },
  { client: "Magana", metric: "Conversion rate up from 1.9% to 3.2%.", photo: "/hero/magana.webp", url: "https://maganawatches.com/" },
]

function Eyebrow({ children }: { children: string }) {
  return <p className="font-sans text-[0.95rem] font-semibold uppercase tracking-[0.08em] text-ink">{children}</p>;
}

export default function Home() {
  const gallery = galleryOrder.map((s) => portfolio.find((p) => p.slug === s)!).filter(Boolean);
  const businessSite = websitePackages.find((p) => p.slug === "business-website");

  return (
    <>
      <Script src="/scenes.js" strategy="afterInteractive" />

      <HomeHero />

      {/* Trusted by */}
      <section className="bg-paper pb-24 pt-20 md:pb-36 md:pt-28">
        <h2 className="font-display text-center text-[clamp(1.9rem,1.4rem+1.6vw,2.8rem)] text-stone">Trusted by</h2>
        <div className="mt-12 md:mt-16">
          <LogoWall items={portfolio} />
        </div>
      </section>

      {/* Services */}
      <section className="bg-paper pb-24 md:pb-40">
        <div className="mx-auto max-w-[1040px] px-6">
          <Eyebrow>Services</Eyebrow>
          <h2 data-scene="enter" data-scene-start="0.95" data-scene-end="0.45" className="stair font-display mt-8 text-[clamp(2.6rem,1.6rem+3.6vw,5rem)] leading-[1.05]">
            {["Websites.", "Stores.", "Growth."].map((w, i) => (
              <span key={w} className="stair-word mr-[0.28em]" style={{ "--i": i } as CSSProperties}>
                {w}
              </span>
            ))}
          </h2>
          <Reveal as="p" className="mono-note mt-8 max-w-[560px]">
            Slow, generic websites lose customers. We design and build fast, conversion-focused websites and <strong className="font-semibold text-ash">Shopify stores</strong>, launch them in about a week, then help them grow with marketing, leads and automation.
          </Reveal>
        </div>

        <ol className="container-x mt-20 md:mt-28">
          {services.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 0.05}>
              <Link href={s.href} className="group grid items-center gap-6 py-10 md:grid-cols-12 md:py-14">
                <span className="font-mono text-xs text-stone md:col-span-1 md:self-start md:pt-3">{s.n}</span>
                <h3 className="font-display text-[clamp(1.9rem,1.5rem+1.2vw,2.6rem)] leading-[1.12] md:col-span-4">
                  {s.title[0]}
                  <br />
                  {s.title[1]}
                </h3>
                <p className="mono-note max-w-[340px] md:col-span-4">{s.body}</p>
                <span className="hidden justify-center transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105 md:col-span-3 md:flex">
                  <BrandGlyph name={s.icon} size={96} />
                </span>
              </Link>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Timelines */}
      <section className="bg-paper pb-28 md:pb-40">
        <dl className="container-x grid gap-14 md:grid-cols-3 md:gap-8">
          {timelines.map((t) => (
            <Reveal key={t.label} className="flex items-start justify-center gap-2">
              <dt className="sr-only">{t.label}</dt>
              <dd className="font-display text-[clamp(3rem,2rem+3.4vw,5.4rem)] leading-none tracking-[-0.01em] [font-variant-numeric:lining-nums]">
                <span data-countup={t.from}>{t.from}</span>
                {t.to ? (
                  <>
                    –<span data-countup={t.to}>{t.to}</span>
                  </>
                ) : null}
                <span className="ml-2 text-[0.42em] italic text-ash">{t.unit}</span>
              </dd>
              <dd aria-hidden className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-stone">{t.label}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* Statement */}
      <section className="bg-paper pb-28 md:pb-44">
        <h2 data-scene="enter" data-scene-start="0.95" data-scene-end="0.45" className="fill-text font-display mx-auto max-w-[1100px] px-6 text-center text-[clamp(2.4rem,1.4rem+3.6vw,5rem)] leading-[1.08]">
          Designed to sell.
          <br />
          Not just to look good.
        </h2>
      </section>

      {/* Projects */}
      <section className="bg-paper pb-16 md:pb-8">
        <div className="mx-auto max-w-[1040px] px-6">
          <Eyebrow>Projects</Eyebrow>
          <Reveal as="h2" className="font-display mt-8 text-[clamp(2.4rem,1.5rem+3vw,4.4rem)] leading-[1.1]">
            Websites built to sell.
            <br />
            For brands across the world.
          </Reveal>
          <Reveal as="p" className="mono-note mt-8 max-w-[560px]">
            Shopify stores and business websites for brands from Dubai and Abu Dhabi to Jaipur, Surrey, Milan and the Sunshine Coast. Every one designed from scratch and built to load fast.
          </Reveal>
          <Reveal className="mt-8">
            <Link href="/work" className="font-mono text-sm text-ink underline decoration-white/30 underline-offset-[6px] transition-colors hover:decoration-white">
              View all {portfolio.length} projects &gt;
            </Link>
          </Reveal>
        </div>
      </section>
      <section data-scene="pin" data-scene-min="768" className="relative bg-paper md:h-[340vh]">
        <div className="overflow-x-auto pb-10 md:sticky md:top-0 md:flex md:h-svh md:items-center md:overflow-hidden md:pb-0">
          <ul data-track className="gallery-track flex w-max items-start gap-6 px-6 md:gap-10 md:px-[6vw]">
            {gallery.map((p, i) => {
              const g = galleryShape[i % galleryShape.length];
              return (
                <li key={p.slug} className="shrink-0 md:[margin-top:var(--y)]" style={{ width: g.w, "--y": g.y } as CSSProperties}>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block" data-track="portfolio_click" data-track-label={p.slug}>
                    <BrowserFrame item={p} sizes="(min-width: 768px) 34vw, 80vw" eager />
                    <p className="mt-4 flex justify-between gap-4 font-mono text-[0.72rem]">
                      <span className="text-ink">{p.name}</span>
                      <span className="text-stone">{p.location}</span>
                    </p>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Tools */}
      <section className="bg-paper py-24 md:py-36">
        <div data-scene="enter" data-scene-start="0.95" data-scene-end="0.5" className="container-x flex flex-wrap justify-center gap-3">
          {tools.map((t, i) => (
            <span
              key={t}
              className="tool-tile flex h-14 w-14 items-center justify-center rounded-[16px] shadow-[0_14px_30px_-12px_rgba(0,0,0,0.9)] ring-1 ring-white/10 md:h-[76px] md:w-[76px] md:rounded-[20px]"
              style={{ "--i": i - (tools.length - 1) / 2, background: t === "nextjs" ? "#111" : brandIcons[t].hex } as CSSProperties}
              title={brandIcons[t].title}
            >
              <BrandGlyph name={t} size={34} color="#fff" />
            </span>
          ))}
        </div>
        <h2 className="font-display mt-14 px-6 text-center text-[clamp(2.2rem,1.4rem+3vw,4.4rem)] leading-[1.08] text-stone">
          Built with
          <br />
          the best tools.
        </h2>
      </section>

      {/* Process */}
      <section className="bg-paper pb-28 md:pb-40">
        <div className="mx-auto max-w-[1040px] px-6">
          <Eyebrow>Process</Eyebrow>
          <Reveal as="h2" className="font-display mt-8 text-[clamp(2.4rem,1.5rem+3vw,4.4rem)] leading-[1.1]">
            Everything in house.
            <br />
            Live in about a week.
          </Reveal>
          <Reveal as="p" className="mono-note mt-8 max-w-[560px]">
            One small team designs, builds and launches your website. No hand-offs between agencies and no waiting on freelancers: you work directly with the people building it, and we agree your launch date in writing before we start.
          </Reveal>
        </div>

        <div className="mx-auto mt-16 grid max-w-[1180px] gap-3 px-4 sm:grid-cols-2 md:mt-24 md:px-6">
          {process.map((p, i) => {
            const item = portfolio.find((x) => x.slug === p.slug);
            return (
              <Reveal key={p.step} delay={i * 0.06} className="group relative aspect-[16/10] overflow-hidden rounded-[6px]">
                {item?.image && (
                  <Image src={item.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top grayscale transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]" />
                )}
                <span aria-hidden className="absolute inset-0 mix-blend-multiply" style={{ background: p.tint }} />
                <span aria-hidden className="absolute inset-0 bg-black/25" />
                <span className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-display text-[clamp(2rem,1.4rem+2vw,3.4rem)] leading-none">{p.step}</span>
                  <span className="mt-3 font-mono text-xs text-white/80">{p.when}</span>
                </span>
              </Reveal>
            );
          })}
        </div>

        {businessSite?.fromUsd && (
          <Reveal className="container-x mt-16 flex flex-col items-start justify-between gap-8 border-t border-line pt-12 md:mt-20 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-stone">Business websites from</p>
              <p className="font-display mt-3 text-[clamp(2.4rem,1.8rem+2vw,3.6rem)] leading-none">
                <Price usd={businessSite.fromUsd} id={businessSite.slug} />
              </p>
              <p className="mono-note mt-3">Fixed price, agreed before we start. Landing pages and Shopify stores are quoted within 24 hours.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/pricing" variant="outline">See pricing</Button>
              <Button href={startWebsiteHref} track="cta_click" trackLabel="home_pricing_start">Start your website</Button>
            </div>
          </Reveal>
        )}
      </section>

      {/* Results */}
      <section className="bg-paper py-24 md:py-36" aria-label="Client results">
        <div className="container-x">
          <Eyebrow>Results</Eyebrow>
          <Reveal as="h2" className="font-display mt-8 mb-14 max-w-[900px] text-[clamp(2.4rem,1.5rem+3vw,4.4rem)] leading-[1.1] md:mb-20">
            Numbers our clients
            <br />
            can feel.
          </Reveal>
          <ResultsSlider items={results} />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-line bg-paper py-24 md:py-36">
        <div className="container-x grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <Eyebrow>Start your website</Eyebrow>
            <h2 className="font-display mt-8 text-[clamp(2.4rem,1.5rem+3vw,4.4rem)] leading-[1.08]">
              Tell us what
              <br />
              you need.
            </h2>
            <div className="mono-note mt-8 space-y-3">
              <p className="mono-note">Share a few details and we&rsquo;ll reply within one business day with a scope, price and launch date.</p>
              {site.contact.email && (
                <p className="mono-note">
                  <a href={`mailto:${site.contact.email}`} className="link-underline text-ink" data-track="email_click">{site.contact.email}</a>
                </p>
              )}
              {whatsappHref && (
                <p className="mono-note">
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="link-underline text-ink" data-track="whatsapp_click">Message us on WhatsApp</a>
                </p>
              )}
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <EnquiryForm compact dark intent="project" />
          </div>
        </div>
      </section>
    </>
  );
}
