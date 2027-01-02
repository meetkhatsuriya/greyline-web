/**
 * Drawn preview of 09 Greyline Starter Kit.
 * A light, friendly beginner hub: one page, big rounded cards, a
 * notebook checklist feel and generous whitespace. Deliberately
 * unlike the dense full-system dashboards. Greyline monochrome only.
 * Figures are labelled demo data: 7 open tasks, 2 overdue follow-ups,
 * open pipeline AED 26,800, won AED 13,500, income AED 22,200,
 * expenses AED 8,120, net AED 14,080. Preview mockup, not a screenshot.
 */

const tasks = [
  { text: "Reply to the two overdue follow-ups", tag: "First", done: false },
  { text: "Send the quote you drafted yesterday", tag: "Sales", done: false },
  { text: "Post one piece of content", tag: "Content", done: true },
  { text: "Check money in and money out", tag: "Money", done: false },
];

const leads = [
  { name: "Demo lead A", stage: "Quoted", next: "Chase today" },
  { name: "Demo lead B", stage: "New", next: "First reply" },
  { name: "Demo lead C", stage: "Won", next: "Say thanks" },
];

const upgrades = [
  { from: "Mini leads", to: "Lead CRM" },
  { from: "Money snapshot", to: "Finance System" },
  { from: "One idea card", to: "Content Calendar" },
];

const label = "font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#8a8a8a]";

function GoalRing({ size = "h-24 w-24" }: { size?: string }) {
  // Ring shows net AED 14,080 against a demo goal bar labelled in text.
  // Circumference for r=34 is about 214; 63 percent filled.
  return (
    <div className={`relative shrink-0 ${size}`}>
      <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90" role="presentation">
        <circle cx="40" cy="40" r="34" fill="none" stroke="#262626" strokeWidth="7" />
        <circle
          cx="40"
          cy="40"
          r="34"
          fill="none"
          stroke="#fefefe"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray="135 214"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-display text-base leading-none">63%</span>
        <span className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#8a8a8a]">
          of goal
        </span>
      </div>
    </div>
  );
}

function Checkbox({ done }: { done: boolean }) {
  return (
    <span
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-[0.65rem] leading-none ${
        done
          ? "border-[#fefefe] bg-[#fefefe] text-[#0f0f0f]"
          : "border-[#8a8a8a] bg-transparent text-transparent"
      }`}
    >
      ✓
    </span>
  );
}

export function StarterKitCover() {
  return (
    <div
      aria-hidden
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#262626] bg-[#0f0f0f] p-4 text-[#fefefe] sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className={label}>09 · Starter Kit · Free</p>
          <p className="font-display mt-2 text-xl leading-tight sm:text-2xl">
            Start here.
            <br />
            <span className="italic text-[#c2c2c2]">One calm page.</span>
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-[#fefefe] px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#0f0f0f]">
          Preview
        </span>
      </div>

      <div className="mt-4 rounded-2xl bg-[#fefefe] p-3.5 text-[#0f0f0f]">
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#8a8a8a]">
          Today focus · Demo
        </p>
        <p className="mt-1.5 text-[0.82rem] font-medium leading-snug">
          Clear 2 overdue follow-ups, then send one quote.
        </p>
      </div>

      <ul className="mt-3.5 space-y-2.5">
        {tasks.slice(0, 3).map((task) => (
          <li key={task.text} className="flex min-w-0 items-center gap-2.5">
            <Checkbox done={task.done} />
            <span
              className={`min-w-0 truncate text-[0.75rem] ${
                task.done ? "text-[#8a8a8a] line-through" : "text-[#c2c2c2]"
              }`}
            >
              {task.text}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-end justify-between gap-3 pt-4">
        <div className="min-w-0">
          <p className={label}>Open tasks · Demo</p>
          <p className="font-display mt-1 text-2xl leading-none">7</p>
          <p className="mt-1 truncate text-[0.7rem] text-[#8a8a8a]">
            Pipeline AED 26,800 · Demo
          </p>
        </div>
        <GoalRing size="h-16 w-16" />
      </div>
    </div>
  );
}

export default function StarterKitPreview() {
  return (
    <figure className="w-full max-w-full overflow-hidden rounded-[1.75rem] border border-[#262626] bg-[#0f0f0f] text-[#fefefe] shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
      <div
        aria-hidden
        className="flex items-center gap-2 border-b border-[#262626] bg-[#141414] px-4 py-3 sm:px-6"
      >
        <span className="h-2 w-2 rounded-full bg-[#fefefe]" />
        <span className="h-2 w-2 rounded-full bg-[#8a8a8a]" />
        <span className="ml-2 min-w-0 truncate font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#8a8a8a]">
          Notion · 09 Starter Kit
        </span>
        <span className="ml-auto shrink-0 rounded-full bg-[#fefefe] px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#0f0f0f]">
          Free · Preview
        </span>
      </div>

      <div aria-hidden className="p-4 sm:p-7">
        {/* Friendly greeting header, no KPI strip */}
        <p className={label}>Beginner hub · Demo data</p>
        <h3 className="font-display mt-2 text-3xl leading-tight sm:text-4xl">
          Good morning.
          <br />
          <span className="italic text-[#c2c2c2]">Here is your day, simply.</span>
        </h3>
        <p className="mt-3 max-w-md text-[0.85rem] leading-relaxed text-[#c2c2c2]">
          Tasks, leads, money and one idea on a single page. Nothing to set
          up before it starts helping.
        </p>

        {/* Today focus: the one inverted card */}
        <section className="mt-6 rounded-3xl bg-[#fefefe] p-5 text-[#0f0f0f] sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#8a8a8a]">
              ① Today focus
            </p>
            <span className="rounded-full border border-[#0f0f0f] px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em]">
              2 overdue follow-ups · Demo
            </span>
          </div>
          <p className="font-display mt-3 text-2xl leading-tight sm:text-[1.7rem]">
            Clear the two overdue follow-ups first.
          </p>
          <p className="mt-2 text-[0.82rem] leading-relaxed text-[#262626]">
            That is the whole priority. Everything else today is a bonus.
          </p>
        </section>

        {/* Checklist beside goal ring */}
        <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
          <section className="min-w-0 rounded-3xl border border-[#262626] bg-[#141414] p-5">
            <div className="flex items-baseline justify-between gap-3">
              <p className={label}>② Simple task list</p>
              <p className="shrink-0 text-[0.72rem] text-[#c2c2c2]">
                <span className="font-display text-base text-[#fefefe]">7</span> open · Demo
              </p>
            </div>
            <ul className="mt-4 space-y-3.5">
              {tasks.map((task) => (
                <li key={task.text} className="flex min-w-0 items-center gap-3">
                  <Checkbox done={task.done} />
                  <span
                    className={`min-w-0 flex-1 text-[0.82rem] leading-snug ${
                      task.done ? "text-[#8a8a8a] line-through" : "text-[#fefefe]"
                    }`}
                  >
                    {task.text}
                  </span>
                  <span className="shrink-0 rounded-full border border-[#262626] px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                    {task.tag}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-dashed border-[#262626] pt-3 text-[0.72rem] text-[#8a8a8a]">
              + Add a task. That is the whole system.
            </p>
          </section>

          <section className="flex items-center gap-4 rounded-3xl border border-[#262626] bg-[#141414] p-5 sm:flex-col sm:justify-center sm:text-center">
            <GoalRing />
            <div className="min-w-0">
              <p className={label}>Monthly goal</p>
              <p className="mt-1.5 text-[0.78rem] leading-snug text-[#c2c2c2]">
                Net AED 14,080 so far · Demo
              </p>
            </div>
          </section>
        </div>

        {/* Mini leads: plain rows, no board, no chart */}
        <section className="mt-4 rounded-3xl border border-[#262626] bg-[#141414] p-5 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className={label}>③ Mini lead tracker</p>
            <p className="text-[0.75rem] text-[#c2c2c2]">
              Open pipeline{" "}
              <span className="font-display text-base text-[#fefefe]">AED 26,800</span>
              {"  ·  "}Won{" "}
              <span className="font-display text-base text-[#fefefe]">AED 13,500</span>
              {"  ·  "}Demo
            </p>
          </div>
          <ul className="mt-4 divide-y divide-[#262626]">
            {leads.map((lead) => (
              <li
                key={lead.name}
                className="flex min-w-0 items-center gap-3 py-3 first:pt-0 last:pb-0"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#262626] font-mono text-[0.65rem] text-[#c2c2c2]">
                  {lead.name.slice(-1)}
                </span>
                <span className="min-w-0 flex-1 truncate text-[0.82rem]">{lead.name}</span>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.08em] ${
                    lead.stage === "Won"
                      ? "bg-[#fefefe] text-[#0f0f0f]"
                      : "border border-[#262626] text-[#c2c2c2]"
                  }`}
                >
                  {lead.stage}
                </span>
                <span className="hidden shrink-0 text-[0.72rem] text-[#8a8a8a] min-[420px]:block">
                  {lead.next}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Money snapshot + one idea */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <section className="min-w-0 rounded-3xl border border-[#262626] bg-[#141414] p-5">
            <p className={label}>④ Money snapshot · Demo</p>
            <p className="font-display mt-3 text-2xl leading-none">
              AED 14,080 <span className="text-sm italic text-[#8a8a8a]">net</span>
            </p>
            {/* One simple stacked bar: income vs expenses */}
            <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-[#262626]">
              <span className="h-full bg-[#fefefe]" style={{ width: "73%" }} />
              <span className="h-full bg-[#8a8a8a]" style={{ width: "27%" }} />
            </div>
            <div className="mt-3 space-y-1.5 text-[0.75rem] text-[#c2c2c2]">
              <p className="flex justify-between gap-3">
                <span><span className="text-[#fefefe]">●</span> Income</span>
                <span className="font-mono text-[0.7rem]">AED 22,200</span>
              </p>
              <p className="flex justify-between gap-3">
                <span><span className="text-[#8a8a8a]">●</span> Expenses</span>
                <span className="font-mono text-[0.7rem]">AED 8,120</span>
              </p>
            </div>
          </section>

          <section className="min-w-0 rounded-3xl border border-dashed border-[#8a8a8a] bg-[#0f0f0f] p-5">
            <p className={label}>⑤ One content idea</p>
            <p className="font-display mt-3 text-lg italic leading-snug">
              “Show the before and after of one small win.”
            </p>
            <p className="mt-3 text-[0.75rem] leading-relaxed text-[#8a8a8a]">
              One card, one idea. Post it, tick it off, add the next.
            </p>
            <span className="mt-4 inline-block rounded-full border border-[#262626] px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#c2c2c2]">
              Ready to post
            </span>
          </section>
        </div>

        {/* Upgrade path */}
        <section className="mt-4 rounded-3xl border border-[#262626] bg-[#141414] p-5 sm:p-6">
          <p className={label}>When you outgrow it · Upgrade path</p>
          <p className="mt-2 text-[0.82rem] leading-relaxed text-[#c2c2c2]">
            Each simple piece grows into a full Greyline system, in the same
            monochrome family.
          </p>
          <ul className="mt-4 space-y-2.5">
            {upgrades.map((step) => (
              <li
                key={step.to}
                className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-[0.8rem]"
              >
                <span className="text-[#8a8a8a]">{step.from}</span>
                <span aria-hidden className="text-[#8a8a8a]">→</span>
                <span className="font-medium text-[#fefefe]">{step.to}</span>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-5 text-center font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#8a8a8a]">
          Preview · Demo data · Not a screenshot
        </p>
      </div>

      <figcaption className="sr-only">
        Preview mockup of the free Greyline Starter Kit, a light beginner hub on one page with a
        today focus card noting 2 overdue follow-ups, a simple checkbox task list with 7 open
        tasks, a goal progress ring, a mini lead tracker showing open pipeline AED 26,800 and won
        AED 13,500, a money snapshot bar with income AED 22,200, expenses AED 8,120 and net
        AED 14,080, one content idea card, and an upgrade path to the full Greyline systems. All
        figures are labelled demo data.
      </figcaption>
    </figure>
  );
}
