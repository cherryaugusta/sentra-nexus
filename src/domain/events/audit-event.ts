export type AuditEvent = {
  id: string;
  entityId: string;
  entityType: "case" | "recommendation" | "incident" | "evidence";
  actor: string;
  origin: "human" | "machine";
  action: string;
  reasonCode: string;
  createdAt: string;
  details: Record<string, string | number | boolean | null>;
};
