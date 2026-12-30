export type Service = {
  slug: string;
  number: string;
  title: string;
  /** Small pill shown beside the title, e.g. "New" for AI Automation. */
  badge?: string;
  short: string;
  headline: string;
  /** Who this service is for, in one or two sentences. */
  who: string;
  /** The single outcome the service is bought for. */
  outcome: string;
  /** Concrete examples of the work, where that helps clarity. */
  examples?: { title: string; body: string }[];
  timeline: { label: string; detail: string };
  pricing: {
    route: "website-packages" | "retainers" | "project-or-retainer" | "retainer-or-custom" | "audit-then-custom-quote";
    label: string;
    detail: string;
    href: string;
  };
  /** Proof shown on the page. "none" renders the free-audit route instead of invented proof. */
  proof: { kind: "portfolio" | "none"; note: string };
  faqs: { q: string; a: string }[];
  cta: { label: string; intent: "project" | "discovery-call" | "audit" };
  problem: { title: string; body: string; points: string[] };
  solution: { lead: string; body: string };
  included: string[];
  process: { title: string; body: string }[];
  technologies: string[];
  value: { title: string; body: string }[];
  seo: { title: string; description: string };
};

export const services: Service[] = [
  {
    slug: "website-development",
    number: "01",
    title: "Website Design & Development",
    short: "Business websites, Shopify stores and landing pages: designed, built and launched in days, not months.",
    headline: "Your website, designed, built and live. Fast.",
    who: "Businesses that need a business website, Shopify store or landing page, and want it live fast without waiting months.",
    outcome: "A fast, mobile-first site designed around a single goal: turning the right visitors into enquiries and orders, with analytics and CRM connected from day one.",
    timeline: {
      label: "3 days to 3 weeks",
      detail: "Landing pages: 3–5 days. Business websites: from 7 days, and a typical site of up to five pages goes live in about a week once we have your content. Shopify stores: typically 2–3 weeks. We agree the launch date in writing before we start.",
    },
    pricing: {
      route: "website-packages",
      label: "Fixed price or fixed quote",
      detail: "Landing pages have one fixed price. Business websites and Shopify stores are quoted to your requirements within 24 hours, with a fixed price and launch date agreed in writing before work starts.",
      href: "/pricing",
    },
    proof: { kind: "portfolio", note: "Live websites designed and built by Greyline Web for brands across the world." },
    faqs: [
      { q: "How fast can you build my website?", a: "A typical business website of up to five pages goes live in about a week from the brief, once we have your content. Landing pages are faster; Shopify stores and larger sites usually take two to three weeks. We agree the launch date in writing before we start." },
      { q: "How do you price business websites and Shopify stores?", a: "They depend on the number of pages, products, languages and integrations you need. Tell us about your project and we send a written quote with a fixed price and launch date within 24 hours. Once you approve it, that price does not change unless the scope does." },
      { q: "What do you need from me?", a: "Your logo, text and photos (or we can help with copy and imagery as an add-on), access to your domain, and one person who can approve the design quickly. Fast approvals are what make fast launches possible." },
      { q: "Who owns the website?", a: "You do. Site, domain, content and accounts stay in your name, and every project includes 30 days of fixes for anything we built after launch." },
    ],
    cta: { label: "Start your website", intent: "project" },
    problem: {
      title: "A website that looks fine can still lose most of its visitors.",
      body: "Slow pages, unclear offers and forms that go nowhere cost businesses enquiries every day. Many sites were built as a brochure and never connected to marketing, tracking or the sales process.",
      points: [
        "Slow mobile performance and weak Core Web Vitals",
        "No clear path from landing to enquiry",
        "Forms that aren't connected to a CRM or tracked as conversions",
      ],
    },
    solution: {
      lead: "Websites are our core craft.",
      body: "Every project runs on a fixed scope and a fixed launch date. We design each page around a single goal, turning the right visitors into customers, and launch sites that are fast, fully responsive and search-ready, with your analytics and CRM connected from day one.",
    },
    included: [
      "Business website development",
      "Shopify store design and development",
      "Conversion-focused landing pages",
      "Website redesign and migration",
      "WordPress development",
      "Webflow development",
      "React and Next.js development",
      "Responsive, mobile-first implementation",
      "Website performance optimisation",
      "Ongoing website maintenance",
    ],
    process: [
      { title: "Brief", body: "A short call and a written scope: pages, content, platform and launch date, agreed up front." },
      { title: "Design", body: "Homepage design first for your approval, then the remaining pages in the same style." },
      { title: "Build", body: "Developed on Shopify, WordPress, Webflow or React: responsive, fast and SEO-ready." },
      { title: "Launch", body: "Tested on every device, connected to your domain, analytics and forms, and handed over." },
    ],
    technologies: ["Shopify", "WordPress", "Webflow", "Framer", "React", "Next.js", "Tailwind CSS", "Vercel", "Cloudflare", "PageSpeed Insights"],
    value: [
      { title: "Live in days, not months", body: "A fixed scope and launch date, so you start selling sooner." },
      { title: "More enquiries from the same traffic", body: "Clearer offers and fewer steps to contact." },
      { title: "Lower acquisition costs", body: "Better landing pages improve ad quality scores and conversion rates." },
      { title: "A site your team can run", body: "Built on a platform that fits how you actually work." },
    ],
    seo: {
      title: "Website Design & Development: Shopify, WordPress, Webflow, React",
      description: "Shopify stores, business websites and landing pages built on Shopify, WordPress, Webflow and React. Fast, responsive, SEO-ready and connected to your CRM.",
    },
  },
  {
    slug: "digital-marketing",
    number: "02",
    title: "Digital Marketing",
    short: "Google Ads, Meta Ads, SEO and performance campaigns run against revenue, not vanity metrics.",
    headline: "Paid and organic acquisition, managed like an investment.",
    who: "Businesses actively looking to acquire more customers, including real estate, e-commerce and growing service companies, and established brands that want an outsourced growth department.",
    outcome: "Know your cost per lead and cost per customer by channel, with budget moved toward the campaigns that produce qualified pipeline.",
    timeline: {
      label: "Weekly / monthly",
      detail: "Tracking is in place before any budget is spent. Weekly adjustments, monthly reallocation and clear reporting on cost per qualified lead. Retainers start with an audit, tracking fixes, a channel plan and the first round of campaigns or builds.",
    },
    pricing: {
      route: "retainers",
      label: "Monthly growth retainer",
      detail: "Managed as part of a monthly growth retainer. Advertising budgets are paid directly to Google, Meta and other platforms from your own accounts; our fee covers strategy, management, optimisation and reporting. SEO implementation is also available as a fixed-scope project.",
      href: "/pricing#retainers",
    },
    proof: { kind: "none", note: "Not sure where spend is leaking? The free growth audit reviews advertising opportunities, search visibility and lead follow-up before you commit to a retainer." },
    faqs: [
      { q: "Is advertising spend included?", a: "No. Ad budgets are paid directly to the platforms from your own accounts. Our fee covers strategy, management, optimisation and reporting. This keeps spend transparent and the accounts yours." },
      { q: "Do you guarantee leads or revenue?", a: "No, and you should be cautious of anyone who does. Results depend on your market, offer and sales process. We commit to clear deliverables, honest reporting and continuous improvement." },
      { q: "Why do you show a price range instead of a fixed price?", a: "Scope depends on the number of channels, markets and integrations involved. The range shows where most engagements sit; we confirm an exact monthly fee in a written proposal after a discovery call." },
      { q: "How long is the commitment?", a: "We recommend an initial three-month term, as marketing systems need time to gather data. After that, retainers continue month to month." },
    ],
    cta: { label: "Discuss digital marketing", intent: "discovery-call" },
    problem: {
      title: "Most ad spend is spent before anyone knows if it worked.",
      body: "Campaigns launch without conversion tracking, audiences are too broad, and reporting stops at clicks and impressions. Budget leaks quietly, and nobody can say which channel actually produces customers.",
      points: [
        "Ads optimised for clicks instead of qualified enquiries",
        "SEO treated as a one-off task rather than a compounding channel",
        "No connection between campaign data and what happens in the CRM",
      ],
    },
    solution: {
      lead: "Marketing that answers to revenue.",
      body: "We plan, launch and manage campaigns across Google, Meta, SEO and organic social, with tracking in place before any budget is spent. Every campaign is tied to a measurable business outcome, and each month we cut what underperforms and scale what works.",
    },
    included: [
      "Google Ads: Search, Performance Max and YouTube",
      "Meta Ads: Facebook and Instagram",
      "PPC campaign management and bid strategy",
      "Technical, on-page and local SEO",
      "Search engine marketing strategy",
      "Retargeting and audience sequencing",
      "Social media marketing where it serves acquisition",
      "Creative testing frameworks and campaign optimisation",
      "Digital marketing strategy and channel planning",
    ],
    process: [
      { title: "Audit", body: "Account structure, tracking, search visibility and wasted spend reviewed line by line." },
      { title: "Plan", body: "Channel mix, audiences, offers and budget allocation agreed against your targets." },
      { title: "Launch", body: "Campaigns built with clean naming, conversion events and landing pages ready." },
      { title: "Optimise", body: "Weekly adjustments, monthly reallocation, and clear reporting on cost per qualified lead." },
    ],
    technologies: ["Google Ads", "Meta Ads Manager", "Google Search Console", "Google Merchant Center", "Semrush", "Ahrefs", "GA4", "Google Tag Manager"],
    value: [
      { title: "Clear unit economics", body: "Know your cost per lead and cost per customer by channel." },
      { title: "Less wasted spend", body: "Budget moves toward the campaigns that produce qualified pipeline." },
      { title: "Compounding visibility", body: "SEO work that keeps paying back after the invoice is paid." },
    ],
    seo: {
      title: "Digital Marketing: Google Ads, Meta Ads & SEO",
      description: "Performance marketing for international businesses: Google Ads, Meta Ads, PPC management, SEO and retargeting, tracked to qualified leads and revenue.",
    },
  },
  {
    slug: "lead-generation",
    number: "03",
    title: "Lead Generation",
    short: "Prospect research, capture funnels and qualification systems that keep your pipeline full.",
    headline: "A pipeline you can predict, instead of one you hope for.",
    who: "B2B and service businesses whose growth depends on referrals alone, with a sales team that needs a steadier flow of qualified opportunities.",
    outcome: "Every lead arrives tagged, scored and routed, so your team spends its time on conversations worth having.",
    timeline: {
      label: "Agreed in writing",
      detail: "We start by defining your ideal customer profile, qualification criteria and offer with your sales team, then source, qualify and convert. Timings and volumes are agreed in a written scope before work starts.",
    },
    pricing: {
      route: "retainer-or-custom",
      label: "Retainer or custom proposal",
      detail: "Lead generation is planned inside a monthly growth retainer, from lead generation strategy to lead nurturing systems, or as a custom proposal. We do not guarantee leads or revenue; we commit to clear deliverables, honest reporting and continuous improvement.",
      href: "/pricing#retainers",
    },
    proof: { kind: "none", note: "Start with the free growth audit: it reviews how leads arrive today, which sources work, response times and where volume could come from." },
    faqs: [
      { q: "Do you guarantee leads?", a: "No, and you should be cautious of anyone who does. Results depend on your market, offer and sales process. We commit to clear deliverables, honest reporting and continuous improvement." },
      { q: "What do you need from us?", a: "Your ideal customer profile, qualification criteria and offer, agreed with your sales team, so scoring and routing send the right leads to the right person fast." },
      { q: "Who owns the data and accounts?", a: "Your ad accounts, CRM and data stay in your name. If we part ways, everything stays with you." },
      { q: "How are leads handed over?", a: "Tagged, scored and routed, with booking flows and nurture sequences that move leads to a sales conversation instead of letting warm leads go cold." },
    ],
    cta: { label: "Discuss lead generation", intent: "discovery-call" },
    problem: {
      title: "Growth stalls when new business depends on referrals alone.",
      body: "Without a deliberate system, lead flow rises and falls with luck. Sales teams chase unqualified contacts, good leads wait days for a reply, and nobody knows where the best opportunities come from.",
      points: [
        "Inconsistent inbound enquiries month to month",
        "Sales time spent on leads that were never a fit",
        "Slow follow-up that lets warm leads go cold",
      ],
    },
    solution: {
      lead: "A steady pipeline, not a lucky month.",
      body: "We build inbound and outbound lead systems side by side: researched prospect lists, capture funnels, qualification rules and booking flows. Every lead arrives tagged, scored and routed, so your team spends its time on conversations worth having.",
    },
    included: [
      "B2B lead generation strategy",
      "Prospect research and list building",
      "Lead acquisition campaigns",
      "Lead capture funnels and lead magnets",
      "Lead qualification frameworks",
      "Appointment booking systems",
      "Lead nurturing sequences",
      "Lead tracking and source attribution",
      "Lead management systems",
    ],
    process: [
      { title: "Define", body: "Ideal customer profile, qualification criteria and offer agreed with your sales team." },
      { title: "Source", body: "Research target accounts and decision-makers, or build inbound capture funnels." },
      { title: "Qualify", body: "Scoring and routing rules so the right leads reach the right person fast." },
      { title: "Convert", body: "Booking flows and nurture sequences that move leads to a sales conversation." },
    ],
    technologies: ["LinkedIn Sales Navigator", "Apollo", "Clay", "Instantly", "Cal.com", "Calendly", "Typeform", "HubSpot"],
    value: [
      { title: "Steadier pipeline", body: "A repeatable source of qualified opportunities." },
      { title: "Faster response", body: "Leads routed and acknowledged in minutes, not days." },
      { title: "Better sales focus", body: "Time spent on prospects who match your criteria." },
    ],
    seo: {
      title: "Lead Generation: B2B Prospecting, Funnels & Booking Systems",
      description: "B2B lead generation, prospect research, lead capture funnels, qualification and appointment booking systems that build a predictable sales pipeline.",
    },
  },
  {
    slug: "ai-automation-for-business",
    number: "04",
    title: "AI Automation for Business",
    short: "Practical AI assistants and workflows that answer enquiries, qualify leads and remove repetitive admin.",
    badge: "New",
    headline: "Less manual work. Faster answers. More business done.",
    who: "Businesses where enquiries wait for replies and staff copy the same information between tools: slow replies, repetitive data entry and follow-up that depends on who remembers.",
    outcome: "Common enquiries answered promptly with human handover when a person is needed, repetitive admin handled automatically, and every enquiry qualified, recorded in your CRM and followed up on time.",
    examples: [
      { title: "WhatsApp and website enquiry assistant", body: "An AI assistant trained on your services and FAQs answers common enquiries promptly, qualifies the lead, records it in your CRM and hands over to a person when it matters." },
      { title: "Lead qualification and follow-up", body: "Every enquiry scored against your criteria, routed to the right person and followed up on time, so no lead is left waiting." },
      { title: "Booking and calendar hand-offs", body: "Qualified enquiries connected to your calendar and booking flow, with the details already in your CRM." },
      { title: "Admin and document automation", body: "Document, invoice and form processing with AI extraction, plus email drafting, summarisation and inbox triage." },
    ],
    timeline: {
      label: "Audit first",
      detail: "We map your current process first, define the workflow, data sources, approval points and safeguards, build and test with real business examples, then train your team and refine after go-live.",
    },
    pricing: {
      route: "audit-then-custom-quote",
      label: "Audit, then custom quote",
      detail: "Start with an AI automation audit and implementation roadmap. Builds are quoted as fixed-scope projects, such as custom workflow automation with Make, n8n or Zapier, documented and tested, or planned inside a growth retainer. Third-party software subscriptions are not included.",
      href: "/pricing#retainers",
    },
    proof: { kind: "none", note: "The free growth audit includes automation opportunities: repetitive tasks that could be automated to save time and prevent lost leads." },
    faqs: [
      { q: "Will it replace our team?", a: "No. Every system is handed over with clear controls and human handover where it matters, and your team is trained before go-live." },
      { q: "Does it work with our existing tools?", a: "Yes. Every system is connected to your existing tools, including CRM, calendar and business-tool integrations, and tested with real business examples." },
      { q: "What about WhatsApp?", a: "WhatsApp AI assistants are available where supported and compliant, connected to your CRM so every conversation is recorded and followed up." },
      { q: "Where do we start?", a: "With an audit of your enquiries, tools and repetitive tasks to find the highest-value automation opportunities, then a roadmap before anything is built." },
    ],
    cta: { label: "Book an AI automation audit", intent: "audit" },
    problem: {
      title: "Your team is spending hours on work software can handle.",
      body: "Enquiries wait for replies, staff copy the same information between tools, documents are checked by hand, and follow-up depends on who remembers. As the business grows, the manual work grows with it.",
      points: [
        "Slow replies to website, email and WhatsApp enquiries",
        "Repetitive data entry, reporting and document handling",
        "Leads and tasks slipping between people and tools",
      ],
    },
    solution: {
      lead: "AI built around how your business actually works.",
      body: "We map your current process first, then automate the steps with the clearest return: customer answers, lead qualification, document handling and internal admin. Every system is connected to your existing tools, tested with real examples, and handed over with clear controls and human handover where it matters.",
    },
    included: [
      "AI website chatbots trained on your services and FAQs",
      "WhatsApp AI assistants where supported and compliant",
      "AI lead qualification, scoring and instant follow-up",
      "Document, invoice and form processing with AI extraction",
      "Email drafting, summarisation and inbox triage",
      "Internal AI assistants for staff knowledge and SOPs",
      "Workflow automation with Make, n8n and Zapier",
      "CRM, calendar and business-tool integrations",
      "AI automation audit and implementation roadmap",
    ],
    process: [
      { title: "Audit", body: "We review your enquiries, tools and repetitive tasks to find the highest-value automation opportunities." },
      { title: "Design", body: "We define the workflow, data sources, approval points and safeguards before building." },
      { title: "Build", body: "We connect the AI to your website, CRM and tools, then test it with real business examples." },
      { title: "Train", body: "Your team is trained, prompts and workflows are documented, and the system is refined after go-live." },
    ],
    technologies: ["OpenAI API", "Make", "n8n", "Zapier", "HubSpot", "GoHighLevel", "Zoho CRM", "WhatsApp Business API"],
    value: [
      { title: "Faster customer replies", body: "Common enquiries answered promptly, with human handover when a person is needed." },
      { title: "Hours back each week", body: "Repetitive admin, data entry and document work handled automatically." },
      { title: "No lead left waiting", body: "Every enquiry qualified, recorded in your CRM and followed up on time." },
    ],
    seo: {
      title: "AI Automation for Business: Chatbots, Workflows & AI Assistants",
      description: "Practical AI automation for businesses: website and WhatsApp chatbots, lead qualification, document processing, workflow automation and AI assistants connected to your CRM.",
    },
  },
  {
    slug: "crm-automation",
    number: "05",
    title: "CRM & Marketing Automation",
    short: "HubSpot, GoHighLevel and Zoho set up properly, with workflows that follow up for you.",
    headline: "Every lead captured. Every follow-up on time.",
    who: "Businesses whose enquiries arrive by form, email, WhatsApp and phone and live in inboxes and spreadsheets, where follow-up depends on memory.",
    outcome: "Every enquiry lands in one place with an owner, repetitive admin is handled automatically, and pipeline stages and forecasts are accurate enough for real decisions.",
    examples: [
      { title: "Enquiry capture with an owner", body: "Forms, email and WhatsApp enquiries land in one CRM pipeline, classified and assigned, instead of sitting in inboxes and spreadsheets." },
      { title: "Automatic follow-up", body: "Confirmations, reminders and nurture emails sent on time, so warm leads do not go cold while your team is busy." },
      { title: "Missed-lead recovery", body: "Leads that stall get a task, a reminder or a nurture sequence, with hand-offs between tools handled automatically." },
      { title: "A pipeline you can trust", body: "Stages shaped around how you actually sell, so managers can see what is really happening and forecast from real data." },
    ],
    timeline: {
      label: "Map, build, train",
      detail: "Map how leads arrive and where they get stuck, design pipeline stages and automation logic, implement and test end to end, then train your team and adjust after go-live.",
    },
    pricing: {
      route: "project-or-retainer",
      label: "Fixed-scope setup or retainer",
      detail: "Available as a fixed-scope CRM implementation with HubSpot, GoHighLevel or Zoho, including migration, or as part of a monthly retainer from basic CRM setup to advanced CRM management. Third-party software subscriptions are not included.",
      href: "/pricing#retainers",
    },
    proof: { kind: "none", note: "The free growth audit reviews where leads are stored, how the pipeline is defined, response times and follow-up consistency." },
    faqs: [
      { q: "We already have a CRM. Can you fix it?", a: "Yes. CRM audit, clean-up and optimisation, with data migrated and integrations built and tested end to end." },
      { q: "Who owns the CRM and data?", a: "Your ad accounts, CRM and data stay in your name. If we part ways, everything stays with you." },
      { q: "Do you take one-off projects?", a: "Yes. Websites, landing pages, CRM implementations, automation builds, dashboards and audits are available as fixed-scope projects." },
      { q: "Will our team know how to use it?", a: "Your team is trained, workflows are documented, and adjustments are made after go-live." },
    ],
    cta: { label: "Discuss your CRM", intent: "project" },
    problem: {
      title: "Leads fall through the gaps between tools and people.",
      body: "Enquiries arrive by form, email, WhatsApp and phone, and live in inboxes and spreadsheets. Follow-up depends on memory. Pipelines are out of date, and managers can't see what's really happening.",
      points: [
        "Leads stored across inboxes, spreadsheets and chat apps",
        "Manual follow-up that is slow and inconsistent",
        "Pipeline reports nobody trusts",
      ],
    },
    solution: {
      lead: "Less admin. Faster follow-up.",
      body: "We set up or clean up your CRM, shape the pipeline around how you actually sell, and automate the repetitive work: confirmations, reminders, nurture emails, task creation and hand-offs between tools.",
    },
    included: [
      "HubSpot implementation",
      "GoHighLevel implementation",
      "Zoho CRM setup",
      "CRM audit, clean-up and optimisation",
      "Sales pipeline design and management",
      "Email automation and nurture sequences",
      "WhatsApp automation where supported and compliant",
      "Make, n8n and Zapier integrations",
      "Business workflow and AI-assisted automation",
    ],
    process: [
      { title: "Map", body: "Document how leads arrive, who handles them and where they get stuck." },
      { title: "Design", body: "Pipeline stages, properties, lead classification and automation logic." },
      { title: "Implement", body: "CRM configured, data migrated, integrations built and tested end to end." },
      { title: "Train", body: "Your team trained, workflows documented, and adjustments made after go-live." },
    ],
    technologies: ["HubSpot", "GoHighLevel", "Zoho CRM", "Make", "n8n", "Zapier", "WhatsApp Business API", "OpenAI API"],
    value: [
      { title: "No lost leads", body: "Every enquiry lands in one place with an owner." },
      { title: "Hours back each week", body: "Repetitive admin handled automatically." },
      { title: "A pipeline you can trust", body: "Accurate stages and forecasts for real decisions." },
    ],
    seo: {
      title: "CRM & Marketing Automation: HubSpot, GoHighLevel, Zoho, n8n",
      description: "CRM implementation and marketing automation with HubSpot, GoHighLevel, Zoho, Make, n8n and Zapier. Pipelines, email and WhatsApp automation, workflow automation.",
    },
  },
  {
    slug: "analytics-growth",
    number: "06",
    title: "Analytics & Growth Optimisation",
    short: "GA4, Tag Manager, dashboards and CRO, so every decision is backed by data you trust.",
    headline: "Measure what matters. Improve it every month.",
    who: "Businesses where analytics is installed but not configured, ad platforms disagree with the CRM, and reports describe activity instead of outcomes.",
    outcome: "One version of the truth: dashboards that connect spend, leads, pipeline and revenue, and a steady programme of tested conversion gains.",
    timeline: {
      label: "Measure, then improve monthly",
      detail: "Tracking audit and measurement plan first, then GA4, Tag Manager and platform conversions implemented and verified, dashboards built, and prioritised experiments run month after month: tested, not guessed.",
    },
    pricing: {
      route: "project-or-retainer",
      label: "Fixed-scope setup or retainer",
      detail: "Analytics dashboards with GA4, GTM and Looker Studio reporting are available as a fixed-scope project. Ongoing reporting, attribution and conversion optimisation are planned inside monthly growth retainers.",
      href: "/pricing#retainers",
    },
    proof: { kind: "none", note: "The free growth audit reviews website experience, search visibility and advertising opportunities, so you can see what is measurable today and what is missing." },
    faqs: [
      { q: "What will we be able to see?", a: "Dashboards that connect spend, leads, pipeline and revenue, so marketing and sales data finally agree and questions are answered in seconds." },
      { q: "Do you guarantee results?", a: "No, and you should be cautious of anyone who does. We commit to clear deliverables, honest reporting and continuous improvement, with experiments tested rather than guessed." },
      { q: "What is set up first?", a: "A tracking audit and a measurement plan covering every meaningful action, then GA4, GTM and platform conversions implemented and verified." },
      { q: "Do you take one-off projects?", a: "Yes. Websites, landing pages, CRM implementations, automation builds, dashboards and audits are available as fixed-scope projects." },
    ],
    cta: { label: "Discuss analytics and growth", intent: "discovery-call" },
    problem: {
      title: "You can't improve what you can't see.",
      body: "Analytics is often installed but not configured. Conversions are double-counted or missing, ad platforms disagree with the CRM, and reports take hours to build and still don't answer the important questions.",
      points: [
        "GA4 installed but key events not tracked",
        "Ad platforms, analytics and CRM telling different stories",
        "Reports that describe activity instead of outcomes",
      ],
    },
    solution: {
      lead: "Decisions backed by data you trust.",
      body: "We set up measurement properly, with GA4, Tag Manager, conversion tracking and attribution, then build dashboards that show what drives revenue. From there we run structured conversion experiments that improve results month after month.",
    },
    included: [
      "Google Analytics 4 configuration",
      "Google Tag Manager implementation",
      "Conversion tracking across ads, site and CRM",
      "Looker Studio dashboards",
      "Marketing performance reporting",
      "Campaign analysis and attribution",
      "Conversion rate optimisation (CRO)",
      "Growth strategy and experimentation",
      "Marketing performance optimisation",
    ],
    process: [
      { title: "Measure", body: "Tracking audit and a measurement plan covering every meaningful action." },
      { title: "Instrument", body: "GA4, GTM and platform conversions implemented and verified." },
      { title: "Report", body: "Dashboards that connect spend, leads, pipeline and revenue." },
      { title: "Improve", body: "Prioritised experiments on pages, offers and funnels: tested, not guessed." },
    ],
    technologies: ["Google Analytics 4", "Google Tag Manager", "Looker Studio", "Google Search Console", "Microsoft Clarity", "Hotjar", "BigQuery", "Meta Conversions API"],
    value: [
      { title: "One version of the truth", body: "Marketing and sales data that finally agree." },
      { title: "Faster decisions", body: "Dashboards that answer questions in seconds." },
      { title: "Continuous improvement", body: "A steady programme of tested conversion gains." },
    ],
    seo: {
      title: "Analytics & Growth Optimisation: GA4, GTM, Looker Studio, CRO",
      description: "GA4 and Google Tag Manager setup, conversion tracking, attribution, Looker Studio dashboards and conversion rate optimisation for growing businesses.",
    },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const capabilityCount = services.reduce((n, s) => n + s.included.length, 0);
