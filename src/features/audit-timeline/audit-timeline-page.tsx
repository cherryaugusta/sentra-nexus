import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";

const timelineEntries = [
  {
    at: "2026-04-09T08:00:00Z",
    entity: "SNX-ONB-001",
    actor: "A. Patel",
    origin: "human",
    reasonCode: "review_status_refresh",
    linkedEntity: "case_001",
    details: "Reviewer refreshed the case after updated onboarding context was received."
  },
  {
    at: "2026-04-09T07:30:00Z",
    entity: "SNX-POL-004",
    actor: "M. Johnson",
    origin: "human",
    reasonCode: "stale_evidence_detected",
    linkedEntity: "inc_001",
    details: "Policy exception case was linked to an incident after stale evidence was confirmed."
  },
  {
    at: "2026-04-09T07:15:00Z",
    entity: "rec_case_002",
    actor: "AI decision-assist",
    origin: "machine",
    reasonCode: "policy_blocked_approval",
    linkedEntity: "case_002",
    details:
      "Recommendation changed from controlled approval path to request-evidence path because evidence was stale."
  },
  {
    at: "2026-04-09T07:14:00Z",
    entity: "rec_case_002_feedback",
    actor: "AI evaluation pipeline",
    origin: "machine",
    reasonCode: "evaluation_trace_recorded",
    linkedEntity: "evaluation_case_002",
    details:
      "Evaluation metadata captured recommendation confidence, blocked-state cause, and alternative actions for review."
  }
];

export function AuditTimelinePage() {
  return (
    <PageShell
      eyebrow="Demo"
      title="Audit Timeline"
      description="Filterable timeline, actor and entity filters, machine versus human origin, reason codes, and linked entities."
    >
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Panel className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-semibold">Timeline view</h3>
            <div className="flex flex-wrap gap-2 text-sm text-muted">
              <span className="rounded-full border border-border px-3 py-1">
                Entity filter: all
              </span>
              <span className="rounded-full border border-border px-3 py-1">Actor filter: all</span>
              <span className="rounded-full border border-border px-3 py-1">
                Origin: human + machine
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {timelineEntries.map((entry) => (
              <div
                key={`${entry.at}-${entry.entity}`}
                className="rounded-2xl border border-border bg-slate-950/30 p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-[0.2em] text-accent">{entry.at}</p>
                    <h4 className="text-base font-semibold">{entry.entity}</h4>
                    <p className="text-sm text-muted">
                      Actor: {entry.actor} - Origin: {entry.origin}
                    </p>
                  </div>

                  <div className="text-right text-sm text-muted">
                    <p>Reason code: {entry.reasonCode}</p>
                    <p>Linked entity: {entry.linkedEntity}</p>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-border bg-panel/60 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted">
                    Diff-aware details
                  </p>
                  <p className="mt-2 text-sm">{entry.details}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <div className="space-y-6">
          <Panel className="space-y-3">
            <h3 className="text-lg font-semibold">Why this matters</h3>
            <p className="text-sm text-muted">
              Reviewers must be able to trace who changed a workflow, whether the action came from a
              human or machine-assist path, and what reason code justified the change.
            </p>
          </Panel>

          <Panel className="space-y-3">
            <h3 className="text-lg font-semibold">Machine-origin visibility</h3>
            <p className="text-sm text-muted">
              The audit surface makes AI-origin recommendation changes and evaluation traces visible
              so machine assistance is never hidden inside implementation details.
            </p>
          </Panel>
        </div>
      </div>
    </PageShell>
  );
}
