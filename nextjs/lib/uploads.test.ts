import { describe, expect, it } from "vitest";
import {
  checkUploadRequest,
  decodeHeaderValue,
  isMediaType,
  isRideOpenForUploads,
  MAX_CREDIT_LENGTH,
  MAX_UPLOAD_BYTES,
  sanitizeCredit,
  UPLOAD_MESSAGES,
} from "./uploads";

const now = new Date("2026-07-31T20:00:00Z");
const started = "2026-07-31T17:15:00Z";
const valid = { rideTimestamp: started, consent: "1", honeypot: null, contentLength: "1000", now };

describe("isRideOpenForUploads", () => {
  it("is open once the ride has started", () => {
    expect(isRideOpenForUploads(started, now)).toBe(true);
    expect(isRideOpenForUploads(now.toISOString(), now)).toBe(true);
  });
  it("is closed before the start", () => {
    expect(isRideOpenForUploads("2026-08-28T17:15:00Z", now)).toBe(false);
  });
});

describe("isMediaType", () => {
  it("accepts images and videos only", () => {
    expect(isMediaType("image/jpeg")).toBe(true);
    expect(isMediaType("video/mp4")).toBe(true);
    expect(isMediaType("application/pdf")).toBe(false);
    expect(isMediaType("image/svg+xml")).toBe(false);
    expect(isMediaType("image/heic")).toBe(false);
    expect(isMediaType("image/heif")).toBe(false);
    expect(isMediaType("text/html")).toBe(false);
    expect(isMediaType("image/jpeg; charset=x")).toBe(true);
    expect(isMediaType("IMAGE/PNG")).toBe(true);
    expect(isMediaType(null)).toBe(false);
    expect(isMediaType(undefined)).toBe(false);
  });
});

describe("checkUploadRequest", () => {
  it("accepts a valid request", () => {
    expect(checkUploadRequest(valid)).toEqual({ ok: true });
  });
  it("rejects unknown or future rides with 404", () => {
    expect(checkUploadRequest({ ...valid, rideTimestamp: null })).toEqual({ ok: false, status: 404, message: UPLOAD_MESSAGES.closed });
    expect(checkUploadRequest({ ...valid, rideTimestamp: "2026-08-28T17:15:00Z" })).toEqual({ ok: false, status: 404, message: UPLOAD_MESSAGES.closed });
  });
  it("discards requests with a filled honeypot", () => {
    expect(checkUploadRequest({ ...valid, honeypot: "http://spam" })).toEqual({ ok: "discard" });
  });
  it("requires consent", () => {
    expect(checkUploadRequest({ ...valid, consent: null })).toEqual({ ok: false, status: 400, message: UPLOAD_MESSAGES.consent });
  });
  it("requires a content length", () => {
    expect(checkUploadRequest({ ...valid, contentLength: null })).toEqual({ ok: false, status: 411, message: UPLOAD_MESSAGES.failed });
    expect(checkUploadRequest({ ...valid, contentLength: "abc" })).toEqual({ ok: false, status: 411, message: UPLOAD_MESSAGES.failed });
  });
  it("rejects bodies over the limit plus multipart overhead", () => {
    expect(checkUploadRequest({ ...valid, contentLength: String(MAX_UPLOAD_BYTES + 10_000) }).ok).toBe(true);
    expect(checkUploadRequest({ ...valid, contentLength: String(MAX_UPLOAD_BYTES + 1024 * 1024) })).toEqual({ ok: false, status: 413, message: UPLOAD_MESSAGES.tooLarge });
  });
});

describe("sanitizeCredit", () => {
  it("returns null for empty input", () => {
    expect(sanitizeCredit(null)).toBeNull();
    expect(sanitizeCredit(undefined)).toBeNull();
    expect(sanitizeCredit("")).toBeNull();
    expect(sanitizeCredit(" \t\n ")).toBeNull();
  });
  it("trims and collapses whitespace", () => {
    expect(sanitizeCredit("  Anna  Muster ")).toBe("Anna Muster");
  });
  it("does not decode, so it is idempotent", () => {
    expect(sanitizeCredit("A%20B")).toBe("A%20B");
    expect(sanitizeCredit(sanitizeCredit("100% Anna"))).toBe("100% Anna");
  });
  it("turns whitespace controls into spaces and removes other control and format characters", () => {
    expect(sanitizeCredit("An\r\nna\tMu\u202Edster\u2028X\u0085Y\u0001Z")).toBe("An na Mudster X YZ");
  });
  it("cuts to the maximum length by code point", () => {
    expect(sanitizeCredit("x".repeat(100))).toHaveLength(MAX_CREDIT_LENGTH);
    expect(Array.from(sanitizeCredit("😀".repeat(100))!)).toHaveLength(MAX_CREDIT_LENGTH);
  });
});

describe("decodeHeaderValue", () => {
  it("decodes URI-encoded input", () => {
    expect(decodeHeaderValue(encodeURIComponent("Zoë Müller"))).toBe("Zoë Müller");
  });
  it("keeps malformed encoding literally", () => {
    expect(decodeHeaderValue("%E0%A4%A")).toBe("%E0%A4%A");
  });
  it("treats missing input as empty", () => {
    expect(decodeHeaderValue(null)).toBe("");
  });
});
