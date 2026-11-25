import { NextResponse } from "next/server";

/**
 * Lead capture endpoint used by the booking form, the Instant Estimate quiz
 * and the exit-intent offer.
 *
 * Out of the box it validates and logs the lead. To go live, forward `lead`
 * to the client's CRM, dispatch software or inbox where marked below.
 */
export async function POST(req: Request) {
  let lead: Record<string, unknown>;
  try {
    lead = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const phone = String(lead.phone ?? "").replace(/\D/g, "");
  const email = String(lead.email ?? "");
  if (phone.length < 10 && !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "A phone number or email is required." }, { status: 422 });
  }
  // Honeypot: bots fill hidden fields, people don't.
  if (lead.company_website) return NextResponse.json({ ok: true });

  // TODO(client): send to ServiceTitan / Housecall Pro / HubSpot / email here.
  // e.g. await fetch(process.env.LEAD_WEBHOOK_URL!, { method: "POST", body: JSON.stringify(lead) })
  if (process.env.LEAD_WEBHOOK_URL) {
    try {
      await fetch(process.env.LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, receivedAt: new Date().toISOString() }),
      });
    } catch (err) {
      console.error("[lead] webhook failed", err);
    }
  } else {
    console.info("[lead]", lead.source ?? "unknown", { ...lead, phone: phone ? `***${phone.slice(-4)}` : undefined, email: email ? "***" : undefined });
  }

  return NextResponse.json({ ok: true });
}
