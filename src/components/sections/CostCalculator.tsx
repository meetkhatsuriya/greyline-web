"use client";

import { useMemo, useState } from "react";
import Button from "@/components/ui/Button";
import { Price, PriceRange } from "@/components/ui/Price";
import { packages, websitePackages } from "@/content/pricing";

/**
 * Scope estimator using only published pricing: landing page fixed price,
 * business/Shopify custom quote in 24 hours, retainer ranges. It never
 * invents an exact price for custom work.
 */
type Kind = "landing" | "business" | "shopify";
type Automation = "none" | "simple" | "multiple";

function Chips<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="eyebrow mb-3 text-stone">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={`inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm transition-[color,border-color,background-color] duration-[360ms] ${value === o.value ? "border-ink bg-ink text-paper" : "border-line text-ash hover:border-stone hover:text-ink"}`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function CostCalculator() {
  const [kind, setKind] = useState<Kind>("business");
  const [pages, setPages] = useState("5");
  const [products, setProducts] = useState("50");
  const [languages, setLanguages] = useState("1");
  const [automation, setAutomation] = useState<Automation>("simple");
  const [growth, setGrowth] = useState(false);

  const landing = websitePackages.find((p) => p.slug === "landing-page");
  const starter = packages.find((p) => p.slug === "digital-growth-starter");
  const engine = packages.find((p) => p.slug === "growth-engine");

  const result = useMemo(() => {
    const scope: string[] = [];
    let timeline = "";
    let route = "";
    if (kind === "landing") {
      scope.push("Single long-form landing page", "Enquiry or WhatsApp form connected to your inbox", "Analytics and conversion tracking");
      timeline = "3–5 days";
      route = "Fixed price, agreed before we start";
    } else if (kind === "business") {
      scope.push(`Business website, around ${pages} pages`, "Enquiry form, WhatsApp and Google Maps", "Domain, analytics and Search Console connected");
      timeline = pages === "5" ? "From 7 days" : "Dated in your written quote";
      route = "Custom quote within 24 hours";
    } else {
      scope.push(`Shopify store, around ${products} products`, "Payments, shipping and taxes set up", "Analytics and Meta/Google tracking");
      timeline = "Typically 2–3 weeks";
      route = "Custom quote within 24 hours";
    }
    if (languages !== "1") scope.push(languages === "2" ? "Arabic / bilingual version (add-on, quoted)" : "Multiple languages (add-on, quoted)");
    if (automation === "simple") scope.push("One simple automation workflow, such as instant lead follow-up");
    if (automation === "multiple") scope.push("Multiple automation workflows, scoped in your proposal");
    if (growth) scope.push("Monthly growth support after launch");
    return { scope, timeline, route };
  }, [kind, pages, products, languages, automation, growth]);

  const service = automation !== "none" && kind === "landing" ? "AI Automation for Business" : "Website Design & Development";
  const details = [
    `Calculator estimate: ${kind === "landing" ? "Landing page" : kind === "business" ? `Business website, around ${pages} pages` : `Shopify store, around ${products} products`}.`,
    `Languages: ${languages}. Automation: ${automation}. Monthly growth support: ${growth ? "yes" : "no"}.`,
    `Route shown: ${result.route}. Timeline shown: ${result.timeline}.`,
  ].join(" ");
  const href = `/contact?intent=project&service=${encodeURIComponent(service)}&details=${encodeURIComponent(details)}#enquiry`;

  return (
    <div className="grid gap-10 rounded-[24px] border border-line bg-bone p-6 sm:p-10 lg:grid-cols-12">
      <div className="space-y-8 lg:col-span-7">
        <Chips label="What do you need?" value={kind} onChange={setKind} options={[
          { value: "landing", label: "Landing page" },
          { value: "business", label: "Business website" },
          { value: "shopify", label: "Shopify store" },
        ]} />
        {kind === "business" && (
          <Chips label="Roughly how many pages?" value={pages} onChange={setPages} options={[
            { value: "5", label: "Up to 5" },
            { value: "10", label: "6–10" },
            { value: "20", label: "10+" },
          ]} />
        )}
        {kind === "shopify" && (
          <Chips label="Roughly how many products?" value={products} onChange={setProducts} options={[
            { value: "50", label: "Up to 50" },
            { value: "200", label: "51–200" },
            { value: "500", label: "200+" },
          ]} />
        )}
        <Chips label="Languages" value={languages} onChange={setLanguages} options={[
          { value: "1", label: "One language" },
          { value: "2", label: "Arabic / bilingual" },
          { value: "3", label: "Multiple" },
        ]} />
        <Chips label="Automation" value={automation} onChange={setAutomation} options={[
          { value: "none", label: "Not yet" },
          { value: "simple", label: "One workflow" },
          { value: "multiple", label: "Several workflows" },
        ]} />
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-ash">
          <input type="checkbox" checked={growth} onChange={(e) => setGrowth(e.target.checked)} className="h-5 w-5 accent-white" />
          Add monthly growth support after launch
        </label>
      </div>

      <div className="border-t border-line pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0" aria-live="polite">
        <p className="eyebrow text-stone">Your route</p>
        <p className="font-display mt-4 text-[clamp(2rem,1.5rem+1.6vw,2.8rem)] leading-[1.05]">
          {kind === "landing" && landing?.fromUsd ? <Price usd={landing.fromUsd} id={landing.slug} /> : "Custom quote"}
        </p>
        <p className="mt-2 text-sm text-mute">{result.route}. Timeline: {result.timeline}.</p>
        {(growth || automation !== "none") && starter && engine && (
          <p className="mt-4 text-sm leading-relaxed text-mute">
            Growth and automation support sits in published retainer ranges:{" "}
            <PriceRange usd={starter.usd} className="text-ink" /> per month for one channel and one workflow,{" "}
            <PriceRange usd={engine.usd} className="text-ink" /> for two channels and up to two workflows. Exact fee confirmed in writing.
          </p>
        )}
        <ul className="mt-6 space-y-2 border-t border-line pt-6 text-sm leading-relaxed text-ash">
          {result.scope.map((s) => (
            <li key={s} className="flex gap-3"><span aria-hidden className="text-stone">—</span>{s}</li>
          ))}
        </ul>
        <div className="mt-8">
          <Button href={href} track="calculator_cta" trackLabel={kind}>Send this scope for a quote</Button>
        </div>
        <p className="mt-4 font-mono text-[0.68rem] leading-relaxed text-stone">Estimate only. Your written proposal confirms exact price and launch date before work starts.</p>
      </div>
    </div>
  );
}
