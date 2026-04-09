import type { CaseEntity } from "@/domain/entities/case";
import type { EvidenceEntity } from "@/domain/entities/evidence";
import type { RecommendationEntity } from "@/domain/entities/recommendation";
import { evaluateDecisionPolicy } from "@/domain/policies/decision-policy";

export function generateRecommendation(
  caseItem: CaseEntity,
  evidence: EvidenceEntity[]
): RecommendationEntity {
  const policy = evaluateDecisionPolicy(caseItem, evidence, "approve");

  return {
    id: `rec_${caseItem.id}`,
    caseId: caseItem.id,
    title: policy.allowed
      ? "Proceed to controlled approval review"
      : "Approval blocked pending evidence completion",
    suggestedAction: policy.allowed ? "approve" : "request_evidence",
    status: policy.allowed ? "ready_for_review" : "blocked",
    confidence: policy.allowed ? 0.81 : 0.58,
    rationale: policy.allowed
      ? "Core evidence is available and policy checks permit a human-reviewed approval path."
      : (policy.reason ?? "Policy check blocked the recommendation."),
    evidenceIds: evidence.filter((item) => item.caseId === caseItem.id).map((item) => item.id),
    alternatives: ["escalate", "request_evidence"],
    requiresHumanApproval: true,
    blockedReason: policy.allowed ? undefined : policy.reason
  };
}
