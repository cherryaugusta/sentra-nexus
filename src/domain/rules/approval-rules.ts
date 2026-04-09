import type { CaseEntity } from "@/domain/entities/case";

export function requiresHumanApproval(caseItem: CaseEntity) {
  return caseItem.riskBand === "high" || caseItem.priority === "critical";
}
