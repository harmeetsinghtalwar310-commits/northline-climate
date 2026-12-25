/**
 * Fixed-window rate limiter held in memory.
 *
 * Each server instance keeps its own count, so on a serverless host this stops
 * bursts rather than enforcing an exact global limit. A busy client site should
 * add a firewall rule or a shared store as well (see docs/runbook.md).
 */
const MAX_TRACKED_KEYS = 5000;

export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const windows = new Map<string, { count: number; resetAt: number }>();

  const dropExpired = (now: number) => {
    for (const [key, entry] of windows) if (entry.resetAt <= now) windows.delete(key);
  };

  return {
    /** Counts one request. Returns 0 if allowed, or the seconds to wait. */
    hit(key: string, now = Date.now()): number {
      const entry = windows.get(key);
      if (entry && entry.resetAt > now) {
        entry.count += 1;
        return entry.count > limit ? Math.ceil((entry.resetAt - now) / 1000) : 0;
      }
      if (windows.size >= MAX_TRACKED_KEYS) dropExpired(now);
      if (windows.size >= MAX_TRACKED_KEYS) windows.clear();
      windows.set(key, { count: 1, resetAt: now + windowMs });
      return 0;
    },
  };
}
