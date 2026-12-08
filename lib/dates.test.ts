import { describe, expect, it } from "vitest";
import { formatDate, isIsoDate } from "./dates.ts";

describe("dates", () => {
  it("writes dates in full", () => {
    expect(formatDate("2026-12-07")).toBe("7 December 2026");
    expect(formatDate("2027-01-31")).toBe("31 January 2027");
  });

  it("tells a date from a placeholder", () => {
    expect(isIsoDate("2026-12-07")).toBe(true);
    expect(isIsoDate("__POLICIES_LAST_CHANGED__")).toBe(false);
    expect(isIsoDate("2026-02-30")).toBe(false);
    expect(() => formatDate("__POLICIES_LAST_CHANGED__")).toThrow();
  });
});
