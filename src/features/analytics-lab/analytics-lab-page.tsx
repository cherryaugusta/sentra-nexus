import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";

const metricCards = [
  {
    title: "Cycle time trend",
    value: "4.8 days",
    note: "Down from 6.1 days after triage routing improvements"
  },
  {
    title: "Approval latency",
    value: "18.4 hrs",
    note: "Critical queue still waiting on evidence completion before approval review"
  },
  {
    title: "Exception rate",
    value: "12%",
    note: "Policy exceptions are concentrated in privileged access review paths"
  },
  {
    title: "SLA attainment",
    value: "91%",
    note: "Evidence-related delays remain the primary source of missed targets"
  },
  {
    title: "Throughput summary",
    value: "37 / week",
    note: "Stable output, but high-risk cases consume a larger share of reviewer time"
  },
  {
    title: "Workload concentration",
    value: "63%",
    note: "Senior reviewers are absorbing most escalated and critical decisions"
  }
];

const bottleneckRows = [
  {
    stage: "Evidence completion",
    pressure: "High",
    impact: "Approval paths are blocked when required evidence is missing or stale"
  },
  {
    stage: "Senior human review",
    pressure: "Elevated",
    impact: "High-risk and critical cases cluster in approval queues"
  },
  {
    stage: "Policy exception handling",
    pressure: "Moderate",
    impact: "Escalations increase reviewer coordination and remediation overhead"
  }
];

export function AnalyticsLabPage() {
  return (
    <PageShell
      eyebrow="Demo"
      title="Analytics Lab"
      description="Cycle time, latency, exceptions, SLA attainment, bottlenecks, throughput, and workload concentration."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {metricCards.map((metric) => (
          <Panel key={metric.title} className="space-y-2">
            <p className="text-sm text-muted">{metric.title}</p>
            <p className="text-3xl font-semibold">{metric.value}</p>
            <p className="text-sm text-muted">{metric.note}</p>
          </Panel>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Panel className="space-y-4">
          <h3 className="text-lg font-semibold">Bottleneck analysis</h3>

          <div className="space-y-4">
            {bottleneckRows.map((row) => (
              <div key={row.stage} className="rounded-2xl border border-border bg-slate-950/30 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-medium">{row.stage}</p>
                  <p className="text-sm text-muted">Pressure: {row.pressure}</p>
                </div>
                <p className="mt-2 text-sm text-muted">{row.impact}</p>
              </div>
            ))}
          </div>
        </Panel>

        <div className="space-y-6">
          <Panel className="space-y-3">
            <h3 className="text-lg font-semibold">Operational interpretation</h3>
            <p className="text-sm text-muted">
              The analytics surface is designed to communicate decisions about workflow health, not
              just decorative dashboard values. Reviewers should understand where effort is being
              consumed and which constraints are driving delays.
            </p>
          </Panel>

          <Panel className="space-y-3">
            <h3 className="text-lg font-semibold">Throughput context</h3>
            <p className="text-sm text-muted">
              Throughput remains stable, but the distribution of high-risk work means specialist
              reviewer capacity is the limiting factor for faster approvals.
            </p>
          </Panel>
        </div>
      </div>
    </PageShell>
  );
}
