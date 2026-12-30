import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import Button from "@/components/ui/Button";
import Counter from "@/components/motion/Counter";
import { portfolio, portfolioCountries } from "@/content/portfolio";
import { startWebsiteHref } from "@/lib/site";

/** Lifestyle photos taken from each client's live site, in deck order (left to right). */
const deck = ["lunour", "emerald-house-jaipur", "magana", "loukiya", "unsaid"];
/** Real results to show over a card instead of its platform and location (only clients' confirmed numbers). */
const deckResult: Record<string, string> = {
  lunour: "3.1x profitable ROAS",
  magana: "1.9% \u2192 3.2% conversion rate",
};
/** Display names, so every caption uses the same case. */
const deckName: Record<string, string> = { lunour: "Lunour" };
/** Windborne's row: the middle card is largest, the outer ones smallest; x is in card widths from the centre. */
const deckScale = [0.92, 0.98, 1.1, 1, 0.96];
const deckX = [-2.1, -1.1, 0, 1.11, 2.14];

/**
 * Hero, modelled on windborne.solutions: a big headline, short notes either side,
 * and a 3D deck of client photos that spreads into a captioned row as you scroll.
 * The motion is CSS driven by --p, which /scenes.js sets from scroll position.
 */
export default function HomeHero() {
  const cards = deck.map((slug) => portfolio.find((p) => p.slug === slug)!).filter(Boolean);
  /* One wording at every breakpoint: no breakpoint-only sublabels, so desktop,
     laptop and phone all read "27 Websites / 7 Countries / 7 Days". The fuller
     phrases are screen-reader only. */
  const stats = [
    { value: portfolio.length, unit: "Websites", srLabel: "Websites live" },
    { value: portfolioCountries.length, unit: "Countries", srLabel: "Client countries" },
    { value: 7, unit: "Days", srLabel: "Typical launch time" },
  ];

  return (
    <section data-scene="pin" data-scene-fallback="1" className="relative h-[185svh] bg-paper text-ink md:h-[230svh]">
      <div className="grain sticky top-0 flex h-svh flex-col overflow-hidden">
        <div aria-hidden className="hero-glow" />
        <div className="container-x shrink-0 pt-[5.5rem] md:pt-[clamp(7rem,15svh,9.5rem)] [@media(min-width:768px)_and_(max-height:760px)]:pt-[5.5rem]">
          <h1 className="hero-title font-display text-[clamp(2.2rem,10.5vw,3rem)] leading-[1.02] tracking-[-0.015em] md:whitespace-nowrap md:text-[clamp(3rem,5.2vw,6rem)] md:leading-[1]">
            Design. Build. Launch.
          </h1>
        </div>

        <div className="container-x relative flex min-h-0 flex-1 flex-col md:mt-[clamp(1.5rem,6svh,4rem)] md:block [@media(min-width:768px)_and_(max-height:760px)]:mt-4">
          {/* left note */}
          <div className="hero-fade hero-note relative z-30 mt-4 max-w-[300px] shrink-0 md:absolute md:left-[max(1.5rem,4vw)] md:top-[16%] md:mt-0">
            <p className="mono-note">
              A web studio from Dubai. We design and build fast, conversion-focused websites and Shopify stores, live in about a week.
            </p>
            <div className="mt-4 md:mt-6">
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
          <div className="hero-deck relative mt-2 min-h-0 flex-1 md:absolute md:inset-0 md:mt-0">
            {cards.map((c, i) => (
              <figure key={c.slug} className="hero-card" style={{ "--i": i - 2, "--x": deckX[i], "--s": deckScale[i] } as CSSProperties}>
                <div className="hero-card-in" style={{ "--i": i - 2 } as CSSProperties}>
                  <figcaption className="hero-cap hero-cap-top absolute bottom-full left-[-15%] hidden w-[130%] px-[12%] md:block">
                    <span className="hero-cap-name block font-mono text-stone">{deckName[c.slug] ?? c.name}</span>
                    <span className="hero-cap-line block font-mono font-medium text-ink">
                      {deckResult[c.slug] ?? c.location}
                    </span>
                  </figcaption>
                  <Link href={`/work/${c.slug}`} data-cursor="view" aria-label={`${c.name}: view project profile`} className="block rounded-[11.5%/9.2%]">
                    <div className="hero-photo relative aspect-[4/5] overflow-hidden rounded-[11.5%/9.2%] bg-graphite ring-1 ring-white/10">
                      <Image src={`/hero/${c.slug}.webp`} alt={`${c.name}, a website by Greyline Web`} fill priority={i === 2} sizes="(min-width: 768px) 260px, 60vw" className="object-cover" />
                    </div>
                  </Link>
                  {/* Phones land in one row like desktop; captions are hidden there in CSS, names show from tablet up. */}
                  <span className="hero-cap hero-cap-mobile absolute left-[-20%] top-full w-[140%] text-center font-mono text-stone md:hidden">
                    {deckName[c.slug] ?? c.name}
                  </span>
                  <p className="hero-cap hero-cap-sell absolute left-[-15%] top-full hidden w-[130%] px-[12%] font-mono text-stone md:block">{c.sells}</p>
                </div>
              </figure>
            ))}
          </div>
        </div>

        {/* stats: same three, same wording and order at every size, and they
            stay on screen for the whole scene on desktop and phone alike
            (no hero-fade), so rest and final states match. */}
        {/* Typography follows BRAND.md and the Outcomes section below:
            Playfair Display for the number, Geist Mono uppercase label
            (0.72rem, +14% tracking) for the unit, baseline-aligned under
            the brand's thin grey rule. Same at every breakpoint; only
            the number scales. */}
        <dl className="hero-stats container-x flex shrink-0 flex-nowrap items-baseline justify-between gap-x-2 border-t border-line pb-6 pt-4 md:flex-wrap md:justify-center md:gap-x-20 md:gap-y-6 md:pb-12 md:pt-7 [@media(min-width:768px)_and_(max-height:760px)]:pb-6 [@media(min-width:768px)_and_(max-height:760px)]:pt-5">
          {stats.map((s, i) => (
            <div key={s.unit} className="flex items-baseline gap-2 md:gap-2.5">
              <dt className="sr-only">{s.srLabel}</dt>
              <dd className="flex items-baseline gap-2 whitespace-nowrap md:gap-2.5">
                <Counter
                  to={s.value}
                  pad={1}
                  delay={i * 0.08}
                  className="font-display text-[clamp(1.3rem,5.8vw,1.65rem)] leading-none [font-variant-numeric:lining-nums_tabular-nums] md:text-[clamp(1.9rem,1.35rem+1.35vw,2.65rem)]"
                />
                <span aria-hidden className="font-mono text-[clamp(0.58rem,2.65vw,0.72rem)] font-medium uppercase leading-none tracking-[0.14em] text-stone">
                  {s.unit}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
