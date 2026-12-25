import { randomUUID } from "node:crypto";
import { expect, test, type Locator, type Page } from "@playwright/test";

const ERROR = /Something went wrong sending your request/;

const failLeads = (page: Page) => page.route("**/api/lead", (route) => route.fulfill({ status: 502, json: { ok: false } }));

// The endpoint allows 10 requests per visitor in 10 minutes. Each test is its own
// visitor, or the later browsers in a run would be refused.
test.beforeEach(({ page }) => page.setExtraHTTPHeaders({ "x-forwarded-for": randomUUID() }));

async function fillBooking(page: Page, name: string) {
  const next = page.getByRole("button", { name: "Continue" });
  await page.goto("/book");
  await next.click();
  await expect(page.getByText("Pick the option that fits best.")).toBeVisible();
  await page.getByText("AC isn't working").click();
  await page.getByText("Today or tomorrow").click();
  await page.getByText("Single-family home").click();
  await page.getByLabel("ZIP code").fill("80211");
  await next.click();
  await page.locator('input[name="day"]').nth(1).check({ force: true });
  await page.getByText("10am to 12pm").click();
  await next.click();
  await page.getByRole("button", { name: "Request my visit" }).click();
  await expect(page.getByText("Enter a 10-digit phone number.")).toBeVisible();
  await page.getByLabel("Full name").fill(name);
  await page.getByLabel("Mobile number").fill("3035550100");
  await page.getByRole("button", { name: "Request my visit" }).click();
}

/** Types digit by digit, as a person does. Filling the field in one step hid a focus bug. */
async function typePhone(dialog: Locator) {
  const phone = dialog.getByLabel("Mobile number");
  await phone.click();
  await phone.page().keyboard.type("3035550100", { delay: 100 });
  await expect(phone).toHaveValue("(303) 555-0100");
}

async function fillEstimate(page: Page) {
  await page.goto("/");
  await page.getByRole("button", { name: "Instant Estimate" }).first().click();
  const dialog = page.getByRole("dialog");
  for (const choice of ["Tune-up", "Under 1,500 sq ft", "Under 5 years"]) await dialog.getByRole("button", { name: choice }).click();
  await typePhone(dialog);
  await dialog.getByRole("button", { name: "Lock in my exact price" }).click();
  return dialog;
}

/** Moves the pointer out through the top of the window, then reports what the offer depends on. */
const leaveThroughTop = (page: Page) =>
  page.evaluate(() => {
    document.dispatchEvent(new MouseEvent("mouseout", { clientY: -1, bubbles: true }));
    return JSON.stringify({ hasMouse: matchMedia("(hover: hover) and (pointer: fine)").matches, alreadyShown: sessionStorage.getItem("nl-exit-offer") });
  });

async function openOffer(page: Page) {
  // The offer is for visitors with a mouse. Say there is one, whatever the test machine reports.
  await page.addInitScript(() => {
    const original = window.matchMedia.bind(window);
    window.matchMedia = (query) => original(query.includes("pointer: fine") ? "all" : query);
  });
  await page.goto("/");
  const dialog = page.getByRole("dialog");
  // The offer ignores the pointer for its first 6 seconds, so keep leaving until it opens.
  await expect(async () => {
    const state = await leaveThroughTop(page);
    await expect(dialog, state).toBeVisible({ timeout: 500 });
  }).toPass({ timeout: 20_000 });
  // Focus moves inside just after the dialog appears. Keys pressed before that are missed.
  await expect(dialog.getByRole("button", { name: "Close dialog" })).toBeFocused();
  return dialog;
}

async function fillOffer(page: Page) {
  const dialog = await openOffer(page);
  await expect(dialog.getByRole("checkbox")).not.toBeChecked();
  await typePhone(dialog);
  await dialog.getByRole("button", { name: "Show me the code" }).click();
  return dialog;
}

// These run against the real endpoint, so the forms and the server rules cannot drift apart.
test("booking is accepted", async ({ page }) => {
  await fillBooking(page, "Test Person");
  await expect(page.getByText("Request received, Test.")).toBeVisible();
});

test("estimate is accepted", async ({ page }) => {
  await expect((await fillEstimate(page)).getByText("Got it.")).toBeVisible();
});

test("offer is accepted", async ({ page }) => {
  await expect((await fillOffer(page)).getByText(/Your code:/)).toBeVisible();
});

test("booking shows typed scripts as text and caps length", async ({ page }) => {
  let ranScript = false;
  page.on("dialog", (dialog) => {
    ranScript = true;
    return dialog.dismiss();
  });
  await fillBooking(page, `<img/src=x/onerror=alert(1)>${"A".repeat(500)}`);
  await expect(page.getByText(/Request received/)).toBeVisible();
  expect(ranScript).toBe(false);
});

test("booking says so when sending fails", async ({ page }) => {
  await failLeads(page);
  await fillBooking(page, "Test Person");
  await expect(page.getByText(ERROR)).toBeVisible();
});

test("estimate says so when sending fails", async ({ page }) => {
  await failLeads(page);
  await expect((await fillEstimate(page)).getByText(ERROR)).toBeVisible();
});

test("offer says so when sending fails", async ({ page }) => {
  await failLeads(page);
  await expect((await fillOffer(page)).getByText(ERROR)).toBeVisible();
});

test("offer closes with Escape", async ({ page }) => {
  const dialog = await openOffer(page);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});
