import Image from "next/image";
import type { PortfolioItem } from "@/content/portfolio";
import { domainOf } from "@/content/portfolio";

const tones = {
  ink: "bg-[#0b0b0b] text-ink",
  graphite: "bg-graphite text-ink",
  bone: "bg-bone text-ink",
  stone: "bg-[#1a1a1a] text-ink",
} as const;
export type Tone = keyof typeof tones;

/**
 * Editorial tile for a portfolio site. Shows the project screenshot when
 * `image` is set; otherwise a typographic composition of the brand name.
 */
export default function SiteTile({ item, tone = "graphite", className = "", sizes = "50vw", compact = false }: { item: PortfolioItem; tone?: Tone; className?: string; sizes?: string; compact?: boolean }) {
  if (item.image) {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-graphite ${className}`}>
        <Image src={item.image} alt={`${item.name} website`} fill className="object-cover object-top" sizes={sizes} />
      </div>
    );
  }
  const dark = true;
  return (
    <div className={`grain relative flex h-full w-full flex-col justify-between overflow-hidden p-6 md:p-8 ${tones[tone]} ${className}`}>
      <div className="flex items-center justify-between gap-4">
        <span className={`eyebrow text-[0.62rem] ${dark ? "text-stone" : "text-mute"}`}>{domainOf(item.url)}</span>
        <span className={`eyebrow text-[0.62rem] ${dark ? "text-stone" : "text-mute"}`}>{item.platform ?? "Website"}</span>
      </div>
      <p className={`font-display leading-[0.95] tracking-tight ${compact ? "text-[2.1rem]" : "text-[clamp(2rem,1rem+3.2vw,4.75rem)]"}`}>{item.name}</p>
      <div className={`flex items-end justify-between gap-4 border-t pt-4 text-xs ${dark ? "border-line-dark text-ash" : "border-line text-mute"}`}>
        <span>{item.sells}</span>
        <span className="shrink-0">{item.location}</span>
      </div>
    </div>
  );
}
