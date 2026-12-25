import { NextResponse } from "next/server";
import { leadSchema, type Lead } from "@/lib/lead-schema";
import { createRateLimiter } from "@/lib/rate-limit";
import { siteConfig } from "@/siteConfig";

/**
 * Lead capture endpoint used by the booking form, the Instant Estimate quiz
 * and the exit-intent offer.
 *
 * Success is only reported once LEAD_WEBHOOK_URL has accepted the lead. While
 * `siteConfig.demo` is on, valid leads are checked and discarded instead.
 * Logs carry a lead id and never what the visitor typed.
 */

const MAX_BODY_BYTES = 10_000;
const WEBHOOK_TIMEOUT_MS = 8_000;
const limiter = createRateLimiter({ limit: 10, windowMs: 10 * 60 * 1000 });

const fail = (status: number, error: string, headers?: HeadersInit) => NextResponse.json({ ok: false, error }, { status, headers });

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

function isSameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return req.headers.get("sec-fetch-site") !== "cross-site";
  return URL.canParse(origin) && new URL(origin).host === req.headers.get("host");
}

function clientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
}

/** Reads the body, giving up as soon as it passes the limit. Null means too large. */
async function readBody(req: Request): Promise<string | null> {
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return null;
  if (!req.body) return "";
  const reader = req.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let body = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return body + decoder.decode();
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    body += decoder.decode(value, { stream: true });
  }
}

function parseJson(body: string): unknown {
  try {
    return JSON.parse(body);
  } catch {
    return undefined;
  }
}

async function deliver(lead: Lead, leadId: string): Promise<boolean> {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) {
    console.error("[lead] LEAD_WEBHOOK_URL is not set, lead not delivered", { leadId });
    return false;
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": leadId },
      body: JSON.stringify({ ...lead, leadId, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
    });
    if (!res.ok) console.error("[lead] webhook refused the lead", { leadId, status: res.status });
    return res.ok;
  } catch (err) {
    console.error("[lead] webhook unreachable", { leadId, reason: err instanceof Error ? err.name : "unknown" });
    return false;
  }
}

export async function POST(req: Request) {
  if (!isSameOrigin(req)) return fail(403, "Request not allowed.");
  if (!req.headers.get("content-type")?.startsWith("application/json")) return fail(415, "Send JSON.");

  const retryAfter = limiter.hit(clientIp(req));
  if (retryAfter > 0) return fail(429, "Too many requests. Please call us instead.", { "Retry-After": String(retryAfter) });

  const body = await readBody(req);
  if (body === null) return fail(413, "Request too large.");

  const input = parseJson(body);
  if (!isRecord(input)) return fail(400, "Invalid request.");

  // Honeypot: bots fill hidden fields, people don't. Answer as if it worked.
  if (input.company_website) return NextResponse.json({ ok: true });

  const parsed = leadSchema.safeParse(input);
  if (!parsed.success) return fail(422, "Please check your details and try again.");

  if (siteConfig.demo) return NextResponse.json({ ok: true });

  const leadId = crypto.randomUUID();
  if (!(await deliver(parsed.data, leadId))) return fail(502, "We couldn't send your request.");
  console.info("[lead] delivered", { leadId, source: parsed.data.source });
  return NextResponse.json({ ok: true });
}
