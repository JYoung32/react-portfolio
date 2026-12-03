/**
 * Simple in-memory rate limiter (sliding window per key, usually the visitor's IP).
 *
 * Limitation: serverless functions run as several short-lived instances, and each
 * keeps its own memory. This blocks rapid repeat submissions from one visitor but
 * is not a hard global limit. If spam becomes a problem, move to a shared store
 * (e.g. Upstash Redis) behind this same interface.
 */
export interface RateLimiter {
  /** Records an attempt and returns true if it's allowed. */
  allow(key: string): boolean;
}

export function createRateLimiter(options: {
  limit: number;
  windowMs: number;
  now?: () => number;
}): RateLimiter {
  const { limit, windowMs, now = Date.now } = options;
  const hits = new Map<string, number[]>();

  return {
    allow(key) {
      const t = now();
      const recent = (hits.get(key) ?? []).filter((time) => t - time < windowMs);
      if (recent.length >= limit) {
        hits.set(key, recent);
        return false;
      }
      recent.push(t);
      hits.set(key, recent);
      // Keep memory bounded on long-lived instances.
      if (hits.size > 5000) hits.clear();
      return true;
    },
  };
}
