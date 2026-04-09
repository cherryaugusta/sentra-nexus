import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";

const incident = {
  id: "inc_001",
  title: "Privileged access review evidence freshness breach",
  severity: "High",
  blastRadius: "Two linked access-review workflows and one policy exception queue",
  owner: "M. Johnson",
  linkedWorkflows: ["SNX-POL-004", "SNX-ACC-102"],
  remediationPlan: [
    "Refresh IAM connector export and revalidate evidence timestamps",
    "Attach updated access review packet to all linked workflows",
    "Re-run approval policy checks before returning case to reviewer queue"
  ],
  timeline: [
    "07:05 UTC · Monitoring detected stale evidence package in privileged access review set",
    "07:15 UTC · AI recommendation blocked approval path due to policy failure",
    "07:30 UTC · Incident owner linked the policy exception case for coordinated remediation"
  ],
  notes:
    "Post-incident review should confirm whether evidence freshness thresholds need tighter alerting before review-stage entry."
};

export function IncidentsPage() {
  return (
    <PageShell
      eyebrow="Demo"
      title="Incidents and Exceptions"
      description="Severity, blast radius, ownership, remediation planning, linked workflows, and action timeline."
    >
      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Panel className="space-y-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.2em] text-accent">{incident.id}</p>
            <h3 className="text-lg font-semibold">{incident.title}</h3>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-panel/60 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Severity</p>
              <p className="mt-2 text-sm">{incident.severity}</p>
            </div>

            <div className="rounded-xl border border-border bg-panel/60 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Owner</p>
              <p className="mt-2 text-sm">{incident.owner}</p>
            </div>

            <div className="rounded-xl border border-border bg-panel/60 p-4 md:col-span-2">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Blast radius</p>
              <p className="mt-2 text-sm">{incident.blastRadius}</p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-base font-semibold">Linked workflows</h4>
            <ul className="space-y-2 text-sm text-muted">
              {incident.linkedWorkflows.map((workflow) => (
                <li key={workflow}>{workflow}</li>
              ))}
            </ul>
          </div>
        </Panel>

        <div className="space-y-6">
          <Panel className="space-y-3">
            <h3 className="text-lg font-semibold">Remediation plan</h3>
            <ul className="space-y-2 text-sm text-muted">
              {incident.remediationPlan.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </Panel>

          <Panel className="space-y-3">
            <h3 className="text-lg font-semibold">Action timeline</h3>
            <div className="space-y-3 text-sm text-muted">
              {incident.timeline.map((entry) => (
                <p key={entry}>{entry}</p>
              ))}
            </div>
          </Panel>

          <Panel className="space-y-3">
            <h3 className="text-lg font-semibold">Post-incident notes</h3>
            <p className="text-sm text-muted">{incident.notes}</p>
          </Panel>
        </div>
      </div>
    </PageShell>
  );
}
