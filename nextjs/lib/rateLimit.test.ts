import { describe, expect, it } from "vitest";
import { clientIp, clientKey, createRateLimiter } from "./rateLimit";

describe("createRateLimiter", () => {
  it("allows up to the limit per key within the window", () => {
    const allow = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect(allow("a", 1, 0)).toBe(true);
    expect(allow("a", 1, 10)).toBe(true);
    expect(allow("a", 1, 20)).toBe(false);
    expect(allow("b", 1, 20)).toBe(true);
  });
  it("allows again once old hits leave the window", () => {
    const allow = createRateLimiter({ limit: 1, windowMs: 1000 });
    expect(allow("a", 1, 0)).toBe(true);
    expect(allow("a", 1, 999)).toBe(false);
    expect(allow("a", 1, 1000)).toBe(true);
  });
  it("does not count refused hits", () => {
    const allow = createRateLimiter({ limit: 1, windowMs: 1000 });
    allow("a", 1, 0);
    allow("a", 1, 500);
    expect(allow("a", 1, 1000)).toBe(true);
  });
  it("sums weights against the limit", () => {
    const allow = createRateLimiter({ limit: 10, windowMs: 1000 });
    expect(allow("a", 6, 0)).toBe(true);
    expect(allow("a", 5, 1)).toBe(false);
    expect(allow("a", 4, 2)).toBe(true);
    expect(allow("a", 1, 3)).toBe(false);
  });
  it("refuses a single weight above the limit", () => {
    const allow = createRateLimiter({ limit: 10, windowMs: 1000 });
    expect(allow("a", 11, 0)).toBe(false);
  });
  it("does not record on a dry run", () => {
    const allow = createRateLimiter({ limit: 1, windowMs: 1000 });
    expect(allow("a", 1, 0, { dryRun: true })).toBe(true);
    expect(allow("a", 1, 1, { dryRun: true })).toBe(true);
    expect(allow("a", 1, 2)).toBe(true);
    expect(allow("a", 1, 3, { dryRun: true })).toBe(false);
  });
  it("sweeps idle keys so new keys fit again", () => {
    const allow = createRateLimiter({ limit: 1, windowMs: 1000, maxKeys: 2 });
    expect(allow("a", 1, 0)).toBe(true);
    expect(allow("b", 1, 1)).toBe(true);
    expect(allow("c", 1, 2)).toBe(false); // full, nothing idle yet
    expect(allow("c", 1, 1500)).toBe(true); // a and b expired and were swept
    expect(allow("d", 1, 1501)).toBe(true);
  });
  it("fails closed for new keys when full, but keeps serving known keys", () => {
    const allow = createRateLimiter({ limit: 2, windowMs: 1000, maxKeys: 2 });
    allow("a", 1, 0);
    allow("b", 1, 1);
    expect(allow("c", 1, 2)).toBe(false);
    expect(allow("a", 1, 3)).toBe(true);
  });
  it("does not let a full map admit a refused new key on dry run", () => {
    const allow = createRateLimiter({ limit: 1, windowMs: 1000, maxKeys: 1 });
    allow("a", 1, 0);
    expect(allow("b", 1, 1, { dryRun: true })).toBe(false);
  });
});

describe("clientKey", () => {
  it("uses the /64 of IPv6 addresses", () => {
    expect(clientKey("2001:db8:1:2:3:4:5:6")).toBe("2001:db8:1:2");
    expect(clientKey("2001:db8::1")).toBe("2001:db8:0:0");
    expect(clientKey("::1")).toBe("0:0:0:0");
    expect(clientKey("2001:DB8:A::1")).toBe("2001:db8:a:0");
  });
  it("expands :: in the middle and at the start", () => {
    expect(clientKey("2001:db8:1::5:6")).toBe("2001:db8:1:0");
    expect(clientKey("fe80::")).toBe("fe80:0:0:0");
  });
  it("maps IPv4-mapped IPv6 to IPv4", () => {
    expect(clientKey("::ffff:192.0.2.1")).toBe("192.0.2.1");
    expect(clientKey("::FFFF:192.0.2.1")).toBe("192.0.2.1");
  });
  it("leaves IPv4 and unknown values unchanged", () => {
    expect(clientKey("192.0.2.1")).toBe("192.0.2.1");
    expect(clientKey("unknown")).toBe("unknown");
  });
});

describe("clientIp", () => {
  it("prefers X-Real-IP, which nginx sets", () => {
    expect(clientIp(new Headers({ "x-real-ip": "192.0.2.1", "x-forwarded-for": "198.51.100.7" }))).toBe("192.0.2.1");
  });
  it("falls back to the first X-Forwarded-For address", () => {
    expect(clientIp(new Headers({ "x-forwarded-for": "198.51.100.7, 10.0.0.1" }))).toBe("198.51.100.7");
  });
  it("is 'unknown' without proxy headers", () => {
    expect(clientIp(new Headers())).toBe("unknown");
  });
});
