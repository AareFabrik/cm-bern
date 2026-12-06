import { describe, expect, it } from "vitest";
import { effectiveType, isHeic } from "./uploadClient";

describe("effectiveType", () => {
  it("uses the browser's type when present", () => {
    expect(effectiveType({ name: "a.jpg", type: "image/jpeg" })).toBe("image/jpeg");
  });
  it("falls back to HEIC for nameless types", () => {
    expect(effectiveType({ name: "IMG_1.HEIC", type: "" })).toBe("image/heic");
    expect(effectiveType({ name: "IMG_1.heif", type: "" })).toBe("image/heic");
    expect(effectiveType({ name: "x.bin", type: "" })).toBe("");
  });
  it("recognises HEIC types", () => {
    expect(isHeic("image/heic")).toBe(true);
    expect(isHeic("image/heif")).toBe(true);
    expect(isHeic("image/jpeg")).toBe(false);
  });
});
