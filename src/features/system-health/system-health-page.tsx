import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";
import { StatusBanner } from "@/components/feedback/status-banner";

export function SystemHealthPage() {
  return (
    <PageShell
      eyebrow="Demo"
      title="System Health"
      description="Latency banners, degraded mode, failure simulation, retry visibility, mock service status, and recent events."
    >
      <StatusBanner
        kind="danger"
        title="Degraded mode simulation available"
        description="Workflows remain visible, but non-critical data refreshes may be delayed or retried."
      />
      <div className="grid gap-6 md:grid-cols-2">
        <Panel>Latency banner</Panel>
        <Panel>Retry visibility</Panel>
        <Panel>Mock service status</Panel>
        <Panel>Recent system events</Panel>
      </div>
    </PageShell>
  );
}
