import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";
import { StatusBanner } from "@/components/feedback/status-banner";

export function TrustPage() {
  return (
    <PageShell
      eyebrow="Trust"
      title="Governed AI assistance with explicit human control"
      description="Recommendations are evidence-backed, policy-checked, and never autonomous."
    >
      <StatusBanner
        kind="warning"
        title="Human approval is required"
        description="Recommendations remain advisory until a permitted reviewer confirms an action."
      />
      <Panel>
        AI limitations, feedback loops, and evidence visibility are first-class surfaces.
      </Panel>
    </PageShell>
  );
}
