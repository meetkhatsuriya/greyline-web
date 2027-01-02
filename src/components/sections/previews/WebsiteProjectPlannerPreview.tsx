/**
 * Bespoke preview for template 05, Website Project Planner.
 * Motif: a website build studio. One large browser frame is the centre
 * of the layout, with a sitemap tree branching under it, smaller design
 * review browser frames, a page status board, a content asset tracker,
 * a launch checklist and a milestone timeline.
 * Greyline monochrome only. All figures are labelled demo data:
 * 2 active projects, 3 overdue tasks, 4 missing content items,
 * 2 approvals waiting, AED 36,000 invoiced, AED 24,000 paid and
 * AED 12,000 outstanding. This is a drawn preview, not a screenshot.
 */

const label =
  "font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#8a8a8a]";
const panel = "border border-[#262626] bg-[#141414] p-4";

type DotState = "done" | "review" | "missing";

function StatusDot({ state }: { state: DotState }) {
  if (state === "done") {
    return <span className="h-2 w-2 shrink-0 rounded-full bg-[#fefefe]" />;
  }
  if (state === "review") {
    return (
      <span className="h-2 w-2 shrink-0 rounded-full border border-[#c2c2c2] bg-[#8a8a8a]" />
    );
  }
  return (
    <span className="h-2 w-2 shrink-0 rounded-full border border-dashed border-[#8a8a8a] bg-transparent" />
  );
}

function BrowserChrome({ url, small = false }: { url: string; small?: boolean }) {
  return (
    <div
      className={`flex items-center gap-1.5 border-b border-[#262626] bg-[#0f0f0f] ${
        small ? "px-2.5 py-2" : "px-3 py-2.5"
      }`}
    >
      <span className="h-2 w-2 shrink-0 rounded-full bg-[#fefefe]" />
      <span className="h-2 w-2 shrink-0 rounded-full bg-[#8a8a8a]" />
      <span className="h-2 w-2 shrink-0 rounded-full bg-[#3a3a3a]" />
      <span className="ml-2 min-w-0 flex-1 truncate rounded-full border border-[#262626] bg-[#141414] px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.04em] text-[#c2c2c2]">
        {url}
      </span>
    </div>
  );
}

/** Wireframe blocks inside a browser frame. Pin numbers mark review notes. */
function Wireframe({ pins = false }: { pins?: boolean }) {
  return (
    <div className="relative bg-[#141414] p-3 sm:p-4">
      {/* Site navigation bar */}
      <div className="flex items-center gap-2 border-b border-[#262626] pb-2.5">
        <span className="h-2.5 w-10 shrink-0 bg-[#fefefe]" />
        <span className="ml-auto hidden h-1.5 w-8 bg-[#3a3a3a] min-[420px]:block" />
        <span className="hidden h-1.5 w-8 bg-[#3a3a3a] min-[420px]:block" />
        <span className="hidden h-1.5 w-8 bg-[#3a3a3a] min-[420px]:block" />
        <span className="h-4 w-12 shrink-0 rounded-full bg-[#fefefe]" />
      </div>

      {/* Hero block */}
      <div className="mt-3 grid grid-cols-[1.15fr_1fr] gap-3">
        <div className="min-w-0 py-1">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#8a8a8a]">
            Hero · Approved
          </p>
          <p className="font-display mt-1.5 text-lg leading-[1.05] text-[#fefefe] sm:text-2xl">
            A homepage
            <br />
            taking shape.
          </p>
          <span className="mt-2.5 block h-1.5 w-4/5 bg-[#3a3a3a]" />
          <span className="mt-1.5 block h-1.5 w-3/5 bg-[#262626]" />
          <span className="mt-3 block h-5 w-16 rounded-full border border-[#fefefe]" />
        </div>
        <div className="relative min-h-[5.5rem] border border-dashed border-[#3a3a3a] bg-[#0f0f0f]">
          <svg
            viewBox="0 0 100 70"
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
            role="presentation"
          >
            <line x1="0" y1="0" x2="100" y2="70" stroke="#262626" strokeWidth="1" />
            <line x1="100" y1="0" x2="0" y2="70" stroke="#262626" strokeWidth="1" />
          </svg>
          <span className="absolute inset-x-1 top-1/2 -translate-y-1/2 text-center font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#8a8a8a]">
            Image
            <br />
            missing
          </span>
          {pins && (
            <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#fefefe] font-mono text-[0.6rem] font-bold text-[#0f0f0f]">
              2
            </span>
          )}
        </div>
      </div>

      {/* Section blocks */}
      <div className="mt-3 grid grid-cols-3 gap-2">
        {["Services", "Work", "Contact"].map((name) => (
          <div key={name} className="min-w-0 border border-[#262626] bg-[#0f0f0f] p-2">
            <span className="block h-4 w-full bg-[#262626]" />
            <p className="mt-1.5 truncate font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#c2c2c2]">
              {name}
            </p>
            <span className="mt-1 block h-1 w-3/4 bg-[#3a3a3a]" />
          </div>
        ))}
      </div>

      {pins && (
        <span className="absolute left-2 top-12 flex h-4 w-4 items-center justify-center rounded-full bg-[#fefefe] font-mono text-[0.6rem] font-bold text-[#0f0f0f]">
          1
        </span>
      )}
    </div>
  );
}

const studioLine = [
  { value: "2", note: "Active projects" },
  { value: "3", note: "Overdue tasks" },
  { value: "4", note: "Content missing" },
  { value: "2", note: "Approvals waiting" },
  { value: "12,000", note: "AED outstanding" },
];

const sitemapPages: { name: string; state: DotState; note: string }[] = [
  { name: "About", state: "done", note: "Approved" },
  { name: "Services", state: "review", note: "In review" },
  { name: "Work", state: "review", note: "In design" },
  { name: "Contact", state: "missing", note: "Copy missing" },
];

const reviewFrames = [
  { url: "demo-site.example/home", title: "Homepage · Version 3", status: "Waiting approval" },
  { url: "demo-site.example/services", title: "Services · Version 2", status: "Waiting approval" },
];

const pageBoard: { column: string; pages: string[] }[] = [
  { column: "Draft", pages: ["Contact"] },
  { column: "In design", pages: ["Work"] },
  { column: "In review", pages: ["Services"] },
  { column: "Approved", pages: ["Home", "About"] },
];

const assets: { item: string; page: string; received: boolean }[] = [
  { item: "Hero photo", page: "Home", received: false },
  { item: "Team bios", page: "About", received: false },
  { item: "Service copy", page: "Services", received: false },
  { item: "Logo files", page: "Global", received: false },
  { item: "Brand colours", page: "Global", received: true },
  { item: "Contact details", page: "Contact", received: true },
];

const launchChecklist = [
  { item: "Domain connected", done: true },
  { item: "Forms tested", done: true },
  { item: "Analytics installed", done: false },
  { item: "Redirects mapped", done: false },
  { item: "Final proofread", done: false },
];

const milestones = [
  { name: "Kickoff", state: "done" as DotState },
  { name: "Design", state: "done" as DotState },
  { name: "Build", state: "review" as DotState },
  { name: "Content", state: "review" as DotState },
  { name: "Launch", state: "missing" as DotState },
];

export default function WebsiteProjectPlannerPreview() {
  return (
    <figure className="w-full max-w-full overflow-hidden border border-[#262626] bg-[#0f0f0f] text-[#fefefe] shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
      {/* Studio chrome */}
      <div
        aria-hidden
        className="flex items-center gap-2 border-b border-[#262626] bg-[#141414] px-4 py-2.5"
      >
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#8a8a8a]">
          {"</>"} Build studio
        </span>
        <span className="ml-1 hidden min-w-0 truncate font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#8a8a8a] min-[460px]:block">
          Website Project Planner
        </span>
        <span className="ml-auto shrink-0 rounded-full border border-[#fefefe]/50 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#c2c2c2]">
          Preview · Demo data
        </span>
      </div>

      <div aria-hidden className="p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <p className="font-display text-2xl leading-none sm:text-3xl">
              Build the site. Ship on time.
            </p>
            <p className={`${label} mt-2`}>
              Pages, content, approvals and launch in one planner
            </p>
          </div>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#c2c2c2]">
            Project A · Demo
          </p>
        </div>

        {/* Studio status line: one ruled ledger strip, not KPI cards */}
        <dl className="mt-4 grid grid-cols-5 divide-x divide-[#262626] border-y border-[#262626]">
          {studioLine.map((entry) => (
            <div key={entry.note} className="min-w-0 px-2 py-2.5 text-center first:pl-0 sm:px-3">
              <dd className="font-display text-base leading-none [font-variant-numeric:lining-nums] sm:text-xl">
                {entry.value}
              </dd>
              <dt className="mt-1.5 font-mono text-[0.6rem] uppercase leading-tight tracking-[0.06em] text-[#8a8a8a]">
                {entry.note}
              </dt>
            </div>
          ))}
        </dl>

        {/* Central browser frame with review pins */}
        <div className="mt-4 border border-[#3a3a3a] bg-[#141414]">
          <BrowserChrome url="demo-site.example/home" />
          <Wireframe pins />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#262626] px-3 py-2.5">
            <span className="flex items-center gap-1.5 text-[0.68rem] text-[#c2c2c2]">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#fefefe] font-mono text-[0.6rem] font-bold text-[#0f0f0f]">
                1
              </span>
              Hero copy approved
            </span>
            <span className="flex items-center gap-1.5 text-[0.68rem] text-[#c2c2c2]">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#fefefe] font-mono text-[0.6rem] font-bold text-[#0f0f0f]">
                2
              </span>
              Hero photo still missing
            </span>
            <span className="ml-auto hidden gap-1 font-mono text-[0.6rem] uppercase tracking-[0.08em] min-[460px]:flex">
              <span className="bg-[#fefefe] px-2 py-1 text-[#0f0f0f]">Desktop</span>
              <span className="border border-[#262626] px-2 py-1 text-[#8a8a8a]">Tablet</span>
              <span className="border border-[#262626] px-2 py-1 text-[#8a8a8a]">Mobile</span>
            </span>
          </div>
        </div>

        {/* Sitemap tree beside design review frames */}
        <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
          <section className={panel}>
            <div className="flex items-baseline justify-between gap-2">
              <p className={label}>Sitemap</p>
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                5 pages
              </p>
            </div>

            {/* Root node */}
            <div className="mt-3 flex justify-center">
              <span className="flex items-center gap-2 border border-[#fefefe] bg-[#0f0f0f] px-3 py-1.5 text-[0.72rem] font-medium text-[#fefefe]">
                <StatusDot state="done" />
                Home
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                  /
                </span>
              </span>
            </div>
            {/* Trunk and branch connectors */}
            <div className="mx-auto h-3 w-px bg-[#3a3a3a]" />
            <div className="relative mx-[12.5%] h-3 border-t border-[#3a3a3a]">
              {[0, 33.333, 66.666, 100].map((left) => (
                <span
                  key={left}
                  className="absolute top-0 h-3 w-px bg-[#3a3a3a]"
                  style={{ left: `${left}%` }}
                />
              ))}
            </div>
            <ul className="grid grid-cols-4 gap-1.5">
              {sitemapPages.map((page) => (
                <li
                  key={page.name}
                  className="min-w-0 border border-[#262626] bg-[#0f0f0f] px-1.5 py-2 text-center"
                >
                  <span className="flex items-center justify-center gap-1.5">
                    <StatusDot state={page.state} />
                    <span className="truncate text-[0.68rem] font-medium text-[#fefefe]">
                      {page.name}
                    </span>
                  </span>
                  <span className="mt-1 block font-mono text-[0.6rem] uppercase leading-tight tracking-[0.04em] text-[#8a8a8a]">
                    {page.note}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#8a8a8a]">
              <span className="flex items-center gap-1.5">
                <StatusDot state="done" /> Approved
              </span>
              <span className="flex items-center gap-1.5">
                <StatusDot state="review" /> In progress
              </span>
              <span className="flex items-center gap-1.5">
                <StatusDot state="missing" /> Missing
              </span>
            </p>
          </section>

          <section className={panel}>
            <div className="flex items-baseline justify-between gap-2">
              <p className={label}>Design review</p>
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#fefefe]">
                2 waiting
              </p>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {reviewFrames.map((frame) => (
                <div key={frame.url} className="min-w-0 border border-[#262626]">
                  <BrowserChrome url={frame.url} small />
                  <div className="bg-[#0f0f0f] p-2">
                    <span className="block h-2 w-3/5 bg-[#fefefe]" />
                    <span className="mt-1.5 block h-1.5 w-4/5 bg-[#3a3a3a]" />
                    <span className="mt-1 block h-1.5 w-2/3 bg-[#262626]" />
                    <span className="mt-2 block h-6 w-full border border-dashed border-[#3a3a3a]" />
                    <span className="mt-2 block h-3.5 w-10 rounded-full border border-[#8a8a8a]" />
                  </div>
                  <div className="border-t border-[#262626] bg-[#141414] px-2 py-2">
                    <p className="truncate text-[0.68rem] font-medium text-[#fefefe]">
                      {frame.title}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#c2c2c2]">
                      <StatusDot state="review" />
                      {frame.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[0.68rem] leading-relaxed text-[#c2c2c2]">
              Client comments land on the frame, so approval is tied to the exact page version.
            </p>
          </section>
        </div>

        {/* Page status board */}
        <section className={`${panel} mt-2.5`}>
          <div className="flex items-baseline justify-between gap-2">
            <p className={label}>Page status board</p>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
              Every page, one column
            </p>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {pageBoard.map((group, i) => (
              <div key={group.column} className="min-w-0">
                <p
                  className={`border-b pb-1.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] ${
                    i === pageBoard.length - 1
                      ? "border-[#fefefe] text-[#fefefe]"
                      : "border-[#262626] text-[#8a8a8a]"
                  }`}
                >
                  {group.column} · {group.pages.length}
                </p>
                <ul className="mt-2 space-y-1.5">
                  {group.pages.map((page) => (
                    <li
                      key={page}
                      className="truncate border border-[#262626] bg-[#0f0f0f] px-2 py-1.5 text-[0.68rem] text-[#c2c2c2]"
                    >
                      {page}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Content assets beside launch checklist */}
        <div className="mt-2.5 grid gap-2.5 sm:grid-cols-[1.25fr_1fr]">
          <section className={panel}>
            <div className="flex items-baseline justify-between gap-2">
              <p className={label}>Content asset tracker</p>
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#fefefe]">
                4 missing
              </p>
            </div>
            <ul className="mt-2">
              {assets.map((asset) => (
                <li
                  key={asset.item}
                  className="flex items-center gap-2 border-b border-[#262626] py-2 last:border-0 last:pb-0"
                >
                  <StatusDot state={asset.received ? "done" : "missing"} />
                  <span className="min-w-0 flex-1 truncate text-[0.72rem] text-[#fefefe]">
                    {asset.item}
                  </span>
                  <span className="hidden font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#8a8a8a] min-[460px]:block">
                    {asset.page}
                  </span>
                  <span
                    className={`shrink-0 px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.06em] ${
                      asset.received
                        ? "bg-[#262626] text-[#c2c2c2]"
                        : "border border-dashed border-[#8a8a8a] text-[#fefefe]"
                    }`}
                  >
                    {asset.received ? "Received" : "Missing"}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className={panel}>
            <p className={label}>Launch checklist</p>
            <ul className="mt-2">
              {launchChecklist.map((entry) => (
                <li
                  key={entry.item}
                  className="flex items-center gap-2 border-b border-[#262626] py-2 last:border-0 last:pb-0"
                >
                  <span
                    className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center border font-mono text-[0.6rem] leading-none ${
                      entry.done
                        ? "border-[#fefefe] bg-[#fefefe] text-[#0f0f0f]"
                        : "border-[#3a3a3a] text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                  <span
                    className={`min-w-0 truncate text-[0.72rem] ${
                      entry.done ? "text-[#8a8a8a] line-through" : "text-[#fefefe]"
                    }`}
                  >
                    {entry.item}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
              3 overdue tasks sit above this list
            </p>
          </section>
        </div>

        {/* Milestone timeline and money ledger */}
        <section className={`${panel} mt-2.5`}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <p className={label}>Milestone timeline</p>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
              Demo project · 2 active in total
            </p>
          </div>
          <ol className="relative mt-4 grid grid-cols-5">
            <span className="absolute left-[10%] right-[10%] top-[5px] h-px bg-[#262626]" />
            <span className="absolute left-[10%] top-[5px] h-px w-[40%] bg-[#fefefe]" />
            {milestones.map((milestone) => (
              <li key={milestone.name} className="relative min-w-0 text-center">
                <span className="relative z-10 mx-auto flex justify-center bg-[#141414] px-1">
                  <span
                    className={`h-[11px] w-[11px] rounded-full ${
                      milestone.state === "done"
                        ? "bg-[#fefefe]"
                        : milestone.state === "review"
                          ? "border-2 border-[#fefefe] bg-[#141414]"
                          : "border border-dashed border-[#8a8a8a] bg-[#141414]"
                    }`}
                  />
                </span>
                <span className="mt-2 block truncate font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#c2c2c2]">
                  {milestone.name}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-4 border-t border-[#262626] pt-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <p className="text-[0.72rem] text-[#c2c2c2]">
                Invoiced <span className="font-medium text-[#fefefe]">AED 36,000</span>
                {"  ·  "}Paid <span className="font-medium text-[#fefefe]">AED 24,000</span>
              </p>
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#fefefe]">
                AED 12,000 outstanding · Demo
              </p>
            </div>
            <div
              className="mt-2 flex h-2 w-full overflow-hidden bg-[#262626]"
              role="presentation"
            >
              <span className="h-full w-2/3 bg-[#fefefe]" />
              <span className="h-full w-1/3 bg-[repeating-linear-gradient(45deg,#3a3a3a_0_4px,#141414_4px_8px)]" />
            </div>
            <p className="mt-1.5 flex justify-between font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#8a8a8a]">
              <span>Paid</span>
              <span>Still to collect</span>
            </p>
          </div>
        </section>

        <p className="mt-4 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
          Sitemap · Review frames · Assets · Launch · Preview, not a screenshot
        </p>
      </div>

      <figcaption className="sr-only">
        Preview mockup of the Website Project Planner as a build studio, with labelled demo
        figures: 2 active projects, 3 overdue tasks, 4 missing content items, 2 approvals
        waiting, AED 36,000 invoiced, AED 24,000 paid and AED 12,000 outstanding. It shows a
        large browser frame with review pins, a sitemap tree branching from Home, two design
        review browser frames, a page status board, a content asset tracker, a launch checklist
        and a milestone timeline.
      </figcaption>
    </figure>
  );
}

/** Compact cover: one browser frame with a sitemap branch beneath it. */
export function WebsiteProjectPlannerCover() {
  return (
    <div aria-hidden className="flex h-full flex-col overflow-hidden text-[#fefefe]">
      <div className="flex items-center justify-between gap-2">
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#8a8a8a]">
          {"</>"} Build studio
        </p>
        <p className="shrink-0 rounded-full border border-[#fefefe]/50 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#c2c2c2]">
          Preview · Demo
        </p>
      </div>

      <div className="mt-2.5 min-h-0 flex-1 border border-[#3a3a3a] bg-[#141414]">
        <BrowserChrome url="demo-site.example/home" small />
        <div className="p-2.5">
          <div className="flex items-center gap-1.5 border-b border-[#262626] pb-2">
            <span className="h-2 w-8 bg-[#fefefe]" />
            <span className="ml-auto h-1.5 w-6 bg-[#3a3a3a]" />
            <span className="h-1.5 w-6 bg-[#3a3a3a]" />
            <span className="h-3.5 w-10 rounded-full bg-[#fefefe]" />
          </div>
          <div className="mt-2 grid grid-cols-[1.15fr_1fr] gap-2">
            <div className="min-w-0">
              <p className="font-display text-base leading-[1.05] sm:text-lg">
                A homepage
                <br />
                taking shape.
              </p>
              <span className="mt-2 block h-1.5 w-4/5 bg-[#3a3a3a]" />
              <span className="mt-1 block h-1.5 w-3/5 bg-[#262626]" />
              <span className="mt-2 block h-4 w-12 rounded-full border border-[#fefefe]" />
            </div>
            <div className="relative border border-dashed border-[#3a3a3a] bg-[#0f0f0f]">
              <svg
                viewBox="0 0 100 70"
                className="absolute inset-0 h-full w-full"
                preserveAspectRatio="none"
                role="presentation"
              >
                <line x1="0" y1="0" x2="100" y2="70" stroke="#262626" strokeWidth="1" />
                <line x1="100" y1="0" x2="0" y2="70" stroke="#262626" strokeWidth="1" />
              </svg>
              <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                Image missing
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Mini sitemap branch */}
      <div className="mx-auto h-2.5 w-px shrink-0 bg-[#3a3a3a]" />
      <div className="relative mx-[12.5%] h-2 shrink-0 border-t border-[#3a3a3a]">
        {[0, 33.333, 66.666, 100].map((left) => (
          <span
            key={left}
            className="absolute top-0 h-2 w-px bg-[#3a3a3a]"
            style={{ left: `${left}%` }}
          />
        ))}
      </div>
      <ul className="grid shrink-0 grid-cols-4 gap-1.5">
        {sitemapPages.map((page) => (
          <li
            key={page.name}
            className="flex min-w-0 items-center justify-center gap-1 border border-[#262626] bg-[#141414] px-1 py-1.5"
          >
            <StatusDot state={page.state} />
            <span className="truncate text-[0.65rem] font-medium">{page.name}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 shrink-0 truncate font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#8a8a8a]">
        Home branches to every page · 2 approvals waiting · Demo
      </p>
    </div>
  );
}
