import { StatusBanner } from "@/components/feedback/status-banner";
import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";

const services = [
  {
    name: "Workflow API",
    status: "Operational",
    note: "Core case retrieval responding normally"
  },
  {
    name: "Evidence adapter",
    status: "Degraded",
    note: "Stale-source refresh latency elevated"
  },
  {
    name: "AI decision-assist",
    status: "Operational",
    note: "Recommendations available with policy guardrails"
  },
  {
    name: "Telemetry pipeline",
    status: "Operational",
    note: "Audit and client-side event flow healthy"
  }
];

const recentEvents = [
  "08:02 UTC - Non-critical data refresh retried after transient adapter delay",
  "07:41 UTC - Evidence connector marked degraded due to stale-source validation lag",
  "07:15 UTC - AI recommendation blocked approval path and surfaced policy failure clearly"
];

export function SystemHealthPage() {
  return (
    <PageShell
      eyebrow="Demo"
      title="System Health"
      description="Latency banners, degraded mode, failure simulation, retry visibility, mock service status, and recent events."
    >
      <div className="space-y-6">
        <StatusBanner
          kind="danger"
          title="Degraded mode simulation available"
          description="Workflows remain visible, but non-critical data refreshes may be delayed or retried."
        />

        <StatusBanner
          kind="warning"
          title="Latency banner"
          description="Evidence-source refresh times are elevated, which may delay workflow progression and recommendation freshness."
        />

        <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <Panel className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Mock service status</h3>
              <p className="text-sm text-muted">Failure simulation and retry visibility</p>
            </div>

            <div className="space-y-4">
              {services.map((service) => (
                <div
                  key={service.name}
                  className="rounded-2xl border border-border bg-slate-950/30 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-medium">{service.name}</p>
                    <p className="text-sm text-muted">{service.status}</p>
                  </div>
                  <p className="mt-2 text-sm text-muted">{service.note}</p>
                </div>
              ))}
            </div>
          </Panel>

          <div className="space-y-6">
            <Panel className="space-y-3">
              <h3 className="text-lg font-semibold">Retry visibility</h3>
              <p className="text-sm text-muted">
                Non-critical refreshes may retry automatically while preserving the current reviewer
                context. Primary workflow visibility remains available during degraded-mode
                operation.
              </p>
            </Panel>

            <Panel className="space-y-3">
              <h3 className="text-lg font-semibold">Recent system events</h3>
              <div className="space-y-3 text-sm text-muted">
                {recentEvents.map((event) => (
                  <p key={event}>{event}</p>
                ))}
              </div>
            </Panel>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
