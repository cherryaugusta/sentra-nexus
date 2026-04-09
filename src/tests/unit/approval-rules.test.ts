import { describe, expect, it } from "vitest";
import { requiresHumanApproval } from "@/domain/rules/approval-rules";
import { seededCases } from "@/data/seed/cases";

describe("requiresHumanApproval", () => {
  it("requires approval for high-risk cases", () => {
    expect(requiresHumanApproval(seededCases[0])).toBe(true);
  });

  it("requires approval for critical priority cases", () => {
    expect(requiresHumanApproval(seededCases[1])).toBe(true);
  });

  it("does not require approval for low-risk and non-critical case", () => {
    expect(
      requiresHumanApproval({
        ...seededCases[0],
        riskBand: "low",
        priority: "medium"
      })
    ).toBe(false);
  });
});
