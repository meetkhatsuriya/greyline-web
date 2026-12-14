import "server-only";
import { createHmac, randomUUID } from "crypto";
import type { Enquiry } from "@/lib/enquiry-schema";

const env = (k: string) => {
  const v = process.env[k];
  return v && v.trim() ? v.trim() : undefined;
};

const FREE_MAIL = /@(gmail|googlemail|yahoo|hotmail|outlook|live|icloud|me|aol|proton|protonmail|gmx|yandex|mail)\./i;

/** Simple, transparent lead classification used to route follow-up in the CRM. */
export function classify(e: Enquiry) {
  let score = 0;
  const reasons: string[] = [];
  if (!FREE_MAIL.test(e.email)) { score += 15; reasons.push("business email"); }
  if (e.website) { score += 10; reasons.push("has website"); }
  if (e.budget?.startsWith("$5,000")) { score += 40; reasons.push("budget 5k+"); }
  else if (e.budget?.startsWith("$2,500")) { score += 30; reasons.push("budget 2.5–5k"); }
  else if (e.budget?.startsWith("$1,000")) { score += 20; reasons.push("budget 1–2.5k"); }
  else if (e.budget === "Project only (one-off)") { score += 15; reasons.push("project"); }
  if (e.services.length >= 2) { score += 10; reasons.push("multi-service"); }
  if (e.intent === "audit" || e.intent === "discovery-call") { score += 10; reasons.push(`intent: ${e.intent}`); }
  if (e.details && e.details.length > 80) { score += 5; reasons.push("detailed brief"); }
  const tier = score >= 60 ? "A" : score >= 35 ? "B" : "C";
  return { score, tier, reasons };
}

export type LeadRecord = ReturnType<typeof buildLead>;

export function buildLead(e: Enquiry, meta: { ip?: string; userAgent?: string }) {
  const { companyFax: _hp, startedAt: _t, consent, ...data } = e;
  void _hp; void _t;
  return {
    id: randomUUID(),
    receivedAt: new Date().toISOString(),
    source: "website",
    ...data,
    consent: { given: consent, at: new Date().toISOString() },
    classification: classify(e),
    meta: { userAgent: meta.userAgent?.slice(0, 300) },
  };
}

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const intentLabel: Record<string, string> = {
  contact: "General enquiry",
  audit: "Free growth audit request",
  "discovery-call": "Discovery call request",
  project: "Project enquiry",
};

async function sendResend(payload: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env("RESEND_API_KEY")}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text().catch(() => "")}`);
}

async function notifyByEmail(lead: LeadRecord) {
  const rows: [string, unknown][] = [
    ["Type", intentLabel[lead.intent]],
    ["Lead tier", `${lead.classification.tier} (score ${lead.classification.score})`],
    ["Name", lead.fullName],
    ["Email", lead.email],
    ["Company", lead.company],
    ["Website", lead.website],
    ["Country", lead.country],
    ["Industry", lead.industry],
    ["Services", lead.services.join(", ")],
    ["Main challenge", lead.challenge],
    ["Monthly budget", lead.budget],
    ["Details", lead.details],
    ["Page", lead.pagePath],
    ["Source", [lead.attribution?.utm_source, lead.attribution?.utm_medium, lead.attribution?.utm_campaign].filter(Boolean).join(" / ") || lead.attribution?.referrer || "direct"],
  ];
  const html = `<div style="font-family:system-ui,sans-serif;font-size:14px;color:#0a0a0a">
    <h2 style="font-family:Georgia,serif;font-weight:700">${esc(intentLabel[lead.intent])}: ${esc(lead.company)}</h2>
    <table cellpadding="6" style="border-collapse:collapse">${rows
      .filter(([, v]) => v)
      .map(([k, v]) => `<tr><td style="color:#5e5a54;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
      .join("")}</table>
    <p style="color:#8a857c;font-size:12px">Lead ID ${esc(lead.id)} · ${esc(lead.receivedAt)}</p></div>`;

  await sendResend({
    from: env("LEAD_FROM_EMAIL"),
    to: env("LEAD_NOTIFY_EMAIL")!.split(",").map((s) => s.trim()),
    reply_to: lead.email,
    subject: `[${lead.classification.tier}] ${intentLabel[lead.intent]}: ${lead.company}`,
    html,
  });

  if (env("SEND_CONFIRMATION_EMAIL") === "true") {
    const first = lead.fullName.split(" ")[0];
    await sendResend({
      from: env("LEAD_FROM_EMAIL"),
      to: [lead.email],
      subject: "We've received your enquiry | Greyline Web",
      html: `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.6;color:#0a0a0a">
        <p>Hi ${esc(first)},</p>
        <p>Thanks for getting in touch with Greyline Web. We've received your ${esc(intentLabel[lead.intent].toLowerCase())} and will reply within one business day (Dubai time, GMT+4).</p>
        <p>If anything is urgent, simply reply to this email.</p>
        <p>Greyline Web</p></div>`,
    });
  }
}

async function sendWebhook(lead: LeadRecord) {
  const body = JSON.stringify(lead);
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const secret = env("LEAD_WEBHOOK_SECRET");
  if (secret) headers["X-Greyline-Signature"] = createHmac("sha256", secret).update(body).digest("hex");
  const res = await fetch(env("LEAD_WEBHOOK_URL")!, { method: "POST", headers, body, signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`Webhook ${res.status}`);
}

export function deliveryChannels() {
  return {
    email: Boolean(env("RESEND_API_KEY") && env("LEAD_FROM_EMAIL") && env("LEAD_NOTIFY_EMAIL")),
    webhook: Boolean(env("LEAD_WEBHOOK_URL")),
  };
}

/** Deliver to every configured channel. Succeeds if at least one channel accepted the lead. */
export async function deliverLead(lead: LeadRecord) {
  const ch = deliveryChannels();
  const jobs: Promise<void>[] = [];
  if (ch.email) jobs.push(notifyByEmail(lead));
  if (ch.webhook) jobs.push(sendWebhook(lead));
  if (jobs.length === 0) return { configured: false as const, delivered: 0, failed: 0 };
  const results = await Promise.allSettled(jobs);
  const failed = results.filter((r) => r.status === "rejected");
  failed.forEach((f) => console.error("[enquiry] delivery failed:", (f as PromiseRejectedResult).reason));
  return { configured: true as const, delivered: results.length - failed.length, failed: failed.length };
}
