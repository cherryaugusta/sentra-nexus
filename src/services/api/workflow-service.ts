import type { CaseEntity } from "@/domain/entities/case";
import type { EvidenceEntity } from "@/domain/entities/evidence";
import { seededCases } from "@/data/seed/cases";
import { seededEvidence } from "@/data/seed/evidence";

export type WorkflowService = {
  listCases: () => Promise<CaseEntity[]>;
  listEvidenceByCaseId: (caseId: string) => Promise<EvidenceEntity[]>;
};

export const workflowService: WorkflowService = {
  async listCases() {
    await new Promise((resolve) => setTimeout(resolve, 250));
    return seededCases;
  },
  async listEvidenceByCaseId(caseId: string) {
    await new Promise((resolve) => setTimeout(resolve, 250));
    return seededEvidence.filter((item) => item.caseId === caseId);
  }
};
