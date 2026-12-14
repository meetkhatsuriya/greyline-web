import Image from "next/image";
import type { CSSProperties } from "react";
import Button from "@/components/ui/Button";
import { portfolio, portfolioCountries } from "@/content/portfolio";
import { startWebsiteHref } from "@/lib/site";

/** Lifestyle photos taken from each client's live site, in deck order (left to right). */
const deck = ["arlo-stone", "emerald-house-jaipur", "magana", "loukiya", "unsaid"];

/**
 * Hero, modelled on windborne.solutions: a big headline, short notes either side,
 * and a 3D deck of client photos that spreads into a captioned row as you scroll.
 * The motion is CSS driven by --p, which /scenes.js sets from scroll position.
 */
export default function HomeHero() {
  const cards = deck.map((slug) => portfolio.find((p) => p.slug === slug)!).filter(Boolean);
  const stats = [
    { value: String(portfolio.length), unit: "Websites", label: "Live" },
    { value: String(portfolioCountries.length), unit: "Countries", label: "Clients" },
    { value: "7", unit: "Days", label: "Typical launch" },
  ];

  return (
    <section data-scene="pin" data-scene-min="768" className="relative bg-paper text-ink md:h-[230vh]">
      <div className="flex flex-col md:sticky md:top-0 md:h-svh md:overflow-hidden">
        <div className="container-x pt-28 md:pt-[clamp(7rem,15svh,9.5rem)]">
          <h1 className="hero-title font-display text-[clamp(2.4rem,5.2vw,6rem)] leading-[1] tracking-[-0.015em] md:whitespace-nowrap">
            Design. Build. Launch.
          </h1>
        </div>

        <div className="container-x relative flex-1 md:mt-[clamp(1.5rem,6svh,4rem)]">
          {/* left note */}
          <div className="hero-fade relative z-30 mt-8 max-w-[300px] md:absolute md:left-[max(1.5rem,4vw)] md:top-[16%] md:mt-0">
            <p className="mono-note">
              A web studio from Dubai. We design and build fast, conversion-focused websites and Shopify stores, live in about a week.
            </p>
            <div className="mt-6">
              <Button href={startWebsiteHref} track="cta_click" trackLabel="hero_start_website">Start your website</Button>
            </div>
          </div>

          {/* right note */}
          <p className="mono-note hero-fade z-30 hidden text-right md:absolute md:right-[max(1.5rem,4vw)] md:top-[16%] md:block">
            Websites &amp; Shopify
            <br />
            stores for brands
            <br />
            in {portfolioCountries.length} countries
          </p>

          {/* the deck */}
          <div className="hero-deck relative mt-10 h-[78vw] [perspective:1400px] md:absolute md:inset-0 md:mt-0 md:h-auto">
            {cards.map((c, i) => (
              <figure key={c.slug} className="hero-card" style={{ "--i": i - 2 } as CSSProperties}>
                <div className="hero-card-in" style={{ "--i": i - 2 } as CSSProperties}>
                  <figcaption className="hero-cap absolute bottom-full left-0 hidden w-full pb-3 md:block">
                    <span className="block font-mono text-[0.68rem] uppercase tracking-[0.12em] text-stone">{c.name}</span>
                    <span className="mt-1 block font-mono text-[0.72rem] text-ink">
                      {c.platform ? `${c.platform} · ` : ""}
                      {c.location}
                    </span>
                  </figcaption>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[14px] bg-graphite shadow-[0_24px_40px_-24px_rgba(0,0,0,0.9)] ring-1 ring-white/10">
                    <Image src={`/hero/${c.slug}.webp`} alt={`${c.name}, a website by Greyline Web`} fill priority={i === 2} sizes="(min-width: 768px) 230px, 42vw" className="object-cover" />
                  </div>
                  <p className="hero-cap mono-note absolute left-0 top-full hidden w-full pt-3 !text-[0.72rem] !leading-[1.55] md:block">{c.sells}</p>
                </div>
              </figure>
            ))}
          </div>
        </div>

        {/* stats */}
        <dl className="hero-fade container-x flex flex-wrap items-start justify-center gap-x-12 gap-y-6 pb-10 pt-8 md:gap-x-16 md:pb-12">
          {stats.map((s) => (
            <div key={s.unit} className="flex items-start gap-1.5">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-[clamp(1.5rem,1.1rem+1.2vw,2.1rem)] leading-none [font-variant-numeric:lining-nums]">
                {s.value} <span className="italic text-ash">{s.unit}</span>
              </dd>
              <dd aria-hidden className="pt-0.5 font-mono text-[0.62rem] uppercase leading-none tracking-[0.1em] text-stone">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
