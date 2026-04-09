import { describe, expect, it } from "vitest";
import { seededCases } from "@/data/seed/cases";
import { seededEvidence } from "@/data/seed/evidence";
import { generateRecommendation } from "@/services/ai/recommendation-engine";

describe("recommendation engine contract", () => {
  it("returns a blocked recommendation when evidence is insufficient", () => {
    const caseItem = seededCases[1];
    const evidence = seededEvidence.filter((item) => item.caseId === caseItem.id);

    const recommendation = generateRecommendation(caseItem, evidence);

    expect(recommendation.caseId).toBe(caseItem.id);
    expect(recommendation.status).toBe("blocked");
    expect(recommendation.suggestedAction).toBe("request_evidence");
    expect(recommendation.requiresHumanApproval).toBe(true);
  });
});
