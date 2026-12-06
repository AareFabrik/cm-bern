// In-memory sliding-window rate limiter. Enough for the single web container in production;
// counts reset when the server restarts.

const MAX_KEYS = 10_000;

export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const hits = new Map<string, number[]>();

  return function allow(key: string, now = Date.now()): boolean {
    const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
    const allowed = recent.length < limit;
    if (allowed) recent.push(now);
    hits.set(key, recent);

    // Forget idle keys so the map can't grow without bound.
    if (hits.size > MAX_KEYS) {
      for (const [k, times] of hits) {
        if (times.every((time) => now - time >= windowMs)) hits.delete(k);
      }
    }
    return allowed;
  };
}
