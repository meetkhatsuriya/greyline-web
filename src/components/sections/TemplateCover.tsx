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
      <span aria-hidden className="absolute right-4 top-12 z-[2] rounded-full border border-stone/50 bg-bone/90 px-2 py-0.5 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-ash">Preview · Demo data</span>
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
      /* Lead CRM graph dashboard: monochrome, labelled demo QA figures. */
      return (
        <div className="flex h-full flex-col gap-2 overflow-hidden bg-[#0f0f0f] p-2.5 text-[#fefefe] sm:p-4">
          <div className="flex items-center justify-between gap-3">
            <span className="font-display text-[0.95rem] leading-none sm:text-lg">Every lead, graphed.</span>
            <span className="shrink-0 rounded-full border border-[#8a8a8a] bg-[#1a1a1a] px-2 py-0.5 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-[#c2c2c2]">
              Preview · Demo
            </span>
          </div>
          <div className="grid grid-cols-5 gap-1">
            {["Dash", "Pipe", "Follow", "Reports", "Review"].map((item, i) => (
              <span key={item} className={`truncate px-1 py-1 text-center font-mono text-[0.45rem] uppercase tracking-[0.06em] ${i === 0 ? "bg-[#fefefe] text-[#0f0f0f]" : "border border-[#262626] text-[#c2c2c2]"}`}>
                {item}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[["Open", "267,000"], ["Weighted", "128,050"], ["Won", "77,000"]].map(([label, value]) => (
              <div key={label} className="min-w-0 border border-[#262626] bg-bone p-2 sm:p-2.5">
                <span className="block truncate font-mono text-[0.5rem] uppercase tracking-[0.1em] text-[#8a8a8a]">{label} · AED</span>
                <span className="font-display mt-1 block truncate text-[0.8rem] leading-none sm:text-lg">{value}</span>
              </div>
            ))}
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-5 gap-2 overflow-hidden">
            <div className="col-span-2 flex items-end gap-1 border border-[#262626] bg-bone p-2.5">
              {[42, 58, 50, 76, 100].map((h, i) => (
                <span key={i} className={`flex-1 ${i === 4 ? "bg-[#fefefe]" : "bg-[#8a8a8a]"}`} style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="col-span-2 border border-[#262626] bg-bone p-2.5">
              <svg viewBox="0 0 100 60" className="h-full w-full" preserveAspectRatio="none" aria-hidden>
                <polyline points="2,48 26,36 50,42 74,22 98,10" fill="none" stroke="#fefefe" strokeWidth="2.5" />
              </svg>
            </div>
            <div className="flex items-center justify-center border border-[#262626] bg-bone p-2">
              <svg viewBox="0 0 80 80" className="h-9 w-9 shrink-0 -rotate-90 sm:h-14 sm:w-14" aria-hidden>
                <circle cx="40" cy="40" r="32" fill="none" stroke="#262626" strokeWidth="13" />
                <circle cx="40" cy="40" r="32" fill="none" stroke="#fefefe" strokeWidth="13" strokeDasharray="78 201" />
                <circle cx="40" cy="40" r="32" fill="none" stroke="#8a8a8a" strokeWidth="13" strokeDasharray="58 201" strokeDashoffset="-78" />
              </svg>
            </div>
          </div>
          <span className="hidden shrink-0 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-[#8a8a8a] sm:block">
            Quick Add · Capture / Follow up / Sell · 16 grey charts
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
          {["Active clients · Demo", "Active projects · Demo", "Outstanding AED · Demo"].map((label, i) => (
            <div key={label} className={`${panel} flex flex-col justify-between p-3`}>
              <span className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-stone">{label}</span>
              <span className="font-display text-2xl leading-none text-ink">{[5, 6, 88][i]}{i === 2 ? "K" : ""}</span>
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
      /* Flagship Personal Finance graph dashboard: monochrome, demo QA totals. */
      return (
        <div className="flex h-full flex-col gap-2.5 bg-[#0f0f0f] p-2.5 text-[#fefefe] sm:p-4">
          <div className="flex items-center justify-between gap-3">
            <span className="font-display text-[0.95rem] leading-none sm:text-lg">Your money, graphed.</span>
            <span className="shrink-0 rounded-full border border-[#8a8a8a] bg-[#1a1a1a] px-2 py-0.5 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-[#c2c2c2]">
              Preview · Demo
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[["Income", "19,407"], ["Expenses", "6,432.24"], ["Net saved", "12,974.76"]].map(([label, value]) => (
              <div key={label} className="min-w-0 border border-[#262626] bg-bone p-2 sm:p-2.5">
                <span className="block truncate font-mono text-[0.5rem] uppercase tracking-[0.1em] text-[#8a8a8a]">{label} · AED</span>
                <span className="font-display mt-1 block truncate text-[0.8rem] leading-none sm:text-lg">{value}</span>
              </div>
            ))}
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-5 gap-2 overflow-hidden">
            <div className="flex items-center justify-center border border-[#262626] bg-bone p-2">
              <svg viewBox="0 0 80 80" className="h-9 w-9 shrink-0 -rotate-90 sm:h-14 sm:w-14" aria-hidden>
                <circle cx="40" cy="40" r="32" fill="none" stroke="#262626" strokeWidth="13" />
                <circle cx="40" cy="40" r="32" fill="none" stroke="#fefefe" strokeWidth="13" strokeDasharray="84 201" />
                <circle cx="40" cy="40" r="32" fill="none" stroke="#8a8a8a" strokeWidth="13" strokeDasharray="54 201" strokeDashoffset="-84" />
              </svg>
            </div>
            <div className="col-span-2 flex items-end gap-1 border border-[#262626] bg-bone p-2.5">
              {[62, 74, 68, 86, 100].map((h, i) => (
                <span key={i} className="flex h-full flex-1 flex-col justify-end">
                  <span className="w-full bg-[#8a8a8a]" style={{ height: `${Math.round(h * 0.4)}%` }} />
                  <span className="w-full bg-[#fefefe]" style={{ height: `${Math.round(h * 0.6)}%` }} />
                </span>
              ))}
            </div>
            <div className="col-span-2 border border-[#262626] bg-bone p-2.5">
              <svg viewBox="0 0 100 60" className="h-full w-full" preserveAspectRatio="none" aria-hidden>
                <polyline points="2,50 26,40 50,44 74,26 98,10" fill="none" stroke="#fefefe" strokeWidth="2.5" />
              </svg>
            </div>
          </div>
          <span className="hidden shrink-0 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-[#8a8a8a] sm:block">
            Donut · Month cards · Budget vs actual · Quick actions
          </span>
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
