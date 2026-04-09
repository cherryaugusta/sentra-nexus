import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";

export function AuditTimelinePage() {
  return (
    <PageShell
      eyebrow="Demo"
      title="Audit Timeline"
      description="Filterable timeline, actor and entity filters, machine versus human origin, reason codes, and linked entities."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Panel>Timeline view</Panel>
        <Panel>Actor filter</Panel>
        <Panel>Origin filter</Panel>
        <Panel>Diff-aware details</Panel>
      </div>
    </PageShell>
  );
}
