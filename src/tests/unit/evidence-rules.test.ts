import { describe, expect, it } from "vitest";
import { hasSufficientEvidence } from "@/domain/rules/evidence-rules";
import { seededEvidence } from "@/data/seed/evidence";

describe("hasSufficientEvidence", () => {
  it("returns insufficient when any evidence is missing or stale", () => {
    const result = hasSufficientEvidence(seededEvidence);

    expect(result.sufficient).toBe(false);
    expect(result.missingCount).toBe(2);
  });

  it("returns sufficient when all evidence is available", () => {
    const result = hasSufficientEvidence([
      {
        id: "ev_ok",
        caseId: "case_ok",
        name: "Verified record",
        source: "document",
        status: "available",
        provenance: "Trusted source"
      }
    ]);

    expect(result.sufficient).toBe(true);
    expect(result.missingCount).toBe(0);
  });
});
