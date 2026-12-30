"use client";

import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import { packages } from "@/content/pricing";
import { CurrencySwitcher, PriceRange } from "@/components/ui/Price";

export default function PricingTiers() {
  return (
    <div>
      <div className="mb-12 flex flex-wrap items-center justify-between gap-6">
        <p className="eyebrow text-mute">Monthly retainers · indicative</p>
        <CurrencySwitcher />
      </div>

      <div className="grid grid-cols-1 border-t border-line md:grid-cols-2 lg:grid-cols-3">
        {packages.map((p, i) => {
          return (
            <article
              key={p.slug}
              id={p.slug}
              className={`flex h-full flex-col border-b border-line py-12 md:px-8 lg:border-b-0 lg:px-10 lg:py-14 ${i === 2 ? "md:col-span-2 lg:col-span-1" : ""} ${i > 0 ? "lg:border-l" : "lg:pl-0"} ${p.featured ? "relative bg-bone/60 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-ink lg:before:inset-x-10" : ""}`}
            >
              <div className="flex items-center justify-between gap-4">
                <p className="eyebrow text-stone">0{i + 1}</p>
                {p.featured && <span className="eyebrow rounded-full bg-ink px-3 py-1 text-[0.6rem] text-paper">Recommended</span>}
              </div>
              <h3 className="font-display mt-10 text-[clamp(2rem,1.5rem+1.4vw,2.9rem)] leading-[1]">{p.name}</h3>
              <p className="mt-3 min-h-[3rem] text-mute">{p.forWho}</p>
              <div className="mt-8 border-t border-line pt-8">
                <p className="text-sm text-mute">From</p>
                <p className="font-display mt-1 text-[clamp(1.9rem,1.5rem+1vw,2.6rem)] leading-none" aria-live="polite">
                  <PriceRange usd={p.usd} plus={p.plus} />
                </p>
                <p className="mt-2 text-xs text-stone">per month</p>
              </div>
              <ul className="mt-10 flex-1 space-y-3 text-[0.95rem]">
                {p.deliverables.map((d) => (
                  <li key={d} className="flex gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-stone" aria-hidden />
                    <span>{d}</span>
                  </li>
                ))}
                <li className="flex gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-stone" aria-hidden />
                  <span>{p.cadence}</span>
                </li>
              </ul>
              <p className="mt-10 text-xs text-mute">
                <span className="eyebrow text-stone">Suits:</span> {p.bestFor.join(", ")}
              </p>
              <div className="mt-8">
                <Button href={`/contact?intent=discovery-call#enquiry`} variant={p.featured ? "solid" : "outline"} track="cta_click" trackLabel={`pricing_${p.slug}`}>
                  Discuss {p.name.split(" ").slice(-1)[0]}
                </Button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
