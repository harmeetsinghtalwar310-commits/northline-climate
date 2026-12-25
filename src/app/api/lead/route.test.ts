import { beforeEach, describe, expect, it, vi } from "vitest";
import { siteConfig } from "@/siteConfig";

const WEBHOOK = "https://hooks.example.com/lead";

const booking = {
  source: "booking-form",
  service: "cooling-repair",
  urgency: "soon",
  homeType: "Single-family home",
  systemAge: "",
  zip: "80211",
  notes: "",
  day: "2026-12-28",
  window: "10am to 12pm",
  name: "Test Person",
  phone: "(303) 555-0100",
  email: "",
  address: "1 Test St",
  company_website: "",
  page: "/book",
};
const estimate = { source: "instant-estimate", name: "", phone: "3035550100", issue: "Tune-up", homeSize: "Under 1,500 sq ft", systemAge: "Under 5 years", estimate: "$90 to $130" };
const offer = { source: "exit-offer", phone: "3035550100", offer: siteConfig.offer.code, marketingConsent: false };

const webhook = vi.fn<typeof fetch>();
let POST: (req: Request) => Promise<Response>;

const send = (body: unknown, headers: Record<string, string> = {}) =>
  POST(
    new Request("https://site.example/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json", host: "site.example", ...headers },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );

beforeEach(async () => {
  // A fresh module gives each test its own rate limiter.
  vi.resetModules();
  const { siteConfig: config } = await import("@/siteConfig");
  Object.assign(config, { demo: false });
  ({ POST } = await import("./route"));
  webhook.mockReset().mockResolvedValue(new Response(null, { status: 200 }));
  vi.stubGlobal("fetch", webhook);
  vi.stubEnv("LEAD_WEBHOOK_URL", WEBHOOK);
  for (const level of ["info", "error"] as const) vi.spyOn(console, level).mockImplementation(() => {});
});

describe("delivery", () => {
  it.each([
    ["booking", booking],
    ["estimate", estimate],
    ["offer", offer],
  ])("forwards a valid %s lead", async (_name, lead) => {
    expect((await send(lead)).status).toBe(200);
    const [url, init] = webhook.mock.calls[0];
    expect(url).toBe(WEBHOOK);
    expect(JSON.parse(String(init?.body))).toMatchObject({ source: lead.source, phone: "3035550100", leadId: expect.any(String) });
  });

  it("accepts an emergency booking without a time", async () => {
    expect((await send({ ...booking, urgency: "emergency", day: "", window: "" })).status).toBe(200);
  });

  it("reports failure when no destination is set", async () => {
    vi.stubEnv("LEAD_WEBHOOK_URL", "");
    expect((await send(booking)).status).toBe(502);
  });

  it("reports failure when the destination refuses the lead", async () => {
    webhook.mockResolvedValue(new Response(null, { status: 500 }));
    expect((await send(booking)).status).toBe(502);
  });

  it("reports failure when the destination is down", async () => {
    webhook.mockRejectedValue(new TypeError("fetch failed"));
    expect((await send(booking)).status).toBe(502);
  });

  it("discards valid leads in demo mode", async () => {
    const { siteConfig: config } = await import("@/siteConfig");
    Object.assign(config, { demo: true });
    expect((await send(booking)).status).toBe(200);
    expect(webhook).not.toHaveBeenCalled();
  });

  it("never logs what the visitor typed", async () => {
    await send(booking);
    webhook.mockRejectedValue(new TypeError("fetch failed"));
    await send(booking);
    const logged = JSON.stringify([...vi.mocked(console.info).mock.calls, ...vi.mocked(console.error).mock.calls]);
    for (const secret of ["Test Person", "1 Test St", "555", "0100"]) expect(logged).not.toContain(secret);
  });
});

describe("bad input", () => {
  it.each([
    ["an empty object", {}],
    ["an unknown form", { ...booking, source: "other" }],
    ["a service that is not offered", { ...booking, service: "<script>alert(1)</script>" }],
    ["an object where text belongs", { ...booking, name: { a: 1 } }],
    ["a phone number that is too long", { ...booking, phone: "303555010012345678901234567" }],
    ["a bad ZIP code", { ...booking, zip: "8021" }],
    ["a bad email", { ...booking, email: "nope" }],
    ["a missing time", { ...booking, day: "", window: "" }],
    ["a very long name", { ...booking, name: "A".repeat(101) }],
  ])("rejects %s", async (_name, body) => {
    expect((await send(body)).status).toBe(422);
    expect(webhook).not.toHaveBeenCalled();
  });

  it.each(["null", "[]", '"text"', "not json", ""])("rejects the body %j", async (body) => {
    expect((await send(body)).status).toBe(400);
  });

  it("drops fields it does not know", async () => {
    await send({ ...booking, isAdmin: true });
    expect(JSON.parse(String(webhook.mock.calls[0][1]?.body))).not.toHaveProperty("isAdmin");
  });
});

describe("abuse", () => {
  it("rejects bodies over the size limit", async () => {
    expect((await send({ ...booking, notes: "A".repeat(11_000) })).status).toBe(413);
  });

  it("silently drops leads that fill the hidden field", async () => {
    expect((await send({ ...booking, company_website: "spam" })).status).toBe(200);
    expect(webhook).not.toHaveBeenCalled();
  });

  it("rejects posts from other websites", async () => {
    expect((await send(booking, { origin: "https://evil.example" })).status).toBe(403);
    expect((await send(booking, { "sec-fetch-site": "cross-site" })).status).toBe(403);
    expect((await send(booking, { origin: "https://site.example" })).status).toBe(200);
  });

  it("rejects plain-text posts, which browsers allow across sites", async () => {
    expect((await send(booking, { "Content-Type": "text/plain" })).status).toBe(415);
  });

  it("limits how often one visitor can post", async () => {
    const from = (ip: string) => send(booking, { "x-forwarded-for": ip });
    for (let i = 0; i < 10; i++) expect((await from("1.1.1.1")).status).toBe(200);
    const blocked = await from("1.1.1.1");
    expect(blocked.status).toBe(429);
    expect(Number(blocked.headers.get("Retry-After"))).toBeGreaterThan(0);
    expect((await from("2.2.2.2")).status).toBe(200);
  });
});
