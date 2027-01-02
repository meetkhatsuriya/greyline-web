/**
 * Greyline Notion template previews.
 *
 * High fidelity Notion UI replicas rebuilt from the actual built template
 * structure (databases, pages, views, demo rows) with labelled demo data
 * in USD. These are replicas, not screenshots: the real dashboards live in
 * a private Notion workspace and screenshot images cannot be pushed through
 * the current UTF-8 snapshot route, so nothing here claims to be a capture.
 *
 * Design rules: white Notion page, neutral grey sidebar, Notion text colour,
 * database view chrome, property headers, select pills, flat chart blocks.
 * No gradients, no annotation pills, no generic SaaS dashboard cards.
 */

const INK = "#37352f";
const GREY = "#787774";
const FAINT = "#9b9a97";
const BORDER = "#e9e9e7";
const SIDEBAR = "#f7f7f5";
const HOVER = "#efefed";
const PILL = "#f1f1ef";
const PILL_DARK = "#e3e2e0";
const BAR = "#37352f";
const BAR_LIGHT = "#d3d3d0";

type Cell = string;

type TemplateConfig = {
  icon: string;
  title: string;
  breadcrumb: string;
  status: string;
  category: string;
  sidebar: string[];
  activePage: string;
  callout: string;
  quickActions: string[];
  kpis: { label: string; value: string; source: string }[];
  chart: {
    title: string;
    source: string;
    kind: "bars" | "line" | "grouped";
    labels: string[];
    seriesA: number[];
    seriesB?: number[];
    legendA: string;
    legendB?: string;
  };
  side: {
    title: string;
    source: string;
    kind: "donut" | "hbars";
    center?: string;
    centerLabel?: string;
    items: { label: string; value: string; share: number }[];
  };
  table: {
    db: string;
    tabs: string[];
    activeTab: string;
    columns: { label: string; icon: string }[];
    rows: Cell[][];
  };
  proof: { label: string; detail: string }[];
  stats: string;
};

function Pill({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className="inline-flex items-center whitespace-nowrap rounded px-1.5 py-px text-[11px] leading-4"
      style={{ background: dark ? PILL_DARK : PILL, color: INK }}
    >
      {children}
    </span>
  );
}

function CellView({ cell }: { cell: Cell }) {
  if (cell.startsWith("pill:")) return <Pill>{cell.slice(5)}</Pill>;
  if (cell.startsWith("pilld:")) return <Pill dark>{cell.slice(6)}</Pill>;
  if (cell === "check:1" || cell === "check:0") {
    return (
      <span
        className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border text-[9px] leading-none"
        style={{
          borderColor: cell === "check:1" ? INK : "#c9c8c4",
          background: cell === "check:1" ? INK : "#fff",
          color: "#fff",
        }}
      >
        {cell === "check:1" ? "✓" : ""}
      </span>
    );
  }
  if (cell.startsWith("prog:")) {
    const pct = Number(cell.slice(5));
    return (
      <span className="flex items-center gap-1.5">
        <span className="h-1.5 w-14 overflow-hidden rounded-full" style={{ background: PILL }}>
          <span className="block h-full rounded-full" style={{ width: `${pct}%`, background: BAR }} />
        </span>
        <span className="text-[11px]" style={{ color: GREY }}>{pct}%</span>
      </span>
    );
  }
  return <span>{cell}</span>;
}

function ChartBlock({ chart }: { chart: TemplateConfig["chart"] }) {
  const W = 320;
  const H = 150;
  const padL = 6;
  const padB = 18;
  const padT = 10;
  const max = Math.max(...chart.seriesA, ...(chart.seriesB ?? [])) * 1.15;
  const n = chart.labels.length;
  const step = (W - padL * 2) / n;
  const y = (v: number) => padT + (H - padT - padB) * (1 - v / max);
  const grid = [0.25, 0.5, 0.75, 1];
  const linePts = chart.seriesA.map((v, i) => `${padL + step * i + step / 2},${y(v)}`).join(" ");
  const linePtsB = chart.seriesB?.map((v, i) => `${padL + step * i + step / 2},${y(v)}`).join(" ");
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={chart.title}>
        {grid.map((g) => (
          <line key={g} x1={padL} x2={W - padL} y1={y(max * g)} y2={y(max * g)} stroke="#eeeeec" strokeWidth="1" />
        ))}
        <line x1={padL} x2={W - padL} y1={H - padB} y2={H - padB} stroke={BORDER} strokeWidth="1" />
        {chart.kind === "bars" &&
          chart.seriesA.map((v, i) => (
            <rect
              key={i}
              x={padL + step * i + step * 0.22}
              y={y(v)}
              width={step * 0.56}
              height={H - padB - y(v)}
              rx="2"
              fill={i === n - 1 ? BAR : BAR_LIGHT}
            />
          ))}
        {chart.kind === "grouped" &&
          chart.seriesA.map((v, i) => (
            <g key={i}>
              <rect x={padL + step * i + step * 0.14} y={y(v)} width={step * 0.32} height={H - padB - y(v)} rx="2" fill={BAR} />
              <rect
                x={padL + step * i + step * 0.52}
                y={y(chart.seriesB?.[i] ?? 0)}
                width={step * 0.32}
                height={H - padB - y(chart.seriesB?.[i] ?? 0)}
                rx="2"
                fill={BAR_LIGHT}
              />
            </g>
          ))}
        {chart.kind === "line" && (
          <>
            <polyline points={linePts} fill="none" stroke={BAR} strokeWidth="2" strokeLinejoin="round" />
            {linePtsB && <polyline points={linePtsB} fill="none" stroke={BAR_LIGHT} strokeWidth="2" strokeLinejoin="round" />}
            {chart.seriesA.map((v, i) => (
              <circle key={i} cx={padL + step * i + step / 2} cy={y(v)} r="3" fill="#fff" stroke={BAR} strokeWidth="2" />
            ))}
          </>
        )}
        {chart.labels.map((l, i) => (
          <text key={l + i} x={padL + step * i + step / 2} y={H - 4} textAnchor="middle" fontSize="9" fill={FAINT}>
            {l}
          </text>
        ))}
      </svg>
      <div className="mt-1 flex items-center gap-4 text-[11px]" style={{ color: GREY }}>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-[2px]" style={{ background: BAR }} />
          {chart.legendA}
        </span>
        {chart.legendB && (
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-[2px]" style={{ background: BAR_LIGHT }} />
            {chart.legendB}
          </span>
        )}
      </div>
    </div>
  );
}

function SideBlock({ side }: { side: TemplateConfig["side"] }) {
  if (side.kind === "donut") {
    const shades = ["#37352f", "#787774", "#b8b7b3", "#d3d3d0", "#e9e9e7"];
    let acc = 0;
    const R = 34;
    const C = 2 * Math.PI * R;
    return (
      <div className="flex items-center gap-4">
        <div className="relative h-[104px] w-[104px] shrink-0">
        <svg viewBox="0 0 88 88" className="h-full w-full" role="img" aria-label={side.title}>
          {side.items.map((it, i) => {
            const start = acc;
            acc += it.share;
            return (
              <circle
                key={it.label}
                cx="44"
                cy="44"
                r={R}
                fill="none"
                stroke={shades[i % shades.length]}
                strokeWidth="13"
                strokeDasharray={`${(it.share / 100) * C} ${C}`}
                strokeDashoffset={-(start / 100) * C}
                transform="rotate(-90 44 44)"
              />
            );
          })}
        </svg>
        {side.center && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-[17px] font-bold leading-5">{side.center}</span>
            <span className="px-3 text-[9px] leading-3" style={{ color: GREY }}>{side.centerLabel}</span>
          </div>
        )}
        </div>
        <ul className="min-w-0 flex-1 space-y-1 text-[11px]" style={{ color: GREY }}>
          {side.items.map((it, i) => (
            <li key={it.label} className="flex items-center gap-1.5">
              <span className="h-2 w-2 shrink-0 rounded-[2px]" style={{ background: shades[i % shades.length] }} />
              <span className="truncate" style={{ color: INK }}>{it.label}</span>
              <span className="ml-auto whitespace-nowrap">{it.value}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return (
    <ul className="space-y-2">
      {side.items.map((it) => (
        <li key={it.label} className="text-[11px]">
          <div className="mb-0.5 flex items-baseline justify-between gap-2">
            <span className="truncate" style={{ color: INK }}>{it.label}</span>
            <span style={{ color: GREY }}>{it.value}</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full" style={{ background: PILL }}>
            <div className="h-full rounded-full" style={{ width: `${it.share}%`, background: BAR }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function ViewChrome({ tabs, active, db }: { tabs: string[]; active: string; db: string }) {
  return (
    <div className="flex items-center gap-1 overflow-x-auto text-[12px]" style={{ color: GREY }}>
      <span className="mr-1 whitespace-nowrap font-medium" style={{ color: INK }}>{db}</span>
      {tabs.map((t) => (
        <span
          key={t}
          className="whitespace-nowrap rounded px-1.5 py-0.5"
          style={t === active ? { background: HOVER, color: INK, fontWeight: 500 } : undefined}
        >
          {t}
        </span>
      ))}
      <span className="px-1" style={{ color: FAINT }}>+</span>
      <span className="ml-auto hidden items-center gap-2 whitespace-nowrap sm:flex">
        <span>Filter</span>
        <span>Sort</span>
        <span aria-hidden>⌕</span>
        <span className="rounded px-2 py-0.5 font-medium text-white" style={{ background: "#2383e2" }}>
          New
        </span>
      </span>
    </div>
  );
}


type PageExtras = {
  cover: string;
  glyph: string;
  howTo: string;
  tabs: string[];
  snapshot: string;
  snapshotDesc: string;
  views: string;
  viewsDesc: string;
  gallery: string;
  calendar: string;
  days: { day: string; label: string }[];
  steps: string[];
};

/**
 * Full Notion page layer, inspired by professional Notion template pages:
 * cover banner, overlapping page icon, HOW TO USE, subpage tabs, named
 * sections, gallery and calendar views, and numbered setup steps.
 * Layout inspiration only. No reference design, text or assets are copied.
 */
const pageExtras: Record<string, PageExtras> = {
  "Personal Finance": {
    cover: "FINANCE", glyph: "$",
    howTo: "Add transactions in Income and Expenses. Budgets, goals and monthly reports update from the same ledger. Demo December 2026 is shown so every view is alive.",
    tabs: ["Dashboard", "Transactions", "Budgets", "Savings Goals", "Analytics", "Monthly Reports"],
    snapshot: "Monthly Snapshot", snapshotDesc: "Income, spending and savings for the month, calculated from Transactions.",
    views: "Budget and Spending Views", viewsDesc: "Monthly summary beside category breakdown. Totals match the demo ledger.",
    gallery: "Savings Goals Gallery", calendar: "Recurring Payments Calendar",
    days: [{day:"1",label:"Salary"},{day:"2",label:"Rent"},{day:"8",label:"Transfer"},{day:"15",label:"Subscriptions"}],
    steps: ["Log income and expenses as they happen.", "Set monthly budgets by category.", "Review goals and recurring payments weekly.", "Close the month in Monthly Reports."],
  },
  "Lead CRM": {
    cover: "PIPELINE", glyph: "◎",
    howTo: "Add every lead, log each follow-up and move deals through stages. Pipeline value and hot leads update from the same records.",
    tabs: ["Dashboard", "Leads", "Pipeline", "Follow-Ups", "Companies", "Reports"],
    snapshot: "Pipeline Overview", snapshotDesc: "Open, weighted and won value from Deals, with hot leads surfaced first.",
    views: "Pipeline and Source Views", viewsDesc: "Monthly pipeline beside leads by source, so follow-up effort goes where it converts.",
    gallery: "Hot Leads Gallery", calendar: "Calls Calendar",
    days: [{day:"2",label:"Proposal call"},{day:"3",label:"Discovery"},{day:"5",label:"Follow-up"},{day:"8",label:"Review"}],
    steps: ["Capture the lead with source and company.", "Set the next follow-up date every time.", "Move the stage after each real conversation.", "Review overdue and hot leads weekly."],
  },
  "Agency Operations": {
    cover: "OPERATIONS", glyph: "▦",
    howTo: "Track clients, projects, tasks, capacity and invoices in one hub. Delivery risk and outstanding money stay visible on the dashboard.",
    tabs: ["Dashboard", "Clients", "Projects", "Tasks", "Finance", "Capacity", "Reports"],
    snapshot: "Agency Snapshot", snapshotDesc: "Active work, collected revenue and outstanding invoices at a glance.",
    views: "Revenue and Capacity Views", viewsDesc: "Billed against collected beside team workload, grouped by month.",
    gallery: "Projects Gallery", calendar: "Task Calendar",
    days: [{day:"14",label:"Brand review"},{day:"18",label:"Store launch"},{day:"20",label:"Website due"},{day:"31",label:"Retainer"}],
    steps: ["Add the client, then the project and tasks.", "Allocate capacity before accepting new work.", "Invoice from the project record.", "Review delivery risks and ageing weekly."],
  },
  "Client Onboarding": {
    cover: "ONBOARDING", glyph: "✓",
    howTo: "Start every client from the same checklist. Intake, assets, access and kickoff stay in one place. Never store client passwords.",
    tabs: ["Dashboard", "Clients", "Checklists", "Intake", "Access", "Kickoff", "Reports"],
    snapshot: "Onboarding Snapshot", snapshotDesc: "Active clients, missing items and overdue actions across every onboarding.",
    views: "Stage and Progress Views", viewsDesc: "Clients by stage beside monthly starts, so bottlenecks are obvious.",
    gallery: "Clients Gallery", calendar: "Kickoff Calendar",
    days: [{day:"3",label:"Access due"},{day:"4",label:"Assets due"},{day:"6",label:"Kickoff"},{day:"8",label:"Photos due"}],
    steps: ["Create the client and generate the checklist.", "Send intake and asset requests.", "Record access status, never passwords.", "Book kickoff when missing items clear."],
  },
  "Website Planner": {
    cover: "WEBSITE", glyph: "▤",
    howTo: "Plan pages, content, design approvals, build tasks and launch checks in one project system, from brief to handover.",
    tabs: ["Dashboard", "Project Plan", "Sitemap", "Content", "Approvals", "Build", "Launch"],
    snapshot: "Project Snapshot", snapshotDesc: "Active projects, overdue tasks, missing content and outstanding invoices.",
    views: "Build and Page Views", viewsDesc: "Tasks and invoicing by month beside pages by status.",
    gallery: "Pages Gallery", calendar: "Launch Timeline",
    days: [{day:"28",label:"Copy approval"},{day:"30",label:"Page design"},{day:"6",label:"Checkout test"},{day:"15",label:"Launch"}],
    steps: ["Map the sitemap before design starts.", "Track content and approvals per page.", "Work build tasks by phase.", "Run the launch checklist before handover."],
  },
  "Content Calendar": {
    cover: "CONTENT", glyph: "▥",
    howTo: "Plan, produce, approve and publish from one calendar. Use the 12 AI prompts as copy and paste workflows, then log results manually.",
    tabs: ["Dashboard", "Calendar", "Ideas", "Drafts", "AI Prompts", "Approvals", "Analytics"],
    snapshot: "Content Snapshot", snapshotDesc: "Reach, engagements and approval queue from demo performance records.",
    views: "Channel and Status Views", viewsDesc: "Engagement by channel beside content by status.",
    gallery: "Content Gallery", calendar: "Publish Calendar",
    days: [{day:"28",label:"Reel"},{day:"30",label:"Short"},{day:"5",label:"Client story"},{day:"7",label:"Video"}],
    steps: ["Capture ideas with channel and pillar.", "Draft with an AI prompt, then edit by hand.", "Get approval before scheduling.", "Log reach and engagements after publishing."],
  },
  "E-commerce Launch": {
    cover: "LAUNCH", glyph: "▣",
    howTo: "Prepare products, store setup, budget, test orders and launch week in one planner. Readiness updates as workstreams complete.",
    tabs: ["Dashboard", "Launch Plan", "Products", "Store Setup", "Marketing", "Budget", "Launch Week"],
    snapshot: "Launch Readiness", snapshotDesc: "Readiness, remaining budget, stock value and test pass rate for the demo launch.",
    views: "Budget and Readiness Views", viewsDesc: "Budget against actual beside completion by workstream.",
    gallery: "Products Gallery", calendar: "Launch Week Calendar",
    days: [{day:"9",label:"Photos"},{day:"11",label:"Test order"},{day:"13",label:"Campaign"},{day:"15",label:"Launch day"}],
    steps: ["Load products with price and stock.", "Complete store setup and policies.", "Run test orders before launch week.", "Track spend against budget daily."],
  },
  "AI Workflows": {
    cover: "WORKFLOWS", glyph: "⬡",
    howTo: "Pick a workflow blueprint, follow the setup checklist, test it and keep human hand-off rules clear. Examples are not live integrations.",
    tabs: ["Dashboard", "Library", "Prompts", "SOPs", "Implementation", "Testing", "Results"],
    snapshot: "Workflow Snapshot", snapshotDesc: "Readiness, test results and example value from entered demo inputs.",
    views: "Value and Test Views", viewsDesc: "Example hours saved beside pass, fail and not tested results.",
    gallery: "Workflow Gallery", calendar: "Implementation Calendar",
    days: [{day:"3",label:"Setup"},{day:"5",label:"Test run"},{day:"8",label:"Review"},{day:"12",label:"Go live"}],
    steps: ["Choose one workflow with a clear trigger.", "Complete prompt and SOP setup.", "Test with real examples before launch.", "Keep human hand-off for sensitive cases."],
  },
  "Starter Kit": {
    cover: "STARTER", glyph: "✦",
    howTo: "Start organised today with mini trackers for tasks, leads, money, content and goals, then upgrade to the full systems when ready.",
    tabs: ["Dashboard", "Leads", "Tasks", "Money", "Content", "Goals", "Upgrade"],
    snapshot: "Today Snapshot", snapshotDesc: "Open tasks, pipeline and net money from the demo month.",
    views: "Money and Category Views", viewsDesc: "Money in against money out, beside spending by category.",
    gallery: "Goals Gallery", calendar: "Task Calendar",
    days: [{day:"2",label:"Follow-up"},{day:"3",label:"Content"},{day:"4",label:"Goals"},{day:"6",label:"Money review"}],
    steps: ["Add today's tasks and priorities.", "Record leads and next follow-ups.", "Log money in and out weekly.", "Upgrade a section when it outgrows the starter."],
  },
  "Greyline Bundle": {
    cover: "GREYLINE", glyph: "G",
    howTo: "Set up the nine systems in order from one hub. Track setup progress, versions and support details in the bundle index.",
    tabs: ["Dashboard", "Setup Order", "System Index", "Use Cases", "Checklist", "Versions", "Support"],
    snapshot: "Bundle Snapshot", snapshotDesc: "Systems included, setup tasks and average progress across the hub.",
    views: "Setup and Category Views", viewsDesc: "Setup progress by system beside systems by category.",
    gallery: "Systems Gallery", calendar: "Setup Calendar",
    days: [{day:"W1",label:"Starter + CRM"},{day:"W2",label:"Finance"},{day:"W3",label:"Agency"},{day:"W4",label:"Content + AI"}],
    steps: ["Start with the Starter Kit and Lead CRM.", "Set up one system at a time.", "Clear demo rows in each system.", "Check the version log before updating."],
  },
};

function SectionHead({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="mt-7">
      <h4 className="text-[19px] font-semibold leading-6">{title}</h4>
      <p className="mt-0.5 max-w-[560px] text-[13px] leading-5" style={{ color: GREY }}>{desc}</p>
    </div>
  );
}

function NotionWindow({ c, compact = false }: { c: TemplateConfig; compact?: boolean }) {
  const x = pageExtras[c.breadcrumb];
  return (
    <div
      className="overflow-hidden rounded-lg border bg-white text-left shadow-[0_1px_3px_rgba(15,15,15,0.08),0_12px_32px_-16px_rgba(15,15,15,0.25)]"
      style={{
        borderColor: BORDER,
        color: INK,
        fontFamily:
          'ui-sans-system, -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
      }}
    >
      {/* Notion top bar */}
      <div
        className="flex h-10 items-center gap-2 border-b px-3 text-[13px]"
        style={{ borderColor: BORDER }}
      >
        <span aria-hidden style={{ color: FAINT }}>«</span>
        <span aria-hidden>{c.icon}</span>
        <span className="truncate font-medium">{c.breadcrumb}</span>
        <span style={{ color: FAINT }}>/</span>
        <span className="truncate" style={{ color: GREY }}>Dashboard</span>
        <span className="ml-auto flex items-center gap-3 whitespace-nowrap" style={{ color: GREY }}>
          <span className="hidden sm:inline">Share</span>
          <span aria-hidden className="hidden sm:inline">◍</span>
          <span aria-hidden>☆</span>
          <span aria-hidden>···</span>
        </span>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`${compact ? "hidden" : "hidden md:block"} w-[188px] shrink-0 border-r px-2 py-3 text-[13px]`}
          style={{ background: SIDEBAR, borderColor: BORDER }}
        >
          <div className="flex items-center gap-2 px-2 pb-2 font-medium">
            <span
              className="flex h-5 w-5 items-center justify-center rounded text-[11px] font-semibold text-white"
              style={{ background: INK }}
            >
              G
            </span>
            Greyline
            <span className="ml-auto" style={{ color: FAINT }}>⌄</span>
          </div>
          <div className="space-y-px" style={{ color: GREY }}>
            <div className="rounded px-2 py-1">⌕&nbsp;&nbsp;Search</div>
            <div className="rounded px-2 py-1">⌂&nbsp;&nbsp;Home</div>
            <div className="rounded px-2 py-1">▤&nbsp;&nbsp;Inbox</div>
          </div>
          <div className="px-2 pb-1 pt-4 text-[11px] font-medium" style={{ color: FAINT }}>
            Private
          </div>
          <div className="space-y-px">
            {c.sidebar.map((p) => (
              <div
                key={p}
                className="flex items-center gap-1.5 truncate rounded px-2 py-1"
                style={
                  p === c.activePage
                    ? { background: HOVER, color: INK, fontWeight: 500 }
                    : { color: GREY }
                }
              >
                <span aria-hidden className="text-[11px]" style={{ color: FAINT }}>▸</span>
                <span className="truncate">{p}</span>
              </div>
            ))}
          </div>
          <div className="px-2 pt-4 text-[12px]" style={{ color: GREY }}>
            + New page
          </div>
        </aside>

        {/* Page */}
        <div className="min-w-0 flex-1 px-4 pb-6 sm:px-8">
          {/* Cover banner with overlapping page icon, like a Notion page */}
          <div
            className="-mx-4 flex h-[104px] items-end overflow-hidden px-4 pb-3 sm:-mx-8 sm:h-[128px] sm:px-8"
            style={{
              background:
                "repeating-linear-gradient(135deg, #f7f7f5 0 14px, #efefed 14px 15px), #f7f7f5",
            }}
            aria-hidden
          >
            <span
              className="ml-16 select-none text-[44px] font-bold leading-none tracking-[0.08em] sm:ml-24 sm:text-[64px]"
              style={{ color: "#d8d8d4" }}
            >
              {x.cover}
            </span>
            <span className="ml-auto hidden pb-1 text-[11px] font-medium tracking-[0.18em] sm:block" style={{ color: FAINT }}>
              GREYLINE
            </span>
          </div>
          <div
            className="-mt-7 flex h-14 w-14 items-center justify-center rounded-lg border bg-white text-[26px] font-semibold shadow-[0_2px_8px_rgba(15,15,15,0.10)]"
            style={{ borderColor: BORDER }}
            aria-hidden
          >
            {x.glyph}
          </div>
          <h3 className="mt-3 text-[26px] font-bold leading-tight tracking-[-0.01em] sm:text-[32px]">
            {c.title}
          </h3>
          <p className="mt-2 max-w-[640px] text-[13px] leading-5" style={{ color: GREY }}>
            <span className="font-semibold" style={{ color: INK }}>HOW TO USE: </span>
            {x.howTo}
          </p>

          {/* Page properties */}
          <div className="mt-3 space-y-1 text-[13px]">
            <div className="flex items-center gap-3">
              <span className="w-24 shrink-0" style={{ color: GREY }}>◉ Status</span>
              <Pill dark>{c.status}</Pill>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-24 shrink-0" style={{ color: GREY }}>▦ Category</span>
              <Pill>{c.category}</Pill>
              <Pill>Demo data</Pill>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-24 shrink-0" style={{ color: GREY }}># Currency</span>
              <Pill>USD reporting</Pill>
              <span style={{ color: FAINT }}>Multi currency supported</span>
            </div>
          </div>

          {/* Callout */}
          <div
            className="mt-4 flex gap-2.5 rounded px-3.5 py-3 text-[13px] leading-5"
            style={{ background: SIDEBAR }}
          >
            <span aria-hidden>◆</span>
            <p>{c.callout}</p>
          </div>

          {/* Quick actions */}
          <div className="mt-3 flex flex-wrap gap-2">
            {c.quickActions.map((a) => (
              <span
                key={a}
                className="rounded-md border px-2.5 py-1 text-[12px] font-medium shadow-[0_1px_2px_rgba(15,15,15,0.06)]"
                style={{ borderColor: BORDER, background: "#fff" }}
              >
                + {a}
              </span>
            ))}
          </div>

          {/* Subpage navigation tabs */}
          <nav className="mt-4 flex gap-1 overflow-x-auto border-b text-[13px]" style={{ borderColor: BORDER }} aria-label="Template pages">
            {x.tabs.map((t, i) => (
              <span
                key={t}
                className="whitespace-nowrap px-2.5 py-1.5"
                style={
                  i === 0
                    ? { color: INK, fontWeight: 600, boxShadow: `inset 0 -2px 0 ${INK}` }
                    : { color: GREY }
                }
              >
                {t}
              </span>
            ))}
          </nav>

          <SectionHead title={x.snapshot} desc={x.snapshotDesc} />
          {/* KPI number views */}
          <div className={`mt-3 grid grid-cols-2 gap-3 ${compact ? "" : "lg:grid-cols-4"}`}>
            {c.kpis.map((k) => (
              <div key={k.label} className="rounded-md border p-3" style={{ borderColor: BORDER }}>
                <div className="truncate text-[11px]" style={{ color: GREY }}>{k.label}</div>
                <div className="mt-0.5 text-[22px] font-semibold leading-7">{k.value}</div>
                <div className="truncate text-[11px]" style={{ color: FAINT }}>{k.source}</div>
              </div>
            ))}
          </div>

          <SectionHead title={x.views} desc={x.viewsDesc} />
          {/* Chart blocks */}
          <div className={`mt-3 grid gap-5 ${compact ? "" : "lg:grid-cols-5"}`}>
            <section className={compact ? "" : "lg:col-span-3"}>
              <h4 className="text-[15px] font-semibold">{c.chart.title}</h4>
              <p className="mb-2 text-[12px]" style={{ color: GREY }}>
                Linked view · {c.chart.source}
              </p>
              <ChartBlock chart={c.chart} />
            </section>
            <section className={compact ? "" : "lg:col-span-2"}>
              <h4 className="text-[15px] font-semibold">{c.side.title}</h4>
              <p className="mb-2 text-[12px]" style={{ color: GREY }}>
                Linked view · {c.side.source}
              </p>
              <SideBlock side={c.side} />
            </section>
          </div>

          {/* Database table */}
          <SectionHead title={`${c.table.db} Database`} desc="Linked database view with property types, select pills, formulas and relations. Demo rows are labelled DEMO." />
          <section className="mt-3">
            <ViewChrome tabs={c.table.tabs} active={c.table.activeTab} db={c.table.db} />
            <div className="mt-1 overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-[13px]">
                <thead>
                  <tr className="border-y" style={{ borderColor: BORDER, color: GREY }}>
                    {c.table.columns.map((col) => (
                      <th key={col.label} className="whitespace-nowrap px-2 py-1.5 text-left font-normal">
                        <span className="mr-1" style={{ color: FAINT }}>{col.icon}</span>
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.table.rows.map((row, ri) => (
                    <tr key={ri} className="border-b" style={{ borderColor: "#f1f1ef" }}>
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className="whitespace-nowrap px-2 py-1.5"
                          style={ci === 0 ? { fontWeight: 500 } : { color: GREY }}
                        >
                          <CellView cell={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-2 py-1.5 text-[13px]" style={{ color: FAINT }}>+ New</div>
          </section>

          {!compact && (
            <div className="mt-7 grid gap-5 lg:grid-cols-5">
              <section className="lg:col-span-3">
                <h4 className="text-[19px] font-semibold leading-6">{x.gallery}</h4>
                <p className="mb-3 mt-0.5 text-[13px]" style={{ color: GREY }}>Gallery view · {c.table.db}</p>
                <div className="grid grid-cols-3 gap-3">
                  {c.table.rows.slice(0, 3).map((row) => (
                    <div key={row[0]} className="overflow-hidden rounded-md border" style={{ borderColor: BORDER }}>
                      <div
                        className="flex h-12 items-end px-2.5 pb-1.5 text-[15px] font-bold tracking-[0.06em]"
                        style={{ background: "repeating-linear-gradient(135deg, #f7f7f5 0 10px, #efefed 10px 11px)", color: "#c9c8c4" }}
                        aria-hidden
                      >
                        {x.glyph}
                      </div>
                      <div className="p-2.5">
                        <div className="truncate text-[12px] font-medium">{row[0]}</div>
                        <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px]" style={{ color: GREY }}>
                          <CellView cell={row[1]} />
                          <span className="truncate"><CellView cell={row[row.length - 1]} /></span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
              <section className="lg:col-span-2">
                <h4 className="text-[19px] font-semibold leading-6">{x.calendar}</h4>
                <p className="mb-3 mt-0.5 text-[13px]" style={{ color: GREY }}>Calendar view · Demo dates</p>
                <div className="grid grid-cols-4 overflow-hidden rounded-md border text-center" style={{ borderColor: BORDER }}>
                  {x.days.map((d, i) => (
                    <div key={d.day + d.label} className="px-1.5 py-2.5" style={i > 0 ? { borderLeft: `1px solid ${BORDER}` } : undefined}>
                      <div className="text-[16px] font-semibold leading-5">{d.day}</div>
                      <div className="mt-0.5 truncate text-[10px] leading-3" style={{ color: GREY }}>{d.label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 rounded-md px-3.5 py-3 text-[12px] leading-5" style={{ background: SIDEBAR }}>
                  <span className="font-semibold">How to use this template</span>
                  <ol className="mt-1 list-decimal space-y-0.5 pl-4" style={{ color: GREY }}>
                    {x.steps.map((st) => (
                      <li key={st}>{st}</li>
                    ))}
                  </ol>
                </div>
              </section>
            </div>
          )}

          {/* Formula / relation / rollup proof */}
          <div
            className="mt-6 grid gap-px overflow-hidden rounded-md border text-[12px] sm:grid-cols-3"
            style={{ borderColor: BORDER, background: BORDER }}
          >
            {c.proof.map((p) => (
              <div key={p.label} className="bg-white px-3 py-2.5">
                <div className="font-medium">{p.label}</div>
                <div className="mt-0.5 leading-4" style={{ color: GREY }}>{p.detail}</div>
              </div>
            ))}
          </div>

          <p className="mt-4 border-t pt-3 text-[12px]" style={{ borderColor: BORDER, color: GREY }}>
            {c.stats} · Built in Notion · Visual QA · Demo data in USD
          </p>
        </div>
      </div>
    </div>
  );
}

const finance: TemplateConfig = {
  icon: "⬛",
  title: "Greyline Finance Dashboard",
  breadcrumb: "Personal Finance",
  status: "Built in Notion · Visual QA",
  category: "Personal",
  sidebar: ["Start Here", "Dashboard", "Transactions", "Accounts & Net Worth", "Budgets", "Savings Goals", "Analytics & Charts", "Monthly Reports", "Help & Instructions"],
  activePage: "Dashboard",
  callout: "Good morning. Here is your money at a glance. Reporting currency USD. Demo December 2026 is shown so every chart is alive. Delete DEMO rows when you start for real.",
  quickActions: ["Add Income", "Add Expense", "Add Transfer", "Monthly Review"],
  kpis: [
    { label: "Income · Dec", value: "$5,284", source: "Transactions · Income" },
    { label: "Net expenses · Dec", value: "$1,751", source: "After $33 refund" },
    { label: "Net savings · Dec", value: "$3,533", source: "Monthly Reports" },
    { label: "Savings rate", value: "66.9%", source: "Formula · Net ÷ Income" },
  ],
  chart: {
    title: "Income vs expenses by month",
    source: "Monthly Reports",
    kind: "grouped",
    labels: ["Sep", "Oct", "Nov", "Dec"],
    seriesA: [4720, 4985, 5110, 5284],
    seriesB: [1980, 1875, 1810, 1751],
    legendA: "Income",
    legendB: "Net expenses",
  },
  side: {
    title: "Expenses by category",
    center: "$1,784", centerLabel: "Total expenses",
    source: "Transactions · Category",
    kind: "donut",
    items: [
      { label: "Housing", value: "$1,144", share: 64 },
      { label: "Groceries", value: "$286", share: 16 },
      { label: "Transport", value: "$143", share: 8 },
      { label: "Dining", value: "$107", share: 6 },
      { label: "Other", value: "$104", share: 6 },
    ],
  },
  table: {
    db: "Transactions",
    tabs: ["Recent activity", "Income", "Expenses", "Transfers"],
    activeTab: "Recent activity",
    columns: [
      { label: "Name", icon: "Aa" },
      { label: "Date", icon: "▦" },
      { label: "Type", icon: "◉" },
      { label: "Category", icon: "↗" },
      { label: "Account", icon: "↗" },
      { label: "Reporting $", icon: "ƒx" },
    ],
    rows: [
      ["DEMO: Salary", "1 Dec 2026", "pilld:Income", "Salary", "Everyday Bank", "$4,900"],
      ["DEMO: Rent", "2 Dec 2026", "pill:Expense", "Housing", "Everyday Bank", "$1,144"],
      ["DEMO: Course (USD 100)", "6 Dec 2026", "pill:Expense", "Education", "Card", "$100"],
      ["DEMO: Transfer to savings", "8 Dec 2026", "pill:Transfer", "Savings", "Everyday Bank", "$545"],
      ["DEMO: Grocery refund", "11 Dec 2026", "pill:Refund", "Groceries", "Card", "$33"],
    ],
  },
  proof: [
    { label: "ƒx Reporting amount", detail: "Original amount × stored exchange rate, converted to USD per transaction." },
    { label: "↗ Relations", detail: "Transaction linked to Account, Category, Budget and Monthly Report." },
    { label: "Σ Rollups", detail: "Budget actual, goal current and account balance roll up from transactions." },
  ],
  stats: "10 databases · 15 pages · 22 dashboard views · 18 chart views",
};

const leadCrm: TemplateConfig = {
  icon: "⬛",
  title: "Lead CRM Dashboard",
  breadcrumb: "Lead CRM",
  status: "Built in Notion · Visual QA",
  category: "Business",
  sidebar: ["Start Here", "Dashboard", "Leads", "Pipeline", "Follow-Ups", "Companies", "Reports", "Scripts", "Help"],
  activePage: "Dashboard",
  callout: "Every lead, follow-up and deal in one hub. Demo pipeline is shown so boards and charts are alive. Delete DEMO rows when you start for real.",
  quickActions: ["Add Lead", "Log Follow-Up", "Add Deal", "Weekly Review"],
  kpis: [
    { label: "Open pipeline", value: "$72,703", source: "Deals · Open value" },
    { label: "Weighted pipeline", value: "$34,867", source: "Formula · Value × Probability" },
    { label: "Won", value: "$20,967", source: "Deals · Won value" },
    { label: "Hot leads open", value: "5", source: "Leads · Lead score" },
  ],
  chart: {
    title: "Pipeline value by month",
    source: "Deals and Opportunities",
    kind: "bars",
    labels: ["Sep", "Oct", "Nov", "Dec", "Jan"],
    seriesA: [18400, 24100, 31900, 44700, 72703],
    legendA: "Open pipeline $",
  },
  side: {
    title: "Leads by source",
    center: "16", centerLabel: "Demo leads",
    source: "Leads and Contacts · Source",
    kind: "donut",
    items: [
      { label: "Referral", value: "5 leads", share: 31 },
      { label: "Website", value: "4 leads", share: 25 },
      { label: "WhatsApp", value: "4 leads", share: 25 },
      { label: "Instagram", value: "3 leads", share: 19 },
    ],
  },
  table: {
    db: "Leads and Contacts",
    tabs: ["Follow-ups due", "Hot leads", "Pipeline board", "All leads"],
    activeTab: "Follow-ups due",
    columns: [
      { label: "Name", icon: "Aa" },
      { label: "Stage", icon: "◉" },
      { label: "Company", icon: "↗" },
      { label: "Next follow-up", icon: "▦" },
      { label: "Lead score", icon: "ƒx" },
      { label: "Status", icon: "ƒx" },
    ],
    rows: [
      ["DEMO: Sara Malik", "pilld:Proposal Sent", "DEMO: Bloom Studio", "2 Jan 2027", "86", "pill:Due today"],
      ["DEMO: Omar Farouk", "pill:Call Booked", "DEMO: North Fitness", "3 Jan 2027", "78", "pill:On track"],
      ["DEMO: Priya Nair", "pill:Qualified", "DEMO: Casa Living", "30 Dec 2026", "71", "pill:Overdue"],
      ["DEMO: Daniel Reed", "pill:Contacted", "DEMO: Reed Legal", "5 Jan 2027", "54", "pill:On track"],
      ["DEMO: Aisha Khan", "pilld:Won", "DEMO: Khan Retail", "", "92", "pill:Closed"],
    ],
  },
  proof: [
    { label: "ƒx Lead score", detail: "Stage, source, value and recency combined into one score per lead." },
    { label: "↗ Relations", detail: "Lead linked to Company, Source, Activities, Deals and Tasks." },
    { label: "Σ Rollups", detail: "Company pipeline, source conversion and deal totals roll up automatically." },
  ],
  stats: "8 databases · 11 pages · 40 views · 13 chart views",
};

const agency: TemplateConfig = {
  icon: "⬛",
  title: "Agency Operations Dashboard",
  breadcrumb: "Agency Operations",
  status: "Built in Notion · Visual QA",
  category: "Business",
  sidebar: ["Start Here", "Dashboard", "Clients", "Projects", "Tasks", "Finance and Invoices", "Team and Capacity", "Reports", "Help"],
  activePage: "Dashboard",
  callout: "Clients, projects, tasks, invoices and capacity in one operating hub. Demo agency data is shown. Delete DEMO rows when you start for real.",
  quickActions: ["Add Client", "Add Project", "Add Task", "Add Invoice"],
  kpis: [
    { label: "Active clients", value: "5", source: "Clients · Status" },
    { label: "Active projects", value: "6", source: "Projects · Status" },
    { label: "Collected", value: "$26,140", source: "Invoices · Paid" },
    { label: "Outstanding", value: "$24,098", source: "Invoices · Unpaid" },
  ],
  chart: {
    title: "Billed vs collected by month",
    source: "Invoices and Revenue",
    kind: "grouped",
    labels: ["Nov", "Dec", "Jan"],
    seriesA: [14200, 17800, 18238],
    seriesB: [9800, 12400, 3940],
    legendA: "Billed",
    legendB: "Collected",
  },
  side: {
    title: "Team capacity",
    source: "Team and Capacity · Workload",
    kind: "hbars",
    items: [
      { label: "Design", value: "86%", share: 86 },
      { label: "Development", value: "74%", share: 74 },
      { label: "Marketing", value: "58%", share: 58 },
      { label: "Operations", value: "42%", share: 42 },
    ],
  },
  table: {
    db: "Projects",
    tabs: ["Delivery risks", "Project board", "Task calendar", "All projects"],
    activeTab: "Delivery risks",
    columns: [
      { label: "Name", icon: "Aa" },
      { label: "Status", icon: "◉" },
      { label: "Client", icon: "↗" },
      { label: "Due", icon: "▦" },
      { label: "Progress", icon: "ƒx" },
      { label: "Open tasks", icon: "Σ" },
    ],
    rows: [
      ["DEMO: Website rebuild", "pilld:In Progress", "DEMO: Bloom Studio", "20 Jan 2027", "prog:68", "7"],
      ["DEMO: Brand refresh", "pill:Review", "DEMO: Casa Living", "14 Jan 2027", "prog:85", "3"],
      ["DEMO: Ads retainer", "pilld:In Progress", "DEMO: North Fitness", "31 Jan 2027", "prog:45", "9"],
      ["DEMO: Store launch", "pill:At Risk", "DEMO: Khan Retail", "18 Jan 2027", "prog:52", "11"],
      ["DEMO: SEO sprint", "pill:Planned", "DEMO: Reed Legal", "10 Feb 2027", "prog:10", "5"],
    ],
  },
  proof: [
    { label: "ƒx Project progress", detail: "Completed tasks divided by total tasks, calculated per project." },
    { label: "↗ Relations", detail: "Project linked to Client, Tasks, Invoices and Team members." },
    { label: "Σ Rollups", detail: "Client revenue, outstanding balance and workload roll up per client." },
  ],
  stats: "9 databases · 13 pages · 39 views · 18 chart views",
};

const onboarding: TemplateConfig = {
  icon: "⬛",
  title: "Client Onboarding Dashboard",
  breadcrumb: "Client Onboarding",
  status: "Built in Notion · Visual QA",
  category: "Business",
  sidebar: ["Start Here", "Dashboard", "Clients", "Checklists", "Intake and Assets", "Access Requests", "Kickoff and Milestones", "Reports", "Help"],
  activePage: "Dashboard",
  callout: "Every new client from signed to kickoff, with missing items visible. Access tracking never asks for passwords. Demo clients are shown.",
  quickActions: ["Add Client", "Add Checklist", "Request Access", "Book Kickoff"],
  kpis: [
    { label: "Active onboardings", value: "6", source: "Clients · Stage" },
    { label: "Checklist items", value: "64", source: "Onboarding Checklists" },
    { label: "Missing client items", value: "14", source: "Formula · Missing" },
    { label: "Overdue items", value: "8", source: "Formula · Due status" },
  ],
  chart: {
    title: "Onboardings by month",
    source: "Clients · Start date",
    kind: "bars",
    labels: ["Oct", "Nov", "Dec", "Jan"],
    seriesA: [2, 3, 4, 6],
    legendA: "Clients started",
  },
  side: {
    title: "Clients by stage",
    center: "8", centerLabel: "Demo clients",
    source: "Clients · Stage",
    kind: "donut",
    items: [
      { label: "Intake", value: "2 clients", share: 25 },
      { label: "Assets", value: "2 clients", share: 25 },
      { label: "Access", value: "1 client", share: 13 },
      { label: "Kickoff", value: "2 clients", share: 25 },
      { label: "Live", value: "1 client", share: 12 },
    ],
  },
  table: {
    db: "Onboarding Checklists",
    tabs: ["Missing actions", "Onboarding board", "Kickoff calendar", "All items"],
    activeTab: "Missing actions",
    columns: [
      { label: "Name", icon: "Aa" },
      { label: "Client", icon: "↗" },
      { label: "Owner", icon: "◉" },
      { label: "Due", icon: "▦" },
      { label: "Done", icon: "☑" },
      { label: "Status", icon: "ƒx" },
    ],
    rows: [
      ["DEMO: Brand assets upload", "DEMO: Bloom Studio", "pill:Client", "4 Jan 2027", "check:0", "pill:Waiting"],
      ["DEMO: Domain access request", "DEMO: Casa Living", "pill:Client", "3 Jan 2027", "check:0", "pill:Overdue"],
      ["DEMO: Intake form review", "DEMO: North Fitness", "pilld:Team", "5 Jan 2027", "check:1", "pill:Done"],
      ["DEMO: Kickoff agenda", "DEMO: Khan Retail", "pilld:Team", "6 Jan 2027", "check:0", "pill:On track"],
      ["DEMO: Product photos", "DEMO: Reed Legal", "pill:Client", "8 Jan 2027", "check:0", "pill:Waiting"],
    ],
  },
  proof: [
    { label: "ƒx Client progress", detail: "Completed checklist items divided by total items, per client." },
    { label: "↗ Relations", detail: "Checklist, intake, access and milestones linked to each client." },
    { label: "Σ Rollups", detail: "Missing and overdue counts roll up onto the client record." },
  ],
  stats: "9 databases · 13 pages · 36 views · 17 chart views",
};

const websitePlanner: TemplateConfig = {
  icon: "⬛",
  title: "Website Project Planner",
  breadcrumb: "Website Planner",
  status: "Built in Notion · Visual QA",
  category: "Business",
  sidebar: ["Start Here", "Dashboard", "Project Plan", "Sitemap and Pages", "Content and Assets", "Design and Approvals", "Build and Development", "Launch and Handover", "Help"],
  activePage: "Dashboard",
  callout: "Brief to launch in one project system: pages, content, approvals, build tasks and invoices. Demo project data is shown.",
  quickActions: ["Add Project", "Add Page", "Add Task", "Request Approval"],
  kpis: [
    { label: "Active projects", value: "2", source: "Projects · Status" },
    { label: "Overdue tasks", value: "3", source: "Tasks · Due status" },
    { label: "Missing content", value: "4", source: "Content and Assets" },
    { label: "Outstanding", value: "$3,268", source: "Budget and Invoices" },
  ],
  chart: {
    title: "Tasks due vs invoiced by month",
    source: "Tasks · Budget and Invoices",
    kind: "grouped",
    labels: ["Nov", "Dec", "Jan", "Feb"],
    seriesA: [8, 12, 15, 9],
    seriesB: [4, 6, 7, 3],
    legendA: "Tasks due",
    legendB: "Invoices sent",
  },
  side: {
    title: "Pages by status",
    center: "16", centerLabel: "Demo pages",
    source: "Pages and Sitemap · Status",
    kind: "donut",
    items: [
      { label: "Approved", value: "7 pages", share: 44 },
      { label: "In design", value: "4 pages", share: 25 },
      { label: "Content", value: "3 pages", share: 19 },
      { label: "Planned", value: "2 pages", share: 12 },
    ],
  },
  table: {
    db: "Tasks",
    tabs: ["Overdue tasks", "Phase board", "Task calendar", "All tasks"],
    activeTab: "Overdue tasks",
    columns: [
      { label: "Name", icon: "Aa" },
      { label: "Phase", icon: "◉" },
      { label: "Project", icon: "↗" },
      { label: "Due", icon: "▦" },
      { label: "Done", icon: "☑" },
      { label: "Ageing", icon: "ƒx" },
    ],
    rows: [
      ["DEMO: Homepage copy approval", "pill:Content", "DEMO: Bloom Studio", "28 Dec 2026", "check:0", "5 days"],
      ["DEMO: Product page design", "pilld:Design", "DEMO: Khan Retail", "30 Dec 2026", "check:0", "3 days"],
      ["DEMO: Checkout test", "pill:Build", "DEMO: Khan Retail", "6 Jan 2027", "check:0", "On track"],
      ["DEMO: About page photos", "pill:Content", "DEMO: Bloom Studio", "7 Jan 2027", "check:0", "On track"],
      ["DEMO: Launch checklist", "pill:Launch", "DEMO: Bloom Studio", "15 Jan 2027", "check:0", "On track"],
    ],
  },
  proof: [
    { label: "ƒx Task ageing", detail: "Days overdue calculated from due date and done status." },
    { label: "↗ Relations", detail: "Pages, content, approvals and invoices linked to the project." },
    { label: "Σ Rollups", detail: "Invoiced, paid and outstanding totals roll up per project." },
  ],
  stats: "10 databases · 13 pages · 55 views · 13 chart views",
};

const content: TemplateConfig = {
  icon: "⬛",
  title: "Content Calendar Dashboard",
  breadcrumb: "Content Calendar",
  status: "Built in Notion · Visual QA",
  category: "Creator",
  sidebar: ["Start Here", "Dashboard", "Calendar", "Ideas", "Drafts and Production", "AI Prompt Library", "Assets and Approvals", "Analytics", "Help"],
  activePage: "Dashboard",
  callout: "Plan, produce, approve and measure content in one calendar, with 12 AI prompts ready to copy and paste. Demo content is shown.",
  quickActions: ["Add Content", "Add Idea", "Open AI Prompts", "Weekly Review"],
  kpis: [
    { label: "Reach · demo", value: "20,000", source: "Performance Metrics" },
    { label: "Engagements", value: "1,966", source: "Performance Metrics" },
    { label: "Engagement rate", value: "9.7%", source: "Formula · Eng ÷ Reach" },
    { label: "Approvals waiting", value: "1", source: "Approvals · Status" },
  ],
  chart: {
    title: "Engagement by channel",
    source: "Performance Metrics · Channel",
    kind: "bars",
    labels: ["Instagram", "TikTok", "YouTube", "LinkedIn", "X"],
    seriesA: [812, 640, 318, 142, 54],
    legendA: "Engagements",
  },
  side: {
    title: "Content by status",
    center: "10", centerLabel: "Demo items",
    source: "Content Items · Status",
    kind: "donut",
    items: [
      { label: "Published", value: "4 items", share: 40 },
      { label: "Scheduled", value: "3 items", share: 30 },
      { label: "Draft", value: "2 items", share: 20 },
      { label: "Approval", value: "1 item", share: 10 },
    ],
  },
  table: {
    db: "Content Items",
    tabs: ["Publish calendar", "Pipeline board", "Approvals", "All content"],
    activeTab: "Publish calendar",
    columns: [
      { label: "Name", icon: "Aa" },
      { label: "Channel", icon: "↗" },
      { label: "Status", icon: "◉" },
      { label: "Publish date", icon: "▦" },
      { label: "Pillar", icon: "↗" },
      { label: "Eng. rate", icon: "ƒx" },
    ],
    rows: [
      ["DEMO: Behind the build reel", "Instagram", "pilld:Published", "28 Dec 2026", "Process", "11.2%"],
      ["DEMO: Template tour short", "TikTok", "pilld:Published", "30 Dec 2026", "Product", "9.8%"],
      ["DEMO: Client story post", "LinkedIn", "pill:Scheduled", "5 Jan 2027", "Proof", ""],
      ["DEMO: Launch checklist video", "YouTube", "pill:Approval", "7 Jan 2027", "Education", ""],
      ["DEMO: Weekly tips carousel", "Instagram", "pill:Draft", "9 Jan 2027", "Education", ""],
    ],
  },
  proof: [
    { label: "ƒx Engagement rate", detail: "Engagements divided by reach, calculated per post and channel." },
    { label: "↗ Relations", detail: "Content linked to Channel, Pillar, Assets, Approvals and Metrics." },
    { label: "Σ Rollups", detail: "Channel reach and engagements roll up from published posts." },
  ],
  stats: "9 databases · 11 pages · 45 views · 11 chart views",
};

const ecommerce: TemplateConfig = {
  icon: "⬛",
  title: "E-commerce Launch Planner",
  breadcrumb: "E-commerce Launch",
  status: "Built in Notion · Visual QA",
  category: "Business",
  sidebar: ["Start Here", "Dashboard", "Launch Plan", "Products", "Store Setup", "Marketing", "Budget", "Launch Week", "Help"],
  activePage: "Dashboard",
  callout: "Products, store setup, budget, tests and launch week in one planner. Demo launch is 15 February 2027. Delete DEMO rows to start.",
  quickActions: ["Add Product", "Add Task", "Log Test Order", "Add Expense"],
  kpis: [
    { label: "Launch readiness", value: "39%", source: "Formula · Workstreams" },
    { label: "Budget remaining", value: "$2,927", source: "Budget · Actual vs plan" },
    { label: "Stock value", value: "$35,360", source: "Products · Price × Qty" },
    { label: "Test pass rate", value: "63%", source: "Test orders" },
  ],
  chart: {
    title: "Budget vs actual by month",
    source: "Budget",
    kind: "grouped",
    labels: ["Nov", "Dec", "Jan", "Feb"],
    seriesA: [1200, 1900, 2300, 1407],
    seriesB: [840, 1260, 1180, 600],
    legendA: "Budgeted $",
    legendB: "Actual $",
  },
  side: {
    title: "Readiness by workstream",
    source: "Launch Plan · Completion",
    kind: "hbars",
    items: [
      { label: "Products", value: "40%", share: 40 },
      { label: "Store setup", value: "55%", share: 55 },
      { label: "Marketing", value: "30%", share: 30 },
      { label: "Operations", value: "35%", share: 35 },
    ],
  },
  table: {
    db: "Products",
    tabs: ["Needs work", "Product gallery", "Launch board", "All products"],
    activeTab: "Needs work",
    columns: [
      { label: "Name", icon: "Aa" },
      { label: "Collection", icon: "◉" },
      { label: "Price", icon: "#" },
      { label: "Stock", icon: "#" },
      { label: "Ready", icon: "ƒx" },
      { label: "Status", icon: "◉" },
    ],
    rows: [
      ["DEMO: Linen shirt", "pill:Apparel", "$68", "120", "prog:80", "pill:Photos"],
      ["DEMO: Ceramic mug set", "pill:Home", "$42", "240", "prog:65", "pill:Copy"],
      ["DEMO: Canvas tote", "pill:Accessories", "$34", "300", "prog:90", "pilld:Ready"],
      ["DEMO: Scented candle", "pill:Home", "$28", "180", "prog:45", "pill:Supplier"],
      ["DEMO: Gift card", "pill:Digital", "$50", "", "prog:70", "pill:Setup"],
    ],
  },
  proof: [
    { label: "ƒx Readiness score", detail: "Workstream completion combined into one launch readiness percent." },
    { label: "↗ Relations", detail: "Products linked to Collections, Tasks, Campaigns and Budget lines." },
    { label: "Σ Rollups", detail: "Stock value, spend and remaining budget roll up automatically." },
  ],
  stats: "11 databases · 13 pages · 46 views · 16 chart views",
};

const aiWorkflow: TemplateConfig = {
  icon: "⬛",
  title: "AI Automation Workflow Library",
  breadcrumb: "AI Workflows",
  status: "Built in Notion · Visual QA",
  category: "Business",
  sidebar: ["Start Here", "Dashboard", "Workflow Library", "Prompts", "SOPs", "Implementation", "Testing", "Results", "Help"],
  activePage: "Dashboard",
  callout: "Workflow blueprints with setup checklists, tests and human hand-off rules. Example workflows are labelled DEMO and are not live integrations.",
  quickActions: ["Add Workflow", "Log Test", "Add Prompt", "Weekly Review"],
  kpis: [
    { label: "Workflows", value: "8", source: "Workflow Library" },
    { label: "Ready to implement", value: "2", source: "Readiness formula" },
    { label: "Tests passed", value: "10 of 16", source: "Testing" },
    { label: "Example net value", value: "$2,222", source: "Entered demo inputs" },
  ],
  chart: {
    title: "Hours saved by workflow · example inputs",
    source: "Results",
    kind: "bars",
    labels: ["Enquiry", "Qualify", "Follow-up", "Booking", "Reviews", "Admin"],
    seriesA: [32, 28, 24, 19, 14, 20],
    legendA: "Hours saved",
  },
  side: {
    title: "Test results",
    center: "16", centerLabel: "Demo tests",
    source: "Testing · Result",
    kind: "donut",
    items: [
      { label: "Pass", value: "10 tests", share: 63 },
      { label: "Fail", value: "2 tests", share: 12 },
      { label: "Not tested", value: "4 tests", share: 25 },
    ],
  },
  table: {
    db: "Workflow Library",
    tabs: ["Workflow gallery", "Implementation board", "Failed tests", "All workflows"],
    activeTab: "Workflow gallery",
    columns: [
      { label: "Name", icon: "Aa" },
      { label: "Category", icon: "◉" },
      { label: "Trigger", icon: "Aa" },
      { label: "Hand-off", icon: "◉" },
      { label: "Readiness", icon: "ƒx" },
      { label: "Status", icon: "◉" },
    ],
    rows: [
      ["DEMO: Enquiry assistant", "pill:Sales", "New enquiry", "pilld:Human review", "prog:82", "pill:Ready"],
      ["DEMO: Lead qualification", "pill:Sales", "Form submit", "pilld:Human review", "prog:74", "pill:Testing"],
      ["DEMO: Missed lead recovery", "pill:Follow-up", "No reply 24h", "pill:Auto send", "prog:58", "pill:Testing"],
      ["DEMO: Booking hand-off", "pill:Operations", "Call booked", "pilld:Human review", "prog:66", "pill:Setup"],
      ["DEMO: Review request", "pill:Marketing", "Job complete", "pill:Auto send", "prog:41", "pill:Draft"],
    ],
  },
  proof: [
    { label: "ƒx Readiness", detail: "Checklist, prompt and test completion combined per workflow." },
    { label: "↗ Relations", detail: "Workflow linked to Prompts, SOPs, Tests, Tools and Results." },
    { label: "Σ Rollups", detail: "Hours saved and example net value roll up from entered inputs." },
  ],
  stats: "10 databases · 13 pages · 38 views · 15 chart views",
};

const starter: TemplateConfig = {
  icon: "⬛",
  title: "Greyline Starter Kit",
  breadcrumb: "Starter Kit",
  status: "Built in Notion · Visual QA",
  category: "Starter",
  sidebar: ["Start Here", "Dashboard", "Leads", "Tasks", "Money", "Content", "Goals", "Upgrade to Full Systems", "Help"],
  activePage: "Dashboard",
  callout: "Start organised today: leads, tasks, money, content and goals in one free hub, with a clear upgrade path to the full Greyline systems.",
  quickActions: ["Add Task", "Add Lead", "Add Money Entry", "Add Goal"],
  kpis: [
    { label: "Open tasks", value: "7", source: "Starter Tasks" },
    { label: "Open pipeline", value: "$7,297", source: "Mini Leads" },
    { label: "Net money · demo", value: "$3,834", source: "Money Snapshot" },
    { label: "Won", value: "$3,676", source: "Mini Leads · Won" },
  ],
  chart: {
    title: "Money in vs out by month",
    source: "Money Snapshot",
    kind: "grouped",
    labels: ["Nov", "Dec", "Jan"],
    seriesA: [5210, 6045, 5880],
    seriesB: [2980, 2211, 2440],
    legendA: "Money in $",
    legendB: "Money out $",
  },
  side: {
    title: "Expenses by category",
    center: "$2,211", centerLabel: "Demo expenses",
    source: "Money Snapshot · Category",
    kind: "donut",
    items: [
      { label: "Tools", value: "$612", share: 28 },
      { label: "Marketing", value: "$530", share: 24 },
      { label: "Office", value: "$442", share: 20 },
      { label: "Travel", value: "$354", share: 16 },
      { label: "Other", value: "$273", share: 12 },
    ],
  },
  table: {
    db: "Starter Tasks",
    tabs: ["Today focus", "Task board", "Task calendar", "All tasks"],
    activeTab: "Today focus",
    columns: [
      { label: "Name", icon: "Aa" },
      { label: "Area", icon: "◉" },
      { label: "Due", icon: "▦" },
      { label: "Priority", icon: "◉" },
      { label: "Done", icon: "☑" },
      { label: "Status", icon: "ƒx" },
    ],
    rows: [
      ["DEMO: Follow up hot lead", "pill:Leads", "2 Jan 2027", "pilld:High", "check:0", "pill:Due today"],
      ["DEMO: Record money entries", "pill:Money", "2 Jan 2027", "pill:Medium", "check:1", "pill:Done"],
      ["DEMO: Plan next content post", "pill:Content", "3 Jan 2027", "pill:Medium", "check:0", "pill:On track"],
      ["DEMO: Review weekly goals", "pill:Goals", "4 Jan 2027", "pill:Low", "check:0", "pill:On track"],
      ["DEMO: Send proposal", "pill:Leads", "30 Dec 2026", "pilld:High", "check:0", "pill:Overdue"],
    ],
  },
  proof: [
    { label: "ƒx Due status", detail: "Due today, overdue and done calculated from date and checkbox." },
    { label: "↗ Relations", detail: "Tasks, leads, money and content linked to monthly periods." },
    { label: "Σ Rollups", detail: "Monthly money in, out and net roll up onto the period card." },
  ],
  stats: "8 databases · 12 pages · 41 views · 16 chart views",
};

const bundle: TemplateConfig = {
  icon: "⬛",
  title: "The Greyline Bundle Hub",
  breadcrumb: "Greyline Bundle",
  status: "Built in Notion · Visual QA",
  category: "Bundle",
  sidebar: ["Start Here", "Dashboard", "Setup Order", "System Index", "Use Cases", "Setup Checklist", "Updates and Versions", "Licence and Support", "Help"],
  activePage: "Dashboard",
  callout: "All nine Greyline systems in one hub, with setup order, checklist and version log. Demo setup progress is shown.",
  quickActions: ["Open System Index", "Continue Setup", "Check Versions", "Get Support"],
  kpis: [
    { label: "Systems included", value: "9", source: "Bundle Index" },
    { label: "Setup tasks", value: "20", source: "Setup Tasks" },
    { label: "Week 1 complete", value: "100%", source: "Setup Weeks" },
    { label: "Average setup", value: "23.3%", source: "Formula · Progress" },
  ],
  chart: {
    title: "Setup progress by system",
    source: "Setup Tasks · System",
    kind: "bars",
    labels: ["Finance", "CRM", "Agency", "Onboard", "Planner", "Content"],
    seriesA: [80, 65, 40, 30, 20, 15],
    legendA: "Setup %",
  },
  side: {
    title: "Systems by category",
    center: "9", centerLabel: "Systems",
    source: "Bundle Index · Category",
    kind: "donut",
    items: [
      { label: "Business", value: "6 systems", share: 67 },
      { label: "Personal", value: "1 system", share: 11 },
      { label: "Creator", value: "1 system", share: 11 },
      { label: "Starter", value: "1 system", share: 11 },
    ],
  },
  table: {
    db: "Bundle Index",
    tabs: ["System gallery", "Setup board", "Setup calendar", "All systems"],
    activeTab: "System gallery",
    columns: [
      { label: "Name", icon: "Aa" },
      { label: "Category", icon: "◉" },
      { label: "Setup order", icon: "#" },
      { label: "Hub link", icon: "↗" },
      { label: "Setup", icon: "ƒx" },
      { label: "Status", icon: "◉" },
    ],
    rows: [
      ["01 Personal Finance", "pill:Personal", "1", "Dashboard", "prog:80", "pill:In setup"],
      ["02 Lead CRM", "pill:Business", "2", "Dashboard", "prog:65", "pill:In setup"],
      ["03 Agency Operations", "pill:Business", "4", "Dashboard", "prog:40", "pill:Queued"],
      ["06 Content Calendar", "pill:Creator", "7", "Dashboard", "prog:15", "pill:Queued"],
      ["09 Starter Kit", "pill:Starter", "3", "Dashboard", "prog:55", "pill:In setup"],
    ],
  },
  proof: [
    { label: "ƒx Setup progress", detail: "Completed setup tasks divided by total tasks, per system." },
    { label: "↗ Relations", detail: "Setup tasks and weeks linked to each system in the index." },
    { label: "Σ Rollups", detail: "Week completion and average setup roll up onto the hub." },
  ],
  stats: "5 hub databases · 9 included systems · 11 hub pages · 34 hub views · 11 hub charts",
};

export function FinancePreview({ compact = false }: { compact?: boolean }) {
  return <NotionWindow c={finance} compact={compact} />;
}
export function LeadCrmPreview({ compact = false }: { compact?: boolean }) {
  return <NotionWindow c={leadCrm} compact={compact} />;
}
export function AgencyPreview() {
  return <NotionWindow c={agency} />;
}
export function OnboardingPreview() {
  return <NotionWindow c={onboarding} />;
}
export function WebsitePlannerPreview() {
  return <NotionWindow c={websitePlanner} />;
}
export function ContentPreview() {
  return <NotionWindow c={content} />;
}
export function EcommercePreview() {
  return <NotionWindow c={ecommerce} />;
}
export function AiWorkflowPreview() {
  return <NotionWindow c={aiWorkflow} />;
}
export function StarterPreview() {
  return <NotionWindow c={starter} />;
}
export function BundlePreview() {
  return <NotionWindow c={bundle} />;
}

const coverData: Record<string, { db: string; rows: string[][]; bars: number[] }> = {
  finance: { db: "Transactions", bars: [42, 55, 48, 72], rows: [["DEMO: Salary", "Income", "$4,900"], ["DEMO: Rent", "Expense", "$1,144"], ["DEMO: Transfer", "Transfer", "$545"]] },
  pipeline: { db: "Leads and Contacts", bars: [30, 45, 62, 84], rows: [["DEMO: Sara Malik", "Proposal", "86"], ["DEMO: Omar Farouk", "Call Booked", "78"], ["DEMO: Priya Nair", "Qualified", "71"]] },
  dashboard: { db: "Projects", bars: [52, 66, 58, 78], rows: [["DEMO: Website rebuild", "In Progress", "68%"], ["DEMO: Brand refresh", "Review", "85%"], ["DEMO: Ads retainer", "In Progress", "45%"]] },
  onboarding: { db: "Onboarding Checklists", bars: [25, 40, 55, 70], rows: [["DEMO: Brand assets", "Client", "Waiting"], ["DEMO: Domain access", "Client", "Overdue"], ["DEMO: Kickoff agenda", "Team", "On track"]] },
  planner: { db: "Tasks", bars: [35, 50, 68, 60], rows: [["DEMO: Homepage copy", "Content", "Overdue"], ["DEMO: Product design", "Design", "Overdue"], ["DEMO: Checkout test", "Build", "On track"]] },
  calendar: { db: "Content Items", bars: [48, 62, 55, 80], rows: [["DEMO: Behind the build", "Published", "11.2%"], ["DEMO: Template tour", "Published", "9.8%"], ["DEMO: Client story", "Scheduled", ""]] },
  store: { db: "Products", bars: [30, 42, 55, 68], rows: [["DEMO: Linen shirt", "Apparel", "80%"], ["DEMO: Ceramic mug set", "Home", "65%"], ["DEMO: Canvas tote", "Ready", "90%"]] },
  workflow: { db: "Workflow Library", bars: [38, 52, 64, 76], rows: [["DEMO: Enquiry assistant", "Ready", "82%"], ["DEMO: Lead qualification", "Testing", "74%"], ["DEMO: Booking hand-off", "Setup", "66%"]] },
  checklist: { db: "Starter Tasks", bars: [45, 58, 50, 72], rows: [["DEMO: Follow up lead", "High", "Due today"], ["DEMO: Money entries", "Medium", "Done"], ["DEMO: Content post", "Medium", "On track"]] },
  bundle: { db: "Bundle Index", bars: [80, 65, 40, 55], rows: [["01 Personal Finance", "Personal", "80%"], ["02 Lead CRM", "Business", "65%"], ["09 Starter Kit", "Starter", "55%"]] },
};

/** Mini Notion page thumbnail for shop cards. Replica, not a screenshot. */
export function CleanCover({ motif, name }: { motif: string; name: string }) {
  const d = coverData[motif] ?? coverData.dashboard;
  const max = Math.max(...d.bars);
  return (
    <div
      className="flex bg-white text-left"
      style={{
        color: INK,
        fontFamily:
          'ui-sans-system, -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
      }}
    >
      <div
        className="hidden w-[26%] shrink-0 border-r px-2.5 py-3 text-[10px] sm:block"
        style={{ background: SIDEBAR, borderColor: BORDER, color: GREY }}
      >
        <div className="flex items-center gap-1.5 font-medium" style={{ color: INK }}>
          <span className="flex h-4 w-4 items-center justify-center rounded text-[9px] font-semibold text-white" style={{ background: INK }}>
            G
          </span>
          Greyline
        </div>
        <div className="mt-2.5 space-y-1">
          <div>⌕ Search</div>
          <div>⌂ Home</div>
        </div>
        <div className="mt-3 text-[9px] font-medium" style={{ color: FAINT }}>Private</div>
        <div className="mt-1 space-y-1">
          <div>▸ Start Here</div>
          <div className="rounded px-1 py-0.5 font-medium" style={{ background: HOVER, color: INK }}>
            ▸ Dashboard
          </div>
          <div>▸ {d.db}</div>
          <div>▸ Reports</div>
          <div>▸ Help</div>
        </div>
      </div>
      <div className="min-w-0 flex-1 px-4 pb-3.5">
        <div
          className="-mx-4 flex h-12 items-end overflow-hidden px-4 pb-1.5"
          style={{ background: "repeating-linear-gradient(135deg, #f7f7f5 0 12px, #efefed 12px 13px)" }}
          aria-hidden
        >
          <span className="select-none truncate text-[26px] font-bold leading-none tracking-[0.08em]" style={{ color: "#d8d8d4" }}>
            {name.split(" ")[0].toUpperCase()}
          </span>
        </div>
        <div
          className="-mt-4 flex h-9 w-9 items-center justify-center rounded-md border bg-white text-[16px] font-semibold shadow-[0_2px_6px_rgba(15,15,15,0.10)]"
          style={{ borderColor: BORDER }}
          aria-hidden
        >
          G
        </div>
        <div className="mt-1.5 truncate text-[17px] font-bold leading-tight">{name}</div>
        <div className="mt-1 flex items-center gap-1.5">
          <Pill dark>Built in Notion</Pill>
          <Pill>Demo data</Pill>
          <span className="ml-auto hidden text-[10px] sm:inline" style={{ color: FAINT }}>Share ☆ ···</span>
        </div>
        <div className="mt-3 text-[12px] font-semibold">Dashboard Snapshot</div>
        <div className="mt-1 flex items-end gap-2" aria-hidden>
          {d.bars.map((v, i) => (
            <div
              key={i}
              className="w-9 rounded-t-[3px]"
              style={{ height: `${(v / max) * 40 + 8}px`, background: i === d.bars.length - 1 ? BAR : BAR_LIGHT }}
            />
          ))}
          <svg viewBox="0 0 44 44" className="ml-1 h-11 w-11 shrink-0" aria-hidden>
            <circle cx="22" cy="22" r="16" fill="none" stroke="#e9e9e7" strokeWidth="7" />
            <circle cx="22" cy="22" r="16" fill="none" stroke={BAR} strokeWidth="7" strokeDasharray="62 101" transform="rotate(-90 22 22)" />
            <circle cx="22" cy="22" r="16" fill="none" stroke="#b8b7b3" strokeWidth="7" strokeDasharray="24 101" strokeDashoffset="-62" transform="rotate(-90 22 22)" />
          </svg>
          <div className="pb-0.5 text-[10px] leading-3" style={{ color: FAINT }}>
            Chart + donut views
            <br />
            {d.db}
          </div>
        </div>
        <table className="mt-3 w-full border-collapse text-[11px]">
          <tbody>
            {d.rows.map((r) => (
              <tr key={r[0]} className="border-t" style={{ borderColor: "#f1f1ef" }}>
                <td className="truncate py-1 pr-2 font-medium">{r[0]}</td>
                <td className="py-1 pr-2">
                  <Pill>{r[1]}</Pill>
                </td>
                <td className="py-1 text-right" style={{ color: GREY }}>{r[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
