/**
 * Greyline Templates — Notion template catalogue.
 *
 * OWNER: this is the ONLY file you need to edit to start selling.
 * For each template:
 *   1. Set `price` / `compareAt` to your real launch prices (USD).
 *   2. Paste your checkout link into `checkoutUrl`
 *      (Lemon Squeezy, Gumroad, Payhip or Stripe Payment Link all work),
 *      OR set the matching NEXT_PUBLIC_TEMPLATE_CHECKOUT_* env var
 *      (env wins over the value here — see checkoutEnv below).
 *   3. Change `status` from "coming-soon" to "live".
 *   4. In your checkout provider, set the delivery to the Notion
 *      "duplicate" link + setup guide. Never put the duplicate link
 *      in this file: it would be public to anyone who views source.
 *
 * Until a template is live with a checkout URL, its buy button becomes
 * "Join the waitlist" and routes to the enquiry form, pre-filled.
 * Prices below are launch placeholders, clearly labelled on the site.
 */

export type TemplateStatus = "live" | "coming-soon";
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
  /** Lemon Squeezy / Gumroad / Payhip / Stripe checkout link. Empty = waitlist. */
  checkoutUrl: string;
  motif: TemplateMotif;
  featured?: boolean;
  whoFor: string[];
  inside: string[];
  includes: string[];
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
  "invoice-finance-tracker": process.env.NEXT_PUBLIC_TEMPLATE_CHECKOUT_FINANCE_TRACKER,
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
    slug: "lead-crm-follow-up-system",
    name: "Lead CRM & Follow-Up System",
    tagline: "Every lead captured, owned and followed up. Nothing slips.",
    description:
      "A complete Notion CRM for small teams: capture enquiries, assign an owner, see the pipeline at a glance and never miss a follow-up again. Built from the same system we set up for clients.",
    category: "CRM & Leads",
    price: 49,
    compareAt: 79,
    status: "coming-soon",
    checkoutUrl: "",
    motif: "pipeline",
    featured: true,
    whoFor: ["Service businesses taking enquiries by form, WhatsApp and email", "Small sales teams without a full CRM yet", "Founders who are the follow-up system"],
    inside: ["Pipeline board: New → Contacted → Quoted → Won / Lost", "Follow-up queue sorted by next action date", "Lead score and source tracking", "Weekly pipeline review dashboard", "Message templates for first reply, quote chase and reactivation"],
    includes: ["Notion template (duplicate to your workspace)", "Setup guide with screenshots", "Free updates to this template"],
  },
  {
    slug: "website-project-planner",
    name: "Website Project Planner",
    tagline: "Brief to launch in one workspace. The Greyline build process, templated.",
    description:
      "Plan a website launch the way we run client builds: brief, sitemap, content, design, build, launch checklist and handover, with dates and owners on every task.",
    category: "Business",
    price: 39,
    status: "coming-soon",
    checkoutUrl: "",
    motif: "planner",
    featured: true,
    whoFor: ["Businesses planning a new website or redesign", "Freelancers and small studios running client builds", "Marketing managers coordinating a launch"],
    inside: ["Brief and goals page with sign-off", "Sitemap and page-by-page content tracker", "Design, build and QA task boards", "Launch-day checklist (domain, analytics, Search Console)", "Handover and training notes template"],
    includes: ["Notion template (duplicate to your workspace)", "Setup guide with screenshots", "Free updates to this template"],
  },
  {
    slug: "content-calendar-ai-prompts",
    name: "Content Calendar + AI Prompts",
    tagline: "A month of content planned in an afternoon, prompts included.",
    description:
      "Plan, draft and publish across Instagram, LinkedIn and your blog from one calendar, with a built-in library of AI prompts for hooks, captions, scripts and repurposing.",
    category: "Content",
    price: 29,
    status: "coming-soon",
    checkoutUrl: "",
    motif: "calendar",
    whoFor: ["Founders posting for their own business", "Social media managers and creators", "Small teams who plan content in bursts"],
    inside: ["Monthly calendar with channel and status views", "Idea bank with hook formulas", "50+ AI prompts: hooks, captions, scripts, repurposing", "Repurposing tracker: one idea, five formats", "Monthly performance review page"],
    includes: ["Notion template (duplicate to your workspace)", "AI prompt library inside the template", "Free updates to this template"],
  },
  {
    slug: "client-onboarding-os",
    name: "Client Onboarding OS",
    tagline: "From signed to started in one calm, repeatable flow.",
    description:
      "Welcome pack, intake forms, asset requests, kickoff agenda and first-week checklist, so every new client gets the same professional start without you rebuilding it each time.",
    category: "Agency",
    price: 39,
    status: "coming-soon",
    checkoutUrl: "",
    motif: "onboarding",
    whoFor: ["Agencies, studios and consultants", "Freelancers taking on retainer clients", "Anyone whose onboarding lives in email threads"],
    inside: ["Client welcome page template", "Intake questionnaire and asset checklist", "Kickoff call agenda and notes", "First-7-days task timeline", "Access and logins tracker (what to request, where it lives)"],
    includes: ["Notion template (duplicate to your workspace)", "Setup guide with screenshots", "Free updates to this template"],
  },
  {
    slug: "agency-operations-dashboard",
    name: "Agency Operations Dashboard",
    tagline: "Clients, projects, capacity and cash, one screen.",
    description:
      "The operating system for a small agency: client list, project pipeline, team capacity, recurring deliverables and a weekly numbers review, all connected in Notion.",
    category: "Agency",
    price: 79,
    compareAt: 119,
    status: "coming-soon",
    checkoutUrl: "",
    motif: "dashboard",
    featured: true,
    whoFor: ["Small agencies and studios (2–15 people)", "Productised service businesses", "Founders replacing five spreadsheets"],
    inside: ["Client and project databases, linked", "Capacity view: who is loaded, who is free", "Recurring deliverables calendar", "Weekly scoreboard: revenue, pipeline, delivery", "SOP library starter structure"],
    includes: ["Notion template (duplicate to your workspace)", "Setup guide with screenshots", "Free updates to this template"],
  },
  {
    slug: "ecommerce-launch-planner",
    name: "E-commerce Launch Planner",
    tagline: "Shopify store launch, product by product, date by date.",
    description:
      "Everything between idea and first order: product upload tracker, collections, payments and shipping setup, app checklist, launch marketing plan and post-launch review.",
    category: "E-commerce",
    price: 49,
    status: "coming-soon",
    checkoutUrl: "",
    motif: "store",
    whoFor: ["New Shopify store owners", "Brands moving from Instagram/WhatsApp selling to a store", "Studios launching stores for clients"],
    inside: ["Product and collection upload tracker", "Payments, shipping and tax setup checklist", "Apps and tracking installation list", "Launch week marketing calendar", "First-30-days review dashboard"],
    includes: ["Notion template (duplicate to your workspace)", "Setup guide with screenshots", "Free updates to this template"],
  },
  {
    slug: "invoice-finance-tracker",
    name: "Invoice & Finance Tracker",
    tagline: "Who owes you, what you owe, and what is actually profit.",
    description:
      "A clean finance hub for freelancers and small businesses: invoices, expenses, retainers, tax set-aside and a monthly profit view. No accounting degree required.",
    category: "Finance",
    price: 29,
    status: "coming-soon",
    checkoutUrl: "",
    motif: "finance",
    whoFor: ["Freelancers and solo founders", "Small businesses invoicing in multiple currencies", "Anyone chasing payments from a spreadsheet"],
    inside: ["Invoice tracker with overdue view", "Expense log with categories", "Retainer and recurring revenue tracker", "Tax set-aside calculator page", "Monthly profit summary"],
    includes: ["Notion template (duplicate to your workspace)", "Setup guide with screenshots", "Free updates to this template"],
  },
  {
    slug: "ai-automation-workflow-library",
    name: "AI Automation Workflow Library",
    tagline: "The automations we build for clients, documented step by step.",
    description:
      "A library of practical AI and automation workflows, enquiry assistant, lead qualification, review requests, content repurposing, each with tools, steps, prompts and cost notes.",
    category: "AI Workflows",
    price: 59,
    compareAt: 89,
    status: "coming-soon",
    checkoutUrl: "",
    motif: "workflow",
    featured: true,
    whoFor: ["Businesses starting with AI automation", "Operators who build in Make, n8n or Zapier", "Agencies productising automation offers"],
    inside: ["20+ workflow blueprints with diagrams", "Copy-paste AI prompts for each workflow", "Tool and cost notes per workflow", "Build checklist and testing steps", "Human hand-over patterns that keep it safe"],
    includes: ["Notion template (duplicate to your workspace)", "Prompt library inside the template", "Free updates to this template"],
  },
  {
    slug: "greyline-starter-kit-free",
    name: "Greyline Starter Kit",
    tagline: "Free: the one-page business system we give every client.",
    description:
      "A free starter workspace: weekly priorities, lead list, content ideas and a simple numbers page. Duplicate it, make it yours, and see how the full templates work.",
    category: "Business",
    price: 0,
    status: "coming-soon",
    checkoutUrl: "",
    motif: "checklist",
    whoFor: ["Anyone starting to organise their business in Notion", "Founders who want the system before the software"],
    inside: ["Weekly priorities page", "Simple lead tracker", "Content idea bank", "Monthly numbers snapshot"],
    includes: ["Notion template (duplicate to your workspace)", "Quick-start notes inside the template"],
  },
  {
    slug: "greyline-templates-bundle",
    name: "The Greyline Bundle",
    tagline: "Every template above, one price, every future update.",
    description:
      "The complete Greyline Templates library: CRM, project planner, content system, onboarding, agency ops, e-commerce launch, finance and the AI workflow library, plus every template we add to the bundle later.",
    category: "Bundles",
    price: 149,
    compareAt: 381,
    status: "coming-soon",
    checkoutUrl: "",
    motif: "bundle",
    featured: true,
    whoFor: ["Agencies and studios who want the whole system", "Founders building operations once, properly"],
    inside: ["All 8 paid templates in the library", "Free Starter Kit included", "Every future bundle template, included", "Priority setup notes and update log"],
    includes: ["All Notion templates (duplicate to your workspace)", "Setup guides for each template", "Free updates, including new bundle templates"],
  },
];

export function checkoutFor(t: Template): string {
  const env = checkoutEnv[t.slug]?.trim();
  return env && env.length > 0 ? env : t.checkoutUrl.trim();
}

/** A template can be bought only when live AND a checkout link exists. */
export function isBuyable(t: Template): boolean {
  return t.status === "live" && checkoutFor(t).length > 0;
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

export const templateFaqs = [
  {
    q: "How do I receive my template?",
    a: "Checkout is handled by our payment provider (Lemon Squeezy, Gumroad, Payhip or Stripe). Immediately after payment you receive an email with your private Notion duplicate link and a setup guide. Click duplicate, choose your workspace, and the template is yours to edit.",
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
