import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";

export function IntakeTriagePage() {
  return (
    <PageShell
      eyebrow="Demo"
      title="Intake and Triage"
      description="Queue management, completeness checks, routing, evidence gaps, assignment, and triage scoring."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Panel>Intake queue</Panel>
        <Panel>Completeness checks</Panel>
        <Panel>Priority routing</Panel>
        <Panel>Missing evidence indicators</Panel>
      </div>
    </PageShell>
  );
}
