import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";

export function CaseStudyPage() {
  return (
    <PageShell
      eyebrow="Case study"
      title="Designing a serious internal control plane"
      description="Problem framing, implementation strategy, trade-offs, and architecture outcomes."
    >
      <Panel>
        Sentra Nexus translates regulated workflow complexity into a frontend-first product surface
        that remains easy to explain, test, and evolve.
      </Panel>
    </PageShell>
  );
}
