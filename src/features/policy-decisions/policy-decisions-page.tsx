import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";

export function PolicyDecisionsPage() {
  return (
    <PageShell
      eyebrow="Demo"
      title="Policy Decisions"
      description="Approve, reject, escalate, request evidence, disallowed states, reason capture, and decision history."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Panel>Decision actions</Panel>
        <Panel>Disallowed state handling</Panel>
        <Panel>Reason capture</Panel>
        <Panel>Decision history</Panel>
      </div>
    </PageShell>
  );
}
