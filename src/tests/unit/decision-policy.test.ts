import { describe, expect, it } from "vitest";
import type { EvidenceEntity } from "@/domain/entities/evidence";
import { evaluateDecisionPolicy } from "@/domain/policies/decision-policy";
import { seededCases } from "@/data/seed/cases";
import { seededEvidence } from "@/data/seed/evidence";

describe("evaluateDecisionPolicy", () => {
  it("blocks approval when evidence is missing or stale", () => {
    const caseItem = seededCases[0];
    const evidence = seededEvidence.filter((item) => item.caseId === caseItem.id);

    const result = evaluateDecisionPolicy(caseItem, evidence, "approve");

    expect(result.allowed).toBe(false);
    expect(result.reason).toContain("blocked");
  });

  it("blocks all actions when workflow is already blocked", () => {
    const caseItem = {
      ...seededCases[0],
      status: "blocked" as const
    };
    const evidence: EvidenceEntity[] = [];

    const result = evaluateDecisionPolicy(caseItem, evidence, "reject");

    expect(result.allowed).toBe(false);
    expect(result.reason).toContain("blocked state");
  });

  it("allows request_evidence when case is not blocked", () => {
    const caseItem = seededCases[1];
    const evidence = seededEvidence.filter((item) => item.caseId === caseItem.id);

    const result = evaluateDecisionPolicy(caseItem, evidence, "request_evidence");

    expect(result.allowed).toBe(true);
    expect(result.requiresApproval).toBe(true);
  });
});
