import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import BrowserFrame from "@/components/visuals/BrowserFrame";
import type { PortfolioItem } from "@/content/portfolio";

const layout: { col: string }[] = [
  { col: "md:col-span-7" },
  { col: "md:col-span-5 md:mt-16 lg:mt-32" },
  { col: "md:col-span-5" },
  { col: "md:col-span-7 md:mt-16 lg:mt-32" },
  { col: "md:col-span-6" },
  { col: "md:col-span-6 md:mt-12 lg:mt-20" },
];

/** Asymmetric editorial grid of featured client websites. Links open the live sites. */
export default function FeaturedWork({ items }: { items: PortfolioItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12 md:gap-y-24">
      {items.map((item, i) => {
        const l = layout[i % layout.length];
        return (
          <Reveal key={item.slug} className={l.col} delay={(i % 2) * 0.08}>
            <div className="group">
              <div className="relative">
                <Link href={`/work/${item.slug}`} data-cursor="view" data-track="portfolio_click" data-track-label={item.slug} aria-label={`${item.name}: view project profile`} className="block">
                  <BrowserFrame item={item} sizes="(min-width: 768px) 58vw, 100vw" />
                </Link>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="portfolio_click"
                  data-track-label={item.slug}
                  aria-label={`${item.name}: visit live website (opens in a new tab)`}
                  className="eyebrow absolute bottom-4 right-4 flex min-h-11 translate-y-3 items-center gap-2 rounded-full border border-line bg-paper/85 px-4 py-2 text-[0.62rem] text-ink opacity-0 backdrop-blur-sm transition-[translate,opacity] duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] hover:translate-y-0 hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 motion-reduce:transition-none max-md:translate-y-0 max-md:opacity-100"
                >
                  Visit site <ArrowUpRight className="h-3 w-3" aria-hidden />
                </a>
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-6">
                <h3 className="font-display text-[clamp(1.5rem,1.25rem+0.8vw,1.875rem)]"><Link href={`/work/${item.slug}`} className="link-underline">{item.name}</Link></h3>
                <p className="eyebrow shrink-0 text-mute">{item.country}</p>
              </div>
              <p className="mt-1 text-sm text-mute">{item.category} · {item.platform ?? "Website"} · {item.location}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
