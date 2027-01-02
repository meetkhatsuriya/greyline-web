import Link from "next/link";
import Script from "next/script";
import type { CSSProperties } from "react";
import HomeHero from "@/components/sections/HomeHero";
import LogoWall from "@/components/sections/LogoWall";
import ResultsSlider, { type Result } from "@/components/sections/ResultsSlider";
import AiDemo from "@/components/sections/AiDemo";
import DesignSlider from "@/components/sections/DesignSlider";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import EnquiryForm from "@/components/forms/EnquiryForm";
import BrowserFrame from "@/components/visuals/BrowserFrame";
import BrandGlyph, { type BrandName } from "@/components/ui/BrandGlyph";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { Price } from "@/components/ui/Price";
import { brandIcons } from "@/content/brandIcons";
import { portfolio } from "@/content/portfolio";
import { websitePackages } from "@/content/pricing";
import TemplateCard from "@/components/sections/TemplateCard";
import { templates } from "@/content/templates";
import { site, startWebsiteHref, whatsappHref } from "@/lib/site";

const services: { n: string; title: [string, string]; body: string; meta: string; icon: BrandName; href: string }[] = [
  {
    n: "01",
    title: ["Website Design", "& Development"],
    body: "Custom, mobile-first websites that load fast and turn visitors into enquiries. Designed, built and live in about a week.",
    meta: "About a week · Landing pages fixed price",
    icon: "framer",
    href: "/services/website-development",
  },
  {
    n: "02",
    title: ["Shopify", "Stores"],
    body: "Conversion-focused online stores with payments, shipping and tracking set up, ready to take orders from day one.",
    meta: "Typically 2–3 weeks · Quoted in 24 hours",
    icon: "shopify",
    href: "/services/website-development",
  },
  {
    n: "03",
    title: ["Digital", "Marketing"],
    body: "Google and Meta ads and SEO that bring the right people to your site, tracked to qualified leads with clear monthly reporting.",
    meta: "Monthly retainer · Ad spend paid direct",
    icon: "meta",
    href: "/services/digital-marketing",
  },
  {
    n: "04",
    title: ["AI Automation", "for Business"],
    body: "AI assistants and workflows that answer enquiries, qualify leads and remove repetitive admin, connected to your CRM and tools.",
    meta: "Audit first · Human handover included",
    icon: "make",
    href: "/services/ai-automation-for-business",
  },
  {
    n: "05",
    title: ["Leads &", "Automation"],
    body: "Enquiry forms, WhatsApp, CRM and automatic follow-ups, so every lead gets an answer and nothing slips.",
    meta: "Fixed-scope setup or retainer",
    icon: "n8n",
    href: "/services/crm-automation",
  },
];

const outcomes = [
  { pre: "+", from: 15, to: 40, post: "%", label: "Conversion lift" },
  { pre: "", from: 90, post: "+", label: "Lighthouse score" },
  { pre: "+", from: 12, to: 27, post: "%", label: "Revenue growth" },
]

const galleryOrder = ["the-fabrique", "only-watches", "stylemeghd", "greyweave", "ancora", "salvatori", "loukiya", "arlo-stone", "artisan-virasat", "magana", "handicraft-haveli", "silksouq", "emerald-house-jaipur", "unsaid", "hobbyz"];
const galleryShape = [
  { w: "clamp(300px,34vw,560px)", y: "0vh" },
  { w: "clamp(260px,27vw,440px)", y: "11vh" },
  { w: "clamp(280px,31vw,500px)", y: "3vh" },
  { w: "clamp(300px,33vw,540px)", y: "14vh" },
  { w: "clamp(260px,27vw,440px)", y: "1vh" },
  { w: "clamp(280px,31vw,500px)", y: "9vh" },
];

const tools: BrandName[] = ["shopify", "framer", "vercel", "stripe", "semrush", "sanity", "googletagmanager", "make", "calendly"];


const results: Result[] = [
  { client: "Only Watches", metric: "+38% jump in mobile checkout completion.", photo: "/results/only-watches.webp", url: "https://onlywatches.in/" },
  { client: "Lunour", metric: "3.1x profitable ROAS sustained over 6 months.", photo: "/results/lunour.webp", url: "https://lunourofficial.com/" },
  { client: "Magana", metric: "Conversion rate up from 1.9% to 3.2%.", photo: "/results/magana.webp", url: "https://maganawatches.com/" },
  { client: "Salvatori", metric: "$140k+ in recovered cart revenue.", photo: "/results/salvatori.webp", url: "https://www.salvatoriofficial.com/" },
]

/* Brand label style (Geist Mono uppercase + signature grey rule),
   matching SectionLabel on the inner pages. */
function Eyebrow({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-4 text-mute">
      <span aria-hidden className="h-px w-10 bg-line" />
      <span className="eyebrow">{children}</span>
    </p>
  );
}

export default function Home() {
  const gallery = galleryOrder.map((s) => portfolio.find((p) => p.slug === s)!).filter(Boolean);
  const landingPage = websitePackages.find((p) => p.slug === "landing-page");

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
              <Link href={s.href} className="service-row group grid items-center gap-5 border-b border-line px-2 py-9 transition-colors md:grid-cols-12 md:gap-6 md:border-b-0 md:px-4 md:py-14">
                <div className="flex items-center justify-between md:contents">
                  <span className="font-mono text-xs text-stone md:col-span-1 md:self-start md:pt-3">{s.n}</span>
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-line bg-graphite transition-colors duration-500 group-hover:border-stone/60 md:hidden">
                    <BrandGlyph name={s.icon} size={34} className="fill-ash transition-[fill] duration-[360ms] group-hover:fill-ink" />
                  </span>
                </div>
                <h3 className="font-display text-[clamp(1.9rem,1.5rem+1.2vw,2.6rem)] leading-[1.12] transition-transform duration-[560ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-2 group-focus-visible:translate-x-2 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 md:col-span-4">
                  {s.title[0]}
                  <br />
                  {s.title[1]}
                  {s.n === "04" && (
                    <span className="ml-3 inline-block translate-y-[-0.55em] rounded-full border border-ash/50 px-2.5 py-1 align-middle font-mono text-[0.58rem] uppercase tracking-[0.14em] text-ash">New</span>
                  )}
                </h3>
                <div className="md:col-span-4">
                  <p className="mono-note max-w-[340px]">{s.body}</p>
                  <p className="mt-4 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-stone">{s.meta}</p>
                </div>
                <span className="hidden justify-center md:col-span-3 md:flex">
                  <span className="flex h-24 w-24 items-center justify-center rounded-full border border-line bg-graphite transition-[translate,scale,border-color] duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-1 group-hover:scale-105 group-hover:border-stone/60 group-focus-visible:-translate-y-1 group-focus-visible:scale-105 group-focus-visible:border-stone/60 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:scale-100 lg:h-32 lg:w-32">
                    <BrandGlyph name={s.icon} size={68} className="fill-ash transition-[fill] duration-[360ms] group-hover:fill-ink" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* AI demo */}
      <section className="bg-paper pb-28 md:pb-40" aria-label="AI Automation demo">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>AI Automation for Business</Eyebrow>
            <Reveal as="h2" className="font-display mt-8 text-[clamp(2.4rem,1.5rem+3vw,4.4rem)] leading-[1.08]">
              See the assistant
              <br />
              <span className="italic text-ash">answer, qualify, book.</span>
            </Reveal>
            <Reveal as="p" className="mono-note mt-8 max-w-[460px]">
              An example conversation, not a client chat. The assistant answers instantly, asks the qualifying questions, and hands over to a human with the lead already saved to your CRM.
            </Reveal>
            <Reveal className="mt-8">
              <Button href="/services/ai-automation-for-business" variant="outline">Explore AI Automation</Button>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7" delay={0.08}>
            <AiDemo />
          </Reveal>
        </div>
      </section>

      {/* Outcomes */}
      <section data-hide-cta className="bg-paper pb-28 md:pb-40" aria-label="Typical outcomes">
        <dl className="container-x grid gap-12 sm:grid-cols-3 sm:gap-6 lg:gap-8">
          {outcomes.map((o) => (
            <Reveal key={o.label} className="flex flex-col items-center gap-3 lg:flex-row lg:items-start lg:justify-center">
              <dt className="sr-only">{o.label}</dt>
              <dd className="font-display whitespace-nowrap text-[clamp(2.8rem,1.8rem+3vw,4.6rem)] leading-none tracking-[-0.01em] [font-variant-numeric:lining-nums]">
                {o.pre}
                <span data-countup={o.from} className="inline-block min-w-[2ch] text-right [font-variant-numeric:tabular-nums]">{o.from}</span>
                {o.to ? (
                  <>
                    –<span data-countup={o.to} className="inline-block min-w-[2ch] text-right [font-variant-numeric:tabular-nums]">{o.to}</span>
                  </>
                ) : null}
                <span className="text-[0.8em]">{o.post}</span>
              </dd>
              <dd aria-hidden className="mt-1 whitespace-nowrap font-mono text-[0.78rem] text-stone">{o.label}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* Statement */}
      <section className="bg-paper pb-28 md:pb-44">
        <h2 data-scene="enter" data-scene-start="0.92" data-scene-end="0.4" className="font-display mx-auto max-w-[1100px] px-6 text-center text-[clamp(2.4rem,1.4rem+3.6vw,5rem)] leading-[1.28]">
          <span className="marker" style={{ "--a": 0 } as CSSProperties}>Designed to sell.</span>
          <br />
          <span className="marker" style={{ "--a": 1 } as CSSProperties}>Not just to look good.</span>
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
            <Link href="/work" className="inline-flex min-h-11 items-center font-mono text-sm text-ink underline decoration-white/30 underline-offset-[6px] transition-colors hover:decoration-white">
              View all {portfolio.length} projects &gt;
            </Link>
          </Reveal>
        </div>
      </section>
      <section className="bg-paper pb-6 lg:hidden" aria-label="Selected projects">
        <ul className="container-x grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2">
          {gallery.slice(0, 6).map((p) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}`} className="group block" data-cursor="view" data-track="portfolio_click" data-track-label={p.slug}>
                <BrowserFrame item={p} sizes="(min-width: 640px) 46vw, 92vw" />
                <p className="mt-4 flex items-baseline justify-between gap-4 font-mono text-[0.72rem]">
                  <span className="text-ink">
                    <span className="link-underline">{p.name}</span>{" "}
                    <span aria-hidden className="inline-block text-stone transition-transform duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5">&#8599;</span>
                  </span>
                  <span className="text-right text-stone">{p.category} · {p.location}</span>
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section data-scene="pin" data-scene-min="1024" className="relative hidden bg-paper lg:block lg:h-[340svh]">
        <div className="no-scrollbar snap-x snap-mandatory overflow-x-auto pb-10 [scrollbar-width:none] lg:sticky lg:top-0 lg:flex lg:h-svh lg:snap-none lg:items-center lg:overflow-hidden lg:pb-0">
          <ul data-track className="gallery-track flex w-max items-start gap-5 px-6 sm:gap-8 lg:gap-10 lg:px-[6vw]">
            {gallery.map((p, i) => {
              const g = galleryShape[i % galleryShape.length];
              return (
                <li key={p.slug} className="w-[80vw] shrink-0 snap-center sm:w-[46vw] lg:w-[var(--w)] lg:[margin-top:var(--y)]" style={{ "--w": g.w, "--y": g.y } as CSSProperties}>
                  <Link href={`/work/${p.slug}`} className="group block" data-cursor="view" data-track="portfolio_click" data-track-label={p.slug}>
                    <BrowserFrame item={p} sizes="(min-width: 1024px) 34vw, (min-width: 640px) 46vw, 80vw" eager />
                    <p className="mt-4 flex items-baseline justify-between gap-4 font-mono text-[0.72rem]">
                      <span className="text-ink">
                        <span className="link-underline">{p.name}</span>{" "}
                        <span aria-hidden className="inline-block text-stone transition-transform duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5">&#8599;</span>
                      </span>
                      <span className="text-right text-stone">{p.category} · {p.location}</span>
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Wireframe to live */}
      <section className="bg-paper py-24 md:py-36" aria-label="From wireframe to live design">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>From wireframe to live</Eyebrow>
            <Reveal as="h2" className="font-display mt-8 text-[clamp(2.4rem,1.5rem+3vw,4.4rem)] leading-[1.08]">
              Structure first.
              <br />
              <span className="italic text-ash">Then the finish.</span>
            </Reveal>
            <Reveal as="p" className="mono-note mt-8 max-w-[420px]">
              Every build starts as a clear structure: headline, offer, proof, action. Then design, photography and motion turn it into a store that sells. Drag to compare.
            </Reveal>
          </div>
          <Reveal className="lg:col-span-8" delay={0.08}>
            <DesignSlider />
          </Reveal>
        </div>
      </section>

      {/* Tools */}
      <section className="overflow-x-clip bg-paper py-24 md:py-36">
        <div data-scene="enter" data-scene-start="0.95" data-scene-end="0.5" className="container-x flex flex-wrap justify-center gap-3">
          {tools.map((t, i) => (
            <span
              key={t}
              className="tool-tile group flex h-14 w-14 items-center justify-center rounded-[16px] border border-line bg-graphite shadow-[0_14px_30px_-12px_rgba(0,0,0,0.9)] transition-[border-color,translate] duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:border-stone/60 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:h-[76px] md:w-[76px] md:rounded-[20px]"
              style={{ "--i": i - (tools.length - 1) / 2 } as CSSProperties}
              title={brandIcons[t].title}
            >
              <BrandGlyph name={t} size={34} className="fill-ash transition-[fill] duration-[360ms] group-hover:fill-ink" />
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

        <ProcessTimeline />

        {landingPage?.fromUsd && (
          <div data-hide-cta>
          <Reveal className="container-x mt-16 flex flex-col items-start justify-between gap-8 border-t border-line pt-12 md:mt-20 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-stone">Landing pages · fixed price</p>
              <p className="font-display mt-3 text-[clamp(2.4rem,1.8rem+2vw,3.6rem)] leading-none">
                <Price usd={landingPage.fromUsd} id={landingPage.slug} />
              </p>
              <p className="mono-note mt-3">One fixed price, live in 3 to 5 days. Business websites and Shopify stores are quoted to your requirements within 24 hours.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/pricing" variant="outline">See pricing</Button>
              <Button href={startWebsiteHref} track="cta_click" trackLabel="home_pricing_start">Start your website</Button>
            </div>
          </Reveal>
          </div>
        )}
      </section>


      {/* Notion Templates */}
      <section className="bg-paper pb-28 md:pb-40" aria-label="Notion templates">
        <div className="container-x">
          <Eyebrow>Greyline Templates</Eyebrow>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
            <Reveal as="h2" className="font-display max-w-[820px] text-[clamp(2.4rem,1.5rem+3vw,4.4rem)] leading-[1.1]">
              Our systems,
              <br />
              <span className="italic text-ash">in your Notion.</span>
            </Reveal>
            <Reveal className="flex flex-col items-start gap-4">
              <p className="mono-note max-w-[380px]">
                Personal Finance and Lead CRM are built in Notion as monochrome graph dashboards and are in visual QA. Agency Operations and the rest follow in build order. Nothing opens for sale until its build passes QA, so the waitlist is the honest way in.
              </p>
              <Button href="/templates" variant="outline">Browse templates</Button>
            </Reveal>
          </div>
          <ul className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {["personal-finance-management-system", "lead-crm-follow-up-system", "agency-operations-dashboard"].map((slug) => templates.find((t) => t.slug === slug)!).map((t, i) => (
              <Reveal as="li" key={t.slug} delay={i * 0.06}>
                <TemplateCard template={t} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Results */}
      <section data-hide-cta className="section-y bg-paper" aria-label="Client results">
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
      <section id="contact" data-hide-cta className="grain section-y overflow-hidden border-t border-line bg-paper">
        <div className="container-x relative z-[2] grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 lg:gap-16">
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
