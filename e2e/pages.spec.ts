import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import sitemap from "../src/app/sitemap";
import { siteConfig } from "../src/siteConfig";

const WIDTHS = [360, 768, 1280, 1920];
const paths = sitemap().map((entry) => new URL(entry.url).pathname);

// Photos come from another host. Tests should not depend on it.
test.beforeEach(({ page }) =>
  page.route(/\/_next\/image/, (route) => route.fulfill({ contentType: "image/svg+xml", body: '<svg xmlns="http://www.w3.org/2000/svg"/>' })),
);

/** Empty when the page fits. Otherwise names the elements that reach past the right edge. */
const elementsPastEdge = (page: Page) =>
  page.evaluate(() => {
    const { scrollWidth, clientWidth } = document.documentElement;
    if (scrollWidth <= clientWidth) return [];
    const past = [...document.querySelectorAll("body *")].filter((el) => el.getBoundingClientRect().right > clientWidth + 1);
    return [`page is ${scrollWidth}px wide`, ...past.map((el) => `${el.tagName} ${el.getAttribute("class")}`)].slice(0, 12);
  });

for (const path of paths) {
  test(`${path} loads, fits, is accessible and has its metadata`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => msg.type() === "error" && errors.push(msg.text()));

    expect((await page.goto(path))?.status()).toBe(200);
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 800 });
      await expect.poll(() => elementsPastEdge(page), `sideways scroll at ${width}px`).toEqual([]);
    }

    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new URL(path, siteConfig.url).href.replace(/\/$/, ""));
    await expect(page.locator('meta[property="og:image"]').first()).toHaveAttribute("content", /opengraph-image/);

    await page.setViewportSize({ width: 360, height: 800 });
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("booking is on the first phone screen of every page", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  for (const path of paths.filter((p) => p !== "/book")) {
    await page.goto(path);
    const button = path === "/" ? page.getByRole("link", { name: "Book Service" }) : page.getByRole("navigation", { name: "Quick contact" }).getByRole("link", { name: "Book" });
    await expect(button.first(), path).toBeInViewport({ ratio: 1 });
  }
});

test("demo mode labels the site and hides it from search engines", async ({ page }) => {
  test.skip(!siteConfig.demo, "The site is live.");
  await page.goto("/reviews");
  await expect(page.getByText("reviews are fictional")).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  const schema = (await page.locator('script[type="application/ld+json"]').allTextContents()).join();
  expect(schema).not.toMatch(/aggregateRating|reviewBody/);
});

test("missing pages return a titled 404", async ({ page }) => {
  expect((await page.goto("/nope"))?.status()).toBe(404);
  await expect(page).toHaveTitle(/Page not found/);
});

test("security headers are set", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["strict-transport-security"]).toContain("max-age");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBeTruthy();
});
