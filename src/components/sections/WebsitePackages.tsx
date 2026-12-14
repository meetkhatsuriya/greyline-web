import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import { websitePackages } from "@/content/pricing";
import { Price } from "@/components/ui/Price";

/** The core offer: fixed-scope website builds with launch timelines. */
export default function WebsitePackages({ dark = false }: { dark?: boolean }) {
  const line = dark ? "border-line-dark" : "border-line";
  const muted = dark ? "text-ash" : "text-mute";
  return (
    <div className={`grid border-t ${line} lg:grid-cols-3`}>
      {websitePackages.map((p, i) => (
        <Reveal
          key={p.slug}
          delay={i * 0.06}
          className={`flex flex-col border-b ${line} py-12 lg:border-b-0 lg:px-10 lg:py-14 ${i > 0 ? `lg:border-l` : "lg:pl-0"}`}
        >
          <div className="flex items-center justify-between gap-4">
            <p className="eyebrow text-stone">{p.timeline}</p>
            {p.featured && (
              <span className={`eyebrow rounded-full px-3 py-1 text-[0.6rem] bg-ink text-paper`}>Most popular</span>
            )}
          </div>
          <h3 className="font-display mt-10 text-[clamp(2rem,1.5rem+1.4vw,2.9rem)] leading-[1]">{p.name}</h3>
          <p className={`mt-3 min-h-[3rem] ${muted}`}>{p.forWho}</p>
          <div className={`mt-8 border-t ${line} pt-8`}>
            {p.fromUsd ? (
              <>
                <p className={`text-sm ${muted}`}>From</p>
                <p className="font-display mt-1 text-[clamp(1.9rem,1.5rem+1vw,2.6rem)] leading-none">
                  <Price usd={p.fromUsd} id={p.slug} />
                </p>
                <p className="mt-2 text-xs text-stone">One-off, fixed price</p>
              </>
            ) : (
              <>
                <p className={`text-sm ${muted}`}>Fixed price</p>
                <p className="font-display mt-1 text-[clamp(1.9rem,1.5rem+1vw,2.6rem)] leading-none">Quoted in 24h</p>
                <p className="mt-2 text-xs text-stone">One fixed price, agreed before we start</p>
              </>
            )}
          </div>
          <ul className="mt-10 flex-1 space-y-3 text-[0.95rem]">
            {p.includes.map((d) => (
              <li key={d} className="flex gap-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-stone" aria-hidden />
                <span>{d}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button
              href={`/contact?intent=project&service=${encodeURIComponent("Website Design & Development")}#enquiry`}
              variant={p.featured ? (dark ? "light" : "solid") : dark ? "outline-light" : "outline"}
              track="cta_click"
              trackLabel={`website_${p.slug}`}
            >
              Start {p.name.toLowerCase().startsWith("shopify") ? "your store" : "this project"}
            </Button>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
