import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";

export function SecurityPage() {
  return (
    <PageShell
      eyebrow="Security"
      title="Role-aware operational control posture"
      description="Simulated secure workflow access, audit visibility, and action accountability."
    >
      <div className="grid gap-6 md:grid-cols-3">
        <Panel>Role-aware access</Panel>
        <Panel>Action traceability</Panel>
        <Panel>Simulated secure workflow posture</Panel>
      </div>
    </PageShell>
  );
}
