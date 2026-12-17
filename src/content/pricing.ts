/**
 * Indicative pricing, set in USD. Every price is shown to visitors in their
 * own currency (see src/lib/currency.ts for rates and exact local prices).
 */

export type Package = {
  slug: string;
  name: string;
  usd: [number, number];
  plus?: boolean;
  forWho: string;
  bestFor: string[];
  deliverables: string[];
  cadence: string;
  featured?: boolean;
};

export const packages: Package[] = [
  {
    slug: "digital-growth-starter",
    name: "Digital Growth Starter",
    usd: [500, 900],
    forWho: "For small businesses that need a stronger digital foundation.",
    bestFor: ["Local and service businesses", "Consultants", "Early-stage startups"],
    deliverables: [
      "One primary acquisition channel",
      "Basic SEO or paid campaign management",
      "Landing page improvements",
      "Basic CRM setup or optimisation",
      "One simple automation workflow",
      "Monthly analytics report",
    ],
    cadence: "Monthly strategy meeting",
  },
  {
    slug: "growth-engine",
    name: "Growth Engine",
    usd: [1000, 1800],
    forWho: "For businesses actively looking to acquire more customers.",
    bestFor: ["Real estate", "E-commerce", "Growing service companies"],
    deliverables: [
      "Two coordinated acquisition channels",
      "Google Ads and/or Meta Ads management",
      "Landing page optimisation",
      "Lead generation strategy",
      "CRM pipeline management",
      "Up to two agreed automation workflows",
      "Conversion tracking",
      "Monthly performance dashboard",
    ],
    cadence: "Biweekly optimisation meetings",
    featured: true,
  },
  {
    slug: "growth-partner",
    name: "Growth Partner",
    usd: [2000, 3500],
    plus: true,
    forWho: "For established businesses that want an outsourced digital growth department.",
    bestFor: ["B2B companies", "Multi-location businesses", "Scaling brands"],
    deliverables: [
      "Multi-channel marketing management",
      "SEO and paid advertising",
      "Landing page and website optimisation",
      "Advanced CRM management",
      "Custom automation workflows",
      "Marketing analytics and attribution",
      "Lead nurturing systems",
      "Continuous conversion optimisation",
      "Dedicated growth strategy",
    ],
    cadence: "Weekly performance reviews",
  },
];

export const projectServices = [
  { name: "Landing page development", note: "Single conversion page, tracked and CRM-connected" },
  { name: "Business website development", note: "WordPress, Webflow or React, fixed scope" },
  { name: "CRM implementation", note: "HubSpot, GoHighLevel or Zoho, including migration" },
  { name: "Custom workflow automation", note: "Make, n8n or Zapier, documented and tested" },
  { name: "Analytics dashboards", note: "GA4, GTM and Looker Studio reporting" },
  { name: "SEO implementation", note: "Technical fixes, on-page and local SEO" },
  { name: "Website redesign", note: "Structure, content and performance rebuilt" },
  { name: "Marketing audit", note: "Channels, tracking, funnel and CRM reviewed" },
];

export const included = [
  "A written monthly scope agreed before work starts",
  "Your ad accounts, CRM and data stay in your name",
  "Transparent reporting on spend, leads and pipeline",
  "Month-to-month after an initial three-month term",
];

export const excluded = [
  "Advertising budgets, paid directly to Google, Meta and other platforms",
  "Major development projects, quoted separately as implementation fees",
  "Third-party software subscriptions (CRM, automation and email tools)",
  "Unlimited requests: work is planned against the agreed scope",
];

export const pricingFaqs = [
  {
    q: "How fast can you build my website?",
    a: "A typical business website of up to five pages goes live in about a week from the brief, once we have your content. Landing pages are faster; Shopify stores and larger sites usually take two to three weeks. We agree the launch date in writing before we start.",
  },
  {
    q: "How do you price business websites and Shopify stores?",
    a: "They depend on the number of pages, products, languages and integrations you need. Tell us about your project and we send a written quote with a fixed price and launch date within 24 hours. Once you approve it, that price does not change unless the scope does.",
  },
  {
    q: "What do you need from me?",
    a: "Your logo, text and photos (or we can help with copy and imagery as an add-on), access to your domain, and one person who can approve the design quickly. Fast approvals are what make fast launches possible.",
  },
  {
    q: "Why do you show a price range instead of a fixed price?",
    a: "Scope depends on the number of channels, markets and integrations involved. The range shows where most engagements sit; we confirm an exact monthly fee in a written proposal after a discovery call.",
  },
  {
    q: "Is advertising spend included?",
    a: "No. Ad budgets are paid directly to the platforms from your own accounts. Our fee covers strategy, management, optimisation and reporting. This keeps spend transparent and the accounts yours.",
  },
  {
    q: "Do you guarantee leads or revenue?",
    a: "No, and you should be cautious of anyone who does. Results depend on your market, offer and sales process. We commit to clear deliverables, honest reporting and continuous improvement.",
  },
  {
    q: "Can I pay in my own currency?",
    a: "Yes. Prices on this site are shown in your local currency based on where you are browsing from, and you can switch currency at any time. We invoice in USD, AED, INR, GBP, EUR, AUD, SAR or QAR, and your proposal confirms the exact amount.",
  },
  {
    q: "What does the first month of a retainer look like?",
    a: "An audit of your current setup, tracking fixes, a channel plan and the first round of campaigns or builds. Most retainers include a short onboarding period before optimisation starts.",
  },
  {
    q: "How long is the commitment?",
    a: "We recommend an initial three-month term, as marketing systems need time to gather data. After that, retainers continue month to month.",
  },
  {
    q: "Do you take one-off projects?",
    a: "Yes. Websites, landing pages, CRM implementations, automation builds, dashboards and audits are available as fixed-scope projects.",
  },
];

/**
 * WEBSITE PROJECTS - the core offer. One-off fixed-scope builds.
 * Prices are set in USD and shown in the visitor's local currency
 * (see src/lib/currency.ts, where exact local prices can be fixed).
 * Leave `fromUsd` undefined to show "Custom quote".
 * ⚠ Confirm prices and timelines before launch.
 */
export type WebsitePackage = {
  slug: string;
  name: string;
  /** Fixed price in USD. Shown in the visitor's own currency. Leave out to show "Custom quote". */
  fromUsd?: number;
  timeline: string;
  forWho: string;
  includes: string[];
  featured?: boolean;
};

export const websitePackages: WebsitePackage[] = [
  {
    slug: "landing-page",
    name: "Landing Page",
    fromUsd: 450,
    timeline: "3–5 days",
    forWho: "One focused page for a launch, campaign or offer.",
    includes: [
      "Single long-form page, designed for conversion",
      "Mobile-first and fast-loading",
      "Enquiry or WhatsApp form connected to your inbox",
      "Analytics and conversion tracking set up",
      "One round of revisions",
    ],
  },
  {
    slug: "business-website",
    name: "Business Website",
    timeline: "From 7 days",
    featured: true,
    forWho: "A complete, professional website for a growing business.",
    includes: [
      "Up to 5 pages, custom designed",
      "Mobile-first, fast and SEO-ready",
      "Enquiry form, WhatsApp and Google Maps",
      "Domain, analytics and Search Console connected",
      "Two rounds of revisions",
      "Handover walkthrough so you can edit content",
    ],
  },
  {
    slug: "shopify-store",
    name: "Shopify Store",
    timeline: "Typically 2–3 weeks",
    forWho: "A conversion-focused online store, ready to take orders.",
    includes: [
      "Custom theme design and setup",
      "Product, collection and checkout configuration",
      "Payments, shipping and taxes set up",
      "Apps, reviews and email capture installed",
      "Analytics and Meta/Google tracking",
      "Training on managing products and orders",
    ],
  },
];

/** Shown under the packages: what every website project includes. Keep in line with the Terms page. */
export const everyProject = [
  { title: "Fixed price and date", body: "Agreed in writing before we start." },
  { title: "You own it", body: "Site, domain, content and accounts stay in your name." },
  { title: "Built to perform", body: "Mobile-first, fast and ready for search." },
  { title: "30 days of fixes", body: "Anything we built, fixed free after launch." },
];

export const websiteAddOns = [
  "Extra pages",
  "Arabic / bilingual version",
  "Copywriting",
  "Product upload",
  "Monthly website care & updates",
  "SEO setup",
];
