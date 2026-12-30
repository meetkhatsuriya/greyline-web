import { services } from "@/content/services";

export const intents = ["contact", "audit", "discovery-call", "project"] as const;
export type Intent = (typeof intents)[number];

/** Derived from the service catalogue so order and titles can never drift. */
export const serviceOptions = [...services.map((s) => s.title), "Notion Templates", "Not sure yet"] as const;

/** Contact-form deep link with intent and service pre-selected. */
export function enquiryHref(intent: Intent, serviceTitle?: string) {
  const q = new URLSearchParams({ intent });
  if (serviceTitle) q.set("service", serviceTitle);
  return `/contact?${q.toString()}#enquiry`;
}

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
