import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";

export function IncidentsPage() {
  return (
    <PageShell
      eyebrow="Demo"
      title="Incidents and Exceptions"
      description="Severity, blast radius, ownership, remediation planning, linked workflows, and action timeline."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Panel>Incident severity</Panel>
        <Panel>Blast radius</Panel>
        <Panel>Linked workflows</Panel>
        <Panel>Remediation plan</Panel>
      </div>
    </PageShell>
  );
}
