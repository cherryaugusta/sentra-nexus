import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";

export function EvaluationCenterPage() {
  return (
    <PageShell
      eyebrow="Demo"
      title="Evaluation Center"
      description="Quality score, reviewer agreement, unsafe cases, calibration summary, and evaluation notes."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Panel>Quality score</Panel>
        <Panel>Reviewer agreement</Panel>
        <Panel>Unsafe examples</Panel>
        <Panel>Calibration summary</Panel>
      </div>
    </PageShell>
  );
}
