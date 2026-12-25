import { expect, it } from "vitest";
import { createRateLimiter } from "./rate-limit";

it("allows up to the limit, then asks the caller to wait", () => {
  const limiter = createRateLimiter({ limit: 2, windowMs: 10_000 });
  expect(limiter.hit("a", 0)).toBe(0);
  expect(limiter.hit("a", 1_000)).toBe(0);
  expect(limiter.hit("a", 2_000)).toBe(8);
});

it("counts each caller separately", () => {
  const limiter = createRateLimiter({ limit: 1, windowMs: 10_000 });
  limiter.hit("a", 0);
  expect(limiter.hit("b", 0)).toBe(0);
});

it("starts again once the window has passed", () => {
  const limiter = createRateLimiter({ limit: 1, windowMs: 10_000 });
  limiter.hit("a", 0);
  expect(limiter.hit("a", 10_000)).toBe(0);
});
