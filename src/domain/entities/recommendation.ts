import type { DecisionAction, RecommendationStatus } from "@/domain/types/workflow";

export type RecommendationEntity = {
  id: string;
  caseId: string;
  title: string;
  suggestedAction: DecisionAction;
  status: RecommendationStatus;
  confidence: number;
  rationale: string;
  evidenceIds: string[];
  alternatives: DecisionAction[];
  requiresHumanApproval: boolean;
  blockedReason?: string;
};
