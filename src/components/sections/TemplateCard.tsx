import Link from "next/link";
import TemplateCover from "@/components/sections/TemplateCover";
import { checkoutFor, isBuyable, statusLabel, waitlistHref, type Template } from "@/content/templates";
import { TemplateApproxNote, TemplateMoney } from "@/components/ui/Price";

/** Buy button: real checkout only when live + link exists, else waitlist. */
export function TemplateBuyButton({ template, className = "" }: { template: Template; className?: string }) {
  const base =
    "btn-sweep group/btn inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-[0.78rem] font-medium uppercase tracking-[0.12em] transition-[color,border-color,scale] duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] active:scale-[0.98] active:duration-[140ms] motion-reduce:active:scale-100";
  if (isBuyable(template)) {
    return (
      <a
        href={checkoutFor(template)}
        target="_blank"
        rel="noopener noreferrer"
        data-track="cta_click"
        data-cursor="buy"
        data-track-label={`template_buy_${template.slug}`}
        className={`${base} bg-ink text-paper [--sweep:var(--color-carbon)] ${className}`}
      >
        {template.price === 0 ? "Get it free" : <>Buy now · <TemplateMoney usd={template.price} /></>}
        <span aria-hidden>&#8599;</span>
      </a>
    );
  }
  return (
    <Link
      href={waitlistHref(template)}
      data-track="cta_click"
      data-track-label={`template_waitlist_${template.slug}`}
      className={`${base} border border-ink/25 text-ink hover:border-ink hover:text-paper focus-visible:border-ink focus-visible:text-paper [--sweep:var(--color-ink)] ${className}`}
    >
      {template.price === 0 ? "Ask for the free link" : "Join the waitlist"}
      <span aria-hidden>&rarr;</span>
    </Link>
  );
}

export function TemplatePrice({ template }: { template: Template }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <TemplateMoney usd={template.price} className="font-display text-3xl leading-none [font-variant-numeric:lining-nums]" />
      {template.compareAt && template.price > 0 && (
        <TemplateMoney usd={template.compareAt} className="font-mono text-sm text-stone line-through" />
      )}
      {!isBuyable(template) && (
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-stone">
          {template.price === 0 ? "Free at launch" : "Launch price · to confirm"}
        </span>
      )}
      {template.price > 0 && (
        <TemplateApproxNote className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-stone" />
      )}
    </p>
  );
}

export default function TemplateCard({ template }: { template: Template }) {
  const buyable = isBuyable(template);
  return (
    <article className="group flex h-full flex-col border border-line bg-bone/40 shadow-[0_18px_44px_-34px_rgba(0,0,0,0.9)] transition-[border-color,translate,box-shadow] duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:border-stone/60 hover:shadow-[0_34px_70px_-36px_rgba(0,0,0,0.95)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <Link href={`/templates/${template.slug}`} className="block" aria-label={`${template.name}: view template`}>
        <TemplateCover motif={template.motif} name={template.name} />
      </Link>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <p className="flex items-center justify-between gap-3 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-stone">
          <span>{template.flagship ? `${template.category} · Flagship` : `${template.category} · Build ${String(template.buildOrder).padStart(2, "0")}`}</span>
          <span className={`rounded-full border px-2.5 py-1 ${buyable ? "border-ash/60 text-ink" : "border-line"}`}>
            {statusLabel(template)}
          </span>
        </p>
        <h3 className="font-display text-[1.65rem] leading-[1.12]">
          <Link href={`/templates/${template.slug}`} className="link-underline">
            {template.name}
          </Link>
        </h3>
        <p className="mono-note flex-1">{template.tagline}</p>
        <TemplatePrice template={template} />
        <div className="flex flex-wrap gap-3 pt-1">
          <TemplateBuyButton template={template} />
          <Link
            href={`/templates/${template.slug}`}
            className="inline-flex min-h-11 items-center font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ash underline decoration-white/30 underline-offset-[6px] transition-colors hover:text-ink hover:decoration-white"
          >
            What&rsquo;s inside
          </Link>
        </div>
      </div>
    </article>
  );
}
