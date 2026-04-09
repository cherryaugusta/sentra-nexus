import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";

export function SolutionsPage() {
  return (
    <PageShell
      eyebrow="Solutions"
      title="Operational workflows for regulated environments"
      description="Onboarding, policy decisions, exceptions, incident response, and audit readiness."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <Panel>Onboarding</Panel>
        <Panel>Policy decisions</Panel>
        <Panel>Exception handling</Panel>
        <Panel>Incident response</Panel>
        <Panel>Audit readiness</Panel>
        <Panel>Remediation tracking</Panel>
      </div>
    </PageShell>
  );
}
