export type EvidenceEntity = {
  id: string;
  caseId: string;
  name: string;
  source: "document" | "system" | "attestation" | "analyst_note";
  status: "available" | "missing" | "stale";
  provenance: string;
  collectedAt?: string;
};
