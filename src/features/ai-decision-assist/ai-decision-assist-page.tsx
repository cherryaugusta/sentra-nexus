import { StatusBanner } from "@/components/feedback/status-banner";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";
import { seededCases } from "@/data/seed/cases";
import { seededEvidence } from "@/data/seed/evidence";
import { getConfidenceBand } from "@/domain/value-objects/confidence-band";
import { generateRecommendation } from "@/services/ai/recommendation-engine";

const selectedCase = seededCases[1];
const selectedEvidence = seededEvidence.filter((item) => item.caseId === selectedCase.id);
const recommendation = generateRecommendation(selectedCase, selectedEvidence);
const confidenceBand = getConfidenceBand(recommendation.confidence);

export function AIDecisionAssistPage() {
  return (
    <PageShell
      eyebrow="Demo"
      title="AI Decision-Assist Workspace"
      description="Recommendation title, rationale, evidence trace, confidence band, alternatives, blocked states, approval requirements, and feedback controls."
    >
      <StatusBanner
        kind="warning"
        title="Recommendation requires human approval"
        description="The recommendation engine is advisory and cannot execute decisions automatically."
      />

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Panel className="space-y-5">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-accent">
              {selectedCase.reference}
            </p>
            <h3 className="text-lg font-semibold">{recommendation.title}</h3>
            <p className="text-sm text-muted">{recommendation.rationale}</p>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-panel/60 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Suggested action</p>
              <p className="mt-2 text-sm">{recommendation.suggestedAction}</p>
            </div>

            <div className="rounded-xl border border-border bg-panel/60 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Confidence band</p>
              <p className="mt-2 text-sm capitalize">
                {confidenceBand} ({recommendation.confidence})
              </p>
            </div>

            <div className="rounded-xl border border-border bg-panel/60 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Recommendation status</p>
              <p className="mt-2 text-sm">{recommendation.status}</p>
            </div>

            <div className="rounded-xl border border-border bg-panel/60 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Approval requirement</p>
              <p className="mt-2 text-sm">
                {recommendation.requiresHumanApproval
                  ? "Human approval required"
                  : "No approval gate"}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-base font-semibold">Evidence trace</h4>
            <div className="space-y-3">
              {selectedEvidence.map((item) => (
                <div key={item.id} className="rounded-xl border border-border bg-slate-950/30 p-4">
                  <p className="font-medium">{item.name}</p>
                  <p className="mt-1 text-sm text-muted">
                    Status: {item.status} - Source: {item.source}
                  </p>
                  <p className="mt-1 text-sm text-muted">{item.provenance}</p>
                </div>
              ))}
            </div>
          </div>
        </Panel>

        <div className="space-y-6">
          <Panel className="space-y-3">
            <h3 className="text-lg font-semibold">Blocked state</h3>
            <p className="text-sm text-muted">
              {recommendation.blockedReason ??
                "No blocked state is currently active for this recommendation."}
            </p>
          </Panel>

          <Panel className="space-y-3">
            <h3 className="text-lg font-semibold">Alternatives</h3>
            <ul className="space-y-2 text-sm text-muted">
              {recommendation.alternatives.map((alternative) => (
                <li key={alternative}>{alternative}</li>
              ))}
            </ul>
          </Panel>

          <Panel className="space-y-4">
            <h3 className="text-lg font-semibold">Feedback controls</h3>
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" type="button">
                Mark helpful
              </Button>
              <Button variant="ghost" type="button">
                Flag concern
              </Button>
            </div>

            <div className="space-y-2">
              <label className="block text-sm text-muted" htmlFor="override-note">
                Override note capture
              </label>
              <textarea
                id="override-note"
                className="min-h-32 w-full rounded-xl border border-border bg-slate-950/40 px-4 py-3"
                defaultValue="Reviewer override required because approval remains blocked until missing and stale evidence is corrected."
              />
            </div>
          </Panel>
        </div>
      </div>
    </PageShell>
  );
}
