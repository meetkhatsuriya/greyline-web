/**
 * Drawn preview of the Personal Finance Management System dashboard.
 * Greyline monochrome preview matching the Notion V3 dashboard:
 * black, white and grey only. All figures are labelled example demo
 * data: this is a mockup of the template design, not a real account
 * and not a screenshot of the Notion workspace.
 */

const kpis = [
  { label: "Total balance", value: "AED 48,250", note: "All accounts" },
  { label: "Income · month", value: "AED 18,400", note: "+6% vs last month" },
  { label: "Expenses · month", value: "AED 11,920", note: "64% of budget used" },
  { label: "Net savings", value: "AED 6,480", note: "Savings rate 35%" },
];

const bars = [
  { month: "Aug", income: 62, expense: 48 },
  { month: "Sep", income: 70, expense: 52 },
  { month: "Oct", income: 66, expense: 58 },
  { month: "Nov", income: 82, expense: 55 },
  { month: "Dec", income: 92, expense: 60 },
  { month: "Jan", income: 100, expense: 65 },
];

const goals = [
  { name: "Emergency fund", pct: 72 },
  { name: "Travel · Japan", pct: 45 },
  { name: "New laptop", pct: 88 },
];

const recent = [
  { name: "Salary · Main account", amount: "+AED 15,000", positive: true },
  { name: "Groceries · Card", amount: "-AED 412", positive: false },
  { name: "USD subscription · $20 × 3.67", amount: "-AED 73", positive: false },
];

export default function FinanceDashboardPreview({ compact = false }: { compact?: boolean }) {
  return (
    <figure className="overflow-hidden border border-[#2a2a2a]/40 bg-[#0f0f0f] text-[#fefefe] shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
      <div aria-hidden className="flex items-center gap-2 border-b border-[#262626] bg-[#141414] px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-[#fefefe]" />
        <span className="h-2 w-2 rounded-full bg-[#8a8a8a]" />
        <span className="h-2 w-2 rounded-full bg-[#5a5a5a]" />
        <span className="ml-3 truncate font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#8a8a8a]">
          Notion · Personal Finance · Dashboard
        </span>
        <span className="ml-auto hidden shrink-0 rounded-full border border-[#fefefe]/50 px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[#c2c2c2] sm:block">
          Example demo data
        </span>
      </div>

      <div aria-hidden className={`grid ${compact ? "" : "md:grid-cols-[150px_1fr]"}`}>
        {!compact && (
          <aside className="hidden border-r border-[#262626] bg-[#0a0a0a] p-4 md:block">
            <p className="font-display text-lg leading-tight">Good morning</p>
            <p className="mt-1 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
              Reporting · AED
            </p>
            <ul className="mt-6 space-y-2.5 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-[#c2c2c2]">
              {["Dashboard", "Transactions", "Accounts", "Budgets", "Goals", "Debts", "Recurring", "Reports"].map(
                (item, i) => (
                  <li
                    key={item}
                    className={
                      i === 0
                        ? "rounded-md bg-ink px-2.5 py-1.5 text-paper"
                        : "px-2.5 py-1.5"
                    }
                  >
                    {item}
                  </li>
                ),
              )}
            </ul>
            <div className="mt-8 border-t border-[#262626] pt-4">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#8a8a8a]">Quick add</p>
              <p className="mt-2 rounded-full bg-ink px-3 py-2 text-center font-mono text-[0.6rem] uppercase tracking-[0.1em] text-paper">
                + Transaction
              </p>
            </div>
          </aside>
        )}

        <div className="min-w-0 p-4 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-display text-2xl leading-none sm:text-3xl">Your money, at a glance.</p>
              <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
                January · AED reporting · USD / INR / GBP kept original
              </p>
            </div>
            <span className="rounded-full border border-[#8a8a8a] bg-[#1a1a1a] px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#c2c2c2]">
              Budget left · AED 6,580
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5 xl:grid-cols-4">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="border border-[#262626] bg-bone p-3.5">
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[#8a8a8a]">{kpi.label}</p>
                <p className="font-display mt-2 text-xl leading-none [font-variant-numeric:lining-nums] sm:text-2xl">
                  {kpi.value}
                </p>
                <p className="mt-2 text-[0.68rem] text-[#c2c2c2]">{kpi.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-2.5 grid gap-2.5 lg:grid-cols-5">
            <div className="border border-[#262626] bg-bone p-4 lg:col-span-3">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
                  Income vs expenses
                </p>
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-[#8a8a8a]">
                  <span className="text-[#c2c2c2]">■ Income</span>{" "}
                  <span className="text-[#8a8a8a]">■ Expenses</span>
                </p>
              </div>
              <div className="mt-4 flex h-32 items-end gap-2 sm:gap-3">
                {bars.map((bar) => (
                  <div key={bar.month} className="flex min-w-0 flex-1 flex-col items-center gap-2">
                    <div className="flex h-24 w-full items-end justify-center gap-1">
                      <span className="w-2.5 bg-[#fefefe] sm:w-3.5" style={{ height: `${bar.income}%` }} />
                      <span className="w-2.5 bg-[#8a8a8a] sm:w-3.5" style={{ height: `${bar.expense}%` }} />
                    </div>
                    <span className="font-mono text-[0.55rem] uppercase text-[#8a8a8a]">{bar.month}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-[#262626] bg-bone p-4 lg:col-span-2">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
                Spending by category
              </p>
              <div className="mt-4 flex flex-col items-start gap-4">
                <svg viewBox="0 0 80 80" className="h-24 w-24 shrink-0 -rotate-90" role="presentation">
                  <circle cx="40" cy="40" r="32" fill="none" stroke="#262626" strokeWidth="12" />
                  <circle
                    cx="40" cy="40" r="32" fill="none" stroke="#fefefe" strokeWidth="12"
                    strokeDasharray="82 201" strokeLinecap="butt"
                  />
                  <circle
                    cx="40" cy="40" r="32" fill="none" stroke="#8a8a8a" strokeWidth="12"
                    strokeDasharray="52 201" strokeDashoffset="-82"
                  />
                  <circle
                    cx="40" cy="40" r="32" fill="none" stroke="#5a5a5a" strokeWidth="12"
                    strokeDasharray="38 201" strokeDashoffset="-134"
                  />
                </svg>
                <ul className="grid w-full min-w-0 grid-cols-2 gap-x-4 gap-y-2 text-[0.72rem] text-[#c2c2c2]">
                  <li><span className="text-[#c2c2c2]">■</span> Housing · 41%</li>
                  <li><span className="text-[#8a8a8a]">■</span> Groceries · 26%</li>
                  <li><span className="text-[#5a5a5a]">■</span> Transport · 19%</li>
                  <li><span className="text-[#5a5a5a]">■</span> Other · 14%</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-2.5 grid gap-2.5 lg:grid-cols-2">
            <div className="border border-[#262626] bg-bone p-4">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#8a8a8a]">Savings goals</p>
              <ul className="mt-3 space-y-3">
                {goals.map((goal) => (
                  <li key={goal.name}>
                    <div className="flex justify-between gap-3 text-[0.72rem] text-[#c2c2c2]">
                      <span>{goal.name}</span>
                      <span className="font-mono">{goal.pct}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 bg-[#262626]">
                      <div className="h-full bg-[#fefefe]" style={{ width: `${goal.pct}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-[#262626] bg-bone p-4">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#8a8a8a]">Recent activity</p>
              <ul className="mt-3 space-y-2.5 text-[0.72rem] text-[#c2c2c2]">
                {recent.map((tx) => (
                  <li key={tx.name} className="flex items-baseline justify-between gap-3 border-b border-[#262626] pb-2 last:border-0 last:pb-0">
                    <span className="min-w-0 truncate">{tx.name}</span>
                    <span className={`shrink-0 font-mono ${tx.positive ? "text-[#c2c2c2]" : "text-[#8a8a8a]"}`}>
                      {tx.amount}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="sr-only">
        Preview mockup of the Personal Finance Management System dashboard with example demo figures:
        KPI cards, income versus expenses bar chart, spending by category donut chart, savings goal
        progress bars and recent activity, reporting in AED.
      </figcaption>
    </figure>
  );
}
