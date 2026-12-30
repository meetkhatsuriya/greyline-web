import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import { websitePackages } from "@/content/pricing";
import { Price } from "@/components/ui/Price";

/** The core offer: fixed-scope website builds, shown as three cards with the most popular one raised. */
export default function WebsitePackages() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
      {websitePackages.map((p, i) => (
        <Reveal
          key={p.slug}
          delay={i * 0.06}
          className={`relative flex flex-col rounded-[20px] border p-8 md:p-10 ${i === 2 ? "md:col-span-2 lg:col-span-1" : ""} ${
            p.featured
              ? "border-ink/40 bg-[linear-gradient(180deg,#1b1b1b_0%,#111_100%)] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] before:absolute before:inset-x-8 before:top-0 before:h-px before:bg-ink"
              : "border-white/10 bg-[#0d0d0d]"
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-stone">{p.timeline}</p>
            {p.featured && (
              <span className="rounded-full bg-ink px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-paper">Most popular</span>
            )}
          </div>

          <h3 className="font-display mt-8 text-[clamp(1.9rem,1.5rem+1.2vw,2.6rem)] leading-[1]">{p.name}</h3>
          <p className="mt-3 min-h-[3rem] text-[0.95rem] leading-relaxed text-ash">{p.forWho}</p>

          <div className="mt-8 border-t border-white/10 pt-8">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-stone">{p.fromUsd ? "Fixed price" : "Price"}</p>
            <p className="font-display mt-3 text-[clamp(2rem,1.6rem+1vw,2.7rem)] leading-none [font-variant-numeric:lining-nums]">
              {p.fromUsd ? <Price usd={p.fromUsd} id={p.slug} /> : "Custom quote"}
            </p>
            <p className="mt-3 text-xs text-stone">{p.fromUsd ? "One-off payment, no hidden extras" : "Based on your requirements, sent within 24 hours"}</p>
          </div>

          <ul className="mt-8 flex-1 space-y-3.5 border-t border-white/10 pt-8 text-[0.92rem]">
            {p.includes.map((d) => (
              <li key={d} className="flex gap-3 text-ink/90">
                <Check className="mt-[3px] h-4 w-4 shrink-0 text-ash" aria-hidden />
                <span>{d}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Button
              href={`/contact?intent=project&service=${encodeURIComponent("Website Design & Development")}#enquiry`}
              variant={p.featured ? "solid" : "outline"}
              track="cta_click"
              trackLabel={`website_${p.slug}`}
              className="w-full justify-center"
            >
              {p.fromUsd ? "Start this project" : "Get a quote"}
            </Button>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
