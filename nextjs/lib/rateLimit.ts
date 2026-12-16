// In-memory sliding-window rate limiter with weights (e.g. bytes). Enough for the single web
// container in production; counts reset when the server restarts.

type Hit = { time: number; weight: number };

export type RateLimiter = (key: string, weight?: number, now?: number, options?: { dryRun?: boolean }) => boolean;

/**
 * `allow(key, weight, now, { dryRun })` is true iff the weights recorded for `key` in the window
 * plus `weight` stay within `limit`. Refused hits and dry runs are not recorded. Idle keys are
 * swept at most once per window; if the map is still full then, new keys are refused (fail closed).
 */
export function createRateLimiter({
  limit,
  windowMs,
  maxKeys = 10_000,
}: {
  limit: number;
  windowMs: number;
  maxKeys?: number;
}): RateLimiter {
  const hits = new Map<string, Hit[]>();
  let lastSweep = -Infinity;

  return function allow(key, weight = 1, now = Date.now(), { dryRun = false } = {}) {
    if (now - lastSweep >= windowMs) {
      lastSweep = now;
      for (const [k, list] of hits) {
        if (list.every((hit) => now - hit.time >= windowMs)) hits.delete(k);
      }
    }

    const existing = hits.get(key);
    if (!existing && hits.size >= maxKeys) return false;

    const recent = (existing ?? []).filter((hit) => now - hit.time < windowMs);
    const used = recent.reduce((sum, hit) => sum + hit.weight, 0);
    if (used + weight > limit) {
      if (existing) hits.set(key, recent);
      return false;
    }
    if (!dryRun) {
      recent.push({ time: now, weight });
      hits.set(key, recent);
    }
    return true;
  };
}

/**
 * Key for rate limiting: IPv6 clients are grouped by /64 (one subscriber usually owns a whole /64),
 * IPv4-mapped IPv6 addresses count as the IPv4 address, anything else is used as is.
 */
export function clientKey(ip: string): string {
  const value = ip.trim().toLowerCase();
  if (!value.includes(":")) return value;

  const mapped = /^::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/.exec(value);
  if (mapped) return mapped[1];

  const halves = value.split("::");
  if (halves.length > 2) return value;
  const head = halves[0] ? halves[0].split(":") : [];
  const tail = halves.length === 2 && halves[1] ? halves[1].split(":") : [];
  const missing = 8 - head.length - tail.length;
  if (halves.length === 1 ? head.length !== 8 : missing < 1) return value;
  const groups = halves.length === 1 ? head : [...head, ...Array<string>(missing).fill("0"), ...tail];
  if (!groups.every((g) => /^[0-9a-f]{1,4}$/.test(g))) return value;
  return groups
    .slice(0, 4)
    .map((g) => g.replace(/^0+(?=.)/, ""))
    .join(":");
}

/** Rate limiting key of a request. nginx sets X-Real-IP; X-Forwarded-For is the fallback for other proxies. */
export function clientIp(headers: Headers): string {
  return clientKey(headers.get("x-real-ip") ?? headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown");
}
