import type { TemplateMotif } from "@/content/templates";

/**
 * Monochrome CSS/SVG mockup of a Notion workspace, one motif per template.
 * No external screenshots: the cover is drawn, so it always matches the
 * black editorial theme and never shows a fake product photo.
 */
export default function TemplateCover({
  motif,
  name,
  large = false,
}: {
  motif: TemplateMotif;
  name: string;
  large?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={`${name} Notion template preview mockup`}
      className="relative aspect-[4/3] w-full overflow-hidden border border-line bg-graphite"
    >
      {/* radial light + grain feel, matching hero */}
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(90%_80%_at_50%_0%,rgba(255,255,255,0.09),transparent_60%)]" />
      {/* Notion window chrome */}
      <div aria-hidden className="absolute inset-x-0 top-0 flex items-center gap-2 border-b border-line bg-bone/80 px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-stone/70" />
        <span className="h-2 w-2 rounded-full bg-stone/40" />
        <span className="h-2 w-2 rounded-full bg-stone/25" />
        <span className="ml-3 truncate font-mono text-[0.62rem] uppercase tracking-[0.14em] text-stone">
          Notion · {name}
        </span>
      </div>
      <div aria-hidden className={`absolute inset-0 ${large ? "p-6 pt-16 sm:p-10 sm:pt-20" : "p-5 pt-14"}`}>
        <Motif motif={motif} />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-[560ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
        style={{ background: "radial-gradient(70% 60% at 50% 40%, rgba(255,255,255,0.10), transparent 70%)" }}
      />
    </div>
  );
}

const bar = "rounded-sm bg-ash/50";
const faint = "rounded-sm bg-ash/20";
const panel = "border border-line bg-bone/70";

function Motif({ motif }: { motif: TemplateMotif }) {
  switch (motif) {
    case "pipeline":
      /* Lead CRM dashboard hub: Greyline monochrome, labelled demo QA figures. */
      return (
        <div className="flex h-full flex-col gap-2.5 bg-[#0f0f0f] p-3 text-[#fefefe] sm:p-4">
          <div className="flex items-center justify-between gap-3">
            <span className="font-display text-base leading-none sm:text-lg">Every lead, owned.</span>
            <span className="shrink-0 rounded-full border border-[#8a8a8a] bg-[#1a1a1a] px-2 py-0.5 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-[#c2c2c2]">
              Demo QA
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[["Open", "267,000"], ["Weighted", "128,050"], ["Won", "77,000"]].map(([label, value]) => (
              <div key={label} className="min-w-0 border border-[#262626] bg-bone p-2.5">
                <span className="block truncate font-mono text-[0.5rem] uppercase tracking-[0.1em] text-[#8a8a8a]">{label} · AED</span>
                <span className="font-display mt-1 block truncate text-sm leading-none sm:text-lg">{value}</span>
              </div>
            ))}
          </div>
          <div className="grid flex-1 grid-cols-4 gap-2">
            {["New", "Contacted", "Quoted", "Won"].map((col, i) => (
              <div key={col} className="flex min-w-0 flex-col gap-1.5 border border-[#262626] bg-bone p-2">
                <span className="truncate font-mono text-[0.48rem] uppercase tracking-[0.08em] text-[#8a8a8a]">{col}</span>
                {Array.from({ length: 3 - (i % 2) }).map((_, j) => (
                  <span key={j} className={`block h-4 w-full sm:h-5 ${j === 0 && i < 2 ? "bg-[#fefefe]" : "bg-[#3a3a3a]"}`} />
                ))}
              </div>
            ))}
          </div>
          <span className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-[#8a8a8a]">
            5 hot leads · 4 overdue follow-ups
          </span>
        </div>
      );
    case "planner":
      return (
        <div className="flex h-full flex-col gap-2.5">
          {["Brief", "Design", "Build", "Launch"].map((step, i) => (
            <div key={step} className="flex items-center gap-3">
              <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[0.55rem] ${i < 2 ? "border-ink bg-ink text-paper" : "border-line text-stone"}`}>
                {i + 1}
              </span>
              <span className="w-16 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-ash">{step}</span>
              <span className={`${i < 2 ? bar : faint} block h-2.5`} style={{ width: `${72 - i * 14}%` }} />
            </div>
          ))}
        </div>
      );
    case "calendar":
      return (
        <div className="grid h-full grid-cols-7 gap-1.5">
          {Array.from({ length: 28 }).map((_, i) => (
            <span key={i} className={`${panel} flex items-start p-1.5`}>
              <span className={`block h-1.5 w-full ${i % 5 === 0 ? bar : i % 3 === 0 ? faint : "bg-transparent"}`} />
            </span>
          ))}
        </div>
      );
    case "onboarding":
      return (
        <div className="flex h-full flex-col justify-center gap-3">
          {["Welcome pack sent", "Intake form complete", "Assets received", "Kickoff booked"].map((item, i) => (
            <div key={item} className="flex items-center gap-3">
              <span className={`flex h-5 w-5 shrink-0 items-center justify-center border font-mono text-[0.6rem] ${i < 3 ? "border-ink bg-ink text-paper" : "border-line text-transparent"}`}>✓</span>
              <span className={`font-mono text-[0.65rem] uppercase tracking-[0.1em] ${i < 3 ? "text-ash" : "text-stone"}`}>{item}</span>
            </div>
          ))}
        </div>
      );
    case "dashboard":
      return (
        <div className="grid h-full grid-cols-3 gap-2.5">
          {["Clients", "Pipeline", "Capacity"].map((label, i) => (
            <div key={label} className={`${panel} flex flex-col justify-between p-3`}>
              <span className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-stone">{label}</span>
              <span className="font-display text-2xl leading-none text-ink">{[27, 12, 84][i]}{i === 2 ? "%" : ""}</span>
              <span className={`${bar} block h-1.5`} style={{ width: `${55 + i * 18}%` }} />
            </div>
          ))}
          <div className={`${panel} col-span-3 flex items-end gap-1.5 p-3`}>
            {[35, 55, 45, 70, 60, 85, 100].map((h, i) => (
              <span key={i} className={`${i === 6 ? bar : faint} block w-full`} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      );
    case "store":
      return (
        <div className="grid h-full grid-cols-3 gap-2.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className={`${panel} flex flex-col gap-2 p-2.5`}>
              <span className={`${i % 2 ? faint : bar} block aspect-square w-full`} />
              <span className={`${faint} block h-2 w-4/5`} />
              <span className={`${faint} block h-2 w-2/5`} />
            </div>
          ))}
        </div>
      );
    case "finance":
      /* Flagship Personal Finance dashboard: Greyline monochrome, matching Notion V3. */
      return (
        <div className="flex h-full flex-col gap-2.5 bg-[#0f0f0f] p-3 text-[#fefefe] sm:p-4">
          <div className="flex items-center justify-between gap-3">
            <span className="font-display text-base leading-none sm:text-lg">Your money, at a glance.</span>
            <span className="rounded-full border border-[#8a8a8a] bg-[#1a1a1a] px-2 py-0.5 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-[#c2c2c2]">
              AED · USD · INR
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[["Balance", "48,250"], ["Saved", "35%"], ["Budget left", "6,580"]].map(([label, value]) => (
              <div key={label} className="border border-[#262626] bg-bone p-2.5">
                <span className="block font-mono text-[0.5rem] uppercase tracking-[0.1em] text-[#8a8a8a]">{label}</span>
                <span className="font-display mt-1 block text-base leading-none sm:text-xl">{value}</span>
              </div>
            ))}
          </div>
          <div className="grid flex-1 grid-cols-5 gap-2">
            <div className="col-span-3 flex items-end gap-1.5 border border-[#262626] bg-bone p-2.5">
              {[45, 62, 55, 78, 70, 95].map((h, i) => (
                <span key={i} className="flex h-full flex-1 items-end justify-center gap-0.5">
                  <span className="w-1.5 bg-[#fefefe] sm:w-2" style={{ height: `${h}%` }} />
                  <span className="w-1.5 bg-[#8a8a8a] sm:w-2" style={{ height: `${Math.round(h * 0.68)}%` }} />
                </span>
              ))}
            </div>
            <div className="col-span-2 flex flex-col justify-center gap-2.5 border border-[#262626] bg-bone p-2.5">
              {[72, 45, 88].map((pct) => (
                <span key={pct} className="block h-1.5 bg-[#262626]">
                  <span className="block h-full bg-[#fefefe]" style={{ width: `${pct}%` }} />
                </span>
              ))}
              <span className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-[#8a8a8a]">Goals</span>
            </div>
          </div>
        </div>
      );
    case "workflow":
      return (
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden>
          <path d="M40 90 H110 M150 90 H210 M250 90 H295 M130 90 V40 H230 M130 90 V140 H230" fill="none" stroke="#3a3a3a" strokeWidth="1.5" />
          {[
            [40, 90, "Enquiry"], [130, 90, "AI"], [230, 40, "Book"], [230, 140, "CRM"], [295, 90, "Human"],
          ].map(([x, y, label]) => (
            <g key={label as string}>
              <circle cx={x as number} cy={y as number} r="17" fill="#141414" stroke="#8a8a8a" strokeWidth="1" />
              <text x={x as number} y={(y as number) + 34} textAnchor="middle" fill="#8a8a8a" fontSize="9" fontFamily="monospace" letterSpacing="1">
                {(label as string).toUpperCase()}
              </text>
            </g>
          ))}
        </svg>
      );
    case "bundle":
      return (
        <div className="relative h-full">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`${panel} absolute flex flex-col gap-2 p-4`}
              style={{ inset: `${i * 16}% ${i * 8}% ${32 - i * 14}% ${i * 8}%`, zIndex: i }}
            >
              <span className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-stone">
                {["CRM & Leads", "Agency Ops", "AI Workflows"][i]}
              </span>
              <span className={`${bar} block h-2.5 w-3/5`} />
              <span className={`${faint} block h-2.5 w-4/5`} />
            </div>
          ))}
        </div>
      );
    case "checklist":
    default:
      return (
        <div className="flex h-full flex-col justify-center gap-3">
          {["This week: 3 priorities", "Leads: follow up today", "Content: 2 posts drafted", "Numbers: reviewed"].map((item, i) => (
            <div key={item} className="flex items-center gap-3">
              <span className={`flex h-5 w-5 shrink-0 items-center justify-center border font-mono text-[0.6rem] ${i < 2 ? "border-ink bg-ink text-paper" : "border-line text-transparent"}`}>✓</span>
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ash">{item}</span>
            </div>
          ))}
        </div>
      );
  }
}
