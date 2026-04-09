import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";
import { StatusBanner } from "@/components/feedback/status-banner";

export function AIDecisionAssistPage() {
  return (
    <PageShell
      eyebrow="Demo"
      title="AI Decision-Assist Workspace"
      description="Recommendation title, rationale, evidence trace, confidence band, alternatives, blocked states, approval requirements, and feedback controls."
    >
      <StatusBanner
        kind="warning"
        title="Recommendation requires human approval"
        description="The recommendation engine is advisory and cannot execute decisions automatically."
      />
      <div className="grid gap-6 md:grid-cols-2">
        <Panel>Recommendation summary</Panel>
        <Panel>Rationale and evidence trace</Panel>
        <Panel>Confidence and alternatives</Panel>
        <Panel>Feedback and override notes</Panel>
      </div>
    </PageShell>
  );
}
