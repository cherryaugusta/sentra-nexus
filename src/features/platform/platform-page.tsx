import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";

export function PlatformPage() {
  return (
    <PageShell
      eyebrow="Platform"
      title="Policy-aware workflow orchestration"
      description="Workflow coordination, evidence traceability, auditability, and explainable assistance."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Panel>Workflow orchestration</Panel>
        <Panel>Evidence traceability</Panel>
        <Panel>Policy constraints</Panel>
        <Panel>Explainable AI support</Panel>
      </div>
    </PageShell>
  );
}
