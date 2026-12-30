import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import Logo from "@/components/brand/Logo";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { portfolio, portfolioCountries } from "@/content/portfolio";
import { pageMeta } from "@/lib/metadata";
import { startWebsiteHref } from "@/lib/site";

export const metadata = pageMeta({
  title: "About: A Website Design Studio in Dubai",
  description: "Greyline Web is a website design and development studio in Dubai. Custom websites and Shopify stores, delivered in about a week, for brands around the world.",
  path: "/about",
});

export default function AboutPage() {
  const blocks = [
    <>
      <span className="text-ink">Greyline Web is a website design and development studio based in Dubai.</span> We design and build business websites, Shopify stores and landing pages for brands that want to look premium online and sell more, without waiting months to launch.
    </>,
    <>
      So far we&rsquo;ve designed and built {portfolio.length} live websites for brands in {portfolioCountries.length} countries: watchmakers and jewellers, fashion and streetwear labels, food and wellness brands, interiors studios and service businesses. Most of them are Shopify stores. That work was earned project by project. You can open the live sites from our Work page and judge the standard for yourself.
    </>,
    <>
      <span className="text-ink">How we work is simple.</span> A short call, a written scope and a fixed price. You approve the homepage design first, we build the rest, and a typical business website goes live in about a week. You own your domain, your accounts and your content from day one.
    </>,
    <>
      Launch is the start, not the finish. When you&rsquo;re ready for more customers, the same team can run your Google and Meta ads, SEO, lead capture, CRM and reporting, so your website keeps working after it goes live.
    </>,
    <>
      We work remotely with clients in the UAE, India, the UK, Europe and Australia. Dubai&rsquo;s time zone overlaps with most of them, and everything else happens in clear written updates.
    </>,
  ];

  return (
    <>
      <PageHero lines={["Our story"]} />
      <section className="bg-paper pb-20 md:pb-28" aria-label="Greyline Web">
        <div className="container-x">
          <Reveal className="relative overflow-hidden rounded-[22px] border border-white/10 bg-[radial-gradient(90%_120%_at_50%_0%,#1c1c1c_0%,#0d0d0d_60%,#0a0a0a_100%)] px-8 py-20 md:py-28">
            <Logo variant="wordmark" className="mx-auto block h-auto w-[min(78%,560px)]" />
            <div className="mx-auto mt-10 flex max-w-[560px] items-center gap-4 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-stone">
              <span className="h-px flex-1 bg-white/15" />
              <span>Design. Build. Launch.</span>
              <span className="h-px flex-1 bg-white/15" />
            </div>
            <p className="mt-4 text-center font-mono text-[0.68rem] uppercase tracking-[0.16em] text-stone/70">Website studio · Dubai · Worldwide</p>
          </Reveal>
        </div>
      </section>
      <section className="bg-paper pb-32 md:pb-44">
        <div className="mx-auto max-w-[680px] px-6">
          <div className="space-y-8 text-justify text-[1.05rem] leading-[1.85] text-ash [hyphens:auto]" lang="en">
            {blocks.map((b, i) => (
              <Reveal key={i} as="p" delay={i * 0.04}>
                {b}
              </Reveal>
            ))}
            <Reveal as="p" className="!mt-12 text-ink">
              Let&rsquo;s build something you&rsquo;re proud to send people to.
            </Reveal>
          </div>
          <Reveal className="mt-12 flex flex-wrap gap-3">
            <Button href={startWebsiteHref}>Start your website</Button>
            <Button href="/work" variant="outline">See our work</Button>
          </Reveal>
          <p className="mt-10 text-sm text-stone">
            Prefer to read the details first? <Link href="/pricing" className="inline-flex min-h-11 items-center underline underline-offset-4">See pricing</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
