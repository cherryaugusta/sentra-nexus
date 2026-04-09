import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";

export function EvidenceExplorerPage() {
  return (
    <PageShell
      eyebrow="Demo"
      title="Evidence Explorer"
      description="Checklist, provenance, source status, missing evidence flags, and relationships to cases and recommendations."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Panel>Evidence checklist</Panel>
        <Panel>Provenance</Panel>
        <Panel>Source status</Panel>
        <Panel>Recommendation relationships</Panel>
      </div>
    </PageShell>
  );
}
