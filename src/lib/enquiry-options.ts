export const intents = ["contact", "audit", "discovery-call", "project"] as const;
export type Intent = (typeof intents)[number];

export const serviceOptions = [
  "Digital Marketing",
  "Website Design & Development",
  "Lead Generation",
  "AI Automation for Business",
  "CRM & Marketing Automation",
  "Analytics & Growth Optimisation",
  "Not sure yet",
] as const;

export const industryOptions = [
  "Real estate",
  "E-commerce",
  "Professional services",
  "Consulting",
  "B2B / SaaS",
  "Local or service business",
  "Startup",
  "Other",
] as const;

export const challengeOptions = [
  "Not enough leads",
  "Leads are low quality",
  "Website doesn't convert",
  "Leads aren't followed up fast enough",
  "Can't measure what's working",
  "Too much manual work",
  "Something else",
] as const;

export const budgetOptions = [
  "Under $1,000 / month",
  "$1,000 – $2,500 / month",
  "$2,500 – $5,000 / month",
  "$5,000+ / month",
  "Project only (one-off)",
  "Not sure yet",
] as const;

export const countryOptions = [
  "United States",
  "United Kingdom",
  "United Arab Emirates",
  "Saudi Arabia",
  "Qatar",
  "Germany",
  "France",
  "Netherlands",
  "Ireland",
  "Spain",
  "Italy",
  "Australia",
  "Canada",
  "India",
  "Singapore",
  "Other",
] as const;
