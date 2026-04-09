import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";

export function AboutPage() {
  return (
    <PageShell
      eyebrow="About"
      title="Why Sentra Nexus exists"
      description="A frontend-first complement to backend-heavy workflow and governance systems."
    >
      <Panel>
        <p className="text-muted">
          Sentra Nexus exists to make frontend architecture, control-plane UX, policy-aware
          interaction design, and explainable AI surfaces easy to inspect and discuss.
        </p>
      </Panel>
    </PageShell>
  );
}
