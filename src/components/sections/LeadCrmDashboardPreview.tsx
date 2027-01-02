/**
 * Drawn preview of the Lead CRM and Follow-Up System graph dashboard.
 * Greyline monochrome only: black, white and grey. Figures are the
 * labelled demo QA totals (open pipeline AED 267,000, weighted
 * AED 128,050, won AED 77,000). Chart shapes are illustrative demo
 * shapes. This is a CSS and SVG preview mockup, not a screenshot of
 * the Notion workspace and not a real pipeline.
 */

const kpis = [
  { label: "Open pipeline · AED", value: "267,000", note: "Total quoted value · Demo" },
  { label: "Weighted · AED demo", value: "128,050", note: "Adjusted by stage chance" },
  { label: "Won · AED demo", value: "77,000", note: "Closed demo revenue" },
];

const navHub = ["Dashboard", "Pipeline", "Follow-ups", "Reports", "Review"];

const quickAdd = [
  { group: "Capture", items: ["+ Lead", "+ Enquiry"] },
  { group: "Follow up", items: ["+ Call", "+ Task"] },
  { group: "Sell", items: ["+ Quote", "+ Review"] },
];

const pipelineColumns = [42, 58, 50, 76, 68, 100];
const wonColumns = [30, 46, 38, 62, 55, 82];

const stages = [
  { name: "New", width: "82%" },
  { name: "Contacted", width: "64%" },
  { name: "Quoted", width: "48%" },
  { name: "Won", width: "34%" },
];

const board = ["New", "Contacted", "Quoted", "Won"];

const panel = "border border-[#262626] bg-bone p-4";
const label = "font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#8a8a8a]";

function LineChart({ points, caption }: { points: string; caption: string }) {
  const coords = points.split(" ").map((pair) => pair.split(",").map(Number));
  return (
    <>
      <svg viewBox="0 0 220 96" className="mt-4 h-28 w-full" role="presentation" preserveAspectRatio="none">
        {[24, 48, 72].map((y) => (
          <line key={y} x1="0" y1={y} x2="220" y2={y} stroke="#262626" strokeWidth="1" />
        ))}
        <polyline points={points} fill="none" stroke="#fefefe" strokeWidth="2.5" />
        {coords.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="3.5" fill="#0f0f0f" stroke="#fefefe" strokeWidth="2" />
        ))}
      </svg>
      <p className="mt-2 font-mono text-[0.52rem] uppercase tracking-[0.1em] text-[#8a8a8a]">{caption}</p>
    </>
  );
}

function ColumnChart({ values, caption }: { values: number[]; caption: string }) {
  return (
    <>
      <div className="mt-4 flex h-28 items-end gap-2">
        {values.map((h, i) => (
          <div key={i} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2">
            <span
              className={`w-full max-w-6 ${i === values.length - 1 ? "bg-[#fefefe]" : "bg-[#8a8a8a]"}`}
              style={{ height: `${h}%` }}
            />
            <span className="font-mono text-[0.52rem] uppercase text-[#8a8a8a]">M{i + 1}</span>
          </div>
        ))}
      </div>
      <p className="mt-2 font-mono text-[0.52rem] uppercase tracking-[0.1em] text-[#8a8a8a]">{caption}</p>
    </>
  );
}

function SourceDonut() {
  return (
    <div className="relative h-28 w-28 shrink-0">
      <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90" role="presentation">
        <circle cx="40" cy="40" r="32" fill="none" stroke="#262626" strokeWidth="12" />
        <circle cx="40" cy="40" r="32" fill="none" stroke="#fefefe" strokeWidth="12" strokeDasharray="78 201" />
        <circle cx="40" cy="40" r="32" fill="none" stroke="#8a8a8a" strokeWidth="12" strokeDasharray="58 201" strokeDashoffset="-78" />
        <circle cx="40" cy="40" r="32" fill="none" stroke="#5a5a5a" strokeWidth="12" strokeDasharray="40 201" strokeDashoffset="-136" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-[#8a8a8a]">Sources</span>
        <span className="font-display text-sm leading-tight">Demo</span>
      </div>
    </div>
  );
}

export default function LeadCrmDashboardPreview({ compact = false }: { compact?: boolean }) {
  return (
    <figure className="w-full max-w-full overflow-hidden border border-[#2a2a2a]/40 bg-[#0f0f0f] text-[#fefefe] shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
      <div aria-hidden className="flex items-center gap-2 border-b border-[#262626] bg-[#141414] px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-[#fefefe]" />
        <span className="h-2 w-2 rounded-full bg-[#8a8a8a]" />
        <span className="h-2 w-2 rounded-full bg-[#5a5a5a]" />
        <span className="ml-3 min-w-0 truncate font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#8a8a8a]">
          Notion · Lead CRM · Graph dashboard
        </span>
        <span className="ml-auto shrink-0 rounded-full border border-[#fefefe]/50 px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[#c2c2c2]">
          Preview · Demo data
        </span>
      </div>

      <div aria-hidden className={`grid grid-cols-1 ${compact ? "" : "md:grid-cols-[150px_minmax(0,1fr)]"}`}>
        {!compact && (
          <aside className="hidden border-r border-[#262626] bg-[#0a0a0a] p-4 md:block">
            <p className="font-display text-lg leading-tight">Pipeline hub</p>
            <p className="mt-1 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
              28 views · 16 charts
            </p>
            <p className={`${label} mt-6`}>Quick Add</p>
            {quickAdd.map((section) => (
              <div key={section.group} className="mt-4">
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[#c2c2c2]">
                  {section.group}
                </p>
                <ul className="mt-2 space-y-2">
                  {section.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-[#3a3a3a] px-3 py-1.5 text-center font-mono text-[0.58rem] uppercase tracking-[0.08em] text-[#c2c2c2]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </aside>
        )}

        <div className="min-w-0 p-4 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <p className="font-display text-2xl leading-none sm:text-3xl">Every lead, graphed.</p>
              <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
                Dashboard and Reports · 28 views · 16 grey charts
              </p>
            </div>
            <span className="rounded-full border border-[#8a8a8a] bg-[#1a1a1a] px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-[#c2c2c2]">
              Hot and overdue first
            </span>
          </div>

          <ul className="mt-4 grid grid-cols-5 gap-1.5">
            {navHub.map((item, i) => (
              <li
                key={item}
                className={`min-w-0 truncate px-0.5 py-2 text-center font-mono text-[0.44rem] uppercase tracking-normal min-[420px]:text-[0.52rem] sm:px-1.5 sm:text-[0.58rem] sm:tracking-[0.06em] ${
                  i === 0 ? "bg-ink text-paper" : "border border-[#262626] bg-bone text-[#c2c2c2]"
                }`}
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-2 font-mono text-[0.52rem] uppercase tracking-[0.1em] text-[#8a8a8a]">
            Five column navigation hub · Quick Add: Capture / Follow up / Sell
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-2.5">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="min-w-0 border border-[#262626] bg-bone p-2.5 sm:p-3.5">
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[#8a8a8a]">{kpi.label}</p>
                <p className="font-display mt-2 text-[0.85rem] leading-none [font-variant-numeric:lining-nums] min-[420px]:text-base sm:text-lg">
                  {kpi.value}
                </p>
                <p className="mt-2 text-[0.68rem] text-[#c2c2c2]">{kpi.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-2.5 border border-[#3a3a3a] bg-[#141414] p-4">
            <p className={label}>How to read pipeline revenue</p>
            <p className="mt-2 text-[0.78rem] leading-relaxed text-[#c2c2c2]">
              Open pipeline is the full quoted value still in play. Weighted pipeline adjusts each
              deal by its stage chance, so it reads closer to expected revenue. Won is closed demo
              revenue. All three figures above are labelled demo data.
            </p>
          </div>

          <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
            <div className={panel}>
              <p className={label}>Monthly pipeline value · Columns</p>
              <ColumnChart values={pipelineColumns} caption="Pipeline value by month · Demo shape" />
            </div>
            <div className={panel}>
              <p className={label}>Monthly leads · Line</p>
              <LineChart points="4,72 44,58 84,66 124,40 164,48 216,20" caption="New leads by month · Demo shape" />
            </div>
          </div>

          <div className="mt-2.5 grid gap-2.5 lg:grid-cols-5">
            <div className={`${panel} lg:col-span-2`}>
              <p className={label}>Leads by source · Donut</p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <SourceDonut />
                <ul className="min-w-0 space-y-2 text-[0.72rem] text-[#c2c2c2]">
                  <li><span className="text-[#fefefe]">■</span> Website</li>
                  <li><span className="text-[#8a8a8a]">■</span> WhatsApp</li>
                  <li><span className="text-[#5a5a5a]">■</span> Referral</li>
                  <li><span className="text-[#3a3a3a]">■</span> Other</li>
                </ul>
              </div>
            </div>

            <div className={`${panel} lg:col-span-3`}>
              <p className={label}>Pipeline by stage · Chart</p>
              <ul className="mt-4 space-y-3.5">
                {stages.map((stage, i) => (
                  <li key={stage.name}>
                    <div className="flex justify-between gap-3 text-[0.72rem] text-[#c2c2c2]">
                      <span>{stage.name}</span>
                      <span className="font-mono text-[0.58rem] uppercase tracking-[0.08em] text-[#8a8a8a]">Demo</span>
                    </div>
                    <div className="mt-1.5 h-2 bg-[#262626]">
                      <div
                        className={i === stages.length - 1 ? "h-full bg-[#fefefe]" : "h-full bg-[#8a8a8a]"}
                        style={{ width: stage.width }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={`mt-2.5 grid gap-2.5 sm:grid-cols-2 ${compact ? "hidden sm:grid" : ""}`}>
            {[
              { title: "Follow-ups due", rows: ["Overdue · Quote chase", "Today · First reply", "Tomorrow · Decision check"] },
              { title: "Hot leads", rows: ["Hot · Owner assigned", "Hot · Next action set", "Hot · Quote sent"] },
            ].map((list) => (
              <div key={list.title} className={panel}>
                <p className={label}>{list.title}</p>
                <ul className="mt-3 space-y-2.5 text-[0.72rem] text-[#c2c2c2]">
                  {list.rows.map((row) => (
                    <li key={row} className="border-b border-[#262626] pb-2 last:border-0 last:pb-0">
                      {row}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className={`mt-2.5 ${panel} ${compact ? "hidden lg:block" : ""}`}>
            <p className={label}>Pipeline board · Calls calendar · Recent activity</p>
            <div className="mt-4 grid grid-cols-4 gap-2">
              {board.map((col, i) => (
                <div key={col} className="min-w-0 border border-[#262626] bg-[#0f0f0f] p-2.5">
                  <p className="truncate font-mono text-[0.52rem] uppercase tracking-[0.08em] text-[#8a8a8a]">{col}</p>
                  <span className={`mt-2 block h-5 w-full ${i === 3 ? "bg-[#fefefe]" : "bg-[#3a3a3a]"}`} />
                  <span className="mt-1.5 block h-5 w-4/5 bg-[#262626]" />
                </div>
              ))}
            </div>
          </div>

          <div className={`mt-2.5 grid gap-2.5 sm:grid-cols-2 ${compact ? "hidden lg:grid" : ""}`}>
            <div className={panel}>
              <p className={label}>Reports · Monthly won revenue</p>
              <ColumnChart values={wonColumns} caption="Won revenue by month · Demo shape" />
            </div>
            <div className={panel}>
              <p className={label}>Reports · Monthly calls</p>
              <LineChart points="4,68 44,52 84,60 124,36 164,44 216,24" caption="Calls by month · Demo shape" />
            </div>
          </div>

          <p className="mt-4 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
            Reports action lists: overdue · hot · recent · Preview, not a screenshot
          </p>
        </div>
      </div>
      <figcaption className="sr-only">
        Preview mockup of the Lead CRM and Follow-Up System graph dashboard with labelled demo
        figures: AED 267,000 open pipeline, AED 128,050 weighted pipeline and AED 77,000 won. It
        shows a five column navigation hub, grouped Quick Add, a pipeline revenue explanation,
        monthly pipeline value columns beside a monthly leads line, a source donut, stage chart,
        follow-ups, hot leads, pipeline board, and Reports charts for monthly won revenue and calls.
      </figcaption>
    </figure>
  );
}
