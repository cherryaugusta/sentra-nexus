import { useQuery } from "@tanstack/react-query";
import type { CaseEntity } from "@/domain/entities/case";
import type { RecommendationEntity } from "@/domain/entities/recommendation";
import { generateRecommendation } from "@/services/ai/recommendation-engine";
import { workflowService } from "@/services/api/workflow-service";
import { seededEvidence } from "@/data/seed/evidence";

export type CommandCenterCase = CaseEntity & {
  recommendation: RecommendationEntity;
};

export function useCommandCenter() {
  const casesQuery = useQuery({
    queryKey: ["workflow-cases"],
    queryFn: workflowService.listCases
  });

  const cases: CommandCenterCase[] = (casesQuery.data ?? []).map((caseItem) => {
    const caseEvidence = seededEvidence.filter((item) => item.caseId === caseItem.id);
    const recommendation = generateRecommendation(caseItem, caseEvidence);

    return {
      ...caseItem,
      recommendation
    };
  });

  const backlogCount = cases.length;
  const highPriorityCount = cases.filter(
    (item) => item.priority === "high" || item.priority === "critical"
  ).length;
  const blockedRecommendationCount = cases.filter(
    (item) => item.recommendation.status === "blocked"
  ).length;
  const approvalQueueCount = cases.filter(
    (item) => item.recommendation.requiresHumanApproval
  ).length;

  return {
    ...casesQuery,
    cases,
    backlogCount,
    highPriorityCount,
    blockedRecommendationCount,
    approvalQueueCount
  };
}
