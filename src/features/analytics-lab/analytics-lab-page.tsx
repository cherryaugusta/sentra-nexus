import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";

export function AnalyticsLabPage() {
  return (
    <PageShell
      eyebrow="Demo"
      title="Analytics Lab"
      description="Cycle time, latency, exceptions, SLA attainment, bottlenecks, throughput, and workload concentration."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <Panel>Cycle time trend</Panel>
        <Panel>Approval latency</Panel>
        <Panel>Exception rate</Panel>
        <Panel>SLA attainment</Panel>
        <Panel>Bottleneck analysis</Panel>
        <Panel>Workload concentration</Panel>
      </div>
    </PageShell>
  );
}
