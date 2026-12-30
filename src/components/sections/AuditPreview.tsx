import { auditAreas } from "@/content/company";

/**
 * Sample structure of the free growth audit. No scores or client data:
 * it shows exactly what the review covers, in priority order.
 */
export default function AuditPreview() {
  return (
    <div className="overflow-hidden rounded-[24px] border border-line bg-bone shadow-[0_36px_80px_-36px_rgba(0,0,0,0.95)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-5">
        <p>
          <span className="font-display block text-2xl leading-none">Growth audit</span>
          <span className="mt-2 block font-mono text-[0.65rem] uppercase tracking-[0.14em] text-stone">Sample structure · your audit is personalised</span>
        </p>
        <span className="rounded-full border border-line px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ash">Free · no obligation</span>
      </div>
      <ol>
        {auditAreas.map((a, i) => (
          <li key={a.title} className="grid gap-2 border-b border-line px-6 py-5 last:border-b-0 sm:grid-cols-12 sm:items-baseline">
            <span className="eyebrow text-stone sm:col-span-1">{String(i + 1).padStart(2, "0")}</span>
            <span className="font-display text-xl leading-tight sm:col-span-4">{a.title}</span>
            <span className="text-sm leading-relaxed text-mute sm:col-span-5">{a.body}</span>
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-stone sm:col-span-2 sm:text-right">
              {i < 2 ? "Fix first" : i < 5 ? "Then" : "Opportunity"}
            </span>
          </li>
        ))}
      </ol>
      <p className="border-t border-line px-6 py-5 font-mono text-[0.72rem] leading-relaxed text-stone">
        You receive a prioritised summary within five business days of confirming your request, plus a 30-minute walkthrough if you would like one. No logins needed to start.
      </p>
    </div>
  );
}
