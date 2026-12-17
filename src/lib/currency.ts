/**
 * Local-currency pricing.
 *
 * All prices are set in USD. Visitors see them in their own currency,
 * converted at the rates below and rounded to a clean number.
 * To charge a different local price (for example a special India price),
 * add it to PRICE_OVERRIDES and that exact figure is shown instead.
 *
 * ⚠ Update RATES now and then. They were set in December 2026.
 */

export const CURRENCIES = ["USD", "AED", "INR", "GBP", "EUR", "AUD", "SAR", "QAR"] as const;
export type Cur = (typeof CURRENCIES)[number];

export const RATES: Record<Cur, number> = {
  USD: 1,
  AED: 3.6725, // pegged
  SAR: 3.75, // pegged
  QAR: 3.64, // pegged
  INR: 96,
  GBP: 0.735,
  EUR: 0.92,
  AUD: 1.51,
};
export const RATES_UPDATED = "December 2026";

/** Round converted prices to a clean step in each currency. */
const STEP: Record<Cur, number> = { USD: 50, AED: 100, SAR: 100, QAR: 100, INR: 1000, GBP: 50, EUR: 50, AUD: 50 };

const LOCALE: Record<Cur, string> = {
  USD: "en-US",
  AED: "en-AE",
  INR: "en-IN",
  GBP: "en-GB",
  EUR: "en-IE",
  AUD: "en-AU",
  SAR: "en-SA",
  QAR: "en-QA",
};

export const CURRENCY_NAME: Record<Cur, string> = {
  USD: "US dollar",
  AED: "UAE dirham",
  INR: "Indian rupee",
  GBP: "British pound",
  EUR: "Euro",
  AUD: "Australian dollar",
  SAR: "Saudi riyal",
  QAR: "Qatari riyal",
};

/** Exact local prices that replace the converted figure, keyed by price id. */
export const PRICE_OVERRIDES: Record<string, Partial<Record<Cur, number>>> = {
  "landing-page": { AED: 1650 },
  "business-website": { AED: 3500 },
};

const EUROZONE = ["AT", "BE", "HR", "CY", "EE", "FI", "FR", "DE", "GR", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PT", "SK", "SI", "ES", "MC"];

export function currencyForCountry(country?: string | null): Cur {
  const c = (country ?? "").toUpperCase();
  if (c === "IN") return "INR";
  if (c === "AE") return "AED";
  if (c === "GB") return "GBP";
  if (c === "AU") return "AUD";
  if (c === "SA") return "SAR";
  if (c === "QA") return "QAR";
  if (EUROZONE.includes(c)) return "EUR";
  return "USD";
}

const TZ_COUNTRY: Record<string, string> = {
  "Asia/Kolkata": "IN",
  "Asia/Calcutta": "IN",
  "Asia/Dubai": "AE",
  "Asia/Riyadh": "SA",
  "Asia/Qatar": "QA",
  "Europe/London": "GB",
  "Europe/Belfast": "GB",
  "Europe/Dublin": "IE",
  "Europe/Paris": "FR",
  "Europe/Berlin": "DE",
  "Europe/Madrid": "ES",
  "Europe/Rome": "IT",
  "Europe/Amsterdam": "NL",
  "Europe/Brussels": "BE",
  "Europe/Vienna": "AT",
  "Europe/Lisbon": "PT",
  "Europe/Helsinki": "FI",
  "Europe/Athens": "GR",
  "Europe/Luxembourg": "LU",
  "Europe/Malta": "MT",
  "Europe/Vilnius": "LT",
  "Europe/Riga": "LV",
  "Europe/Tallinn": "EE",
  "Europe/Bratislava": "SK",
  "Europe/Ljubljana": "SI",
  "Europe/Zagreb": "HR",
  "Europe/Monaco": "MC",
};

/** Best guess of the visitor's country without any network call. */
export function guessCountry(): string | undefined {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && TZ_COUNTRY[tz]) return TZ_COUNTRY[tz];
    if (tz?.startsWith("Australia/")) return "AU";
    if (tz?.startsWith("America/")) {
      const region = (navigator.language.split("-")[1] ?? "").toUpperCase();
      return region || "US";
    }
    return (navigator.language.split("-")[1] ?? "").toUpperCase() || undefined;
  } catch {
    return undefined;
  }
}

export function convert(usd: number, cur: Cur, id?: string): number {
  const exact = id ? PRICE_OVERRIDES[id]?.[cur] : undefined;
  if (exact !== undefined) return exact;
  if (cur === "USD") return usd;
  const step = STEP[cur];
  return Math.round((usd * RATES[cur]) / step) * step;
}

export function formatMoney(amount: number, cur: Cur): string {
  return new Intl.NumberFormat(LOCALE[cur], { style: "currency", currency: cur, maximumFractionDigits: 0 }).format(amount);
}

/** Data the preview script needs to do the same conversion without React. */
export const currencyData = { rates: RATES, step: STEP, locale: LOCALE, overrides: PRICE_OVERRIDES, tz: TZ_COUNTRY, eurozone: EUROZONE };
