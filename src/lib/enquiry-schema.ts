import { z } from "zod";
import { budgetOptions, challengeOptions, countryOptions, industryOptions, intents, serviceOptions } from "./enquiry-options";

const optionalEnum = <T extends readonly [string, ...string[]]>(values: T) =>
  z.union([z.enum(values), z.literal("")]).optional().transform((v) => (v ? v : undefined));

const optionalUrl = z
  .string()
  .trim()
  .max(300)
  .optional()
  .transform((v) => (v ? (/^https?:\/\//i.test(v) ? v : `https://${v}`) : undefined))
  .refine((v) => !v || /^https?:\/\/[^\s.]+\.[^\s]{2,}$/i.test(v), "Enter a valid website address");

export const enquirySchema = z
  .object({
    intent: z.enum(intents).default("contact"),
    fullName: z.string().trim().min(2, "Please enter your name").max(120),
    email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address")).pipe(z.string().max(200)),
    company: z.string().trim().min(1, "Please enter your company name").max(160),
    website: optionalUrl,
    country: optionalEnum(countryOptions as unknown as [string, ...string[]]),
    industry: optionalEnum(industryOptions as unknown as [string, ...string[]]),
    services: z.array(z.enum(serviceOptions)).max(serviceOptions.length).default([]),
    challenge: optionalEnum(challengeOptions as unknown as [string, ...string[]]),
    budget: optionalEnum(budgetOptions as unknown as [string, ...string[]]),
    details: z.string().trim().max(4000).optional().transform((v) => v || undefined),
    consent: z.literal(true, { error: "Please confirm we can contact you" }),
    // anti-spam
    companyFax: z.string().max(0).optional(), // honeypot - must stay empty
    startedAt: z.number().int().optional(),
    // attribution
    attribution: z
      .object({
        utm_source: z.string().max(200).optional(),
        utm_medium: z.string().max(200).optional(),
        utm_campaign: z.string().max(200).optional(),
        utm_term: z.string().max(200).optional(),
        utm_content: z.string().max(200).optional(),
        gclid: z.string().max(300).optional(),
        fbclid: z.string().max(300).optional(),
        referrer: z.string().max(500).optional(),
        landingPage: z.string().max(500).optional(),
      })
      .partial()
      .optional(),
    pagePath: z.string().max(300).optional(),
  })
  .superRefine((d, ctx) => {
    if (d.intent === "audit" && !d.website) {
      ctx.addIssue({ code: "custom", path: ["website"], message: "We need your website to prepare the audit" });
    }
  });

export type Enquiry = z.infer<typeof enquirySchema>;
