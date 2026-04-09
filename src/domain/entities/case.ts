import type { RiskBand, WorkflowPriority, WorkflowStatus } from "@/domain/types/workflow";

export type CaseEntity = {
  id: string;
  reference: string;
  title: string;
  domain: "onboarding" | "policy_exception" | "incident" | "access_review";
  owner: string;
  status: WorkflowStatus;
  priority: WorkflowPriority;
  riskBand: RiskBand;
  dueAt: string;
  createdAt: string;
  updatedAt: string;
  missingEvidenceCount: number;
  linkedIncidentIds: string[];
};
