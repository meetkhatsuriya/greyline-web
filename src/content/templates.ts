/**
 * Greyline Templates: Notion template catalogue.
 *
 * OWNER: this is the ONLY file you need to edit to start selling.
 * For each template:
 *   1. Set `price` / `compareAt` to your real launch prices (USD).
 *   2. Paste your checkout link into `checkoutUrl`
 *      (Lemon Squeezy, Gumroad, Payhip or Stripe Payment Link all work),
 *      OR set the matching NEXT_PUBLIC_TEMPLATE_CHECKOUT_* env var
 *      (env wins over the value here. See checkoutEnv below).
 *   3. Change `status` to "live" only after the Notion build, visual QA,
 *      duplicate link and checkout are all ready. Until then keep
 *      "in-qa" (built in Notion, final polish) or "build-queue"
 *      (planned, not built yet) so the site never oversells.
 *   4. In your checkout provider, set the delivery to the Notion
 *      "duplicate" link + setup guide. Never put the duplicate link
 *      in this file: it would be public to anyone who views source.
 *
 * Until a template is live with a checkout URL, its buy button becomes
 * "Join the waitlist" and routes to the enquiry form, pre-filled.
 * Prices below are launch placeholders, clearly labelled on the site.
 */

export type TemplateStatus = "live" | "in-qa" | "build-queue";
export type TemplateMotif =
  | "pipeline"
  | "planner"
  | "calendar"
  | "onboarding"
  | "dashboard"
  | "store"
  | "finance"
  | "workflow"
  | "checklist"
  | "bundle";

/**
 * Real performance metrics, for after launch only.
 * Leave every field undefined until the number comes from the checkout
 * provider or analytics. The site renders nothing for missing fields,
 * so no trending, sales, rating or waitlist claim can appear by accident.
 * See README "Template attraction badges and real metrics".
 */
export type TemplateMetrics = {
  /** ISO date the numbers were exported. Required: undated metrics stay hidden. */
  metricsUpdatedAt?: string;
  /** Real product page views for the last 30 days, from analytics by slug. */
  pageViews30d?: number;
  pageViewsChangePercent?: number;
  waitlistJoins30d?: number;
  sales30d?: number;
  salesCount?: number;
  salesChangePercent?: number;
  trendingRank?: number;
  waitlistCount?: number;
  rating?: number;
  reviewCount?: number;
};

export type Template = {
  slug: string;
  name: string;
  /** Short outcome line shown on cards. */
  tagline: string;
  description: string;
  category: string;
  /** USD. 0 = free lead magnet. Placeholder until owner confirms. */
  price: number;
  compareAt?: number;
  status: TemplateStatus;
  /** Exact public build sequence. 1 = flagship, built first. */
  buildOrder: number;
  /** Lemon Squeezy / Gumroad / Payhip / Stripe checkout link. Empty = waitlist. */
  checkoutUrl: string;
  motif: TemplateMotif;
  featured?: boolean;
  /** Flagship product: rich dashboard preview + dedicated sections. */
  flagship?: boolean;
  whoFor: string[];
  inside: string[];
  includes: string[];
  /** Honest attraction badges based on real attributes only. First is primary. */
  badges: string[];
  /** Verified selling points shown near the price on the product page. */
  highlights: string[];
  /** Real post-launch metrics only. Undefined = hidden. Never estimate. */
  metrics?: TemplateMetrics;
};

/**
 * Optional env overrides, one per product, so checkout links can be
 * changed in Cloudflare without a code push. Static keys so Next.js
 * inlines them at build time.
 */
const checkoutEnv: Record<string, string | undefined> = {
  "lead-crm-follow-up-system": process.env.NEXT_PUBLIC_TEMPLATE_CHECKOUT_LEAD_CRM,
  "website-project-planner": process.env.NEXT_PUBLIC_TEMPLATE_CHECKOUT_WEBSITE_PLANNER,
  "content-calendar-ai-prompts": process.env.NEXT_PUBLIC_TEMPLATE_CHECKOUT_CONTENT_CALENDAR,
  "client-onboarding-os": process.env.NEXT_PUBLIC_TEMPLATE_CHECKOUT_CLIENT_ONBOARDING,
  "agency-operations-dashboard": process.env.NEXT_PUBLIC_TEMPLATE_CHECKOUT_AGENCY_OPS,
  "ecommerce-launch-planner": process.env.NEXT_PUBLIC_TEMPLATE_CHECKOUT_ECOMMERCE_LAUNCH,
  "personal-finance-management-system": process.env.NEXT_PUBLIC_TEMPLATE_CHECKOUT_PERSONAL_FINANCE,
  "ai-automation-workflow-library": process.env.NEXT_PUBLIC_TEMPLATE_CHECKOUT_AI_WORKFLOWS,
  "greyline-starter-kit-free": process.env.NEXT_PUBLIC_TEMPLATE_CHECKOUT_STARTER_KIT,
  "greyline-templates-bundle": process.env.NEXT_PUBLIC_TEMPLATE_CHECKOUT_BUNDLE,
};

export const templateCategories = [
  "All",
  "CRM & Leads",
  "Business",
  "Content",
  "Agency",
  "E-commerce",
  "Finance",
  "AI Workflows",
  "Bundles",
] as const;

export const templates: Template[] = [

  {
    slug: "personal-finance-management-system",
    name: "Personal Finance Management System",
    tagline: "Your whole financial life in one Notion graph dashboard: expense donut, monthly cards, budgets, goals, debts and multi-currency reports.",
    description:
      "A premium personal finance system built entirely in Notion and now in visual QA: a graph dashboard with an expense donut and live total, monthly dashboard cards, income versus expenses and savings trend charts side by side, budget versus actual views, and income and expense tables next to each other. One connected transaction ledger feeds accounts, budgets, savings goals, debts, recurring payments, investments and an Analytics page with 13 grey charts. USD reporting by default, with AED, EUR, GBP and INR kept in their original currency and converted at the rate stored on each transaction.",
    category: "Finance",
    price: 79,
    compareAt: 129,
    status: "in-qa",
    buildOrder: 1,
    checkoutUrl: "",
    motif: "finance",
    featured: true,
    flagship: true,
    whoFor: [
      "Students, young professionals and working individuals who want one clear money dashboard",
      "Freelancers and entrepreneurs with income and spending across accounts and currencies",
      "Beginners who have never used a finance tracker and want guided setup",
      "Anyone reporting in USD with AED, EUR, GBP or INR spending on the side",
    ],
    inside: [
      "Graph dashboard: expense donut with live total, net total callout and 22 dashboard views with 18 chart views",
      "Monthly dashboard cards gallery, so each month opens as its own summary card",
      "Income versus expenses stacked columns beside a savings trend line chart",
      "Budget actual bar chart with a budget versus actual table under it",
      "Income and expenses tables side by side, fed by one connected transaction ledger",
      "Quick actions: Add Income, Add Expense, Add Transfer and Monthly Review",
      "Goals, recurring payments, accounts, debts and investments, plus Analytics with 13 grey charts",
      "Multi-currency: original amount and stored exchange rate preserved on every transaction",
      "Onboarding guide, help pages and a separated demo workspace with labelled sample data",
    ],
    includes: [
      "Notion template (duplicate to your workspace at launch)",
      "Start Here, Help and Demo Guide inside the template",
      "Demo workspace with labelled sample data, kept separate from your records",
      "Version and support details to confirm before launch",
    ],
    badges: ["Flagship System", "Multi Currency", "Demo Inside", "Waitlist Open"],
    highlights: ["10 databases, 15 pages, 22 dashboard views", "18 chart views, including 13 analytics charts", "USD reporting with AED, EUR, GBP and INR support", "Labelled demo month inside to practise with"],
  },

  {
    slug: "lead-crm-follow-up-system",
    name: "Lead CRM & Follow-Up System",
    tagline: "Every lead captured, owned and followed up from one graph dashboard. Nothing slips.",
    description:
      "A complete Notion CRM for small teams, now built in Notion and in visual QA: a five column navigation hub with grouped Quick Add, pipeline revenue explained on the dashboard, monthly pipeline and leads charts side by side, source and stage charts, follow-ups, hot leads, a pipeline board, calls calendar and recent activity. A Reports page adds won revenue and calls charts with overdue, hot and recent action lists. Across the dashboard and Reports there are 28 views and 16 grey charts, tested with clearly labelled demo leads.",
    category: "CRM & Leads",
    price: 49,
    compareAt: 79,
    status: "in-qa",
    buildOrder: 2,
    checkoutUrl: "",
    motif: "pipeline",
    featured: true,
    whoFor: ["Service businesses taking enquiries by form, WhatsApp and email", "Small sales teams without a full CRM yet", "Founders who are the follow-up system"],
    inside: [
      "Five column navigation hub with left Quick Add grouped as Capture, Follow up and Sell",
      "Pipeline revenue callout explaining open, weighted and won value in plain words",
      "Monthly pipeline value columns beside a monthly leads line chart",
      "Lead source donut and pipeline stage chart, with follow-ups and hot leads surfaced",
      "Pipeline board, calls calendar and recent activity on the dashboard",
      "Reports: monthly won revenue columns beside a monthly calls line, plus overdue, hot and recent action lists",
      "28 views across the dashboard and Reports, with 16 grey charts",
      "Owners, next actions, lead score and source tracking, tested with labelled demo leads kept separate from your real pipeline",
    ],
    includes: [
      "Notion template (duplicate to your workspace at launch)",
      "Start Here, Help and Demo Guide inside the template",
      "Demo QA data with labelled example leads",
      "Version and support details to confirm before launch",
    ],
    badges: ["Pipeline Reports", "For Service Teams", "Demo Inside", "Waitlist Open"],
    highlights: ["8 databases, 11 pages, 40 views", "13 chart views across dashboard and Reports", "Follow-up queue, hot leads and pipeline board", "Labelled demo leads from New to Won"],
  },

  {
    slug: "agency-operations-dashboard",
    name: "Agency Operations Dashboard",
    tagline: "Clients, projects, capacity and cash on one graph dashboard.",
    description:
      "Built in Notion and now in visual QA: a five column navigation hub, grouped Quick Add, 6 KPI cards, monthly collected and billed revenue charts side by side, project status donut, workload and invoice ageing charts, monthly invoice cards, project board, task calendar and client gallery. Nine connected databases cover clients, projects, tasks, team capacity, invoices, services, meetings, SOPs and reports. Demo QA shows $50,238 billed, $26,140 collected and $24,098 outstanding in labelled demo data.",
    category: "Agency",
    price: 79,
    compareAt: 119,
    status: "in-qa",
    buildOrder: 3,
    checkoutUrl: "",
    motif: "dashboard",
    featured: true,
    whoFor: ["Small agencies and studios (2–15 people)", "Productised service businesses", "Founders replacing five spreadsheets"],
    inside: ["Navigation hub and Quick Add for clients, projects, tasks, invoices and meetings", "Monthly collected revenue beside monthly billed revenue, with project status donut", "Workload, utilisation and invoice ageing charts from connected records", "Monthly invoice cards, project board, task calendar and client gallery", "39 views with 18 chart views, tested with labelled demo agency data", "Start Here, Help and Demo Guide included"],
    includes: ["Notion template (duplicate to your workspace at launch)", "Start Here, Help and Demo Guide inside the template", "Labelled demo data for QA and practice", "Version and support details to confirm before launch"],
    badges: ["For Agencies", "Cash and Capacity", "Demo Inside", "Waitlist Open"],
    highlights: ["9 databases, 13 pages, 39 views", "18 chart views for revenue, workload and ageing", "Clients, projects, capacity and invoices connected", "Labelled demo agency data inside"],
  },

  {
    slug: "client-onboarding-os",
    name: "Client Onboarding OS",
    tagline: "From signed to started in one calm, graphed onboarding flow.",
    description:
      "Built in Notion and now in visual QA: navigation hub, Quick Add, 6 KPI cards, monthly onboardings beside average progress by stage, stage donut, checklist category and intake status charts, missing actions and milestones side by side, monthly client cards, onboarding board and kickoff calendar. Nine databases cover clients, checklists, intake and assets, meetings, access requests, milestones, communication, templates and settings. Access tracking never asks for passwords.",
    category: "Agency",
    price: 39,
    status: "in-qa",
    buildOrder: 4,
    checkoutUrl: "",
    motif: "onboarding",
    whoFor: ["Agencies, studios and consultants", "Freelancers taking on retainer clients", "Anyone whose onboarding lives in email threads"],
    inside: ["Stage board from intake to ready to launch, with progress and readiness formulas", "Monthly onboardings chart beside average progress by stage", "Stage donut, checklist category chart and intake status chart", "Missing client actions beside milestones, plus kickoff calendar", "36 views with 17 chart views, tested with labelled demo clients", "Email templates, Start Here, Help and Demo Guide"],
    includes: ["Notion template (duplicate to your workspace at launch)", "Start Here, Help and Demo Guide inside the template", "Labelled demo data for QA and practice", "Version and support details to confirm before launch"],
    badges: ["For Agencies", "No Password Sharing", "Demo Inside", "Waitlist Open"],
    highlights: ["9 databases, 13 pages, 36 views", "17 chart views for stages, checklists and intake", "Missing items and milestones surfaced early", "Access tracking that never asks for passwords"],
  },

  {
    slug: "website-project-planner",
    name: "Website Project Planner",
    tagline: "Brief to launch in one graphed workspace. The Greyline build process, templated.",
    description:
      "Built in Notion and now in visual QA: navigation hub, Quick Add, 6 KPI cards, tasks by due month beside invoiced by due month, pages by status donut, milestone period cards, overdue tasks beside missing content, phase board and task calendar. Ten databases cover projects, sitemap pages, tasks, content and assets, approvals, development and launch checklists, milestones, budget and settings.",
    category: "Business",
    price: 39,
    status: "in-qa",
    buildOrder: 5,
    checkoutUrl: "",
    motif: "planner",
    featured: true,
    whoFor: ["Businesses planning a new website or redesign", "Freelancers and small studios running client builds", "Marketing managers coordinating a launch"],
    inside: ["Phase progress, page completion, launch readiness and days to launch formulas", "Monthly task chart beside monthly invoiced line chart", "Pages by status donut and approval ageing chart", "Overdue tasks beside missing content, with phase board and calendar", "55 views, tested with a labelled demo website project", "Start Here, Help, Demo Guide and handover guidance"],
    includes: ["Notion template (duplicate to your workspace at launch)", "Start Here, Help and Demo Guide inside the template", "Labelled demo data for QA and practice", "Version and support details to confirm before launch"],
    badges: ["For Freelancers", "Brief to Launch", "Demo Inside", "Waitlist Open"],
    highlights: ["10 databases, 13 pages, 55 views", "13 chart views across tasks, pages and invoicing", "Sitemap, content, approvals and launch checklists", "Labelled demo website project inside"],
  },

  {
    slug: "content-calendar-ai-prompts",
    name: "Content Calendar + AI Prompts",
    tagline: "A month of content planned, graphed and prompted in one hub.",
    description:
      "Built in Notion and now in visual QA: navigation hub, Quick Add, 6 KPI cards, content by publish month beside engagement rate by channel, content by status donut, pillar period cards, overdue drafts beside approvals waiting, pipeline board and publish calendar. Twelve useful AI prompts include when to use them, inputs, output, quality checks and honest limits. Copy and paste only, with no fake automation or publishing claims.",
    category: "Content",
    price: 29,
    status: "in-qa",
    buildOrder: 6,
    checkoutUrl: "",
    motif: "calendar",
    whoFor: ["Founders posting for their own business", "Social media managers and creators", "Small teams who plan content in bursts"],
    inside: ["Content pipeline, calendar, ideas, assets, approvals and performance tracking", "Publish month chart beside engagement rate by channel chart", "Status donut, pillar balance cards and completion views", "12 AI prompts with full text, inputs, output and quality checks", "45 views, tested with labelled demo content and manual performance metrics", "Start Here, Help and Demo Guide"],
    includes: ["Notion template (duplicate to your workspace at launch)", "AI prompt library inside the template", "Labelled demo data for QA and practice", "Version and support details to confirm before launch"],
    badges: ["12 AI Prompts", "For Creators", "Demo Inside", "Waitlist Open"],
    highlights: ["9 databases, 11 pages, 45 views", "11 chart views for publishing and engagement", "12 full AI prompts with quality checks", "Copy and paste prompts, no fake automation"],
  },

  {
    slug: "ecommerce-launch-planner",
    name: "E-commerce Launch Planner",
    tagline: "Store launch readiness, products, budget and blockers on one graph dashboard.",
    description:
      "Built in Notion and now in visual QA: navigation hub, Quick Add, 6 KPI cards, monthly budgeted beside monthly actual charts, products by collection donut beside workstream completion, launch period cards, overdue tasks beside products needing work, task board, calendar, product gallery and campaign calendar. Eleven databases cover launch projects, periods, suppliers and inventory, products, store setup, campaigns, order tests, finances, tasks, checklist and settings. Demo readiness is 39 percent in labelled demo data.",
    category: "E-commerce",
    price: 49,
    status: "in-qa",
    buildOrder: 7,
    checkoutUrl: "",
    motif: "store",
    whoFor: ["New Shopify store owners", "Brands moving from Instagram/WhatsApp selling to a store", "Studios launching stores for clients"],
    inside: ["Readiness, product completion, test pass and budget remaining formulas", "Monthly budgeted chart beside monthly actual chart", "Collection donut beside workstream completion bar", "Launch period cards, blockers, product gallery and campaign calendar", "46 views with 16 chart views, tested with labelled demo store data", "Start Here, Help and Demo Guide"],
    includes: ["Notion template (duplicate to your workspace at launch)", "Start Here, Help and Demo Guide inside the template", "Labelled demo data for QA and practice", "Version and support details to confirm before launch"],
    badges: ["Store Launch", "Readiness Score", "Demo Inside", "Waitlist Open"],
    highlights: ["11 databases, 13 pages, 46 views", "16 chart views for budget, products and tests", "Readiness, blockers and launch budget in one hub", "Labelled demo store data inside"],
  },

  {
    slug: "ai-automation-workflow-library",
    name: "AI Automation Workflow Library",
    tagline: "Automation workflows documented, tested and graphed step by step.",
    description:
      "Built in Notion and now in visual QA: navigation hub, Quick Add, 6 KPI cards, monthly hours saved beside monthly net value, workflows by category donut beside hours saved by category, period result cards, overdue tasks beside failed tests, workflow gallery, implementation board and calendar. Eight example workflows cover enquiry assistant, lead qualification, missed lead recovery, booking hand-off, review request, admin summary, invoice reminder and content repurposing. Human hand-off and limits are stated throughout, with no fake live integrations.",
    category: "AI Workflows",
    price: 59,
    compareAt: 89,
    status: "in-qa",
    buildOrder: 8,
    checkoutUrl: "",
    motif: "workflow",
    featured: true,
    whoFor: ["Businesses starting with AI automation", "Operators who build in Make, n8n or Zapier", "Agencies productising automation offers"],
    inside: ["Workflow library with use cases, tools, prompts and SOP steps", "Monthly hours saved beside monthly net value from user entered demo inputs", "Category donut, readiness, test pass and blocker tracking", "Implementation board, calendar, test cases and ROI tracker", "38 views with 15 chart views, tested with labelled example workflows", "Start Here, Help and Demo Guide"],
    includes: ["Notion template (duplicate to your workspace at launch)", "Prompt library inside the template", "Labelled demo data for QA and practice", "Version and support details to confirm before launch"],
    badges: ["New System", "Human Hand-off", "Demo Inside", "Waitlist Open"],
    highlights: ["10 databases, 13 pages, 38 views", "15 chart views for hours, value and tests", "8 example workflows with prompts and SOP steps", "Human hand-off and limits stated throughout"],
  },

  {
    slug: "greyline-starter-kit-free",
    name: "Greyline Starter Kit",
    tagline: "Free starter graph dashboard for leads, tasks, money, content and goals.",
    description:
      "Built in Notion and now in visual QA: a genuinely useful free starter hub with navigation, Quick Add, 6 KPI cards, monthly income and expenses beside monthly new leads, expenses by category donut, leads by stage, tasks by status, content by channel, month cards, due tables side by side, task board, calendar and goals gallery. Eight databases cover tasks, mini leads, money snapshot, monthly periods, content, goals, resources and settings, with an upgrade path to the full systems.",
    category: "Business",
    price: 0,
    status: "in-qa",
    buildOrder: 9,
    checkoutUrl: "",
    motif: "checklist",
    whoFor: ["Anyone starting to organise their business in Notion", "Founders who want the system before the software"],
    inside: ["Mini lead tracker, task planner, finance snapshot and content planner", "Monthly money chart beside monthly leads line chart", "Expense donut, stage, task and channel charts", "Month cards, due tables, board, calendar and goals gallery", "41 views with 16 chart views, tested with labelled demo data", "Start Here, Help, Demo Guide and upgrade guide"],
    includes: ["Notion template (duplicate to your workspace at launch)", "Quick-start guide inside the template", "Labelled demo data for QA and practice", "Version and support details to confirm before launch"],
    badges: ["Free Starter", "Start Free", "Demo Inside", "Waitlist Open"],
    highlights: ["8 databases, 12 pages, 41 views", "16 chart views for money, leads and tasks", "Leads, tasks, money, content and goals in one hub", "Free at launch, with an upgrade path to full systems"],
  },

  {
    slug: "greyline-templates-bundle",
    name: "The Greyline Bundle",
    tagline: "All nine systems plus the bundle hub, organised in one setup order.",
    description:
      "Built in Notion and now in visual QA: a bundle hub linking the verified dashboards for Personal Finance, Lead CRM, Agency Operations, Client Onboarding, Website Project Planner, Content Calendar, E-commerce Launch Planner, AI Automation Workflow Library and the free Starter Kit. Navigation columns, Quick Add, 6 KPI cards, setup progress charts side by side, systems by category donut, setup week cards, due checklist beside recently updated systems, system gallery, setup board, calendar and version log. Licence, refund, support, price and checkout remain to confirm, so the waitlist is the honest way in.",
    category: "Bundles",
    price: 149,
    compareAt: 422,
    status: "in-qa",
    buildOrder: 10,
    checkoutUrl: "",
    motif: "bundle",
    featured: true,
    whoFor: ["Agencies and studios who want the whole system", "Founders building operations once, properly"],
    inside: ["Bundle hub linking all nine built system dashboards in setup order", "Setup progress by system beside setup tasks by status charts", "Systems by category donut and setup week period cards", "Setup checklist, system gallery, board, calendar and version log", "34 views with 11 chart views, tested with labelled setup data", "Start Here, Help, Demo Guide and licence placeholders to confirm"],
    includes: ["All Notion templates (duplicate to your workspace at launch)", "Setup guides for each template", "Labelled demo data for QA and practice", "Version log inside the bundle hub, with update terms to confirm"],
    badges: ["Most Complete", "Best Value", "9 Systems Included", "Waitlist Open"],
    highlights: ["All 9 systems plus the bundle setup hub", "$149 launch price against $422 combined launch prices, both to confirm", "One setup order with checklist, board and version log", "Labelled demo data in every system"],
  },
];

/**
 * Metric badges render ONLY when real post-launch numbers are supplied
 * in `metrics`. With no metrics this returns an empty list, so the site
 * can never show an invented trending or sales claim.
 */
export function metricBadges(t: Template): string[] {
  const m = t.metrics;
  if (!m || !m.metricsUpdatedAt) return [];
  const out: string[] = [];
  if (m.trendingRank !== undefined) out.push(`Trending #${m.trendingRank}`);
  if (m.pageViews30d !== undefined)
    out.push(`${m.pageViews30d.toLocaleString("en-US")} views in the last 30 days`);
  if (m.pageViewsChangePercent !== undefined)
    out.push(`Views ${m.pageViewsChangePercent >= 0 ? "up" : "down"} ${Math.abs(m.pageViewsChangePercent)}%`);
  if (m.salesChangePercent !== undefined)
    out.push(`Sales ${m.salesChangePercent >= 0 ? "up" : "down"} ${Math.abs(m.salesChangePercent)}%`);
  if (m.salesCount !== undefined) out.push(`${m.salesCount.toLocaleString("en-US")} sales`);
  if (m.waitlistCount !== undefined) out.push(`${m.waitlistCount.toLocaleString("en-US")} on the waitlist`);
  if (m.rating !== undefined && m.reviewCount !== undefined)
    out.push(`${m.rating} rating from ${m.reviewCount} reviews`);
  return out;
}

export function checkoutFor(t: Template): string {
  const env = checkoutEnv[t.slug]?.trim();
  return env && env.length > 0 ? env : t.checkoutUrl.trim();
}

/** A template can be bought only when live AND a checkout link exists. */
export function isBuyable(t: Template): boolean {
  return t.status === "live" && checkoutFor(t).length > 0;
}

/** Honest public build status. Never call an unbuilt template finished. */
export function statusLabel(t: Template): string {
  if (isBuyable(t)) return "Live";
  if (t.status === "in-qa") return "Built in Notion · Visual QA";
  return `Build queue · ${String(t.buildOrder).padStart(2, "0")} of ${templates.length}`;
}

export function priceLabel(t: Template): string {
  return t.price === 0 ? "Free" : `$${t.price}`;
}

/** Waitlist / launch-link enquiry, pre-filled with the template name. */
export function waitlistHref(t: Template): string {
  const details =
    t.price === 0
      ? `Please send me the free ${t.name} Notion template when it launches.`
      : `Please send me the launch link for the ${t.name} Notion template.`;
  const q = new URLSearchParams({ intent: "project", service: "Notion Templates", details });
  return `/contact?${q.toString()}#enquiry`;
}

/** Extra questions shown only on the Personal Finance product page. */
export const personalFinanceFaqs = [
  {
    q: "Is this only an expense tracker?",
    a: "No. Expenses are one part of a connected system: accounts, income, budgets, savings goals, debts, recurring payments and optional investments all read from the same transaction ledger. On top sits a graph dashboard with an expense donut and live total, monthly cards, income versus expenses and savings trend charts, budget versus actual views, and an Analytics page with 13 grey charts. Demo QA figures read $5,284 income, $1,751 net expenses and $3,533 net savings.",
  },
  {
    q: "How does multi-currency work?",
    a: "Each transaction keeps its original amount and currency plus the exchange rate used that day, so AED 367.25 at a stored rate of 3.6725 reports as $100. Dashboards total in your reporting currency, USD by default, and historical entries never change when rates move. Rates are editable; Notion cannot fetch live exchange rates by itself, so the template stores your rate honestly instead of faking a live feed.",
  },
  {
    q: "Do transfers and refunds break the numbers?",
    a: "No. Transfers between your own accounts are excluded from income and expenses, refunds reduce expenses rather than counting as income, debt repayments reduce your outstanding balance, and investment contributions move money into investments instead of counting as spending.",
  },
  {
    q: "Does it connect to my bank or update investments automatically?",
    a: "No, and be cautious of templates that claim otherwise. You record transactions in Notion, recurring payments are tracked with next payment dates rather than executed automatically, and investment valuations are entered manually so you always know which figures are live and which are yours.",
  },
  {
    q: "I am a beginner. Will I understand it?",
    a: "Yes. The template includes a start-here onboarding flow, first-transaction walkthrough, account and currency setup, budget and goal guides, chart explanations and a separated demo workspace so you can practise with sample data before touching your real records.",
  },
];

/** Extra questions shown only on the Lead CRM product page. */
export const leadCrmFaqs = [
  {
    q: "Is the Lead CRM ready to buy?",
    a: "Not yet. It is built in Notion and now in visual QA and final polish. Checkout is not open and the launch price is still to confirm, so joining the waitlist is the honest way in. Waitlist members get the launch link first when it passes QA.",
  },
  {
    q: "What is built inside it?",
    a: "A five column navigation hub with grouped Quick Add, a pipeline revenue explanation callout, monthly pipeline value and monthly leads charts side by side, a source donut, stage chart, follow-ups, hot leads, pipeline board, calls calendar and recent activity. Reports adds monthly won revenue and monthly calls charts with overdue, hot and recent action lists. That is 28 views across the dashboard and Reports with 16 grey charts, tested with labelled demo leads showing $72,703 open pipeline, $34,867 weighted pipeline and $20,967 won in demo data.",
  },
  {
    q: "Are the pipeline figures on this page real client results?",
    a: "No. They are labelled demo QA figures from the sample leads used to test the template, including 5 hot leads and 4 overdue follow-ups. They show how the dashboard reads, not results from a real business.",
  },
  {
    q: "Can I change the pipeline stages and sources?",
    a: "Yes. Stages, sources, owners and views are Notion properties and pages, so you can rename them for your business during setup while keeping the dashboard, follow-up queue and charts connected.",
  },
];

export const templateFaqs = [
  {
    q: "How do I receive my template?",
    a: "All ten templates are built in Notion and in visual QA. They open for sale only after visual QA, duplicate testing and checkout setup pass. At launch, checkout will be handled by our payment provider (Lemon Squeezy, Gumroad, Payhip or Stripe) and your private Notion duplicate link plus setup guide will arrive by email after payment. Until a template is marked Live, joining the waitlist is the way to get the launch link first.",
  },
  {
    q: "Do I need a paid Notion plan?",
    a: "No. Every Greyline template works on Notion's free plan. A paid plan only matters if you want advanced permissions for a larger team.",
  },
  {
    q: "What licence do I get?",
    a: "Draft licence, to be confirmed by Greyline Web before launch: use the template in your own business, including with your team and clients. You may not resell, redistribute or share the template or its duplicate link, free or paid, and you may not claim it as your own product.",
  },
  {
    q: "What is the refund policy?",
    a: "Draft policy, to be confirmed by Greyline Web before launch: because templates are delivered instantly as duplicate links, refunds are offered if the template does not work as described and we cannot fix it. Contact us first and we will make it right.",
  },
  {
    q: "Can you set it up for me, or customise it?",
    a: "Yes. Template setup and customisation is available as a fixed-scope service, and the same systems can be built for you in HubSpot, GoHighLevel or Zoho. Ask through the enquiry form and we will quote it.",
  },
];
