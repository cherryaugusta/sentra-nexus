import type { EvidenceEntity } from "@/domain/entities/evidence";

export function hasSufficientEvidence(evidence: EvidenceEntity[]) {
  const missing = evidence.filter((item) => item.status !== "available");
  return {
    sufficient: missing.length === 0,
    missingCount: missing.length
  };
}
