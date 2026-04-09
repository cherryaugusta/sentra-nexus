import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";

export function WorkflowOpsPage() {
  return (
    <PageShell
      eyebrow="Demo"
      title="Workflow Operations"
      description="Kanban, table view, filters, search, saved views, due-date heat, blocked reasons, and retry states."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Panel>Workflow table</Panel>
        <Panel>Kanban board</Panel>
        <Panel>Filters and search</Panel>
        <Panel>Saved views and retry states</Panel>
      </div>
    </PageShell>
  );
}
