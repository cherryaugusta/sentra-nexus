import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";
import { seededCases } from "@/data/seed/cases";

const triageRows = seededCases.map((caseItem, index) => ({
  id: caseItem.id,
  reference: caseItem.reference,
  title: caseItem.title,
  owner: caseItem.owner,
  priority: caseItem.priority,
  score: caseItem.priority === "critical" ? 97 : 89 - index * 4,
  completeness:
    caseItem.missingEvidenceCount === 0
      ? "Complete"
      : `${caseItem.missingEvidenceCount} evidence gap(s)`,
  routeTo: caseItem.priority === "critical" ? "Policy escalation desk" : "Senior onboarding review",
  riskNote:
    caseItem.riskBand === "high"
      ? "High-risk profile requires human review"
      : "Standard review path"
}));

export function IntakeTriagePage() {
  return (
    <PageShell
      eyebrow="Demo"
      title="Intake and Triage"
      description="Queue management, completeness checks, routing, evidence gaps, assignment, and triage scoring."
    >
      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.9fr]">
        <Panel className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Incoming queue</h3>
            <p className="text-sm text-muted">
              Prioritised by risk, evidence readiness, and due date pressure
            </p>
          </div>

          <div className="space-y-4">
            {triageRows.map((row) => (
              <div key={row.id} className="rounded-2xl border border-border bg-slate-950/30 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-[0.2em] text-accent">
                      {row.reference}
                    </p>
                    <h4 className="text-base font-semibold">{row.title}</h4>
                    <p className="text-sm text-muted">Owner: {row.owner}</p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted">Triage score</p>
                    <p className="text-2xl font-semibold">{row.score}</p>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  <div className="rounded-xl border border-border bg-panel/60 p-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted">
                      Completeness check
                    </p>
                    <p className="mt-2 text-sm">{row.completeness}</p>
                  </div>

                  <div className="rounded-xl border border-border bg-panel/60 p-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted">
                      Routing priority
                    </p>
                    <p className="mt-2 text-sm">{row.routeTo}</p>
                  </div>

                  <div className="rounded-xl border border-border bg-panel/60 p-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted">Risk signal</p>
                    <p className="mt-2 text-sm">{row.riskNote}</p>
                  </div>

                  <div className="rounded-xl border border-border bg-panel/60 p-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted">Priority band</p>
                    <p className="mt-2 text-sm capitalize">{row.priority}</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  <Button variant="secondary" type="button">
                    Assign
                  </Button>
                  <Button variant="ghost" type="button">
                    Reassign
                  </Button>
                  <Button type="button">Open case</Button>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <div className="space-y-6">
          <Panel className="space-y-3">
            <h3 className="text-lg font-semibold">Reviewer checklist</h3>
            <ul className="space-y-2 text-sm text-muted">
              <li>Confirm minimum evidence package is present before routing.</li>
              <li>Escalate high-risk or critical cases with missing evidence.</li>
              <li>Assign clear ownership before moving out of intake.</li>
              <li>Record routing rationale for auditability.</li>
            </ul>
          </Panel>

          <Panel className="space-y-3">
            <h3 className="text-lg font-semibold">Missing evidence indicators</h3>
            <div className="space-y-2 text-sm text-muted">
              <p>SNX-ONB-001 is waiting on beneficial ownership confirmation.</p>
              <p>
                SNX-POL-004 requires refreshed access review evidence and linked incident context.
              </p>
            </div>
          </Panel>
        </div>
      </div>
    </PageShell>
  );
}
