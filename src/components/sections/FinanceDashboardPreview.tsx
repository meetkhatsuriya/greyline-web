/**
 * Drawn preview of the Personal Finance Management System graph dashboard.
 * Greyline monochrome only: black, white and grey. Figures are the
 * labelled demo QA totals (income AED 19,407, net expenses
 * AED 6,432.24, net savings AED 12,974.76). Chart shapes are
 * illustrative demo shapes. This is a CSS and SVG preview mockup,
 * not a screenshot of the Notion workspace and not a real account.
 */

const kpis = [
  { label: "Income · AED demo", value: "19,407", note: "Demo QA total" },
  { label: "Net expenses · AED", value: "6,432.24", note: "After refunds · Demo" },
  { label: "Net savings · AED", value: "12,974.76", note: "Income minus expenses" },
];

const quickActions = ["Add Income", "Add Expense", "Add Transfer", "Monthly Review"];

const months = [
  { name: "Month", bars: [55, 80, 45] },
  { name: "Month", bars: [70, 60, 90] },
  { name: "Month", bars: [45, 85, 65] },
];

/* Stacked income versus expenses columns, illustrative demo shapes. */
const stacked = [
  { month: "M1", income: 62, expense: 30 },
  { month: "M2", income: 74, expense: 36 },
  { month: "M3", income: 68, expense: 33 },
  { month: "M4", income: 86, expense: 40 },
  { month: "M5", income: 94, expense: 42 },
  { month: "M6", income: 100, expense: 38 },
];

const budgetRows = [
  { name: "Housing", budget: 92, actual: 78 },
  { name: "Groceries", budget: 64, actual: 52 },
  { name: "Transport", budget: 48, actual: 55 },
];

const incomeRows = ["Salary", "Freelance", "Other income"];
const expenseRows = ["Housing", "Groceries", "Transport"];

const panel = "border border-[#262626] bg-bone p-4";
const label = "font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#8a8a8a]";

function Donut() {
  return (
    <div className="relative h-28 w-28 shrink-0">
      <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90" role="presentation">
        <circle cx="40" cy="40" r="32" fill="none" stroke="#262626" strokeWidth="12" />
        <circle cx="40" cy="40" r="32" fill="none" stroke="#fefefe" strokeWidth="12" strokeDasharray="84 201" />
        <circle cx="40" cy="40" r="32" fill="none" stroke="#8a8a8a" strokeWidth="12" strokeDasharray="54 201" strokeDashoffset="-84" />
        <circle cx="40" cy="40" r="32" fill="none" stroke="#5a5a5a" strokeWidth="12" strokeDasharray="38 201" strokeDashoffset="-138" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-[#8a8a8a]">Live total</span>
        <span className="font-display text-sm leading-tight">6,432.24</span>
        <span className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-[#8a8a8a]">AED demo</span>
      </div>
    </div>
  );
}

function SavingsLine() {
  return (
    <svg viewBox="0 0 220 96" className="mt-4 h-28 w-full" role="presentation" preserveAspectRatio="none">
      {[24, 48, 72].map((y) => (
        <line key={y} x1="0" y1={y} x2="220" y2={y} stroke="#262626" strokeWidth="1" />
      ))}
      <polyline
        points="4,78 44,64 84,70 124,46 164,34 216,14"
        fill="none"
        stroke="#fefefe"
        strokeWidth="2.5"
      />
      {[
        [4, 78],
        [44, 64],
        [84, 70],
        [124, 46],
        [164, 34],
        [216, 14],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3.5" fill="#0f0f0f" stroke="#fefefe" strokeWidth="2" />
      ))}
    </svg>
  );
}

export default function FinanceDashboardPreview({ compact = false }: { compact?: boolean }) {
  return (
    <figure className="w-full max-w-full overflow-hidden border border-[#2a2a2a]/40 bg-[#0f0f0f] text-[#fefefe] shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
      <div aria-hidden className="flex items-center gap-2 border-b border-[#262626] bg-[#141414] px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-[#fefefe]" />
        <span className="h-2 w-2 rounded-full bg-[#8a8a8a]" />
        <span className="h-2 w-2 rounded-full bg-[#5a5a5a]" />
        <span className="ml-3 min-w-0 truncate font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#8a8a8a]">
          Notion · Personal Finance · Graph dashboard
        </span>
        <span className="ml-auto shrink-0 rounded-full border border-[#fefefe]/50 px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[#c2c2c2]">
          Preview · Demo data
        </span>
      </div>

      <div aria-hidden className={`grid grid-cols-1 ${compact ? "" : "md:grid-cols-[150px_minmax(0,1fr)]"}`}>
        {!compact && (
          <aside className="hidden border-r border-[#262626] bg-[#0a0a0a] p-4 md:block">
            <p className="font-display text-lg leading-tight">Money hub</p>
            <p className="mt-1 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
              22 views · 5 charts
            </p>
            <ul className="mt-6 space-y-2.5 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-[#c2c2c2]">
              {["Dashboard", "Analytics", "Transactions", "Accounts", "Budgets", "Goals", "Debts", "Investments"].map(
                (item, i) => (
                  <li key={item} className={i === 0 ? "rounded-md bg-ink px-2.5 py-1.5 text-paper" : "px-2.5 py-1.5"}>
                    {item}
                  </li>
                ),
              )}
            </ul>
            <div className="mt-8 border-t border-[#262626] pt-4">
              <p className={label}>Quick actions</p>
              <ul className="mt-2 space-y-2">
                {quickActions.map((action) => (
                  <li
                    key={action}
                    className="rounded-full border border-[#3a3a3a] px-3 py-1.5 text-center font-mono text-[0.58rem] uppercase tracking-[0.08em] text-[#c2c2c2]"
                  >
                    + {action}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        )}

        <div className="min-w-0 p-4 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <p className="font-display text-2xl leading-none sm:text-3xl">Your money, graphed.</p>
              <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
                Dashboard · Analytics 13 grey charts · AED reporting
              </p>
            </div>
            <span className="rounded-full border border-[#8a8a8a] bg-[#1a1a1a] px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-[#c2c2c2]">
              Net total · AED 12,974.76 demo
            </span>
          </div>

          <ul className="mt-4 flex flex-wrap gap-2">
            {quickActions.map((action) => (
              <li
                key={action}
                className="rounded-full bg-ink px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.08em] text-paper"
              >
                + {action}
              </li>
            ))}
          </ul>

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

          <div className="mt-2.5 grid gap-2.5 lg:grid-cols-5">
            <div className={`${panel} lg:col-span-2`}>
              <p className={label}>Expenses by category · Donut</p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <Donut />
                <ul className="min-w-0 space-y-2 text-[0.72rem] text-[#c2c2c2]">
                  <li><span className="text-[#fefefe]">■</span> Housing</li>
                  <li><span className="text-[#8a8a8a]">■</span> Groceries</li>
                  <li><span className="text-[#5a5a5a]">■</span> Transport</li>
                  <li><span className="text-[#3a3a3a]">■</span> Other</li>
                </ul>
              </div>
            </div>

            <div className={`${panel} lg:col-span-3`}>
              <p className={label}>Monthly dashboard · Cards gallery</p>
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {months.map((month, i) => (
                  <div key={i} className="min-w-0 border border-[#262626] bg-[#0f0f0f] p-3">
                    <p className="truncate font-mono text-[0.52rem] uppercase tracking-[0.1em] text-[#8a8a8a]">
                      {month.name}
                    </p>
                    <div className="mt-3 flex h-16 items-end gap-1.5">
                      {month.bars.map((h, j) => (
                        <span
                          key={j}
                          className={`flex-1 ${j === 1 ? "bg-[#8a8a8a]" : "bg-[#fefefe]"}`}
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                    <p className="mt-2 font-mono text-[0.52rem] uppercase tracking-[0.1em] text-[#8a8a8a]">Demo</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
            <div className={panel}>
              <div className="flex items-center justify-between gap-3">
                <p className={label}>Income vs expenses · Stacked</p>
                <p className="font-mono text-[0.52rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                  <span className="text-[#fefefe]">■</span> In <span className="text-[#8a8a8a]">■</span> Out
                </p>
              </div>
              <div className="mt-4 flex h-32 items-end gap-2">
                {stacked.map((bar) => (
                  <div key={bar.month} className="flex min-w-0 flex-1 flex-col items-center gap-2">
                    <div className="flex h-24 w-full flex-col items-center justify-end">
                      <span className="w-3 bg-[#8a8a8a] sm:w-4" style={{ height: `${bar.expense}%` }} />
                      <span className="w-3 bg-[#fefefe] sm:w-4" style={{ height: `${bar.income - bar.expense}%` }} />
                    </div>
                    <span className="font-mono text-[0.52rem] uppercase text-[#8a8a8a]">{bar.month}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={panel}>
              <p className={label}>Savings trend · Line</p>
              <SavingsLine />
              <p className="mt-2 font-mono text-[0.52rem] uppercase tracking-[0.1em] text-[#8a8a8a]">
                Net savings direction · Demo shape
              </p>
            </div>
          </div>

          <div className={`mt-2.5 grid gap-2.5 lg:grid-cols-2 ${compact ? "hidden lg:grid" : ""}`}>
            <div className={panel}>
              <p className={label}>Budget vs actual · Bar and table</p>
              <ul className="mt-4 space-y-3.5">
                {budgetRows.map((row) => (
                  <li key={row.name}>
                    <div className="flex justify-between gap-3 text-[0.72rem] text-[#c2c2c2]">
                      <span>{row.name}</span>
                      <span className="font-mono text-[0.58rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                        Budget / Actual
                      </span>
                    </div>
                    <div className="mt-1.5 space-y-1">
                      <div className="h-1.5 bg-[#262626]">
                        <div className="h-full bg-[#5a5a5a]" style={{ width: `${row.budget}%` }} />
                      </div>
                      <div className="h-1.5 bg-[#262626]">
                        <div className="h-full bg-[#fefefe]" style={{ width: `${row.actual}%` }} />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid min-w-0 grid-cols-2 gap-2.5">
              {[
                { title: "Income table", rows: incomeRows, total: "AED 19,407" },
                { title: "Expenses table", rows: expenseRows, total: "AED 6,432.24" },
              ].map((table) => (
                <div key={table.title} className="min-w-0 border border-[#262626] bg-bone p-2.5 sm:p-3.5">
                  <p className={label}>{table.title}</p>
                  <ul className="mt-3 space-y-2.5 text-[0.7rem] text-[#c2c2c2]">
                    {table.rows.map((row) => (
                      <li key={row} className="flex items-baseline justify-between gap-2 border-b border-[#262626] pb-2">
                        <span className="min-w-0 truncate">{row}</span>
                        <span className="shrink-0 font-mono text-[0.58rem] uppercase text-[#8a8a8a]">Demo</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#c2c2c2]">
                    Total · {table.total}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-4 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
            Goals · Recurring · Accounts · Debt · Investments · Preview, not a screenshot
          </p>
        </div>
      </div>
      <figcaption className="sr-only">
        Preview mockup of the Personal Finance Management System graph dashboard with labelled demo
        figures: AED 19,407 income, AED 6,432.24 net expenses and AED 12,974.76 net savings. It shows
        an expense donut with live total, monthly dashboard cards, income versus expenses stacked
        columns beside a savings trend line, budget versus actual bars and table, income and expenses
        tables side by side, and Add Income, Add Expense, Add Transfer and Monthly Review quick actions.
      </figcaption>
    </figure>
  );
}
