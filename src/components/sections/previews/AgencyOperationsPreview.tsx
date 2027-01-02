/**
 * Drawn preview of the Agency Operations System as an operations
 * control room: status strip, client roster, delivery board, team
 * capacity heatmap, invoice ageing and a project risk list.
 * Greyline monochrome only. All figures are labelled demo data:
 * 5 active clients, 6 active projects, 11 open tasks, 4 overdue,
 * retainer AED 65,000, billed AED 184,500, collected AED 96,000,
 * outstanding AED 88,500. This is a preview mockup, not a screenshot
 * and not a real agency account.
 */

import { Fragment } from "react";

const label = "font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]";
const panel = "border border-[#262626] bg-[#141414] p-3.5 sm:p-4";

const rail = [
  { mark: "01", name: "Roster" },
  { mark: "02", name: "Board" },
  { mark: "03", name: "Team" },
  { mark: "04", name: "Cash" },
  { mark: "05", name: "Risks" },
];

const ticker = [
  { value: "5", name: "Active clients" },
  { value: "6", name: "Active projects" },
  { value: "11", name: "Open tasks" },
  { value: "4", name: "Overdue" },
];

const roster = [
  { client: "Demo Client A", work: "Retainer · Social", health: "Stable", tone: "bg-[#fefefe]", status: "On track" },
  { client: "Demo Client B", work: "Retainer · Ads", health: "Watch", tone: "bg-[#8a8a8a]", status: "Review due" },
  { client: "Demo Client C", work: "Project · Website", health: "Stable", tone: "bg-[#fefefe]", status: "In build" },
  { client: "Demo Client D", work: "Retainer · Content", health: "At risk", tone: "bg-[#5a5a5a]", status: "Blocked" },
  { client: "Demo Client E", work: "Project · Branding", health: "Stable", tone: "bg-[#fefefe]", status: "In review" },
];

const board = [
  { stage: "Brief", count: "1", cards: ["Client C · Scope sign-off"] },
  { stage: "In production", count: "2", cards: ["Client A · Monthly assets", "Client D · Content batch"] },
  { stage: "In review", count: "2", cards: ["Client B · Ad concepts", "Client E · Identity round 2"] },
  { stage: "Delivered", count: "1", cards: ["Client A · Launch pack"] },
];

/* Capacity load per role per weekday, demo shape only. 0 to 4. */
const capacity: { role: string; days: number[] }[] = [
  { role: "Design", days: [3, 4, 4, 2, 1] },
  { role: "Copy", days: [2, 3, 2, 3, 1] },
  { role: "Dev", days: [1, 2, 4, 4, 2] },
  { role: "Account", days: [4, 3, 3, 2, 2] },
];
const heat = ["bg-[#262626]", "bg-[#3a3a3a]", "bg-[#5a5a5a]", "bg-[#8a8a8a]", "bg-[#fefefe]"];

const ageing = [
  { bucket: "Current", amount: "AED 32,000", width: "36%", tone: "bg-[#fefefe]" },
  { bucket: "1 to 30 days", amount: "AED 28,500", width: "32%", tone: "bg-[#8a8a8a]" },
  { bucket: "31 to 60 days", amount: "AED 18,000", width: "20%", tone: "bg-[#5a5a5a]" },
  { bucket: "60+ days", amount: "AED 10,000", width: "12%", tone: "bg-[#3a3a3a]" },
];

const risks = [
  { risk: "Approval waiting on Client D", detail: "Blocks 2 of the 4 overdue tasks", level: "High" },
  { risk: "Design at full capacity Wed", detail: "Two projects land the same day", level: "Watch" },
  { risk: "Oldest invoice past 60 days", detail: "AED 10,000 in the oldest bucket", level: "Watch" },
];

export function AgencyOperationsCover() {
  return (
    <div aria-hidden className="flex h-full flex-col overflow-hidden bg-[#0f0f0f] text-[#fefefe]">
      <div className="flex items-center gap-2 border-b border-[#262626] pb-2.5">
        <span className="h-2 w-2 shrink-0 rounded-full bg-[#fefefe]" />
        <span className="truncate font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#c2c2c2]">
          Ops control room
        </span>
        <span className="ml-auto shrink-0 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#8a8a8a]">
          Preview
        </span>
      </div>
      <p className="font-display mt-3 text-xl leading-none">Every client, one board.</p>
      <p className="mt-1.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#8a8a8a]">
        5 clients · 6 projects · 4 overdue · Demo
      </p>
      <ul className="mt-3 space-y-1.5">
        {roster.slice(0, 3).map((row) => (
          <li
            key={row.client}
            className="flex items-center gap-2 border border-[#262626] bg-[#141414] px-2.5 py-2"
          >
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${row.tone}`} />
            <span className="min-w-0 truncate text-[0.72rem] text-[#c2c2c2]">{row.client}</span>
            <span className="ml-auto shrink-0 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
              {row.status}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-3">
        <p className={label}>Team capacity · Demo</p>
        <div className="mt-2 space-y-1">
          {capacity.map((row) => (
            <div key={row.role} className="grid grid-cols-[52px_repeat(5,minmax(0,1fr))] items-center gap-1">
              <span className="truncate font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#8a8a8a]">
                {row.role}
              </span>
              {row.days.map((load, i) => (
                <span key={i} className={`h-3.5 ${heat[load]}`} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AgencyOperationsPreview() {
  return (
    <figure className="w-full max-w-full overflow-hidden border border-[#262626] bg-[#0f0f0f] text-[#fefefe] shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
      <div aria-hidden>
        {/* Top status strip */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-[#262626] bg-[#141414] px-3.5 py-2.5 sm:px-4">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#fefefe]" />
            <span className="h-2 w-2 rounded-full bg-[#8a8a8a]" />
            <span className="h-2 w-2 rounded-full bg-[#5a5a5a]" />
          </span>
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#c2c2c2]">
            Agency Ops · Control room
          </span>
          <span className="hidden font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#8a8a8a] min-[480px]:inline">
            Week view · GST
          </span>
          <span className="ml-auto shrink-0 rounded-full border border-[#fefefe]/50 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#c2c2c2]">
            Preview · Demo data
          </span>
        </div>

        <div className="grid grid-cols-[42px_minmax(0,1fr)]">
          {/* Left rail */}
          <aside className="border-r border-[#262626] bg-[#0f0f0f] px-1.5 py-4">
            <ul className="space-y-4">
              {rail.map((item, i) => (
                <li key={item.mark} className="text-center">
                  <span
                    className={`mx-auto flex h-7 w-7 items-center justify-center border font-mono text-[0.6rem] ${
                      i === 0
                        ? "border-[#fefefe] bg-[#fefefe] text-[#0f0f0f]"
                        : "border-[#262626] bg-[#141414] text-[#8a8a8a]"
                    }`}
                  >
                    {item.mark}
                  </span>
                  <span className="mt-1 block font-mono text-[0.6rem] uppercase leading-tight tracking-[0.04em] text-[#8a8a8a]">
                    {item.name}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-center font-mono text-[0.6rem] uppercase leading-relaxed tracking-[0.08em] text-[#5a5a5a]">
              Demo
            </p>
          </aside>

          <div className="min-w-0 p-3.5 sm:p-5">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div className="min-w-0">
                <p className="font-display text-2xl leading-none sm:text-3xl">Control room.</p>
                <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
                  Clients, delivery, team and cash in one pass
                </p>
              </div>
              <span className="border border-[#262626] bg-[#141414] px-2.5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#c2c2c2]">
                4 overdue need action
              </span>
            </div>

            {/* Status ticker, not KPI cards */}
            <ul className="mt-4 grid grid-cols-4 divide-x divide-[#262626] border-y border-[#262626] py-3">
              {ticker.map((item) => (
                <li key={item.name} className="min-w-0 px-2 text-center first:pl-0 last:pr-0 sm:px-3">
                  <span className="font-display block text-xl leading-none [font-variant-numeric:lining-nums] sm:text-2xl">
                    {item.value}
                  </span>
                  <span className="mt-1.5 block font-mono text-[0.6rem] uppercase leading-tight tracking-[0.06em] text-[#8a8a8a]">
                    {item.name}
                  </span>
                </li>
              ))}
            </ul>

            {/* Client roster */}
            <div className={`${panel} mt-3.5`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className={label}>01 · Client roster</p>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                  5 active · Demo
                </p>
              </div>
              <ul className="mt-3">
                {roster.map((row) => (
                  <li
                    key={row.client}
                    className="flex items-center gap-2.5 border-t border-[#262626] py-2.5 first:border-t-0 first:pt-0 last:pb-0"
                  >
                    <span className={`h-2 w-2 shrink-0 rounded-full ${row.tone}`} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[0.8rem] leading-tight text-[#fefefe]">
                        {row.client}
                      </span>
                      <span className="mt-0.5 block truncate text-[0.68rem] text-[#8a8a8a]">{row.work}</span>
                    </span>
                    <span className="hidden shrink-0 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a] min-[480px]:block">
                      Health · {row.health}
                    </span>
                    <span className="shrink-0 border border-[#262626] bg-[#0f0f0f] px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#c2c2c2]">
                      {row.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Delivery board */}
            <div className={`${panel} mt-2.5`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className={label}>02 · Delivery board</p>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                  6 projects · 11 open tasks
                </p>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 min-[560px]:grid-cols-4">
                {board.map((col) => (
                  <div key={col.stage} className="min-w-0 border border-[#262626] bg-[#0f0f0f] p-2.5">
                    <p className="flex items-baseline justify-between gap-1 font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#8a8a8a]">
                      <span className="truncate">{col.stage}</span>
                      <span className="shrink-0 text-[#fefefe]">{col.count}</span>
                    </p>
                    <ul className="mt-2.5 space-y-1.5">
                      {col.cards.map((card) => (
                        <li
                          key={card}
                          className="border-l-2 border-[#fefefe] bg-[#141414] px-2 py-1.5 text-[0.68rem] leading-snug text-[#c2c2c2]"
                        >
                          {card}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-2.5 grid gap-2.5 min-[560px]:grid-cols-2">
              {/* Team capacity heatmap */}
              <div className={panel}>
                <p className={label}>03 · Team capacity</p>
                <div className="mt-3 grid grid-cols-[52px_repeat(5,minmax(0,1fr))] items-center gap-1">
                  <span />
                  {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => (
                    <span
                      key={day}
                      className="text-center font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#8a8a8a]"
                    >
                      {day}
                    </span>
                  ))}
                  {capacity.map((row) => (
                    <Fragment key={row.role}>
                      <span
                        className="truncate font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#c2c2c2]"
                      >
                        {row.role}
                      </span>
                      {row.days.map((load, i) => (
                        <span key={`${row.role}-${i}`} className={`h-5 ${heat[load]}`} />
                      ))}
                    </Fragment>
                  ))}
                </div>
                <p className="mt-3 flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#8a8a8a]">
                  Free
                  {heat.map((tone) => (
                    <span key={tone} className={`h-2.5 w-4 ${tone}`} />
                  ))}
                  Full · Demo
                </p>
              </div>

              {/* Retainer health */}
              <div className={panel}>
                <p className={label}>Retainer health · Demo</p>
                <p className="mt-3 flex flex-wrap items-baseline gap-x-2">
                  <span className="font-display text-2xl leading-none [font-variant-numeric:lining-nums]">
                    AED 65,000
                  </span>
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                    Retainer base
                  </span>
                </p>
                <dl className="mt-3 space-y-2 text-[0.72rem]">
                  {[
                    { term: "Billed", value: "AED 184,500" },
                    { term: "Collected", value: "AED 96,000" },
                    { term: "Outstanding", value: "AED 88,500" },
                  ].map((row) => (
                    <div key={row.term} className="flex items-baseline justify-between gap-3">
                      <dt className="text-[#8a8a8a]">{row.term}</dt>
                      <dd className="font-mono text-[0.68rem] text-[#fefefe]">{row.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-3 h-2 bg-[#262626]" role="presentation">
                  <div className="h-full bg-[#fefefe]" style={{ width: "52%" }} />
                </div>
                <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                  52% of billed collected · Demo
                </p>
              </div>
            </div>

            <div className="mt-2.5 grid gap-2.5 min-[560px]:grid-cols-2">
              {/* Invoice ageing */}
              <div className={panel}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className={label}>04 · Invoice ageing</p>
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                    AED 88,500 open
                  </p>
                </div>
                <div className="mt-3 flex h-3 w-full overflow-hidden" role="presentation">
                  {ageing.map((row) => (
                    <span key={row.bucket} className={row.tone} style={{ width: row.width }} />
                  ))}
                </div>
                <ul className="mt-3 space-y-2">
                  {ageing.map((row) => (
                    <li key={row.bucket} className="flex items-center gap-2 text-[0.72rem]">
                      <span className={`h-2.5 w-2.5 shrink-0 ${row.tone}`} />
                      <span className="min-w-0 flex-1 truncate text-[#c2c2c2]">{row.bucket}</span>
                      <span className="shrink-0 font-mono text-[0.68rem] text-[#fefefe]">{row.amount}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Project risks */}
              <div className={panel}>
                <p className={label}>05 · Project risks</p>
                <ul className="mt-3 space-y-3">
                  {risks.map((item) => (
                    <li key={item.risk} className="flex gap-2.5">
                      <span
                        className={`mt-0.5 shrink-0 px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.06em] ${
                          item.level === "High"
                            ? "bg-[#fefefe] text-[#0f0f0f]"
                            : "border border-[#262626] text-[#c2c2c2]"
                        }`}
                      >
                        {item.level}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[0.76rem] leading-snug text-[#fefefe]">{item.risk}</span>
                        <span className="mt-0.5 block text-[0.68rem] leading-snug text-[#8a8a8a]">
                          {item.detail}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-4 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
              Preview mockup · Demo data only · Not a screenshot
            </p>
          </div>
        </div>
      </div>
      <figcaption className="sr-only">
        Preview mockup of the Agency Operations System control room with labelled demo figures:
        5 active clients, 6 active projects, 11 open tasks and 4 overdue, a retainer base of
        AED 65,000, AED 184,500 billed, AED 96,000 collected and AED 88,500 outstanding. It shows
        a client roster with health and status, a four stage delivery board, a team capacity
        heatmap, retainer health, invoice ageing buckets and a project risk list.
      </figcaption>
    </figure>
  );
}
