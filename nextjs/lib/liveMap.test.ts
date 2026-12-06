import { describe, expect, it } from "vitest";
import { bernDay, isInWindow, liveMapWindow } from "./liveMap";

describe("liveMapWindow", () => {
  const window = liveMapWindow(new Date(2026, 11, 25));

  it("runs from 18:45 to 23:59 Bern time", () => {
    expect(window).toEqual({ start: "2026-12-25T18:45:00+01:00", end: "2026-12-25T23:59:59+01:00" });
  });

  it("is open only inside the window", () => {
    expect(isInWindow(window, new Date("2026-12-25T17:44:00Z"))).toBe(false);
    expect(isInWindow(window, new Date("2026-12-25T17:45:00Z"))).toBe(true);
    expect(isInWindow(window, new Date("2026-12-25T22:59:00Z"))).toBe(true);
    expect(isInWindow(window, new Date("2026-12-25T23:00:00Z"))).toBe(false);
  });

  it("uses summer time", () => {
    expect(liveMapWindow(new Date(2026, 5, 26)).start).toBe("2026-06-26T18:45:00+02:00");
  });
});

describe("bernDay", () => {
  it("takes the day in Bern, not UTC", () => {
    const day = bernDay("2026-12-25T23:30:00Z"); // already the 26th in Bern
    expect([day.getFullYear(), day.getMonth(), day.getDate()]).toEqual([2026, 11, 26]);
  });
});
