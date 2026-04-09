import { z } from "zod";

export const caseSchema = z.object({
  id: z.string().min(1),
  reference: z.string().min(3),
  title: z.string().min(5),
  domain: z.enum(["onboarding", "policy_exception", "incident", "access_review"]),
  owner: z.string().min(2),
  status: z.enum([
    "intake",
    "in_review",
    "pending_evidence",
    "approved",
    "rejected",
    "escalated",
    "blocked"
  ]),
  priority: z.enum(["low", "medium", "high", "critical"]),
  riskBand: z.enum(["low", "medium", "high"]),
  dueAt: z.string().min(1),
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1),
  missingEvidenceCount: z.number().int().min(0),
  linkedIncidentIds: z.array(z.string())
});
