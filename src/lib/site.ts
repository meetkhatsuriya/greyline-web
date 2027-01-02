/**
 * Central site configuration.
 * Everything that differs between environments (contact details, IDs, URLs)
 * comes from environment variables, so nothing is hard-coded or invented.
 */

const clean = (v?: string) => (v && v.trim().length > 0 ? v.trim() : undefined);

export const site = {
  name: "Greyline Web",
  legalName: clean(process.env.NEXT_PUBLIC_LEGAL_NAME) ?? "Greyline Web",
  tagline: "Design. Build. Launch.",
  description:
    "Greyline Web designs and builds fast, conversion-focused websites and Shopify stores, live in days, not months, then grows them with digital marketing, lead generation, CRM and AI automation and analytics.",
  url: (clean(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://greyline-web.meetkhatsuriya-co.workers.dev").replace(/\/$/, ""),
  base: "Dubai, United Arab Emirates",
  timezone: "Asia/Dubai",
  markets: ["United States", "United Kingdom", "United Arab Emirates", "Europe", "Australia"],
  contact: {
    email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    /** Digits only, international format without +, e.g. 9715XXXXXXXX */
    whatsapp: clean(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER)?.replace(/\D/g, ""),
    /** Cal.com / Calendly link. If absent, "Book a call" routes to the enquiry form. */
    bookingUrl: clean(process.env.NEXT_PUBLIC_BOOKING_URL),
  },
  social: {
    linkedin: clean(process.env.NEXT_PUBLIC_LINKEDIN_URL),
    instagram: clean(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    x: clean(process.env.NEXT_PUBLIC_X_URL),
    youtube: clean(process.env.NEXT_PUBLIC_YOUTUBE_URL),
  },
  analytics: {
    gtmId: clean(process.env.NEXT_PUBLIC_GTM_ID),
    ga4Id: clean(process.env.NEXT_PUBLIC_GA4_ID),
  },
} as const;

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Notion Templates", href: "/templates" },
  { label: "About Greyline", href: "/about" },
] as const;

export const bookingHref = site.contact.bookingUrl ?? "/contact?intent=discovery-call#enquiry";
export const startWebsiteHref = `/contact?intent=project&service=${encodeURIComponent("Website Design & Development")}#enquiry`;
export const bookingIsExternal = Boolean(site.contact.bookingUrl);

export const whatsappHref = site.contact.whatsapp
  ? `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
      "Hi Greyline Web, I'd like to talk about growing our business.",
    )}`
  : undefined;
