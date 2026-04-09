import type { CaseEntity } from "@/domain/entities/case";
import type { EvidenceEntity } from "@/domain/entities/evidence";
import type { DecisionAction } from "@/domain/types/workflow";
import { hasSufficientEvidence } from "@/domain/rules/evidence-rules";
import { requiresHumanApproval } from "@/domain/rules/approval-rules";

export type PolicyDecisionResult = {
  allowed: boolean;
  reason?: string;
  requiresApproval: boolean;
};

export function evaluateDecisionPolicy(
  caseItem: CaseEntity,
  evidence: EvidenceEntity[],
  action: DecisionAction
): PolicyDecisionResult {
  const evidenceCheck = hasSufficientEvidence(evidence);
  const humanApproval = requiresHumanApproval(caseItem);

  if (action === "approve" && !evidenceCheck.sufficient) {
    return {
      allowed: false,
      reason: "Approval is blocked because required evidence is missing or stale.",
      requiresApproval: humanApproval
    };
  }

  if (caseItem.status === "blocked") {
    return {
      allowed: false,
      reason: "Action is blocked because the workflow is already in a blocked state.",
      requiresApproval: humanApproval
    };
  }

  return {
    allowed: true,
    requiresApproval: humanApproval
  };
}
