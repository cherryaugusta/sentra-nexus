import type { CaseEntity } from "@/domain/entities/case";

export const seededCases: CaseEntity[] = [
  {
    id: "case_001",
    reference: "SNX-ONB-001",
    title: "High-risk onboarding review for multinational applicant",
    domain: "onboarding",
    owner: "A. Patel",
    status: "in_review",
    priority: "high",
    riskBand: "high",
    dueAt: "2026-04-14T16:00:00Z",
    createdAt: "2026-04-08T09:10:00Z",
    updatedAt: "2026-04-09T08:00:00Z",
    missingEvidenceCount: 1,
    linkedIncidentIds: []
  },
  {
    id: "case_002",
    reference: "SNX-POL-004",
    title: "Policy exception request for privileged access recertification",
    domain: "policy_exception",
    owner: "M. Johnson",
    status: "pending_evidence",
    priority: "critical",
    riskBand: "high",
    dueAt: "2026-04-10T14:00:00Z",
    createdAt: "2026-04-07T08:00:00Z",
    updatedAt: "2026-04-09T07:30:00Z",
    missingEvidenceCount: 2,
    linkedIncidentIds: ["inc_001"]
  }
];
