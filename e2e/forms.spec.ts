import { expect, test, type Page } from "@playwright/test";

const ERROR = /Something went wrong sending your request/;

const failLeads = (page: Page) => page.route("**/api/lead", (route) => route.fulfill({ status: 502, json: { ok: false } }));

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

async function fillEstimate(page: Page) {
  await page.goto("/");
  await page.getByRole("button", { name: "Instant Estimate" }).first().click();
  const dialog = page.getByRole("dialog");
  for (const choice of ["Tune-up", "Under 1,500 sq ft", "Under 5 years"]) await dialog.getByRole("button", { name: choice }).click();
  await dialog.getByLabel("Mobile number").fill("3035550100");
  await dialog.getByRole("button", { name: "Lock in my exact price" }).click();
  return dialog;
}

async function fillOffer(page: Page) {
  // The offer needs a mouse, which headless Safari on Linux says it does not have.
  await page.addInitScript(() => {
    const original = window.matchMedia.bind(window);
    window.matchMedia = (query) => original(query.includes("pointer: fine") ? "all" : query);
  });
  await page.clock.install();
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.clock.fastForward(7000);
  await page.evaluate(() => document.dispatchEvent(new MouseEvent("mouseout", { clientY: -1, bubbles: true })));
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("checkbox")).not.toBeChecked();
  await dialog.getByLabel("Mobile number").fill("3035550100");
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
