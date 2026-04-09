export type WorkflowStatus =
  | "intake"
  | "in_review"
  | "pending_evidence"
  | "approved"
  | "rejected"
  | "escalated"
  | "blocked";

export type WorkflowPriority = "low" | "medium" | "high" | "critical";

export type RiskBand = "low" | "medium" | "high";

export type DecisionAction = "approve" | "reject" | "escalate" | "request_evidence";

export type RecommendationStatus = "advisory" | "blocked" | "ready_for_review";
