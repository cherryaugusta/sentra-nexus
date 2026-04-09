import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";

export function CommandCenterPage() {
  return (
    <PageShell
      eyebrow="Demo"
      title="Command Center"
      description="Operational KPIs, backlog health, ageing, bottlenecks, timeline, and escalation watchlist."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <Panel>Operational KPIs</Panel>
        <Panel>Backlog health</Panel>
        <Panel>Approval ageing</Panel>
        <Panel>Unresolved breaches</Panel>
        <Panel>Top bottlenecks</Panel>
        <Panel>Activity timeline</Panel>
      </div>
    </PageShell>
  );
}
