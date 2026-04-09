import type { EvidenceEntity } from "@/domain/entities/evidence";

export const seededEvidence: EvidenceEntity[] = [
  {
    id: "ev_001",
    caseId: "case_001",
    name: "Corporate registry extract",
    source: "document",
    status: "available",
    provenance: "Applicant-uploaded verified file",
    collectedAt: "2026-04-08T10:00:00Z"
  },
  {
    id: "ev_002",
    caseId: "case_001",
    name: "Beneficial ownership confirmation",
    source: "attestation",
    status: "missing",
    provenance: "Awaiting applicant attestation"
  },
  {
    id: "ev_003",
    caseId: "case_002",
    name: "Access review evidence pack",
    source: "system",
    status: "stale",
    provenance: "IAM connector export older than policy threshold"
  }
];
