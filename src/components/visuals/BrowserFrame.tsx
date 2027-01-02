import Image from "next/image";
import type { PortfolioItem } from "@/content/portfolio";
import SiteTile from "@/components/visuals/SiteTile";

/** Screenshots are captured at 1266x520 (top of the live homepage). */
export const SHOT_ASPECT = "aspect-[1266/520]";

function host(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** A quiet browser window around a client site screenshot, shown uncropped. */
export default function BrowserFrame({
  item,
  sizes = "(min-width: 768px) 50vw, 100vw",
  className = "",
  priority = false,
  eager = false,
}: {
  item: PortfolioItem;
  sizes?: string;
  className?: string;
  priority?: boolean;
  /** Load straight away (for images inside scroll-driven tracks). */
  eager?: boolean;
}) {
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-graphite shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9)] transition-[border-color,box-shadow] duration-[560ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:border-stone/50 group-hover:shadow-[0_36px_70px_-28px_rgba(0,0,0,0.95)] group-focus-visible:border-stone/60 ${className}`}>
      <div className="flex h-8 items-center gap-3 border-b border-line px-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="h-2.5 w-2.5 rounded-full bg-stone/40" />
          <i className="h-2.5 w-2.5 rounded-full bg-stone/40" />
          <i className="h-2.5 w-2.5 rounded-full bg-stone/40" />
        </span>
        <span className="mx-auto min-w-0 max-w-[60%] truncate rounded-md bg-bone px-3 py-0.5 font-mono text-[0.68rem] text-stone">
          {host(item.url)}
        </span>
        <span className="hidden w-[42px] sm:block" aria-hidden="true" />
      </div>
      <div className={`relative ${SHOT_ASPECT} overflow-hidden bg-graphite`}>
        {item.image ? (
          <Image
            src={item.image}
            alt={`${item.name} homepage`}
            fill
            priority={priority}
            loading={priority ? undefined : eager ? "eager" : "lazy"}
            sizes={sizes}
            quality={90}
            className="object-cover object-top grayscale-[35%] transition-[scale,translate,filter] duration-[2.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-[3.5%] group-hover:scale-[1.14] group-hover:grayscale-0 group-focus-visible:-translate-y-[3.5%] group-focus-visible:scale-[1.14] group-focus-visible:grayscale-0 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:scale-100"
          />
        ) : (
          <SiteTile item={item} compact className="!p-4" />
        )}
      </div>
    </div>
  );
}
