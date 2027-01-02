/**
 * Drawn preview of 10 The Greyline Bundle.
 * An operating system library, drawn as a bookshelf and system map:
 * nine numbered volumes grouped by category, a setup order path, a
 * setup checklist and a version log. No charts and no KPI dashboard.
 * Greyline monochrome only. Figures are labelled demo data: 9 systems
 * indexed, 20 setup tasks with 4 done and 16 open, Week 1 completion
 * 100 percent, 9 categories. Preview mockup, not a screenshot.
 */

const systems = [
  { no: "01", category: "Finance", name: "Personal Finance", spine: "h-24", tone: "bg-[#fefefe] text-[#0f0f0f]" },
  { no: "02", category: "Sales", name: "Lead CRM", spine: "h-28", tone: "bg-[#c2c2c2] text-[#0f0f0f]" },
  { no: "03", category: "Operations", name: "Agency Operations", spine: "h-20", tone: "bg-[#141414] text-[#fefefe]" },
  { no: "04", category: "Client", name: "Client Onboarding", spine: "h-24", tone: "bg-[#8a8a8a] text-[#0f0f0f]" },
  { no: "05", category: "Project", name: "Website Planner", spine: "h-28", tone: "bg-[#141414] text-[#fefefe]" },
  { no: "06", category: "Content", name: "Content Calendar", spine: "h-20", tone: "bg-[#fefefe] text-[#0f0f0f]" },
  { no: "07", category: "Commerce", name: "E-commerce Planner", spine: "h-24", tone: "bg-[#141414] text-[#fefefe]" },
  { no: "08", category: "Automation", name: "AI Workflows", spine: "h-28", tone: "bg-[#c2c2c2] text-[#0f0f0f]" },
  { no: "09", category: "Starter", name: "Starter Kit", spine: "h-20", tone: "bg-[#8a8a8a] text-[#0f0f0f]" },
];

const setupPath = [
  { step: "1", title: "Start with 09 Starter Kit", note: "Week 1 · Learn the family on one page" },
  { step: "2", title: "Add 01 Finance and 02 Lead CRM", note: "Money and pipeline first" },
  { step: "3", title: "Add 03 Operations and 04 Client", note: "Delivery and onboarding next" },
  { step: "4", title: "Add 05 to 08 as needed", note: "Project, content, commerce, automation" },
];

const checklist = [
  { text: "Duplicate the library index", done: true },
  { text: "Open 09 Starter Kit and set today focus", done: true },
  { text: "Connect 01 Finance demo accounts", done: true },
  { text: "Import first leads into 02 Lead CRM", done: true },
  { text: "Set up 03 Operations board", done: false },
  { text: "Invite the team to the workspace", done: false },
];

const versions = [
  { version: "v1.2", note: "Library index and setup order refreshed", when: "Demo log" },
  { version: "v1.1", note: "Starter Kit added as volume 09", when: "Demo log" },
  { version: "v1.0", note: "First bundle release, eight systems", when: "Demo log" },
];

const label = "font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#8a8a8a]";

function ShelfSpines({ compact = false }: { compact?: boolean }) {
  return (
    <div>
      <div className={`flex items-end gap-1.5 ${compact ? "px-1" : "px-2 sm:gap-2 sm:px-4"}`}>
        {systems.map((system) => (
          <div
            key={system.no}
            className={`flex min-w-0 flex-1 flex-col items-center justify-between border border-[#262626] px-0.5 py-2 ${system.tone} ${
              compact ? "h-24" : system.spine
            }`}
          >
            <span className="font-mono text-[0.6rem] font-semibold tracking-[0.08em]">
              {system.no}
            </span>
            <span className="max-h-full truncate font-mono text-[0.6rem] uppercase tracking-[0.18em] [writing-mode:vertical-rl]">
              {system.category}
            </span>
            <span className="h-1 w-3 bg-current opacity-50" />
          </div>
        ))}
      </div>
      {/* The shelf board itself */}
      <div className="mt-0 h-2 border border-[#262626] bg-[#262626]" />
      <div className="mx-3 flex justify-between" aria-hidden>
        <span className="h-3 w-1.5 bg-[#262626]" />
        <span className="h-3 w-1.5 bg-[#262626]" />
      </div>
    </div>
  );
}

export function BundleCover() {
  return (
    <div
      aria-hidden
      className="flex h-full flex-col overflow-hidden border border-[#262626] bg-[#0f0f0f] p-4 text-[#fefefe] sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className={label}>10 · The Greyline Bundle</p>
          <p className="font-display mt-2 text-xl leading-tight sm:text-2xl">
            Nine systems.
            <br />
            <span className="italic text-[#c2c2c2]">One library shelf.</span>
          </p>
        </div>
        <span className="shrink-0 border border-[#8a8a8a] px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#c2c2c2]">
          Preview
        </span>
      </div>

      <div className="mt-4">
        <ShelfSpines compact />
      </div>

      <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-2 pt-3">
        <p className="text-[0.75rem] text-[#c2c2c2]">
          <span className="font-display text-lg text-[#fefefe]">9</span> systems indexed · Demo
        </p>
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
          Vol. 01 to 09 · 9 categories
        </p>
      </div>
    </div>
  );
}

export default function BundlePreview() {
  return (
    <figure className="w-full max-w-full overflow-hidden border border-[#262626] bg-[#0f0f0f] text-[#fefefe] shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
      <div
        aria-hidden
        className="flex items-center gap-2 border-b border-[#262626] bg-[#141414] px-4 py-3 sm:px-6"
      >
        <span className="font-display text-sm italic text-[#c2c2c2]">G</span>
        <span className="ml-1 min-w-0 truncate font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#8a8a8a]">
          Notion · 10 The Greyline Bundle · Library
        </span>
        <span className="ml-auto shrink-0 border border-[#8a8a8a] px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#c2c2c2]">
          Preview · Demo data
        </span>
      </div>

      <div aria-hidden className="p-4 sm:p-6">
        {/* Library masthead with catalogue facts, not KPI cards */}
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b-2 border-[#fefefe] pb-4">
          <div className="min-w-0">
            <p className={label}>Operating system library · Catalogue</p>
            <h3 className="font-display mt-2 text-3xl leading-none sm:text-4xl">
              The Greyline <span className="italic text-[#c2c2c2]">shelf.</span>
            </h3>
          </div>
          <dl className="flex shrink-0 gap-5 text-right">
            <div>
              <dt className={label}>Systems</dt>
              <dd className="font-display mt-1 text-2xl leading-none">9</dd>
            </div>
            <div>
              <dt className={label}>Categories</dt>
              <dd className="font-display mt-1 text-2xl leading-none">9</dd>
            </div>
            <div>
              <dt className={label}>Volumes</dt>
              <dd className="font-display mt-1 whitespace-nowrap text-xl leading-none sm:text-2xl">01 to 09</dd>
            </div>
          </dl>
        </div>
        <p className="mt-3 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
          9 systems indexed · 9 categories total · Demo data
        </p>

        {/* The shelf of spines */}
        <section className="mt-5 border border-[#262626] bg-[#141414] px-3 pb-3 pt-5 sm:px-5">
          <ShelfSpines />
          <p className="mt-2 text-center font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#8a8a8a]">
            Shelf A · Every volume in the bundle
          </p>
        </section>

        {/* System map: catalogue index grouped by category */}
        <section className="mt-5">
          <div className="flex items-baseline justify-between gap-3">
            <h4 className="font-display text-xl leading-tight">System map</h4>
            <p className={label}>Grouped by category</p>
          </div>
          <ul className="mt-3 grid grid-cols-1 gap-px border border-[#262626] bg-[#262626] min-[460px]:grid-cols-3">
            {systems.map((system) => (
              <li key={system.no} className="min-w-0 bg-[#141414] p-3.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-lg leading-none">{system.no}</span>
                  <span className="truncate font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
                    {system.category}
                  </span>
                </div>
                <p className="mt-2 truncate text-[0.8rem] font-medium leading-snug">
                  {system.name}
                </p>
                <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#8a8a8a]">
                  In library · Demo
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Setup order path beside setup checklist */}
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <section className="min-w-0 border border-[#262626] bg-[#141414] p-4 sm:p-5">
            <p className={label}>Setup order · Follow the path</p>
            <ol className="relative mt-4 space-y-4">
              <span
                aria-hidden
                className="absolute bottom-3 left-[0.95rem] top-3 w-px bg-[#262626]"
              />
              {setupPath.map((item) => (
                <li key={item.step} className="relative flex min-w-0 gap-3.5">
                  <span className="z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#fefefe] bg-[#0f0f0f] font-mono text-[0.7rem]">
                    {item.step}
                  </span>
                  <span className="min-w-0 pt-0.5">
                    <span className="block text-[0.82rem] font-medium leading-snug">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-[0.72rem] leading-snug text-[#8a8a8a]">
                      {item.note}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-4 border-t border-[#262626] pt-3 text-[0.75rem] text-[#c2c2c2]">
              Week 1 completion{" "}
              <span className="font-display text-base text-[#fefefe]">100%</span> · Demo
            </p>
          </section>

          <section className="min-w-0 border border-[#262626] bg-[#141414] p-4 sm:p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className={label}>Setup progress checklist</p>
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.08em] text-[#c2c2c2]">
                4 done · 16 open
              </p>
            </div>
            <div className="mt-3 h-1.5 w-full bg-[#262626]" aria-hidden>
              <div className="h-full bg-[#fefefe]" style={{ width: "20%" }} />
            </div>
            <p className="mt-2 text-[0.72rem] text-[#8a8a8a]">
              20 setup tasks total · Demo data
            </p>
            <ul className="mt-4 space-y-3">
              {checklist.map((item) => (
                <li key={item.text} className="flex min-w-0 items-start gap-2.5">
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border text-[0.6rem] leading-none ${
                      item.done
                        ? "border-[#fefefe] bg-[#fefefe] text-[#0f0f0f]"
                        : "border-[#8a8a8a] text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                  <span
                    className={`min-w-0 text-[0.78rem] leading-snug ${
                      item.done ? "text-[#8a8a8a] line-through" : "text-[#c2c2c2]"
                    }`}
                  >
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Version log as catalogue ledger rows */}
        <section className="mt-5 border border-[#262626]">
          <div className="flex items-baseline justify-between gap-3 bg-[#141414] px-4 py-3 sm:px-5">
            <h4 className="font-display text-lg leading-tight">Version log</h4>
            <p className={label}>Library updates</p>
          </div>
          <ul className="divide-y divide-[#262626]">
            {versions.map((row) => (
              <li
                key={row.version}
                className="flex min-w-0 items-baseline gap-3 px-4 py-3 sm:px-5"
              >
                <span className="w-10 shrink-0 font-mono text-[0.72rem] text-[#fefefe]">
                  {row.version}
                </span>
                <span className="min-w-0 flex-1 text-[0.8rem] leading-snug text-[#c2c2c2]">
                  {row.note}
                </span>
                <span className="shrink-0 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#8a8a8a]">
                  {row.when}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-5 text-center font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#8a8a8a]">
          Preview · Demo data · Not a screenshot
        </p>
      </div>

      <figcaption className="sr-only">
        Preview mockup of The Greyline Bundle as an operating system library shelf. Nine numbered
        volumes, 01 Finance Personal Finance, 02 Sales Lead CRM, 03 Operations Agency Operations,
        04 Client Client Onboarding, 05 Project Website Planner, 06 Content Content Calendar, 07
        Commerce E-commerce Planner, 08 Automation AI Workflows and 09 Starter Starter Kit, stand
        as book spines on a shelf above a system map grouped by category. It also shows a numbered
        setup order path, a setup progress checklist with 20 setup tasks, 4 done and 16 open, Week
        1 completion 100 percent, and version log rows. All figures are labelled demo data.
      </figcaption>
    </figure>
  );
}
