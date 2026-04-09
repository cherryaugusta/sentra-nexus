import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";
import { seededCases } from "@/data/seed/cases";
import { seededEvidence } from "@/data/seed/evidence";
import { evaluateDecisionPolicy } from "@/domain/policies/decision-policy";

const selectedCase = seededCases[1];
const selectedEvidence = seededEvidence.filter((item) => item.caseId === selectedCase.id);

const approveResult = evaluateDecisionPolicy(selectedCase, selectedEvidence, "approve");
const rejectResult = evaluateDecisionPolicy(selectedCase, selectedEvidence, "reject");
const escalateResult = evaluateDecisionPolicy(selectedCase, selectedEvidence, "escalate");
const requestEvidenceResult = evaluateDecisionPolicy(
  selectedCase,
  selectedEvidence,
  "request_evidence"
);

const decisionHistory = [
  {
    at: "2026-04-09T07:30:00Z",
    actor: "M. Johnson",
    action: "Requested updated system evidence",
    reason: "Access review export was stale"
  },
  {
    at: "2026-04-09T07:15:00Z",
    actor: "AI decision-assist",
    action: "Blocked approval recommendation",
    reason: "Approval policy failed because evidence was stale"
  },
  {
    at: "2026-04-08T16:20:00Z",
    actor: "Control reviewer",
    action: "Escalated policy exception",
    reason: "Critical risk and linked incident required closer review"
  }
];

export function PolicyDecisionsPage() {
  return (
    <PageShell
      eyebrow="Demo"
      title="Policy Decisions"
      description="Approve, reject, escalate, request evidence, disallowed states, reason capture, and decision history."
    >
      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Panel className="space-y-5">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-accent">
              {selectedCase.reference}
            </p>
            <h3 className="text-lg font-semibold">{selectedCase.title}</h3>
            <p className="text-sm text-muted">
              Current status: {selectedCase.status} · Priority: {selectedCase.priority} · Risk:{" "}
              {selectedCase.riskBand}
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-panel/60 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Approve</p>
              <p className="mt-2 text-sm">
                {approveResult.allowed
                  ? "Approval path is available"
                  : "Approval path is disallowed"}
              </p>
              {!approveResult.allowed ? (
                <p className="mt-2 text-sm text-danger">{approveResult.reason}</p>
              ) : null}
              <div className="mt-3">
                <Button type="button" disabled={!approveResult.allowed}>
                  Approve
                </Button>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-panel/60 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Reject</p>
              <p className="mt-2 text-sm">
                {rejectResult.allowed
                  ? "Available when rejection rationale is captured"
                  : rejectResult.reason}
              </p>
              <div className="mt-3">
                <Button variant="secondary" type="button">
                  Reject
                </Button>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-panel/60 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Escalate</p>
              <p className="mt-2 text-sm">
                {escalateResult.allowed
                  ? "Escalation available for higher-order review"
                  : escalateResult.reason}
              </p>
              <div className="mt-3">
                <Button variant="secondary" type="button">
                  Escalate
                </Button>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-panel/60 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Request evidence</p>
              <p className="mt-2 text-sm">
                {requestEvidenceResult.allowed
                  ? "Available and recommended for this case"
                  : requestEvidenceResult.reason}
              </p>
              <div className="mt-3">
                <Button type="button">Request evidence</Button>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-base font-semibold">Reason capture</h4>
            <label className="block text-sm text-muted" htmlFor="decision-reason">
              Decision rationale
            </label>
            <textarea
              id="decision-reason"
              className="min-h-32 w-full rounded-xl border border-border bg-slate-950/40 px-4 py-3"
              defaultValue="Approval remains blocked because the required evidence package is incomplete and system evidence freshness is below policy threshold."
            />
          </div>
        </Panel>

        <div className="space-y-6">
          <Panel className="space-y-3">
            <h3 className="text-lg font-semibold">Disallowed action state</h3>
            <p className="text-sm text-muted">
              Approval is currently blocked until missing or stale evidence is resolved. The UI
              keeps the action visible but constrained so reviewers understand why the control path
              is unavailable.
            </p>
          </Panel>

          <Panel className="space-y-3">
            <h3 className="text-lg font-semibold">Decision history</h3>
            <div className="space-y-3">
              {decisionHistory.map((entry) => (
                <div
                  key={`${entry.at}-${entry.action}`}
                  className="rounded-xl border border-border bg-panel/60 p-4"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-accent">{entry.at}</p>
                  <p className="mt-2 font-medium">{entry.action}</p>
                  <p className="text-sm text-muted">Actor: {entry.actor}</p>
                  <p className="mt-1 text-sm text-muted">Reason: {entry.reason}</p>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </PageShell>
  );
}
