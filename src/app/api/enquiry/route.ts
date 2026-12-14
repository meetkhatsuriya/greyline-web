import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { enquirySchema } from "@/lib/enquiry-schema";
import { buildLead, deliverLead } from "@/lib/server/lead";
import { rateLimit } from "@/lib/server/rate-limit";

export const runtime = "nodejs";

const MIN_FILL_MS = 2500;

export async function POST(req: NextRequest) {
  // Same-origin check (blocks simple cross-site form posting)
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > 20_000) return NextResponse.json({ ok: false, error: "Request too large" }, { status: 413 });

  const ip = req.headers.get("cf-connecting-ip") || (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  const limited = rateLimit(`enquiry:${ip}`);
  if (!limited.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please try again shortly or email us directly." },
      { status: 429, headers: { "Retry-After": String(limited.retryAfter) } },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Spam traps: honeypot filled, or form submitted impossibly fast. Respond as success, deliver nothing.
  const raw = body as { companyFax?: string; startedAt?: number };
  if (raw?.companyFax || (typeof raw?.startedAt === "number" && Date.now() - raw.startedAt < MIN_FILL_MS)) {
    return NextResponse.json({ ok: true });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields.", fieldErrors: z.flattenError(parsed.error).fieldErrors },
      { status: 422 },
    );
  }

  const lead = buildLead(parsed.data, { ip, userAgent: req.headers.get("user-agent") ?? undefined });
  const result = await deliverLead(lead);

  if (!result.configured) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[enquiry] No delivery channel configured - lead logged locally:\n", JSON.stringify(lead, null, 2));
      return NextResponse.json({ ok: true, id: lead.id, dev: true });
    }
    console.error("[enquiry] No delivery channel configured in production.");
    return NextResponse.json(
      { ok: false, error: "Our form isn't accepting submissions right now. Please email us directly." },
      { status: 503 },
    );
  }

  if (result.delivered === 0) {
    return NextResponse.json(
      { ok: false, error: "We couldn't send your enquiry just now. Please try again or email us directly." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, id: lead.id });
}

export function GET() {
  return NextResponse.json({ ok: false, error: "Method not allowed" }, { status: 405, headers: { Allow: "POST" } });
}
