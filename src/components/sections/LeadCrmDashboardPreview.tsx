/**
 * Drawn preview of the Lead CRM and Follow-Up System dashboard hub.
 * Greyline monochrome only: black, white and grey. Every figure is
 * labelled demo QA data from the 16 sample leads used to test the
 * Notion build. This is a mockup of the template design, not a real
 * pipeline and not a screenshot of the Notion workspace.
 */

const kpis = [
  { label: "Open pipeline", value: "AED 267,000", note: "16 demo leads" },
  { label: "Weighted pipeline", value: "AED 128,050", note: "By stage chance" },
  { label: "Won", value: "AED 77,000", note: "Demo data" },
  { label: "Needs action", value: "5 hot · 4 overdue", note: "Follow up first" },
];

const stages = [
  { name: "New", width: "82%" },
  { name: "Contacted", width: "64%" },
  { name: "Quoted", width: "48%" },
  { name: "Won", width: "34%" },
];

const queue = [
  { name: "Hot lead · quote chase", when: "Overdue" },
  { name: "New enquiry · first reply", when: "Today" },
  { name: "Quoted · decision check", when: "Tomorrow" },
];

export default function LeadCrmDashboardPreview({ compact = false }: { compact?: boolean }) {
  return (
    <figure className="overflow-hidden border border-[#2a2a2a]/40 bg-[#0f0f0f] text-[#fefefe] shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
      <div aria-hidden className="flex items-center gap-2 border-b border-[#262626] bg-[#141414] px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-[#fefefe]" />
        <span className="h-2 w-2 rounded-full bg-[#8a8a8a]" />
        <span className="h-2 w-2 rounded-full bg-[#5a5a5a]" />
        <span className="ml-3 truncate font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#8a8a8a]">
          Notion · Lead CRM · Dashboard
        </span>
        <span className="ml-auto hidden shrink-0 rounded-full border border-[#fefefe]/50 px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[#c2c2c2] sm:block">
          Demo QA data
        </span>
      </div>

      <div aria-hidden className={`grid ${compact ? "" : "md:grid-cols-[150px_1fr]"}`}>
        {!compact && (
          <aside className="hidden border-r border-[#262626] bg-[#0a0a0a] p-4 md:block">
            <p className="font-display text-lg leading-tight">Pipeline hub</p>
            <p className="mt-1 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
              8 databases · 40 views
            </p>
            <ul className="mt-6 space-y-2.5 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-[#c2c2c2]">
              {["Dashboard", "Leads", "Pipeline", "Follow-ups", "Sources", "Owners", "Messages", "Review"].map(
                (item, i) => (
                  <li
                    key={item}
                    className={i === 0 ? "rounded-md bg-ink px-2.5 py-1.5 text-paper" : "px-2.5 py-1.5"}
                  >
                    {item}
                  </li>
                ),
              )}
            </ul>
            <div className="mt-8 border-t border-[#262626] pt-4">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#8a8a8a]">Quick add</p>
              <p className="mt-2 rounded-full bg-ink px-3 py-2 text-center font-mono text-[0.6rem] uppercase tracking-[0.1em] text-paper">
                + Lead
              </p>
            </div>
          </aside>
        )}

        <div className="min-w-0 p-4 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-display text-2xl leading-none sm:text-3xl">Every lead, owned.</p>
              <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
                Pipeline · Follow-ups · 13 charts
              </p>
            </div>
            <span className="rounded-full border border-[#8a8a8a] bg-[#1a1a1a] px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#c2c2c2]">
              4 overdue follow-ups
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5 xl:grid-cols-4">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="border border-[#262626] bg-bone p-3.5">
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[#8a8a8a]">{kpi.label}</p>
                <p className="font-display mt-2 text-lg leading-tight [font-variant-numeric:lining-nums] sm:text-xl">
                  {kpi.value}
                </p>
                <p className="mt-2 text-[0.68rem] text-[#c2c2c2]">{kpi.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-2.5 grid gap-2.5 lg:grid-cols-5">
            <div className="border border-[#262626] bg-bone p-4 lg:col-span-3">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
                Pipeline by stage
              </p>
              <ul className="mt-4 space-y-3.5">
                {stages.map((stage, i) => (
                  <li key={stage.name}>
                    <div className="flex justify-between gap-3 text-[0.72rem] text-[#c2c2c2]">
                      <span>{stage.name}</span>
                      <span className="font-mono text-[#8a8a8a]">Demo</span>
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

            <div className="border border-[#262626] bg-bone p-4 lg:col-span-2">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
                Follow-up queue
              </p>
              <ul className="mt-3 space-y-2.5 text-[0.72rem] text-[#c2c2c2]">
                {queue.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-baseline justify-between gap-3 border-b border-[#262626] pb-2 last:border-0 last:pb-0"
                  >
                    <span className="min-w-0">{item.name}</span>
                    <span className="shrink-0 font-mono text-[#8a8a8a]">{item.when}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
                5 hot leads · Next action on every lead
              </p>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="sr-only">
        Preview mockup of the Lead CRM and Follow-Up System dashboard hub with labelled demo QA
        figures from 16 sample leads: AED 267,000 open pipeline, AED 128,050 weighted pipeline,
        AED 77,000 won, 5 hot leads and 4 overdue follow-ups.
      </figcaption>
    </figure>
  );
}
