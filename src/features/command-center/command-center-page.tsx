import { StatusBanner } from "@/components/feedback/status-banner";
import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";
import { useCommandCenter } from "@/features/command-center/use-command-center";

export function CommandCenterPage() {
  const {
    cases,
    isLoading,
    isError,
    backlogCount,
    highPriorityCount,
    blockedRecommendationCount,
    approvalQueueCount
  } = useCommandCenter();

  if (isLoading) {
    return (
      <PageShell
        eyebrow="Demo"
        title="Command Center"
        description="Operational KPIs, backlog health, ageing, bottlenecks, timeline, and escalation watchlist."
      >
        <Panel>
          <p className="text-sm text-muted">Loading operational data...</p>
        </Panel>
      </PageShell>
    );
  }

  if (isError) {
    return (
      <PageShell
        eyebrow="Demo"
        title="Command Center"
        description="Operational KPIs, backlog health, ageing, bottlenecks, timeline, and escalation watchlist."
      >
        <StatusBanner
          kind="danger"
          title="Unable to load command center data"
          description="The operational dataset could not be retrieved from the mock workflow service."
        />
      </PageShell>
    );
  }

  return (
    <PageShell
      eyebrow="Demo"
      title="Command Center"
      description="Operational KPIs, backlog health, ageing, bottlenecks, timeline, and escalation watchlist."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <Panel className="space-y-2">
          <p className="text-sm text-muted">Backlog health</p>
          <p className="text-3xl font-semibold">{backlogCount}</p>
          <p className="text-sm text-muted">Open regulated workflow cases</p>
        </Panel>

        <Panel className="space-y-2">
          <p className="text-sm text-muted">Priority queue</p>
          <p className="text-3xl font-semibold">{highPriorityCount}</p>
          <p className="text-sm text-muted">High or critical cases requiring focus</p>
        </Panel>

        <Panel className="space-y-2">
          <p className="text-sm text-muted">AI escalation watchlist</p>
          <p className="text-3xl font-semibold">{blockedRecommendationCount}</p>
          <p className="text-sm text-muted">Recommendations blocked by policy or evidence gaps</p>
        </Panel>

        <Panel className="space-y-2">
          <p className="text-sm text-muted">Approval ageing</p>
          <p className="text-3xl font-semibold">{approvalQueueCount}</p>
          <p className="text-sm text-muted">Cases requiring explicit human approval</p>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.9fr]">
        <Panel className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Operational case queue</h3>
            <p className="text-sm text-muted">Live mock workflow dataset</p>
          </div>

          <div className="space-y-4">
            {cases.map((caseItem) => (
              <div
                key={caseItem.id}
                className="rounded-2xl border border-border bg-slate-950/30 p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-[0.2em] text-accent">
                      {caseItem.reference}
                    </p>
                    <h4 className="text-base font-semibold">{caseItem.title}</h4>
                    <p className="text-sm text-muted">
                      Owner: {caseItem.owner} · Domain: {caseItem.domain} · Status:{" "}
                      {caseItem.status}
                    </p>
                  </div>

                  <div className="text-right text-sm text-muted">
                    <p>Priority: {caseItem.priority}</p>
                    <p>Risk: {caseItem.riskBand}</p>
                    <p>Missing evidence: {caseItem.missingEvidenceCount}</p>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-border bg-panel/60 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-accent">
                    AI recommendation
                  </p>
                  <p className="mt-2 font-medium">{caseItem.recommendation.title}</p>
                  <p className="mt-2 text-sm text-muted">{caseItem.recommendation.rationale}</p>

                  <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted">
                    <span>Suggested action: {caseItem.recommendation.suggestedAction}</span>
                    <span>Status: {caseItem.recommendation.status}</span>
                    <span>
                      Human approval:{" "}
                      {caseItem.recommendation.requiresHumanApproval ? "required" : "not required"}
                    </span>
                  </div>

                  {caseItem.recommendation.blockedReason ? (
                    <p className="mt-3 text-sm text-danger">
                      Blocked reason: {caseItem.recommendation.blockedReason}
                    </p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <div className="space-y-6">
          <Panel className="space-y-3">
            <h3 className="text-lg font-semibold">Top bottlenecks</h3>
            <ul className="space-y-2 text-sm text-muted">
              <li>Evidence completeness is delaying approval progression.</li>
              <li>High-risk cases are clustering in human review queues.</li>
              <li>Policy-exception workflows need stronger evidence freshness checks.</li>
            </ul>
          </Panel>

          <Panel className="space-y-3">
            <h3 className="text-lg font-semibold">Activity timeline</h3>
            <div className="space-y-3 text-sm text-muted">
              <p>08:00 UTC · High-risk onboarding case refreshed with latest reviewer status.</p>
              <p>07:30 UTC · Policy exception case flagged for stale system evidence.</p>
              <p>
                07:15 UTC · AI recommendation blocked controlled approval path pending evidence.
              </p>
            </div>
          </Panel>

          <StatusBanner
            kind="warning"
            title="Human approval remains mandatory"
            description="Recommendations may prioritise reviewer attention, but they do not execute workflow decisions."
          />
        </div>
      </div>
    </PageShell>
  );
}
