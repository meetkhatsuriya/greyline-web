export type Service = {
  slug: string;
  number: string;
  title: string;
  short: string;
  headline: string;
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
    headline: "Less manual work. Faster answers. More business done.",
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
