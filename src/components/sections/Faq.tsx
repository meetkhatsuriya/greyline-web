import { Plus } from "lucide-react";

export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.q} className="faq-item group border-b border-line">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-7 [&::-webkit-details-marker]:hidden">
            <span className="font-display text-[clamp(1.25rem,1rem+0.8vw,1.75rem)] leading-snug">{f.q}</span>
            <Plus className="mt-2 h-5 w-5 shrink-0 transition-transform duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] group-open:rotate-45 motion-reduce:transition-none" aria-hidden />
          </summary>
          <p className="max-w-2xl pb-8 leading-relaxed text-mute">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
