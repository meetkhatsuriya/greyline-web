import type { ReactNode } from "react";

/*
 * Calm template preview system.
 * One quiet Greyline design language for every template: light panel,
 * generous spacing, three KPIs, one main view, one secondary view and
 * one bottom list. Templates differ by content structure and one
 * signature element, never by decoration. All figures are the verified
 * labelled demo totals from each Notion build. Preview mockups only,
 * not screenshots.
 */

const ink = "text-[#141414]";
const muted = "text-[#6f6f6a]";
const card = "rounded-xl border border-[#e6e6e0] bg-white";
const label = "font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#8a8a84]";

function Shell({
  eyebrow,
  title,
  nav,
  children,
}: {
  eyebrow: string;
  title: string;
  nav: string[];
  children: ReactNode;
}) {
  return (
    <div className={`rounded-2xl border border-[#e6e6e0] bg-[#fafaf8] p-5 ${ink} sm:p-7`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className={label}>{eyebrow}</p>
          <p className="font-display mt-1.5 text-[1.55rem] leading-tight">{title}</p>
        </div>
        <span className="rounded-full border border-[#d8d8d2] bg-white px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#6f6f6a]">
          Preview · Demo data
        </span>
      </div>
      <div className="mt-5 flex flex-wrap gap-1.5" aria-hidden>
        {nav.map((item, i) => (
          <span
            key={item}
            className={`rounded-full px-3 py-1.5 text-[0.8rem] leading-none ${
              i === 0 ? "bg-[#141414] text-white" : "border border-[#e0e0da] bg-white text-[#55554f]"
            }`}
          >
            {item}
          </span>
        ))}
      </div>
      <div className="mt-5 space-y-4">{children}</div>
    </div>
  );
}

function Kpis({ items }: { items: [string, string][] }) {
  return (
    <div className="grid gap-2.5 sm:grid-cols-3 sm:gap-3">
      {items.map(([k, v]) => (
        <div key={k} className={`${card} flex min-w-0 items-baseline justify-between gap-3 p-3.5 sm:block sm:p-4`}>
          <p className={label}>{k}</p>
          <p className="shrink-0 text-[1.05rem] font-semibold leading-none sm:mt-1.5 sm:text-xl">{v}</p>
        </div>
      ))}
    </div>
  );
}

function Panel({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={`${card} p-4 sm:p-5 ${className}`}>
      <h3 className="text-sm font-semibold">{title}</h3>
      <div className="mt-3.5">{children}</div>
    </section>
  );
}

function Rows({ items }: { items: [string, string][] }) {
  return (
    <ul className="divide-y divide-[#eeeeea]">
      {items.map(([a, b]) => (
        <li key={a} className="flex items-baseline justify-between gap-4 py-2.5 text-sm first:pt-0 last:pb-0">
          <span className="min-w-0 truncate">{a}</span>
          <span className={`shrink-0 ${muted}`}>{b}</span>
        </li>
      ))}
    </ul>
  );
}

function Bars({ values, labels }: { values: number[]; labels: string[] }) {
  const max = Math.max(...values);
  return (
    <div>
      <div className="flex h-28 items-end gap-2.5" aria-hidden>
        {values.map((v, i) => (
          <div key={i} className="flex flex-1 items-end self-stretch">
            <div
              className={`w-full rounded-t-md ${i === values.length - 1 ? "bg-[#141414]" : "bg-[#cfcfc8]"}`}
              style={{ height: `${Math.max(8, (v / max) * 100)}%` }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-2.5">
        {labels.map((l) => (
          <span key={l} className="flex-1 truncate text-center text-[0.68rem] text-[#8a8a84]">
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

function Donut({ centre, caption }: { centre: string; caption: string }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const segments: [number, string][] = [
    [0.42, "#141414"],
    [0.26, "#8a8a84"],
    [0.18, "#c9c9c2"],
    [0.14, "#e3e3dc"],
  ];
  let offset = 0;
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <svg viewBox="0 0 140 140" className="h-28 w-28 shrink-0 -rotate-90 sm:h-32 sm:w-32" aria-hidden>
        {segments.map(([share, colour], i) => {
          const dash = share * c;
          const el = (
            <circle
              key={i}
              cx="70"
              cy="70"
              r={r}
              fill="none"
              stroke={colour}
              strokeWidth="17"
              strokeDasharray={`${Math.max(0, dash - 3)} ${c - dash + 3}`}
              strokeDashoffset={-offset}
            />
          );
          offset += dash;
          return el;
        })}
      </svg>
      <div className="min-w-[7.5rem] flex-1">
        <p className="whitespace-nowrap text-2xl font-semibold leading-none">{centre}</p>
        <p className={`mt-2 text-sm leading-relaxed ${muted}`}>{caption}</p>
      </div>
    </div>
  );
}

function Progress({ label: l, value, note }: { label: string; value: number; note: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span>{l}</span>
        <span className={muted}>{note}</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#ecece7]" aria-hidden>
        <div className="h-full rounded-full bg-[#141414]" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function Checklist({ items }: { items: [string, boolean][] }) {
  return (
    <ul className="space-y-2.5">
      {items.map(([text, done]) => (
        <li key={text} className="flex items-center gap-3 text-sm">
          <span
            aria-hidden
            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-[0.65rem] ${
              done ? "border-[#141414] bg-[#141414] text-white" : "border-[#cfcfc8] bg-white text-transparent"
            }`}
          >
            ✓
          </span>
          <span className={done ? "text-[#8a8a84] line-through decoration-[#cfcfc8]" : ""}>{text}</span>
        </li>
      ))}
    </ul>
  );
}

/* 01 Personal Finance: calm personal money layout. */
export function FinancePreview({ compact = false }: { compact?: boolean }) {
  return (
    <Shell eyebrow="Personal finance" title="Your money, at a glance" nav={["Dashboard", "Transactions", "Budgets", "Goals"]}>
      <Kpis items={[["Income · Dec", "AED 19,407"], ["Expenses · Dec", "AED 6,432"], ["Saved · Dec", "AED 12,975"]]} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Panel title="Expenses by category">
          <Donut centre="AED 6,432" caption="Net demo month expenses, after AED 120 refund." />
        </Panel>
        <Panel title="Month summary">
          <Rows items={[["Savings rate", "66.9%"], ["Budget status", "On track"], ["Goals", "In progress"], ["Recurring payments", "Scheduled"]]} />
        </Panel>
      </div>
      {!compact && (
        <Panel title="Income vs expenses">
          <Bars values={[42, 48, 45, 58, 64, 100]} labels={["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]} />
        </Panel>
      )}
    </Shell>
  );
}

/* 02 Lead CRM: sales pipeline board. Deliberately unlike finance. */
export function LeadCrmPreview({ compact = false }: { compact?: boolean }) {
  const stages = ["New", "Contacted", "Qualified", "Proposal", "Won"];
  return (
    <Shell eyebrow="Lead CRM" title="Pipeline and follow-ups" nav={["Pipeline", "Follow-ups", "Reports", "Scripts"]}>
      <Kpis items={[["Open pipeline", "AED 267,000"], ["Weighted", "AED 128,050"], ["Won", "AED 77,000"]]} />
      <Panel title="Pipeline by stage">
        <div className="grid grid-cols-2 gap-2.5 min-[520px]:grid-cols-5">
          {stages.map((stage, i) => (
            <div key={stage} className="rounded-lg bg-[#f4f4f0] p-3">
              <p className="text-[0.8rem] font-semibold">{stage}</p>
              <div className="mt-2.5 space-y-1.5" aria-hidden>
                {Array.from({ length: [3, 3, 2, 2, 1][i] }).map((_, j) => (
                  <div key={j} className="rounded-md border border-[#e6e6e0] bg-white px-2 py-1.5 text-[0.68rem] text-[#6f6f6a]">
                    Demo lead
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Panel>
      {!compact && (
        <div className="grid gap-4 sm:grid-cols-2">
          <Panel title="Follow-ups due">
            <Rows items={[["Overdue", "4 leads"], ["Due today", "3 leads"], ["Hot leads open", "5"], ["Calls booked", "2"]]} />
          </Panel>
          <Panel title="Leads by source">
            <Bars values={[70, 52, 38, 24]} labels={["Referral", "Website", "Ads", "Social"]} />
          </Panel>
        </div>
      )}
    </Shell>
  );
}

/* 03 Agency Operations: delivery table first. */
export function AgencyPreview() {
  return (
    <Shell eyebrow="Agency operations" title="Clients and delivery" nav={["Clients", "Projects", "Tasks", "Invoices"]}>
      <Kpis items={[["Active clients", "5"], ["Active projects", "6"], ["Outstanding", "AED 88,500"]]} />
      <Panel title="Project delivery">
        <Rows items={[["Website builds in progress", "On schedule"], ["Marketing retainers", "AED 65,000 / month"], ["Open tasks", "11"], ["Overdue tasks", "4"]]} />
      </Panel>
      <div className="grid gap-4 sm:grid-cols-2">
        <Panel title="Team capacity">
          <div className="space-y-4">
            <Progress label="Design" value={78} note="Busy" />
            <Progress label="Development" value={64} note="Healthy" />
            <Progress label="Marketing" value={45} note="Room" />
          </div>
        </Panel>
        <Panel title="Invoices">
          <Rows items={[["Billed", "AED 184,500"], ["Collected", "AED 96,000"], ["Outstanding", "AED 88,500"]]} />
        </Panel>
      </div>
    </Shell>
  );
}

/* 04 Client Onboarding: simple journey. */
export function OnboardingPreview() {
  const stages = ["Intake", "Assets", "Access", "Kickoff", "Live"];
  return (
    <Shell eyebrow="Client onboarding" title="New clients, step by step" nav={["Clients", "Checklists", "Kickoffs", "Welcome pack"]}>
      <Kpis items={[["Clients", "8"], ["Onboarding now", "6"], ["Missing items", "14"]]} />
      <Panel title="Onboarding stages">
        <ol className="flex flex-wrap items-center gap-y-3">
          {stages.map((stage, i) => (
            <li key={stage} className="flex items-center">
              <span className={`rounded-full px-3 py-1.5 text-[0.8rem] ${i < 2 ? "bg-[#141414] text-white" : "border border-[#e0e0da] bg-white text-[#55554f]"}`}>
                {stage}
              </span>
              {i < stages.length - 1 && <span aria-hidden className="mx-1.5 h-px w-4 bg-[#cfcfc8] sm:w-6" />}
            </li>
          ))}
        </ol>
        <div className="mt-5">
          <Progress label="Checklist progress" value={72} note="64 items tracked" />
        </div>
      </Panel>
      <div className="grid gap-4 sm:grid-cols-2">
        <Panel title="Still needed from clients">
          <Rows items={[["Intake answers", "6 missing"], ["Access requests", "4 missing"], ["Overdue items", "8"]]} />
        </Panel>
        <Panel title="Next kickoffs">
          <Rows items={[["Kickoff calls", "Scheduled"], ["Welcome packs", "Ready to send"], ["No passwords stored", "By design"]]} />
        </Panel>
      </div>
    </Shell>
  );
}

/* 05 Website Project Planner: clean timeline and page table. */
export function WebsitePlannerPreview() {
  return (
    <Shell eyebrow="Website project planner" title="Build, content, launch" nav={["Timeline", "Pages", "Content", "Launch"]}>
      <Kpis items={[["Active projects", "2"], ["Approvals waiting", "2"], ["Outstanding", "AED 12,000"]]} />
      <Panel title="Project timeline">
        <ol className="space-y-4">
          {[["Design", 100, "Approved"], ["Build", 68, "In progress"], ["Content", 45, "4 items missing"], ["Launch checks", 15, "Queued"]].map(([phase, value, note]) => (
            <li key={phase as string}>
              <Progress label={phase as string} value={value as number} note={note as string} />
            </li>
          ))}
        </ol>
      </Panel>
      <div className="grid gap-4 sm:grid-cols-2">
        <Panel title="Pages">
          <Rows items={[["Home", "Approved"], ["Services", "In review"], ["Work", "Building"], ["Contact", "Building"]]} />
        </Panel>
        <Panel title="Before launch">
          <Checklist items={[["Content received", false], ["Design approved", true], ["Forms tested", false], ["Domain connected", false]]} />
        </Panel>
      </div>
    </Shell>
  );
}

/* 06 Content Calendar: clean week view. */
export function ContentPreview() {
  const days: [string, string][] = [
    ["Mon", "Reel"],
    ["Tue", ""],
    ["Wed", "Post"],
    ["Thu", "Story"],
    ["Fri", "Reel"],
    ["Sat", ""],
    ["Sun", "Post"],
  ];
  return (
    <Shell eyebrow="Content calendar" title="This week, planned" nav={["Calendar", "Ideas", "AI prompts", "Approvals"]}>
      <Kpis items={[["Content items", "10"], ["AI prompts", "12"], ["Engagement rate", "9.7%"]]} />
      <Panel title="Publishing week">
        <div className="grid grid-cols-7 gap-1.5">
          {days.map(([day, item]) => (
            <div key={day} className="min-h-16 rounded-lg bg-[#f4f4f0] p-1.5 sm:min-h-20 sm:p-2">
              <p className="text-[0.68rem] font-semibold text-[#8a8a84]">{day}</p>
              {item && (
                <p className="mt-1.5 truncate rounded-md bg-[#141414] px-1.5 py-1 text-[0.68rem] text-white">{item}</p>
              )}
            </div>
          ))}
        </div>
      </Panel>
      <div className="grid gap-4 sm:grid-cols-2">
        <Panel title="AI prompt library">
          <Rows items={[["Hook ideas", "Role · Input · Output"], ["Caption writer", "With quality checks"], ["Repurpose post", "Copy and paste"]]} />
        </Panel>
        <Panel title="Approvals and results">
          <Rows items={[["Waiting approval", "1"], ["Overdue drafts", "2"], ["Reach", "20,000"], ["Engagements", "1,966"]]} />
        </Panel>
      </div>
    </Shell>
  );
}

/* 07 E-commerce Launch Planner: readiness, products, budget. */
export function EcommercePreview() {
  return (
    <Shell eyebrow="E-commerce launch" title="Ready to open the store" nav={["Launch plan", "Products", "Budget", "Test orders"]}>
      <Kpis items={[["Launch readiness", "39%"], ["Budget remaining", "AED 10,750"], ["Stock value", "AED 129,860"]]} />
      <Panel title="Launch readiness">
        <div className="space-y-4">
          <Progress label="Store setup" value={39} note="39%" />
          <Progress label="Product pages complete" value={40} note="40%" />
          <Progress label="Test orders passed" value={63} note="63%" />
        </div>
      </Panel>
      <div className="grid gap-4 sm:grid-cols-2">
        <Panel title="Products">
          <Rows items={[["Ready to publish", "In progress"], ["Photos needed", "Tracked"], ["Prices checked", "Tracked"], ["Suppliers", "Tracked"]]} />
        </Panel>
        <Panel title="Launch budget">
          <Rows items={[["Budgeted", "AED 25,000"], ["Spent so far", "AED 14,250"], ["Remaining", "AED 10,750"]]} />
        </Panel>
      </div>
    </Shell>
  );
}

/* 08 AI Automation Workflow Library: one simple flow row. */
export function AiWorkflowPreview() {
  return (
    <Shell eyebrow="AI workflow library" title="Automations you can trust" nav={["Workflows", "Tests", "Prompts", "SOPs"]}>
      <Kpis items={[["Workflows", "8"], ["Ready to use", "2"], ["Hours saved", "136.83"]]} />
      <Panel title="How a workflow runs">
        <div className="flex flex-wrap items-stretch gap-2">
          {["Trigger", "AI step", "Update CRM", "Human hand-off"].map((step, i, arr) => (
            <div key={step} className="flex items-center gap-2">
              <span className={`rounded-lg px-3.5 py-2.5 text-sm ${i === arr.length - 1 ? "bg-[#141414] text-white" : "border border-[#e0e0da] bg-[#fafaf8]"}`}>
                {step}
              </span>
              {i < arr.length - 1 && <span aria-hidden className="text-[#b8b8b0]">→</span>}
            </div>
          ))}
        </div>
        <p className={`mt-4 text-sm leading-relaxed ${muted}`}>
          Every workflow keeps a person in control before anything reaches a customer.
        </p>
      </Panel>
      <div className="grid gap-4 sm:grid-cols-2">
        <Panel title="Test results">
          <Rows items={[["Passed", "10"], ["Failed", "2"], ["Not tested yet", "4"], ["Average readiness", "41.75%"]]} />
        </Panel>
        <Panel title="Value, example inputs">
          <Rows items={[["Hours saved", "136.83"], ["Net value", "AED 8,160"], ["Basis", "Labelled demo inputs"]]} />
        </Panel>
      </div>
    </Shell>
  );
}

/* 09 Starter Kit: light beginner hub. */
export function StarterPreview() {
  return (
    <Shell eyebrow="Starter kit · Free" title="Start simple, stay organised" nav={["Today", "Tasks", "Money", "Leads"]}>
      <Kpis items={[["Open tasks", "7"], ["Money left · Demo", "AED 14,080"], ["Open pipeline", "AED 26,800"]]} />
      <Panel title="Today focus">
        <Checklist items={[["Follow up two leads", false], ["Record today expenses", false], ["Plan one post", true], ["Review the week", false]]} />
      </Panel>
      <div className="grid gap-4 sm:grid-cols-2">
        <Panel title="Money snapshot">
          <Rows items={[["Income", "AED 22,200"], ["Expenses", "AED 8,120"], ["Left", "AED 14,080"]]} />
        </Panel>
        <Panel title="Leads and goals">
          <Rows items={[["Won", "AED 13,500"], ["Overdue follow-ups", "2"], ["Next step", "Upgrade when ready"]]} />
        </Panel>
      </div>
    </Shell>
  );
}

/* 10 Bundle: clean catalogue, grouped. */
export function BundlePreview() {
  const groups: [string, string[]][] = [
    ["Business", ["Lead CRM", "Agency Operations", "Client Onboarding", "Website Planner"]],
    ["Personal", ["Personal Finance", "Starter Kit"]],
    ["Growth", ["Content Calendar", "E-commerce Launch", "AI Workflows"]],
  ];
  return (
    <Shell eyebrow="The Greyline Bundle" title="Nine systems, one workspace" nav={["Catalogue", "Setup order", "Progress"]}>
      <Kpis items={[["Systems included", "9"], ["Setup tasks done", "4 of 20"], ["Week 1", "100%"]]} />
      <Panel title="What is included">
        <div className="grid gap-5 sm:grid-cols-3">
          {groups.map(([group, items]) => (
            <div key={group}>
              <p className={label}>{group}</p>
              <ul className="mt-2.5 space-y-1.5 text-sm">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Panel>
      <Panel title="Setup progress">
        <div className="space-y-4">
          <Progress label="Week 1 · Foundations" value={100} note="Done" />
          <Progress label="Full setup checklist" value={20} note="4 of 20" />
        </div>
      </Panel>
    </Shell>
  );
}

/*
 * Shop covers: one signature element, large title area, lots of space.
 * Recognisable at a glance without mini dashboard clutter.
 */
function CoverShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={`flex h-full flex-col rounded-none bg-[#fafaf8] p-6 ${ink} sm:p-7`}>
      <p className={label}>Notion template · Preview</p>
      <p className="font-display mt-2 max-w-[16ch] text-[1.6rem] leading-[1.12]">{title}</p>
      <div className="mt-auto pt-6">{children}</div>
    </div>
  );
}

export function CleanCover({ motif, name }: { motif: string; name: string }) {
  switch (motif) {
    case "finance":
      return (
        <CoverShell title={name}>
          <Donut centre="AED 6,432" caption="Demo month expenses, savings rate 66.9%." />
        </CoverShell>
      );
    case "pipeline":
      return (
        <CoverShell title={name}>
          <div className="grid grid-cols-5 gap-1.5" aria-hidden>
            {["New", "Contact", "Qualify", "Propose", "Won"].map((s, i) => (
              <div key={s} className="rounded-lg bg-[#f0f0eb] p-2">
                <p className="truncate text-[0.62rem] font-semibold">{s}</p>
                <div className="mt-2 space-y-1">
                  {Array.from({ length: [3, 2, 2, 1, 1][i] }).map((_, j) => (
                    <div key={j} className="h-2.5 rounded bg-white" />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className={`mt-4 text-sm ${muted}`}>Open pipeline AED 267,000 · Demo data</p>
        </CoverShell>
      );
    case "dashboard":
      return (
        <CoverShell title={name}>
          <Rows items={[["Active clients", "5"], ["Active projects", "6"], ["Outstanding", "AED 88,500"]]} />
        </CoverShell>
      );
    case "onboarding":
      return (
        <CoverShell title={name}>
          <ol className="flex flex-wrap items-center gap-y-2">
            {["Intake", "Assets", "Access", "Kickoff", "Live"].map((s, i, a) => (
              <li key={s} className="flex items-center">
                <span className={`rounded-full px-2.5 py-1 text-[0.72rem] ${i < 2 ? "bg-[#141414] text-white" : "border border-[#e0e0da] bg-white"}`}>{s}</span>
                {i < a.length - 1 && <span aria-hidden className="mx-1 h-px w-3 bg-[#cfcfc8]" />}
              </li>
            ))}
          </ol>
          <p className={`mt-4 text-sm ${muted}`}>6 clients onboarding now · Demo data</p>
        </CoverShell>
      );
    case "planner":
      return (
        <CoverShell title={name}>
          <div className="space-y-3.5">
            <Progress label="Design" value={100} note="Approved" />
            <Progress label="Build" value={68} note="In progress" />
            <Progress label="Launch" value={15} note="Queued" />
          </div>
        </CoverShell>
      );
    case "calendar":
      return (
        <CoverShell title={name}>
          <div className="grid grid-cols-7 gap-1.5" aria-hidden>
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <div key={i} className="rounded-lg bg-[#f0f0eb] p-1.5 text-center">
                <p className="text-[0.62rem] font-semibold text-[#8a8a84]">{d}</p>
                <div className={`mx-auto mt-1.5 h-1.5 w-4 rounded-full ${[0, 2, 3, 4, 6].includes(i) ? "bg-[#141414]" : "bg-[#d8d8d2]"}`} />
              </div>
            ))}
          </div>
          <p className={`mt-4 text-sm ${muted}`}>12 AI prompts included · Demo data</p>
        </CoverShell>
      );
    case "store":
      return (
        <CoverShell title={name}>
          <div className="space-y-3.5">
            <Progress label="Launch readiness" value={39} note="39%" />
            <Progress label="Product pages" value={40} note="40%" />
            <Progress label="Test orders" value={63} note="63%" />
          </div>
        </CoverShell>
      );
    case "workflow":
      return (
        <CoverShell title={name}>
          <div className="flex flex-wrap items-center gap-2">
            {["Trigger", "AI step", "Human hand-off"].map((s, i, a) => (
              <div key={s} className="flex items-center gap-2">
                <span className={`rounded-lg px-3 py-2 text-[0.8rem] ${i === a.length - 1 ? "bg-[#141414] text-white" : "border border-[#e0e0da] bg-white"}`}>{s}</span>
                {i < a.length - 1 && <span aria-hidden className="text-[#b8b8b0]">→</span>}
              </div>
            ))}
          </div>
          <p className={`mt-4 text-sm ${muted}`}>8 workflows, tested before use · Demo data</p>
        </CoverShell>
      );
    case "checklist":
      return (
        <CoverShell title={name}>
          <Checklist items={[["Follow up two leads", false], ["Record expenses", false], ["Plan one post", true]]} />
        </CoverShell>
      );
    case "bundle":
      return (
        <CoverShell title={name}>
          <Rows items={[["Business systems", "4"], ["Personal systems", "2"], ["Growth systems", "3"]]} />
        </CoverShell>
      );
    default:
      return (
        <CoverShell title={name}>
          <p className={`text-sm ${muted}`}>Preview · Demo data</p>
        </CoverShell>
      );
  }
}
