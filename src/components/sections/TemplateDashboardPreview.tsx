/**
 * Drawn graph dashboard previews for templates 03 to 10.
 * Greyline monochrome only: black, white and grey. Figures are the
 * labelled demo QA totals from each template blueprint. Chart shapes
 * are illustrative demo shapes. These are CSS and SVG preview
 * mockups, not screenshots of the Notion workspace.
 */

export type TemplatePreviewConfig = {
  slug: string;
  shortName: string;
  headline: string;
  subline: string;
  pill: string;
  nav: string[];
  quickAdd: { group: string; items: string[] }[];
  kpis: { label: string; value: string; note: string }[];
  explainTitle: string;
  explain: string;
  chartA: { title: string; caption: string; values: number[] };
  chartB: { title: string; caption: string; points: string };
  donut: { title: string; centre: string; legend: string[] };
  bars: { title: string; items: { name: string; width: string }[] };
  lists: { title: string; rows: string[] }[];
  board: { title: string; cols: string[] };
  periods: { name: string; lines: string[] }[];
  footer: string;
};

export const templatePreviews: Record<string, TemplatePreviewConfig> = {
  "agency-operations-dashboard": {
    slug: "agency-operations-dashboard",
    shortName: "Agency Operations",
    headline: "The agency, graphed.",
    subline: "Dashboard and Reports · 39 views · 18 grey charts",
    pill: "Overdue first",
    nav: ["Dashboard", "Clients", "Projects", "Finance", "Reports"],
    quickAdd: [
      { group: "Win", items: ["+ Client", "+ Project"] },
      { group: "Deliver", items: ["+ Task", "+ Meeting"] },
      { group: "Bill", items: ["+ Invoice", "+ Review"] },
    ],
    kpis: [
      { label: "Billed · AED demo", value: "184,500", note: "Invoiced demo total" },
      { label: "Collected · AED demo", value: "96,000", note: "Paid demo invoices" },
      { label: "Outstanding · AED", value: "88,500", note: "Still to collect · Demo" },
    ],
    explainTitle: "How to read agency money",
    explain:
      "Billed is everything invoiced. Collected is what has actually been paid. Outstanding is the gap still to chase. Demo retainers total AED 65,000 across 5 active clients and 6 active projects.",
    chartA: { title: "Monthly collected · Columns", caption: "Collected by month · Demo shape", values: [38, 52, 46, 68, 60, 88] },
    chartB: { title: "Monthly billed · Line", caption: "Billed by month · Demo shape", points: "4,66 44,50 84,58 124,34 164,42 216,18" },
    donut: { title: "Projects by status · Donut", centre: "6 active", legend: ["Active", "Review", "On hold", "Done"] },
    bars: {
      title: "Workload and ageing · Chart",
      items: [
        { name: "Open tasks · 11 demo", width: "84%" },
        { name: "Overdue · 4 demo", width: "46%" },
        { name: "Due this week", width: "62%" },
        { name: "Capacity used", width: "72%" },
      ],
    },
    lists: [
      { title: "Tasks due", rows: ["Overdue · Client delivery", "Today · Project review", "Tomorrow · Team check-in"] },
      { title: "Outstanding invoices", rows: ["Outstanding · AED 88,500 demo", "Retainers · AED 65,000 demo", "Chase · Oldest first"] },
    ],
    board: { title: "Project board · Task calendar · Client gallery", cols: ["Brief", "Build", "Review", "Live"] },
    periods: [
      { name: "Nov 2026", lines: ["Billed · Demo", "Collected · Demo", "Outstanding tracked"] },
      { name: "Dec 2026", lines: ["Billed · Demo", "Collected · Demo", "Retainers renewed"] },
      { name: "Jan 2027", lines: ["Billed · Demo", "Collected · Demo", "Chase list ready"] },
    ],
    footer: "Monthly invoice cards · SOPs · Meetings · Preview, not a screenshot",
  },
  "client-onboarding-os": {
    slug: "client-onboarding-os",
    shortName: "Client Onboarding",
    headline: "Every client, onboarded.",
    subline: "Dashboard and Reports · 36 views · 17 grey charts",
    pill: "Missing items first",
    nav: ["Dashboard", "Clients", "Checklists", "Kickoff", "Reports"],
    quickAdd: [
      { group: "Start", items: ["+ Client", "+ Intake"] },
      { group: "Collect", items: ["+ Asset", "+ Access"] },
      { group: "Launch", items: ["+ Kickoff", "+ Milestone"] },
    ],
    kpis: [
      { label: "Clients · Demo", value: "8", note: "6 active onboardings" },
      { label: "Checklist items", value: "64", note: "Across demo clients" },
      { label: "Missing items", value: "14", note: "Client actions · Demo" },
    ],
    explainTitle: "How onboarding progress works",
    explain:
      "Each client moves through intake, assets, access and kickoff. Missing items are counted separately so nothing stalls quietly: 6 intake, 4 access and 8 overdue in the demo data. Access tracking never asks for passwords.",
    chartA: { title: "Monthly onboardings · Columns", caption: "New clients by month · Demo shape", values: [34, 48, 42, 62, 56, 80] },
    chartB: { title: "Average progress by stage · Line", caption: "Progress by stage · Demo shape", points: "4,70 44,56 84,62 124,38 164,46 216,22" },
    donut: { title: "Clients by stage · Donut", centre: "6 active", legend: ["Intake", "Assets", "Access", "Kickoff"] },
    bars: {
      title: "Checklist and intake · Chart",
      items: [
        { name: "Missing client items · 14", width: "78%" },
        { name: "Overdue · 8 demo", width: "54%" },
        { name: "Missing intake · 6", width: "44%" },
        { name: "Missing access · 4", width: "34%" },
      ],
    },
    lists: [
      { title: "Missing client actions", rows: ["Overdue · Intake form", "Waiting · Brand assets", "Waiting · Access invite"] },
      { title: "Milestones", rows: ["Kickoff booked · Demo", "Assets complete · Demo", "Go live date set"] },
    ],
    board: { title: "Onboarding board · Kickoff calendar · Client gallery", cols: ["Intake", "Assets", "Access", "Kickoff"] },
    periods: [
      { name: "Nov 2026", lines: ["Clients · Demo", "Progress tracked", "Missing counted"] },
      { name: "Dec 2026", lines: ["Clients · Demo", "Kickoffs held", "Assets chased"] },
      { name: "Jan 2027", lines: ["8 clients · Demo", "6 active", "14 missing items"] },
    ],
    footer: "Monthly client cards · Templates · Comms log · Preview, not a screenshot",
  },
  "website-project-planner": {
    slug: "website-project-planner",
    shortName: "Website Planner",
    headline: "Every launch, planned.",
    subline: "Dashboard and Reports · 55 views · Grey charts",
    pill: "Missing content first",
    nav: ["Dashboard", "Plan", "Pages", "Build", "Launch"],
    quickAdd: [
      { group: "Plan", items: ["+ Project", "+ Page"] },
      { group: "Build", items: ["+ Task", "+ Asset"] },
      { group: "Launch", items: ["+ Review", "+ Invoice"] },
    ],
    kpis: [
      { label: "Invoiced · AED demo", value: "36,000", note: "Demo project billing" },
      { label: "Paid · AED demo", value: "24,000", note: "Collected so far" },
      { label: "Outstanding · AED", value: "12,000", note: "Still to collect · Demo" },
    ],
    explainTitle: "How a website project stays on track",
    explain:
      "Pages, content, design approvals, build tasks and launch checks live in one plan. The demo shows 2 active projects with 3 overdue tasks, 4 missing content items and 2 approvals waiting, so blockers surface before launch week.",
    chartA: { title: "Tasks by due month · Columns", caption: "Tasks due by month · Demo shape", values: [40, 56, 48, 72, 64, 92] },
    chartB: { title: "Invoiced by due month · Line", caption: "Invoicing by month · Demo shape", points: "4,68 44,52 84,60 124,36 164,44 216,20" },
    donut: { title: "Pages by status · Donut", centre: "Sitemap", legend: ["Live ready", "In design", "Content", "Not started"] },
    bars: {
      title: "Approval ageing · Chart",
      items: [
        { name: "Missing content · 4 demo", width: "72%" },
        { name: "Overdue tasks · 3 demo", width: "56%" },
        { name: "Approvals waiting · 2", width: "42%" },
        { name: "Launch checks", width: "64%" },
      ],
    },
    lists: [
      { title: "Overdue tasks", rows: ["Overdue · Homepage build", "Overdue · Content upload", "Today · Design review"] },
      { title: "Missing content", rows: ["Missing · About copy", "Missing · Product photos", "Waiting · Client approval"] },
    ],
    board: { title: "Phase board · Task calendar · Milestones", cols: ["Brief", "Design", "Build", "Launch"] },
    periods: [
      { name: "Brief", lines: ["Sitemap agreed", "Pages listed", "Budget set"] },
      { name: "Build", lines: ["Tasks tracked", "Content chased", "Approvals aged"] },
      { name: "Launch", lines: ["Checks complete", "Handover ready", "Invoice sent"] },
    ],
    footer: "Milestone cards · Budget and invoices · Preview, not a screenshot",
  },
  "content-calendar-ai-prompts": {
    slug: "content-calendar-ai-prompts",
    shortName: "Content Calendar",
    headline: "Content, on schedule.",
    subline: "Dashboard and Analytics · 45 views · Grey charts",
    pill: "Approvals first",
    nav: ["Dashboard", "Calendar", "Ideas", "Prompts", "Analytics"],
    quickAdd: [
      { group: "Create", items: ["+ Idea", "+ Draft"] },
      { group: "Approve", items: ["+ Asset", "+ Review"] },
      { group: "Publish", items: ["+ Post", "+ Metric"] },
    ],
    kpis: [
      { label: "Reach · Demo", value: "20,000", note: "Demo performance total" },
      { label: "Engagements · Demo", value: "1,966", note: "Across demo posts" },
      { label: "Engagement rate", value: "9.7%", note: "Average · Demo data" },
    ],
    explainTitle: "How content and prompts work together",
    explain:
      "Ideas become drafts, drafts wait for approval, approved posts publish on the calendar and results feed Analytics. Twelve AI prompts include full text, inputs, output and quality checks. Copy and paste only, no fake automation.",
    chartA: { title: "Published by month · Columns", caption: "Posts by month · Demo shape", values: [36, 50, 44, 66, 58, 84] },
    chartB: { title: "Engagement trend · Line", caption: "Engagement by month · Demo shape", points: "4,72 44,58 84,64 124,40 164,48 216,18" },
    donut: { title: "Content by status · Donut", centre: "10 items", legend: ["Published", "Draft", "Approval", "Idea"] },
    bars: {
      title: "Engagement by channel · Chart",
      items: [
        { name: "Short video · Demo", width: "86%" },
        { name: "Social posts · Demo", width: "68%" },
        { name: "Email · Demo", width: "52%" },
        { name: "Blog · Demo", width: "40%" },
      ],
    },
    lists: [
      { title: "Overdue drafts", rows: ["Overdue · 2 drafts demo", "Today · Script review", "Tomorrow · Caption set"] },
      { title: "Approvals waiting", rows: ["Waiting · 1 approval demo", "Assets attached", "Publish date held"] },
    ],
    board: { title: "Pipeline board · Publish calendar · Prompt library", cols: ["Idea", "Draft", "Approve", "Publish"] },
    periods: [
      { name: "Pillar 1", lines: ["Posts · Demo", "Reach tracked", "Prompts linked"] },
      { name: "Pillar 2", lines: ["Posts · Demo", "Engagement tracked", "Assets ready"] },
      { name: "Pillar 3", lines: ["12 prompts", "Quality checks", "Copy and paste"] },
    ],
    footer: "Pillar cards · 12 AI prompts · Analytics · Preview, not a screenshot",
  },
  "ecommerce-launch-planner": {
    slug: "ecommerce-launch-planner",
    shortName: "E-commerce Launch",
    headline: "Launch the store properly.",
    subline: "Dashboard and Reports · 46 views · 16 grey charts",
    pill: "Readiness first",
    nav: ["Dashboard", "Products", "Setup", "Marketing", "Launch"],
    quickAdd: [
      { group: "Stock", items: ["+ Product", "+ Supplier"] },
      { group: "Setup", items: ["+ Task", "+ Test"] },
      { group: "Sell", items: ["+ Campaign", "+ Budget"] },
    ],
    kpis: [
      { label: "Budgeted · AED demo", value: "25,000", note: "Launch budget" },
      { label: "Actual · AED demo", value: "14,250", note: "Spent so far" },
      { label: "Remaining · AED", value: "10,750", note: "Budget left · Demo" },
    ],
    explainTitle: "How launch readiness is measured",
    explain:
      "Readiness combines products, store setup, payments, shipping, tracking and marketing checks. The demo store is 39 percent ready, products are 40 percent complete and tests pass at 63 percent, with stock value AED 129,860.",
    chartA: { title: "Monthly budgeted · Columns", caption: "Budget by month · Demo shape", values: [44, 58, 50, 70, 62, 86] },
    chartB: { title: "Monthly actual · Line", caption: "Actual spend by month · Demo shape", points: "4,70 44,56 84,62 124,42 164,50 216,26" },
    donut: { title: "Products by collection · Donut", centre: "40% done", legend: ["Hero", "Core", "Seasonal", "Accessories"] },
    bars: {
      title: "Workstream completion · Chart",
      items: [
        { name: "Launch readiness · 39%", width: "39%" },
        { name: "Products complete · 40%", width: "40%" },
        { name: "Tests passing · 63%", width: "63%" },
        { name: "Marketing ready", width: "54%" },
      ],
    },
    lists: [
      { title: "Overdue tasks", rows: ["Overdue · Payment test", "Overdue · Shipping rates", "Today · Tracking check"] },
      { title: "Products needing work", rows: ["Missing · Product photos", "Missing · Descriptions", "Stock value · AED 129,860"] },
    ],
    board: { title: "Launch board · Calendar · Product gallery", cols: ["Setup", "Products", "Test", "Launch"] },
    periods: [
      { name: "Setup", lines: ["Store configured", "Payments tested", "Shipping set"] },
      { name: "Stock", lines: ["Products listed", "Photos chased", "Inventory counted"] },
      { name: "Launch week", lines: ["Campaigns ready", "Tests passing", "Budget tracked"] },
    ],
    footer: "Launch period cards · Campaign calendar · Preview, not a screenshot",
  },
  "ai-automation-workflow-library": {
    slug: "ai-automation-workflow-library",
    shortName: "AI Workflow Library",
    headline: "Automations, proven first.",
    subline: "Dashboard and Reports · 38 views · 15 grey charts",
    pill: "Tests before live",
    nav: ["Dashboard", "Workflows", "Prompts", "Testing", "Results"],
    quickAdd: [
      { group: "Design", items: ["+ Workflow", "+ Prompt"] },
      { group: "Build", items: ["+ SOP", "+ Tool"] },
      { group: "Prove", items: ["+ Test", "+ Result"] },
    ],
    kpis: [
      { label: "Workflows · Demo", value: "8", note: "2 ready to implement" },
      { label: "Hours saved · Demo", value: "136.83", note: "Example inputs only" },
      { label: "Net value · AED", value: "8,160", note: "Labelled example inputs" },
    ],
    explainTitle: "How workflow value is calculated",
    explain:
      "Hours saved and net value calculate only from runs, minutes, hourly rate and tool cost you enter. Demo figures are example inputs, not proof. Human hand-off and limits are stated on every workflow, with no fake live integrations.",
    chartA: { title: "Monthly hours saved · Columns", caption: "Hours by month · Demo shape", values: [34, 48, 42, 64, 56, 82] },
    chartB: { title: "Monthly net value · Line", caption: "Net value by month · Demo shape", points: "4,68 44,54 84,60 124,38 164,46 216,20" },
    donut: { title: "Workflows by category · Donut", centre: "8 flows", legend: ["Enquiries", "Leads", "Booking", "Admin"] },
    bars: {
      title: "Hours by category · Chart",
      items: [
        { name: "Readiness · 41.75% demo", width: "42%" },
        { name: "Tests passing · 10 demo", width: "76%" },
        { name: "Tests failing · 2 demo", width: "30%" },
        { name: "Not tested · 4 demo", width: "46%" },
      ],
    },
    lists: [
      { title: "Overdue tasks", rows: ["Overdue · SOP review", "Today · Test run", "Tomorrow · Hand-off check"] },
      { title: "Failed tests", rows: ["Failed · 2 tests demo", "Not tested · 4 demo", "Fix before live"] },
    ],
    board: { title: "Workflow gallery · Implementation board · Calendar", cols: ["Idea", "Build", "Test", "Ready"] },
    periods: [
      { name: "Enquiries", lines: ["Assistant workflow", "Human hand-off", "Limits stated"] },
      { name: "Leads", lines: ["Qualification flow", "Follow-up steps", "CRM hand-off"] },
      { name: "Admin", lines: ["Summary workflow", "Invoice reminder", "Results tracked"] },
    ],
    footer: "Period cards · Readiness tables · Preview, not a screenshot",
  },
  "greyline-starter-kit-free": {
    slug: "greyline-starter-kit-free",
    shortName: "Starter Kit",
    headline: "Start organised, free.",
    subline: "Dashboard and modules · 41 views · 16 grey charts",
    pill: "Due today first",
    nav: ["Dashboard", "Leads", "Tasks", "Money", "Content"],
    quickAdd: [
      { group: "Capture", items: ["+ Lead", "+ Task"] },
      { group: "Track", items: ["+ Money", "+ Post"] },
      { group: "Grow", items: ["+ Goal", "+ Note"] },
    ],
    kpis: [
      { label: "Income · AED demo", value: "22,200", note: "Demo money snapshot" },
      { label: "Expenses · AED demo", value: "8,120", note: "Demo spending" },
      { label: "Net · AED demo", value: "14,080", note: "Income minus expenses" },
    ],
    explainTitle: "How the free starter hub works",
    explain:
      "Leads, tasks, money, content and goals in one small system. Demo open pipeline is AED 26,800 with AED 13,500 won, 7 open tasks and 2 overdue follow-ups, so the free kit is genuinely useful before any upgrade.",
    chartA: { title: "Monthly money · Columns", caption: "Net by month · Demo shape", values: [40, 54, 46, 68, 60, 86] },
    chartB: { title: "Monthly leads · Line", caption: "Leads by month · Demo shape", points: "4,66 44,52 84,58 124,36 164,44 216,22" },
    donut: { title: "Expenses by category · Donut", centre: "8,120", legend: ["Tools", "Ads", "Office", "Other"] },
    bars: {
      title: "Stage, task and channel · Chart",
      items: [
        { name: "Open tasks · 7 demo", width: "74%" },
        { name: "Overdue follow-ups · 2", width: "38%" },
        { name: "Open pipeline · 26,800", width: "82%" },
        { name: "Won · 13,500 demo", width: "56%" },
      ],
    },
    lists: [
      { title: "Due today", rows: ["Overdue · 2 follow-ups", "Today · Priority task", "Tomorrow · Content post"] },
      { title: "Money snapshot", rows: ["Income · AED 22,200 demo", "Expenses · AED 8,120 demo", "Net · AED 14,080 demo"] },
    ],
    board: { title: "Task board · Calendar · Active goals", cols: ["Leads", "Tasks", "Money", "Content"] },
    periods: [
      { name: "Nov 2026", lines: ["Money · Demo", "Leads tracked", "Tasks cleared"] },
      { name: "Dec 2026", lines: ["Money · Demo", "Content posted", "Goals reviewed"] },
      { name: "Jan 2027", lines: ["Net · 14,080 demo", "Pipeline · 26,800", "Upgrade path ready"] },
    ],
    footer: "Month cards · Upgrade path · Preview, not a screenshot",
  },
  "greyline-templates-bundle": {
    slug: "greyline-templates-bundle",
    shortName: "The Bundle",
    headline: "All nine systems, one hub.",
    subline: "Bundle hub · 34 views · 11 grey charts",
    pill: "Setup order clear",
    nav: ["Dashboard", "Systems", "Setup", "Use cases", "Updates"],
    quickAdd: [
      { group: "Start", items: ["+ Setup task", "+ Week"] },
      { group: "Track", items: ["+ System", "+ Version"] },
      { group: "Support", items: ["+ Note", "+ Review"] },
    ],
    kpis: [
      { label: "Systems indexed", value: "9", note: "Templates 01 to 09" },
      { label: "Setup tasks · Demo", value: "20", note: "4 done · 16 open" },
      { label: "Week 1 complete", value: "100%", note: "Demo setup example" },
    ],
    explainTitle: "How bundle setup works",
    explain:
      "The hub links all nine built systems in a sensible setup order, with progress charts, week cards and a version log. Licence, refund, support, price and checkout stay clearly marked to confirm until launch details are final.",
    chartA: { title: "Setup progress · Columns", caption: "Progress by system · Demo shape", values: [86, 64, 48, 36, 28, 20] },
    chartB: { title: "Setup tasks · Line", caption: "Tasks cleared by week · Demo shape", points: "4,62 44,50 84,56 124,36 164,42 216,24" },
    donut: { title: "Systems by category · Donut", centre: "9 total", legend: ["Finance", "Business", "Content", "AI and free"] },
    bars: {
      title: "Setup status · Chart",
      items: [
        { name: "Setup done · 4 demo", width: "34%" },
        { name: "Setup open · 16 demo", width: "82%" },
        { name: "Week 1 · 100% demo", width: "100%" },
        { name: "Systems indexed · 9", width: "90%" },
      ],
    },
    lists: [
      { title: "Due checklist", rows: ["Next · Lead CRM setup", "Next · Finance setup", "Later · Agency systems"] },
      { title: "Recently updated", rows: ["Version log · 10 rows", "Systems · 01 to 09 linked", "Licence · To confirm"] },
    ],
    board: { title: "System gallery · Setup board · Calendar", cols: ["Start", "Set up", "Use daily", "Review"] },
    periods: [
      { name: "Week 1", lines: ["Starter Kit live", "Setup 100% demo", "First wins logged"] },
      { name: "Week 2", lines: ["CRM and finance", "Demo data cleared", "Daily use begins"] },
      { name: "Week 3+", lines: ["Agency systems", "Content and AI", "Version log kept"] },
    ],
    footer: "Setup week cards · Version log · Preview, not a screenshot",
  },
};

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

function Donut({ centre }: { centre: string }) {
  return (
    <div className="relative h-28 w-28 shrink-0">
      <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90" role="presentation">
        <circle cx="40" cy="40" r="32" fill="none" stroke="#262626" strokeWidth="12" />
        <circle cx="40" cy="40" r="32" fill="none" stroke="#fefefe" strokeWidth="12" strokeDasharray="78 201" />
        <circle cx="40" cy="40" r="32" fill="none" stroke="#8a8a8a" strokeWidth="12" strokeDasharray="58 201" strokeDashoffset="-78" />
        <circle cx="40" cy="40" r="32" fill="none" stroke="#5a5a5a" strokeWidth="12" strokeDasharray="40 201" strokeDashoffset="-136" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-[#8a8a8a]">Demo</span>
        <span className="font-display px-1 text-sm leading-tight">{centre}</span>
      </div>
    </div>
  );
}

export default function TemplateDashboardPreview({ slug }: { slug: string }) {
  const c = templatePreviews[slug];
  if (!c) return null;
  return (
    <figure className="w-full max-w-full overflow-hidden border border-[#2a2a2a]/40 bg-[#0f0f0f] text-[#fefefe] shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
      <div aria-hidden className="flex items-center gap-2 border-b border-[#262626] bg-[#141414] px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-[#fefefe]" />
        <span className="h-2 w-2 rounded-full bg-[#8a8a8a]" />
        <span className="h-2 w-2 rounded-full bg-[#5a5a5a]" />
        <span className="ml-3 min-w-0 truncate font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#8a8a8a]">
          Notion · {c.shortName} · Graph dashboard
        </span>
        <span className="ml-auto shrink-0 rounded-full border border-[#fefefe]/50 px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[#c2c2c2]">
          Preview · Demo data
        </span>
      </div>

      <div aria-hidden className="grid grid-cols-1 md:grid-cols-[150px_minmax(0,1fr)]">
        <aside className="hidden border-r border-[#262626] bg-[#0a0a0a] p-4 md:block">
          <p className="font-display text-lg leading-tight">{c.shortName} hub</p>
          <p className="mt-1 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#8a8a8a]">{c.subline}</p>
          <p className={`${label} mt-6`}>Quick Add</p>
          {c.quickAdd.map((section) => (
            <div key={section.group} className="mt-4">
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[#c2c2c2]">{section.group}</p>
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

        <div className="min-w-0 p-4 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <p className="font-display text-2xl leading-none sm:text-3xl">{c.headline}</p>
              <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]">{c.subline}</p>
            </div>
            <span className="rounded-full border border-[#8a8a8a] bg-[#1a1a1a] px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-[#c2c2c2]">
              {c.pill}
            </span>
          </div>

          <ul className="mt-4 grid grid-cols-5 gap-1.5">
            {c.nav.map((item, i) => (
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
            Five column navigation hub · Quick Add grouped by job
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-2.5">
            {c.kpis.map((kpi) => (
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
            <p className={label}>{c.explainTitle}</p>
            <p className="mt-2 text-[0.78rem] leading-relaxed text-[#c2c2c2]">{c.explain}</p>
          </div>

          <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
            <div className={panel}>
              <p className={label}>{c.chartA.title}</p>
              <ColumnChart values={c.chartA.values} caption={c.chartA.caption} />
            </div>
            <div className={panel}>
              <p className={label}>{c.chartB.title}</p>
              <LineChart points={c.chartB.points} caption={c.chartB.caption} />
            </div>
          </div>

          <div className="mt-2.5 grid gap-2.5 lg:grid-cols-5">
            <div className={`${panel} lg:col-span-2`}>
              <p className={label}>{c.donut.title}</p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <Donut centre={c.donut.centre} />
                <ul className="min-w-0 space-y-2 text-[0.72rem] text-[#c2c2c2]">
                  {c.donut.legend.map((item, i) => (
                    <li key={item}>
                      <span className={["text-[#fefefe]", "text-[#8a8a8a]", "text-[#5a5a5a]", "text-[#3a3a3a]"][i]}>■</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className={`${panel} lg:col-span-3`}>
              <p className={label}>{c.bars.title}</p>
              <ul className="mt-4 space-y-3.5">
                {c.bars.items.map((item, i) => (
                  <li key={item.name}>
                    <div className="flex justify-between gap-3 text-[0.72rem] text-[#c2c2c2]">
                      <span>{item.name}</span>
                      <span className="font-mono text-[0.58rem] uppercase tracking-[0.08em] text-[#8a8a8a]">Demo</span>
                    </div>
                    <div className="mt-1.5 h-2 bg-[#262626]">
                      <div
                        className={i === 0 ? "h-full bg-[#fefefe]" : "h-full bg-[#8a8a8a]"}
                        style={{ width: item.width }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
            {c.periods.map((period) => (
              <div key={period.name} className={panel}>
                <p className="font-display text-base leading-none">{period.name}</p>
                <ul className="mt-3 space-y-1.5 text-[0.72rem] text-[#c2c2c2]">
                  {period.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
            {c.lists.map((list) => (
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

          <div className={`mt-2.5 ${panel}`}>
            <p className={label}>{c.board.title}</p>
            <div className="mt-4 grid grid-cols-4 gap-2">
              {c.board.cols.map((col, i) => (
                <div key={col} className="min-w-0 border border-[#262626] bg-[#0f0f0f] p-2.5">
                  <p className="truncate font-mono text-[0.52rem] uppercase tracking-[0.08em] text-[#8a8a8a]">{col}</p>
                  <span className={`mt-2 block h-5 w-full ${i === 3 ? "bg-[#fefefe]" : "bg-[#3a3a3a]"}`} />
                  <span className="mt-1.5 block h-5 w-4/5 bg-[#262626]" />
                </div>
              ))}
            </div>
          </div>

          <p className="mt-4 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[#8a8a8a]">{c.footer}</p>
        </div>
      </div>
      <figcaption className="sr-only">
        Preview mockup of the {c.shortName} graph dashboard with labelled demo figures:{" "}
        {c.kpis.map((k) => `${k.label} ${k.value}`).join(", ")}. It shows a five column navigation
        hub, grouped Quick Add, KPI cards, two main charts side by side, a donut breakdown, period
        cards, action lists and a board. Preview with demo data, not a screenshot.
      </figcaption>
    </figure>
  );
}
