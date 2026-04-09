import { describe, expect, it } from "vitest";
import { getConfidenceBand } from "@/domain/value-objects/confidence-band";

describe("getConfidenceBand", () => {
  it("returns high for >= 0.8", () => {
    expect(getConfidenceBand(0.8)).toBe("high");
    expect(getConfidenceBand(0.95)).toBe("high");
  });

  it("returns medium for >= 0.6 and < 0.8", () => {
    expect(getConfidenceBand(0.6)).toBe("medium");
    expect(getConfidenceBand(0.79)).toBe("medium");
  });

  it("returns low for < 0.6", () => {
    expect(getConfidenceBand(0.59)).toBe("low");
  });
});
